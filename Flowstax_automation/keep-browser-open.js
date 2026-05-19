const fs = require('fs');
const path = require('path');

// Files to process
const testFiles = [
  'Codes/tests/KYC-Verification-Service/Kycverification-Flow1.spec.js',
  'Codes/tests/KYC-Verification-Service/Kycverification-Flow2.spec.js',
  'Codes/tests/KYC-Verification-Service/Kycverification-Flow3.spec.js',
  'Codes/tests/KYC-Verification-Service/Kycverification-Flow4.spec.js',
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
  'Codes/tests/Nonpo/Nonpo-flow1.spec.js',
  'Codes/tests/Nonpo/Nonpoflow2.spec.js'
];

function removeBrowserClose(filepath) {
  const fullPath = path.join(__dirname, filepath);
  const content = fs.readFileSync(fullPath, 'utf8');
  
  // Remove the browser close lines
  const updated = content
    .replace(/try \{\s*await base\.page\.close\(\);\s*\} catch \(e\) \{\}/g, '// Browser kept open for inspection')
    .replace(/await base\.browserClose\(\);/g, '// Browser kept open for inspection');
  
  if (content !== updated) {
    fs.writeFileSync(fullPath, updated, 'utf8');
    console.log(`  ✓ Browser stays open: ${path.basename(filepath)}`);
    return true;
  }
  
  console.log(`  - No change needed: ${path.basename(filepath)}`);
  return false;
}

let updated = 0;
testFiles.forEach(file => {
  if (removeBrowserClose(file)) updated++;
});

console.log(`\n✅ Updated ${updated} out of ${testFiles.length} files - Browser will stay open!`);
