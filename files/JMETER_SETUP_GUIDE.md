# JMeter Workflow Load Testing Guide

## Overview
This JMeter test plan simulates a multi-user workflow management system where:
- **Different users** perform different actions
- **Sequential stages** (1 → 2 → 3 → 4) with stage transitions
- **One record creation** followed by **three status changes**
- **Realistic timing** with wait periods between stages

---

## Test Plan Architecture

### Thread Groups (Different User Types)

#### 1. **Record Creation Thread Group** (5 users, 30s ramp-up)
- **Role**: Record creators
- **Action**: Calls `/api/addrecord` endpoint
- **Output**: Extracts `_id` and `recordID` from response
- **Count**: 100 records created in parallel

#### 2. **Stage 2 Transition Thread Group** (3 users, 35s ramp-up)
- **Role**: Reviewers
- **Action**: Moves records from Stage 1 → Stage 2
- **Endpoint**: `/api/chaneworkflowstatus`
- **Parameters**: 
  - `stage: 2`
  - `actionButton: 1`
- **Delay**: 2 seconds (wait for record creation to complete)

#### 3. **Stage 3 Transition Thread Group** (3 users, 40s ramp-up)
- **Role**: Approvers
- **Action**: Moves records from Stage 2 → Stage 3
- **Parameters**:
  - `stage: 3`
  - `actionButton: 2`
- **Delay**: 3 seconds (wait for Stage 2 to complete)

#### 4. **Stage 4 Transition Thread Group** (3 users, 45s ramp-up)
- **Role**: Finalizers
- **Action**: Moves records from Stage 3 → Stage 4 (completion)
- **Parameters**:
  - `stage: 4`
  - `actionButton: 2`
  - `status: COMPLETED`
- **Delay**: 4 seconds (wait for Stage 3 to complete)

---

## Key Features

### 1. **Variable Extraction & Storage**
The test plan stores record IDs using Groovy scripting:
```groovy
vars.put("LAST_RECORD_ID_" + recordNum, json._id)
vars.put("LAST_RECORD_NUM_" + recordNum, json.recordID)
```
This allows subsequent threads to use the created record data.

### 2. **Dynamic Request Bodies**
Each request is built dynamically with different user IDs:
- `user_creator_${threadNum}` - Record creators
- `user_reviewer_${threadNum}` - Stage 2 reviewers
- `user_approver_${threadNum}` - Stage 3 approvers
- `user_finalizer_${threadNum}` - Stage 4 finalizers

### 3. **Response Validation**
- Each request includes assertions to verify success
- Records response times for performance analysis
- Captures failures for debugging

### 4. **Real-time Monitoring**
- **View Results Table** - Detailed request/response data
- **Summary Report** - Aggregate metrics
- **Response Time Graph** - Visual performance trends
- **Assertion Results** - Validation success/failure

---

## How to Use

### Step 1: Open JMeter
```bash
jmeter -t workflow_load_test.jmx
```

### Step 2: Configure Test Parameters
Go to **Test Plan** → **User Defined Variables** and adjust:

| Variable | Default | Description |
|----------|---------|-------------|
| `BASE_URL` | `http://localhost:3000` | Your API server URL |
| `NUM_RECORDS` | `100` | Total records to create |
| `NUM_USERS` | `10` | Total concurrent users |
| `RAMP_UP_TIME` | `60` | Time to reach full load (seconds) |

### Step 3: Modify Thread Group Settings

Click on each Thread Group to customize:
- **Number of Threads**: How many users of each type
- **Ramp-up Period**: How quickly to start threads
- **Loop Count**: How many iterations

**Example Configuration:**
```
Record Creation: 10 users, 60s ramp-up, 1 loop
Stage 2: 5 users, 70s ramp-up, 1 loop
Stage 3: 5 users, 80s ramp-up, 1 loop
Stage 4: 5 users, 90s ramp-up, 1 loop
```

### Step 4: Run the Test
- Click **Start** (green play button)
- Or: `jmeter -n -t workflow_load_test.jmx -l results.jtl`

### Step 5: Analyze Results
Results are shown in real-time in:
- Summary Report (aggregate stats)
- View Results Table (individual requests)
- Response Time Graph (visual trends)

---

## Request Examples

### 1. Create Record Request
```json
{
  "userId": "user_creator_1",
  "source": "loadtest",
  "recordName": "Record_1",
  "createdBy": "user_creator_1",
  "timestamp": 1699564800000
}
```

