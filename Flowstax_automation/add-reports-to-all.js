const fs = require('fs');
const path = require('path');

// Files to process
const testFiles = [
  'Codes/tests/KYC-Verification-Service/Kycverification-Flow2.spec.js',
  'Codes/tests/KYC-Verification-Service/Kycverification-Flow3.spec.js',
  'Codes/tests/CentralOps/kycflow1.spec.js',
  'Codes/tests/CentralOps/kycflow2.spec.js',
  'Codes/tests/CentralOps/kycflow3.spec.js',
  'Codes/tests/CentralOps/kycflow4.spec.js',
  'Codes/tests/CentralOps/companykycflow1.spec.js',
  'Codes/tests/CentralOps/companykycflow2.spec.js',
  'Codes/tests/CentralOps/companykycflow3.spec.js',
  'Codes/tests/CentralOps/companykycflow4.spec.js',
  'Codes/tests/CentralOps/companykycflow5.spec.js',
  'Codes/tests/CentralOps/companykycflow6.spec.js',
  'Codes/tests/CentralOps/imBanking-Flow1.spec.js',
  'Codes/tests/CentralOps/imBanking-Flow2.spec.js',
  'Codes/tests/CentralOps/imBanking-Flow3.spec.js',
  'Codes/tests/CentralOps/duplicatephonenum-flow1.spec.js',
  'Codes/tests/CentralOps/duplicatephonenum-flow2.spec.js',
  'Codes/tests/KbzserviceOps/Account Resumption_Branch15-flow.spec.js',
  'Codes/tests/KbzserviceOps/Account-Close-flow.spec.js',
  'Codes/tests/KbzserviceOps/Account-Resumption-Branch-flow2.spec.js',
  'Codes/tests/KbzserviceOps/Phone-Change-Request-flow.spec.js',
  'Codes/tests/KbzserviceOps/Pin+Device_Branch-flow.spec.js',
  'Codes/tests/KbzserviceOps/Pinreset-flow-Branch11.spec.js',
  'Codes/tests/KbzserviceOps/Unfreeze_Branch-flow.spec.js',
  'Codes/tests/Nonpo/Nonpo-flow.spec.js',
  'Codes/tests/Nonpo/Nonpoflow2.spec.js'
];

function addReportGeneration(filepath) {
  const fullPath = path.join(__dirname, filepath);
  const content = fs.readFileSync(fullPath, 'utf8');
  
  // Skip if already has report generation
  if (content.includes('generateKYCReport')) {
    console.log(`  ✓ Already has reports: ${path.basename(filepath)}`);
    return false;
  }
  
  const filename = path.basename(filepath, '.spec.js');
  const flowId = filename.toLowerCase().replace(/[^a-z0-9]/g, '_');
  
  // Extract the main code between try { and } catch
  const tryMatch = content.match(/try\s*\{([\s\S]*?)\}\s*catch/);
  
  if (!tryMatch) {
    console.log(`  ✗ Could not parse: ${path.basename(filepath)}`);
    return false;
  }
  
  const mainCode = tryMatch[1];
  
  const newContent = `const BaseClass = require('../../BaseClass');
const { generateKYCReport } = require('../../generate_kyc_report');

process.on('unhandledRejection', err => {
  console.error('UNHANDLED_REJECTION:', err);
});

(async () => {
  const base = new BaseClass();
  const startTime = Date.now();
  let status = 'PASSED';
  let errorDetails = null;

  try {${mainCode}
    console.log('✅ ${filename} completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    try {
      await base.screenCapture('fatal_error_${flowId}');
    } catch (e) {}
  } finally {
    try {
      await base.page.close();
    } catch (e) {}
    
    // Generate HTML Report
    const endTime = Date.now();
    generateKYCReport('${filename}', status, startTime, endTime, [], errorDetails);
  }
})();
`;
  
  fs.writeFileSync(fullPath, newContent, 'utf8');
  console.log(`  ✓ Added reports: ${path.basename(filepath)}`);
  return true;
}

let updated = 0;
testFiles.forEach(file => {
  if (addReportGeneration(file)) updated++;
});

console.log(`\n✅ Updated ${updated} out of ${testFiles.length} files`);
