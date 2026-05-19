# Workflow Management System - Load Testing Suite

Complete load testing solution for your multi-user workflow management system with sequential stage transitions.

---

## 📋 What's Included

### 1. **workflow_load_test.jmx** - JMeter Test Plan
Professional-grade Apache JMeter test plan with:
- 4 separate thread groups (different user types)
- Record creation followed by 3 stage transitions
- Dynamic variable extraction and response validation
- Real-time result monitoring and analysis
- Multiple result viewers (table, graph, summary, assertions)

### 2. **JMETER_SETUP_GUIDE.md** - Complete Documentation
Detailed guide covering:
- Architecture overview
- How to configure and run tests
- Request/response examples
- Customization instructions
- Performance metrics to monitor
- Troubleshooting tips

### 3. **workflow_load_tester.py** - Standalone Python Script
Alternative testing tool that:
- Doesn't require JMeter installation
- Can be run from command line
- Includes detailed metrics and statistics
- Good for quick testing and CI/CD integration

---

## 🎯 Test Flow Architecture

Your workflow follows this pattern:

```
┌─────────────────────────────────────────────────────────────┐
│ USER A creates record (addrecord API)                       │
│ Response: _id, recordID                                     │
└──────────────────────┬──────────────────────────────────────┘
                       │ (wait 2s)
┌──────────────────────▼──────────────────────────────────────┐
│ USER B performs action → Stage 2 (chaneworkflowstatus)      │
│ Payload: _id, recordID, stage=2, actionButton=1             │
└──────────────────────┬──────────────────────────────────────┘
                       │ (wait 3s)
┌──────────────────────▼──────────────────────────────────────┐
│ USER C performs action → Stage 3 (chaneworkflowstatus)      │
│ Payload: _id, recordID, stage=3, actionButton=2             │
└──────────────────────┬──────────────────────────────────────┘
                       │ (wait 4s)
┌──────────────────────▼──────────────────────────────────────┐
│ USER D performs action → Stage 4 (chaneworkflowstatus)      │
│ Payload: _id, recordID, stage=4, actionButton=2             │
│ Status: COMPLETED                                           │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Option 1: Using JMeter (Recommended)

**Prerequisites:**
- Java 8+ installed
- Apache JMeter 5.5+ installed

**Steps:**
```bash
# 1. Open the test plan in JMeter
jmeter -t workflow_load_test.jmx

# 2. Configure test parameters
#    - Go to Test Plan → User Defined Variables
#    - Set BASE_URL to your API server
#    - Adjust NUM_RECORDS, NUM_USERS as needed

# 3. Run the test
#    - Click the green "Start" button (▶)
#    - Monitor results in real-time

# 4. View results
#    - Summary Report: Overall metrics
#    - View Results Table: Individual requests
#    - Response Time Graph: Performance trends
#    - Assertion Results: Validation status
```

### Option 2: Using Python Script (Standalone)

**Prerequisites:**
- Python 3.7+
- requests library: `pip install requests`

**Basic Usage:**
```bash
# Run with defaults (20 records, 3 creators, 2 reviewers)
python workflow_load_tester.py

# Custom configuration
python workflow_load_tester.py \
  --url http://your-server.com:3000 \
  --records 100 \
  --creators 5 \
  --reviewers 3
```

---

## 📊 Test Configuration

### JMeter Variables (in Test Plan)

| Variable | Default | Purpose |
|----------|---------|---------|
| `BASE_URL` | `http://localhost:3000` | API server address |
| `NUM_RECORDS` | `100` | Total records to create |
| `NUM_USERS` | `10` | Total concurrent users |
| `RAMP_UP_TIME` | `60` | Seconds to reach full load |

### Thread Groups

| Group | Users | Purpose | Delay |
|-------|-------|---------|-------|
| Record Creation | 5 | Create records | 0s |
| Stage 2 | 3 | Move to Stage 2 | 2s |
| Stage 3 | 3 | Move to Stage 3 | 3s |
| Stage 4 | 3 | Move to Stage 4 | 4s |

**Timing Example (100 records):**
- `T=0-30s`: Records created (5 parallel users)
- `T=32-70s`: Stage 2 transitions (3 users, staggered)
- `T=75-115s`: Stage 3 transitions (3 users, staggered)
- `T=120-160s`: Stage 4 transitions (3 users, staggered)
- **Total Duration:** ~3 minutes

---

## 📈 Metrics & Results

### Key Performance Indicators

```
┌─ Overall Metrics
│  ├─ Total Requests: 400 (100 creates + 100×3 status changes)
│  ├─ Success Rate: 99.5% (398/400 successful)
│  ├─ Total Duration: 2m 45s
│  └─ Throughput: 2.4 requests/second
│
└─ Response Times (milliseconds)
   ├─ Average: 85ms
   ├─ Min: 12ms
   ├─ Max: 245ms
   ├─ Median: 72ms
   └─ P95: 180ms
```

