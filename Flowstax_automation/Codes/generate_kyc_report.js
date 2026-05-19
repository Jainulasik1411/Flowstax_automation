const fs = require('fs');
const path = require('path');

function generateKYCReport(flowName, status, startTime, endTime, testSteps = [], errorDetails = null, recordId = null) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const duration = ((endTime - startTime) / 1000).toFixed(2);
  
  // Default steps if none provided
  const defaultSteps = [
    { title: 'Maker Login', desc: 'Login as Maker and create new KYC request with all required documents' },
    { title: 'Send to Checker', desc: 'Submit the KYC request for checker review' },
    { title: 'Checker Review', desc: 'Checker validates and forwards to KYC Officer' },
    { title: 'KYC Officer Resolution', desc: 'KYC Officer reviews and resolves the request' }
  ];
  
  const steps = testSteps.length > 0 ? testSteps : defaultSteps;
  
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KYC ${flowName} Test Report</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            min-height: 100vh;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            overflow: hidden;
        }
        
        .header {
            background: ${status === 'PASSED' ? 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' : 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)'};
            color: white;
            padding: 30px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 36px;
            margin-bottom: 10px;
        }
        
        .status-badge {
            display: inline-block;
            padding: 10px 25px;
            border-radius: 25px;
            font-size: 18px;
            font-weight: bold;
            background: rgba(255,255,255,0.2);
            margin-top: 15px;
        }
        
        .record-id-banner {
            background: rgba(255,255,255,0.15);
            padding: 15px;
            margin-top: 20px;
            border-radius: 8px;
            font-size: 24px;
            font-weight: 600;
            letter-spacing: 1px;
        }
        
        .metadata {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            padding: 30px;
            background: #f8f9fa;
        }
        
        .metadata-item {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .metadata-item label {
            display: block;
            font-size: 12px;
            color: #6c757d;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 8px;
        }
        
        .metadata-item value {
            display: block;
            font-size: 18px;
            font-weight: 600;
            color: #212529;
        }
        
        .metadata-item.highlight {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .metadata-item.highlight label {
            color: rgba(255,255,255,0.8);
        }
        
        .metadata-item.highlight value {
            color: white;
            font-size: 22px;
        }
        
        .content {
            padding: 30px;
        }
        
        .section {
            margin-bottom: 30px;
        }
        
        .section h2 {
            font-size: 24px;
            color: #212529;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #e9ecef;
        }
        
        .error-box {
            background: #fff3cd;
            border-left: 4px solid #ffc107;
            padding: 20px;
            border-radius: 4px;
            margin: 20px 0;
        }
        
        .error-box h3 {
            color: #856404;
            margin-bottom: 10px;
        }
        
        .error-box pre {
            background: white;
            padding: 15px;
            border-radius: 4px;
            overflow-x: auto;
            font-family: 'Courier New', monospace;
            font-size: 14px;
        }
        
        .workflow-steps {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
        }
        
        .step {
            display: flex;
            align-items: flex-start;
            padding: 15px;
            margin-bottom: 10px;
            background: white;
            border-radius: 6px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        
        .step-number {
            min-width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #667eea;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            margin-right: 15px;
            flex-shrink: 0;
        }
        
        .step-content {
            flex: 1;
        }
        
        .step-title {
            font-weight: 600;
            margin-bottom: 5px;
            color: #212529;
        }
        
        .step-desc {
            font-size: 14px;
            color: #6c757d;
            line-height: 1.5;
        }
        
        .step-status {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 600;
            margin-left: 10px;
        }
        
        .step-status.passed {
            background: #d4edda;
            color: #155724;
        }
        
        .step-status.failed {
            background: #f8d7da;
            color: #721c24;
        }
        
        .footer {
            background: #212529;
            color: white;
            text-align: center;
            padding: 20px;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🔒 KYC ${flowName} Test Report</h1>
            <div class="status-badge">${status}</div>
            ${recordId ? `<div class="record-id-banner">📋 Record ID: ${recordId}</div>` : ''}
        </div>
        
        <div class="metadata">
            ${recordId ? `
            <div class="metadata-item highlight">
                <label>Record ID</label>
                <value>${recordId}</value>
            </div>
            ` : ''}
            <div class="metadata-item">
                <label>Flow Name</label>
                <value>KYC ${flowName}</value>
            </div>
            <div class="metadata-item">
                <label>Status</label>
                <value style="color: ${status === 'PASSED' ? '#28a745' : '#dc3545'}">${status}</value>
            </div>
            <div class="metadata-item">
                <label>Start Time</label>
                <value>${new Date(startTime).toLocaleString()}</value>
            </div>
            <div class="metadata-item">
                <label>End Time</label>
                <value>${new Date(endTime).toLocaleString()}</value>
            </div>
            <div class="metadata-item">
                <label>Duration</label>
                <value>${duration}s</value>
            </div>
            <div class="metadata-item">
                <label>Test Steps</label>
                <value>${steps.length}</value>
            </div>
        </div>
        
        <div class="content">
            <div class="section">
                <h2>📋 Test Execution Steps</h2>
                <div class="workflow-steps">
                    ${steps.map((step, index) => `
                    <div class="step">
                        <div class="step-number">${index + 1}</div>
                        <div class="step-content">
                            <div class="step-title">
                                ${step.title}
                                ${step.status ? `<span class="step-status ${step.status.toLowerCase()}">${step.status}</span>` : ''}
                            </div>
                            <div class="step-desc">${step.desc}</div>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
            
            ${errorDetails ? `
            <div class="section">
                <h2>❌ Error Details</h2>
                <div class="error-box">
                    <h3>Error Message</h3>
                    <pre>${errorDetails}</pre>
                </div>
            </div>
            ` : ''}
        </div>
        
        <div class="footer">
            <p>Flowstax Automation Framework © ${new Date().getFullYear()} | Generated: ${new Date().toLocaleString()}</p>
        </div>
    </div>
</body>
</html>`;

  const reportDir = path.join(__dirname, '..', 'reports');
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }

  const reportPath = path.join(reportDir, `${flowName}_Report_${timestamp}.html`);
  fs.writeFileSync(reportPath, html);
  
  console.log(`\n✅ Report generated: ${reportPath}\n`);
  if (recordId) {
    console.log(`📋 Record ID: ${recordId}\n`);
  }
  return reportPath;
}

module.exports = { generateKYCReport };
