# Load Testing - Quick Start Guide

## 30-Second Setup

### JMeter
```bash
jmeter -t workflow_load_test.jmx
# Click green "Start" button
```

### Python
```bash
pip install requests
python workflow_load_tester.py --records 50 --creators 5 --reviewers 3
```

---

## Test Configuration Cheat Sheet

### JMeter Variables to Edit
File: `Test Plan` → `User Defined Variables`

```
BASE_URL = http://localhost:3000
NUM_RECORDS = 100
NUM_USERS = 10
RAMP_UP_TIME = 60
```

### Python Command Line
```bash
python workflow_load_tester.py \
  --url http://your-api.com:3000 \
  --records 100 \
  --creators 5 \
  --reviewers 3
```

---

## What Gets Created During Test

### Records Created: 1
- **API**: `POST /api/addrecord`
- **Users**: 5 parallel (user_creator_1 to user_creator_5)
- **Per Record**: 100 records total

### Stage Transitions: 3
- **API**: `POST /api/chaneworkflowstatus` (same for all)
- **Stage 2**: 3 users (action button = 1)
- **Stage 3**: 3 users (action button = 2)
- **Stage 4**: 3 users (action button = 2, final stage)

**Total API Calls**: 100 creates + 300 status changes = **400 requests**

---

## Expected Results (100 records)

| Metric | Value |
|--------|-------|
| Total Requests | 400 |
| Duration | 2-3 minutes |
| Throughput | 2-5 req/sec |
| Avg Response Time | 50-150ms |
| Success Rate | 95-100% |

---

## User IDs Used

### Record Creation
- `user_creator_1`, `user_creator_2`, etc.

### Stage 2
- `user_reviewer_2_1`, `user_reviewer_2_2`, etc.

### Stage 3
- `user_reviewer_3_1`, `user_reviewer_3_2`, etc.

### Stage 4
- `user_reviewer_4_1`, `user_reviewer_4_2`, etc.

---

## Payload Structure

### ADD_RECORD
```json
{
  "userId": "user_creator_1",
  "source": "loadtest",
  "recordName": "Record_1",
  "createdBy": "user_creator_1",
  "timestamp": "ISO_TIMESTAMP"
}
```

### CHANGE_STATUS
```json
{
  "_id": "EXTRACTED_FROM_CREATE",
  "recordID": "EXTRACTED_FROM_CREATE",
  "stage": 2,
  "actionButton": 1,
  "userId": "user_reviewer_2_1",
  "source": "loadtest",
  "comments": "Stage X review",
  "timestamp": "ISO_TIMESTAMP"
}
```

---

## Result Views in JMeter

After test completes, check:

1. **Summary Report** - Overall pass/fail stats
2. **View Results Table** - Every single request detail
3. **Response Time Graph** - Visual trends over time
4. **Assertion Results** - Which responses passed validation

---

## Common Issues

| Issue | Fix |
|-------|-----|
| Connection refused | Start your API server first |
| No records created | Check BASE_URL is correct |
| Status changes fail | Records may not exist yet (increase delay in thread group) |
| Too slow | Reduce NUM_RECORDS and test with 10-20 |
| Out of memory | Reduce number of users or records |

---

## Key JMeter Menu Items

- **Test Plan** → **User Defined Variables** = Edit BASE_URL, NUM_RECORDS
- **Thread Groups** → Edit number of threads, ramp-up time
- **Constant Timer** → Edit wait times between API calls
- **Run** → Start test
- **Run** → Stop = Stop test

---

## Save Results

```bash
# JMeter GUI
# Results auto-save, also export from Summary Report

# Command line
jmeter -n -t workflow_load_test.jmx -l results.jtl
```

---

## Scale Up When Ready

### Small Test
- Records: 20
- Creators: 2
- Reviewers: 2
- Expected time: 30-45 seconds

### Medium Test
- Records: 100
- Creators: 5
- Reviewers: 3
- Expected time: 2-3 minutes

### Large Test
- Records: 1000
- Creators: 10
- Reviewers: 5
- Expected time: 15-20 minutes

---

## Monitor During Test

JMeter shows real-time:
- Requests sent (green/red = pass/fail)
- Response times
- Current throughput
- Threads active

**Green bar** = Request succeeded
**Red bar** = Request failed

---

## Questions?

1. Check **JMETER_SETUP_GUIDE.md** for detailed docs
2. Verify API endpoints: `/api/addrecord` and `/api/chaneworkflowstatus`
3. Check response format includes `_id` and `recordID`
4. Ensure users have permission to create records

---

**Next Step**: Open JMeter and load `workflow_load_test.jmx` 🚀
