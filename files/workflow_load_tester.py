#!/usr/bin/env python3
"""
Workflow Load Testing Script
Simulates multi-user workflow with different users performing different actions
"""

import requests
import json
import time
import threading
import argparse
from typing import Dict, List, Any
from datetime import datetime
from dataclasses import dataclass
from collections import defaultdict
import statistics

@dataclass
class TestMetrics:
    """Store metrics for each test"""
    request_type: str
    response_time: float
    status_code: int
    success: bool
    error: str = None
    timestamp: float = None

class WorkflowLoadTester:
    def __init__(self, base_url: str, num_records: int, num_threads: Dict[str, int]):
        self.base_url = base_url.rstrip('/')
        self.num_records = num_records
        self.num_threads = num_threads
        self.created_records = []
        self.metrics: List[TestMetrics] = []
        self.lock = threading.Lock()
        self.session = requests.Session()
        
    def add_record(self, user_id: str, record_num: int) -> Dict[str, Any]:
        """Create a new record via API"""
        url = f"{self.base_url}/api/addrecord"
        payload = {
            "userId": user_id,
            "source": "loadtest",
            "recordName": f"Record_{record_num}",
            "createdBy": user_id,
            "timestamp": datetime.now().isoformat()
        }
        
        start_time = time.time()
        try:
            response = self.session.post(url, json=payload, timeout=10)
            response_time = time.time() - start_time
            
            if response.status_code == 200:
                result = response.json()
                self._record_metric("ADD_RECORD", response_time, response.status_code, True)
                return result
            else:
                self._record_metric("ADD_RECORD", response_time, response.status_code, False, 
                                   f"HTTP {response.status_code}")
                return None
        except Exception as e:
            response_time = time.time() - start_time
            self._record_metric("ADD_RECORD", response_time, 0, False, str(e))
            return None
    
    def change_workflow_status(self, user_id: str, record_id: str, record_num: str, 
                              stage: int, action_button: int, comments: str = "") -> bool:
        """Move record to next stage"""
        url = f"{self.base_url}/api/chaneworkflowstatus"
        payload = {
            "_id": record_id,
            "recordID": record_num,
            "stage": stage,
            "actionButton": action_button,
            "userId": user_id,
            "source": "loadtest",
            "comments": comments,
            "timestamp": datetime.now().isoformat()
        }
        
        start_time = time.time()
        try:
            response = self.session.post(url, json=payload, timeout=10)
            response_time = time.time() - start_time
            
            request_type = f"CHANGE_STATUS_STAGE_{stage}"
            if response.status_code == 200:
                self._record_metric(request_type, response_time, response.status_code, True)
                return True
            else:
                self._record_metric(request_type, response_time, response.status_code, False,
                                   f"HTTP {response.status_code}")
                return False
        except Exception as e:
            response_time = time.time() - start_time
            self._record_metric(f"CHANGE_STATUS_STAGE_{stage}", response_time, 0, False, str(e))
            return False
    
    def _record_metric(self, request_type: str, response_time: float, status_code: int, 
                      success: bool, error: str = None):
        """Thread-safe metric recording"""
        metric = TestMetrics(
            request_type=request_type,
            response_time=response_time,
            status_code=status_code,
            success=success,
            error=error,
            timestamp=time.time()
        )
        with self.lock:
            self.metrics.append(metric)
    
    def worker_create_records(self, user_id: str, start_record: int, end_record: int):
        """Worker thread to create records"""
        print(f"[{user_id}] Starting record creation ({start_record}-{end_record})")
        
        for i in range(start_record, end_record + 1):
            result = self.add_record(user_id, i)
            if result:
                with self.lock:
                    self.created_records.append({
                        'record_num': i,
                        '_id': result.get('_id'),
                        'recordID': result.get('recordID'),
                        'created_by': user_id,
                        'created_at': time.time()
                    })
                print(f"[{user_id}] Created Record {i} (ID: {result.get('recordID')})")
            else:
                print(f"[{user_id}] FAILED to create Record {i}")
            
            # Small delay to avoid overwhelming
            time.sleep(0.1)
    
    def worker_stage_transition(self, user_id: str, stage: int, action_button: int, 
                               stage_delay: int):
        """Worker thread to move records through stages"""
        print(f"[{user_id}] Stage {stage} worker started (will begin in {stage_delay}s)")
        time.sleep(stage_delay)
        
        # Get records to process
        with self.lock:
            records_to_process = list(self.created_records)
        
        print(f"[{user_id}] Starting Stage {stage} transitions for {len(records_to_process)} records")
        
        for record in records_to_process:
            success = self.change_workflow_status(
                user_id=user_id,
                record_id=record['_id'],
                record_num=record['recordID'],
                stage=stage,
                action_button=action_button,
                comments=f"Stage {stage} review by {user_id}"
            )
            
            if success:
                print(f"[{user_id}] Moved {record['recordID']} to Stage {stage}")
            else:
                print(f"[{user_id}] FAILED to move {record['recordID']} to Stage {stage}")
            
            time.sleep(0.1)
    
    def run_test(self):
        """Execute full load test"""
        print(f"\n{'='*60}")
        print("WORKFLOW LOAD TEST")
        print(f"{'='*60}")
        print(f"Base URL: {self.base_url}")
        print(f"Records to create: {self.num_records}")
        print(f"Thread configuration: {self.num_threads}")
        print(f"{'='*60}\n")
        
        threads = []
        start_time = time.time()
        
        # Phase 1: Record Creation
        print("[PHASE 1] Creating records...")
        records_per_creator = self.num_records // self.num_threads.get('creators', 5)
        
        for i in range(self.num_threads.get('creators', 5)):
            start = i * records_per_creator + 1
            end = start + records_per_creator - 1
            if i == self.num_threads.get('creators', 5) - 1:
                end = self.num_records
            
            user_id = f"user_creator_{i+1}"
            thread = threading.Thread(
                target=self.worker_create_records,
                args=(user_id, start, end)
            )
            threads.append(thread)
            thread.start()
        
        # Wait for record creation
        for thread in threads:
            thread.join()
        
        creation_time = time.time() - start_time
        print(f"\n[✓] Record creation complete in {creation_time:.2f}s")
        print(f"[✓] Total records created: {len(self.created_records)}\n")
        
        threads = []
        
        # Phase 2: Stage Transitions
        stages = [
            (2, 1, 0),      # Stage 2, action button 1, no initial delay
            (3, 2, 2),      # Stage 3, action button 2, 2s delay
            (4, 2, 4),      # Stage 4, action button 2, 4s delay
        ]
        
        for stage, action_button, delay in stages:
            print(f"[PHASE {stages.index((stage, action_button, delay)) + 2}] Starting Stage {stage} transitions...")
            
            for i in range(self.num_threads.get('reviewers', 3)):
                user_id = f"user_reviewer_{stage}_{i+1}"
                thread = threading.Thread(
                    target=self.worker_stage_transition,
                    args=(user_id, stage, action_button, delay)
                )
                threads.append(thread)
                thread.start()
            
            # Wait for stage completion
            for thread in threads:
                thread.join()
            
            threads = []
            print(f"[✓] Stage {stage} complete\n")
        
        total_time = time.time() - start_time
        
        # Print Results
        self.print_results(total_time)
    
    def print_results(self, total_time: float):
        """Print comprehensive test results"""
        print(f"\n{'='*60}")
        print("TEST RESULTS")
        print(f"{'='*60}")
        
        if not self.metrics:
            print("No metrics recorded!")
            return
        
        # Aggregate metrics
        metrics_by_type = defaultdict(list)
        for metric in self.metrics:
            metrics_by_type[metric.request_type].append(metric)
        
        # Overall stats
        total_requests = len(self.metrics)
        successful_requests = sum(1 for m in self.metrics if m.success)
        failed_requests = total_requests - successful_requests
        success_rate = (successful_requests / total_requests * 100) if total_requests > 0 else 0
        
        print(f"\nOVERALL METRICS:")
        print(f"  Total Requests: {total_requests}")
        print(f"  Successful: {successful_requests}")
        print(f"  Failed: {failed_requests}")
        print(f"  Success Rate: {success_rate:.2f}%")
        print(f"  Total Time: {total_time:.2f}s")
        print(f"  Throughput: {total_requests/total_time:.2f} req/s")
        
        # Per-request-type stats
        print(f"\nPER-REQUEST-TYPE METRICS:")
        print(f"{'-'*60}")
        
        for request_type in sorted(metrics_by_type.keys()):
            metrics = metrics_by_type[request_type]
            response_times = [m.response_time for m in metrics]
            
            count = len(metrics)
            successful = sum(1 for m in metrics if m.success)
            failed = count - successful
            success_pct = (successful / count * 100) if count > 0 else 0
            
            avg_time = statistics.mean(response_times)
            min_time = min(response_times)
            max_time = max(response_times)
            median_time = statistics.median(response_times)
            
            if len(response_times) > 1:
                stdev = statistics.stdev(response_times)
            else:
                stdev = 0
            
            print(f"\n{request_type}:")
            print(f"  Count: {count} | Success: {successful} | Failed: {failed} ({success_pct:.1f}%)")
            print(f"  Response Time (ms):")
            print(f"    Avg: {avg_time*1000:.2f} | Min: {min_time*1000:.2f} | Max: {max_time*1000:.2f}")
            print(f"    Median: {median_time*1000:.2f} | StdDev: {stdev*1000:.2f}")
        
        # Error analysis
        errors = [m for m in self.metrics if m.error]
        if errors:
            print(f"\n{'-'*60}")
            print(f"ERRORS ({len(errors)}):")
            error_counts = defaultdict(int)
            for error_metric in errors:
                error_counts[error_metric.error] += 1
            
            for error, count in sorted(error_counts.items(), key=lambda x: x[1], reverse=True):
                print(f"  {count}x: {error}")
        
        print(f"\n{'='*60}\n")

def main():
    parser = argparse.ArgumentParser(description='Workflow Load Testing Tool')
    parser.add_argument('--url', default='http://localhost:3000', 
                       help='Base URL of API server (default: http://localhost:3000)')
    parser.add_argument('--records', type=int, default=20,
                       help='Number of records to create (default: 20)')
    parser.add_argument('--creators', type=int, default=3,
                       help='Number of record creator users (default: 3)')
    parser.add_argument('--reviewers', type=int, default=2,
                       help='Number of reviewer users per stage (default: 2)')
    
    args = parser.parse_args()
    
    num_threads = {
        'creators': args.creators,
        'reviewers': args.reviewers
    }
    
    tester = WorkflowLoadTester(args.url, args.records, num_threads)
    
    try:
        tester.run_test()
    except KeyboardInterrupt:
        print("\n\nTest interrupted by user")
    except Exception as e:
        print(f"\n\nTest failed with error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()