**Expected Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "recordID": "REC001",
  "status": "created",
  "timestamp": 1699564800000
}
```

### 2. Change Workflow Status (Stage 2)
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "recordID": "REC001",
  "stage": 2,
  "actionButton": 1,
  "userId": "user_reviewer_1",
  "source": "loadtest",
  "reviewedBy": "user_reviewer_1",
  "comments": "Stage 2 review - Record 1",
  "timestamp": 1699564802000
}
```

### 3. Change Workflow Status (Stage 3)
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "recordID": "REC001",
  "stage": 3,
  "actionButton": 2,
  "userId": "user_approver_1",
  "source": "loadtest",
  "approvedBy": "user_approver_1",
  "approvalNotes": "Stage 3 approval - Record 1",
  "timestamp": 1699564805000
}
```

### 4. Change Workflow Status (Stage 4 - Completion)
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "recordID": "REC001",
  "stage": 4,
  "actionButton": 2,
  "userId": "user_finalizer_1",
  "source": "loadtest",
  "finalizedBy": "user_finalizer_1",
  "completionNotes": "Stage 4 completion - Record 1",
  "status": "COMPLETED",
  "timestamp": 1699564809000
}
```

---

## Customization Guide

### Change Base URL
1. Go to **Test Plan** → **User Defined Variables**
2. Find `BASE_URL` variable
3. Change to your server: `http://your-server.com:8080`

### Add More Stages
1. Right-click **Test Plan** → **Add** → **Thread Groups** → **Thread Group**
2. Name it: `Stage 5 Transition Thread Group`
3. Set ramp-up time higher than previous stage
4. Add **Constant Timer** with appropriate delay
5. Add HTTP Sampler pointing to `/api/chaneworkflowstatus`
6. Add JSR223 PreProcessor to build request body with new stage number

### Modify Additional Data per Stage
Edit the JSR223 PreProcessor in each request:

```groovy
def requestBody = """{
  "_id": "${recordId}",
  "recordID": "${recordNum_value}",
  "stage": 2,
  "actionButton": 1,
  "customField": "custom_value",
  "userId": "user_reviewer_${vars.get('__threadNum')}",
  "timestamp": "${System.currentTimeMillis()}"
}"""
```

### Export Results
1. Go to **Summary Report** → right-click
2. **Save Table Data** → Choose CSV format
3. Or configure in **View Results Table** → **Browse** to save

---

## Performance Metrics to Monitor

### Key Metrics
- **Throughput**: Requests per second (RPS)
- **Response Time**: Average, Min, Max (milliseconds)
- **Error Rate**: % of failed requests
- **P95/P99**: 95th and 99th percentile response times

### Expected Output (with 100 records):
```
Total Requests: 400 (100 creates + 100×3 status changes)
Success Rate: 100%
Average Response Time: 50-150ms
Throughput: 8-15 RPS
Duration: 2-3 minutes
```

---

## Troubleshooting

### Issue: "Connection Refused"
**Solution**: Check if API server is running at `BASE_URL`

### Issue: "Variable not found"
**Solution**: Ensure previous thread group has completed before next starts

### Issue: "Assertion Failures"
**Solution**: Verify API response format matches expected JSON structure

### Issue: "Out of Memory"
**Solution**: Reduce `NUM_RECORDS` or use **distributed testing**

---

## Advanced Features

### Enable Remote Testing
For distributed load across multiple machines:

```bash
# Start slave JMeter
jmeter -s -j jmeter-slave.log

# On master, add Remote Servers
Run → Remote Start All
```

### Save Results in CSV
```bash
jmeter -n -t workflow_load_test.jmx -l results.jtl -j jmeter.log
```

Then view in Excel or analytics tool.

### Run with CLI
```bash
jmeter -n \
  -t workflow_load_test.jmx \
  -l results.jtl \
  -Jhost=localhost \
  -Jport=3000 \
  -Jthreads=50
```

---

## Expected Load Pattern

```
Timeline:
T=0s    ├─ Record Creation starts (5 users)
T=0-30s ├─ Creating 100 records (~3-4 records/sec)
T=32s   ├─ Stage 2 starts (3 users, wait for records)
T=32-70s├─ Moving to Stage 2 (~1.5 records/sec)
T=75s   ├─ Stage 3 starts (3 users)
T=75-115s├─ Moving to Stage 3 (~1.5 records/sec)
T=120s  ├─ Stage 4 starts (3 users)
T=120-160s├─ Moving to Stage 4 (completion)
T=165s  └─ Test complete
```

---

## Support & Customization

For modifications specific to your API:
1. Identify any additional fields required
2. Update JSR223 PreProcessor request bodies
3. Update Response assertions
4. Test with small numbers first (10-20 records)
5. Scale up once validated

Good luck with your load testing! 🚀
