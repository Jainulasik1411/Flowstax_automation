const fs = require('fs');
const path = require('path');

// All test files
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

console.log('🔍 Checking all test files for missing code...\n');

let problematicFiles = [];
let okFiles = 0;

testFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  const content = fs.readFileSync(fullPath, 'utf8');
  const lines = content.split('\n').length;
  
  // Check if file is suspiciously short (less than 50 lines means code is probably missing)
  if (lines < 50) {
    console.log(`❌ PROBLEM: ${path.basename(file)} - Only ${lines} lines (code likely missing)`);
    problematicFiles.push({ file: path.basename(file), lines });
  } else {
    console.log(`✅ OK: ${path.basename(file)} - ${lines} lines`);
    okFiles++;
  }
});

console.log(`\n📊 Summary:`);
console.log(`   ✅ OK: ${okFiles} files`);
console.log(`   ❌ Problems: ${problematicFiles.length} files`);

if (problematicFiles.length > 0) {
  console.log(`\n⚠️  Files with missing code:`);
  problematicFiles.forEach(f => {
    console.log(`   - ${f.file} (${f.lines} lines)`);
  });
}