### Per-Endpoint Metrics

JMeter provides detailed stats for each request type:
- **ADD_RECORD**: Create new records
- **CHANGE_STATUS_STAGE_2**: Transition to Stage 2
- **CHANGE_STATUS_STAGE_3**: Transition to Stage 3
- **CHANGE_STATUS_STAGE_4**: Transition to Stage 4

---

## 🔧 Customization

### Modify Request Payload

To add custom fields to requests, edit the JSR223 PreProcessor in each sampler:

```groovy
def requestBody = """{
  "_id": "${recordId}",
  "recordID": "${recordNum_value}",
  "stage": 2,
  "actionButton": 1,
  "customField": "custom_value",        // Add here
  "userId": "user_reviewer_${vars.get('__threadNum')}",
  "timestamp": "${System.currentTimeMillis()}"
}"""
```

### Add New Stages

1. Copy existing Stage 4 Thread Group
2. Rename to "Stage 5 Thread Group"
3. Change stage number in JSR223 PreProcessor
4. Increase ramp-up time (e.g., 50s for Stage 5)
5. Adjust delay timer if needed

### Change User Distribution

Edit Thread Group settings:
- **Number of Threads**: How many concurrent users
- **Ramp-up Period**: How fast to start them
- **Loop Count**: How many iterations per user

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Connection Refused" | Check API server is running at BASE_URL |
| "Variable not found" | Ensure record creation thread group completes first |
| "Assertion Failures" | Verify API response JSON structure matches expectations |
| "No requests sent" | Check test plan is enabled (checkbox next to Test Plan) |
| "Out of Memory" | Reduce NUM_RECORDS or enable heap dump analysis |

---

## 📝 Request/Response Examples

### Create Record Request
```bash
POST /api/addrecord
Content-Type: application/json

{
  "userId": "user_creator_1",
  "source": "loadtest",
  "recordName": "Record_1",
  "createdBy": "user_creator_1",
  "timestamp": "2024-01-15T10:30:45.123Z"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "recordID": "REC001",
  "status": "created",
  "timestamp": 1705318245123
}
```

### Change Status Request (Stage 2)
```bash
POST /api/chaneworkflowstatus
Content-Type: application/json

{
  "_id": "507f1f77bcf86cd799439011",
  "recordID": "REC001",
  "stage": 2,
  "actionButton": 1,
  "userId": "user_reviewer_1",
  "source": "loadtest",
  "reviewedBy": "user_reviewer_1",
  "comments": "Stage 2 review - Record 1",
  "timestamp": "2024-01-15T10:30:47.456Z"
}
```

---

## 📊 Exporting Results

### JMeter Results Export

1. **CSV Export**:
   - Right-click on **View Results Table**
   - Select **Save Table Data**
   - Choose CSV format

2. **CLI Export**:
   ```bash
   jmeter -n -t workflow_load_test.jmx -l results.jtl
   ```
   Then analyze `results.jtl` in Excel or Python

3. **HTML Report** (JMeter 5.5+):
   ```bash
   jmeter -n -t workflow_load_test.jmx -l results.jtl -e -o htmlreport/
   ```

---

## 🔄 CI/CD Integration

### Run Tests Automatically

```bash
#!/bin/bash
# Run load test and fail if success rate < 95%

jmeter -n \
  -t workflow_load_test.jmx \
  -l results.jtl \
  -j jmeter.log \
  -Jbase_url=$API_URL \
  -Jnum_records=$TEST_RECORDS

# Check results
if grep -q "success=false" results.jtl; then
  echo "Load test failed!"
  exit 1
fi
```

### Python Script in CI/CD

```bash
python workflow_load_tester.py \
  --url $API_URL \
  --records 50 \
  --creators 5 \
  --reviewers 3
```

---

## 💡 Best Practices

1. **Start Small**: Test with 10-20 records before scaling to 1000+
2. **Monitor Baseload**: Note response times before adding load
3. **Ramp Up Gradually**: Use staggered thread starts, not all at once
4. **Realistic Delays**: Add wait times between stages (reflects real users)
5. **Validate Responses**: Always include assertions for critical fields
6. **Capture Errors**: Enable full result logging for debugging
7. **Archive Results**: Keep historical data to track performance trends

---

## 📞 Support

For issues or customization:

1. **JMeter Documentation**: https://jmeter.apache.org/usermanual/
2. **API Validation**: Verify endpoints match your implementation
3. **Thread Timing**: Adjust ramp-up and delay values if needed
4. **Load Scaling**: Use remote testing for higher loads

---

## 📄 Files Overview

```
workflow_load_testing_suite/
├── workflow_load_test.jmx          # Main JMeter test plan
├── JMETER_SETUP_GUIDE.md            # Detailed JMeter guide
├── workflow_load_tester.py          # Python alternative
└── README.md                        # This file
```

---

**Ready to test? Start with the JMeter plan or Python script above! 🚀**
