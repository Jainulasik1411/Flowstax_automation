/**
 * ============================================================
 *  PARALLEL RUNNER — Flowstax Automation
 * ============================================================
 *  Runs two modules at the SAME TIME in separate browsers:
 *    1. CentralOps     → duplicatephonenum-flow1.spec.js
 *    2. KYC-Verification → Kycverification-Flow1.spec.js
 *
 *  ✅ Safe: different accounts, different queues, no conflicts
 *  ✅ To DISABLE parallel: just run each spec file individually
 *  ✅ To ADD more: push more entries to TESTS array below
 * ============================================================
 */

const { spawn } = require('child_process');
const path = require('path');

// ──────────────────────────────────────────────
//  CONFIGURE YOUR PARALLEL TESTS HERE
// ──────────────────────────────────────────────
const TESTS = [
  {
    name: '🏦 CentralOps — DuplicatePhone Flow1',
    file: path.join(__dirname, 'Codes', 'tests', 'CentralOps', 'duplicatephonenum-flow1.spec.js'),
  },
  {
    name: '🔒 KYC-Verification — Flow1',
    file: path.join(__dirname, 'Codes', 'tests', 'KYC-Verification-Service', 'Kycverification-Flow1.spec.js'),
  },
];
// ──────────────────────────────────────────────

const startTime = Date.now();

console.log('\n╔══════════════════════════════════════════════════╗');
console.log('║         FLOWSTAX PARALLEL TEST RUNNER           ║');
console.log('╚══════════════════════════════════════════════════╝');
console.log(`\n🚀 Starting ${TESTS.length} tests IN PARALLEL at ${new Date().toLocaleTimeString()}\n`);
TESTS.forEach((t, i) => console.log(`   [${i + 1}] ${t.name}`));
console.log('\n──────────────────────────────────────────────────\n');

// Track results
const results = TESTS.map(t => ({ name: t.name, status: 'RUNNING', duration: null }));

// Color codes for terminal output
const COLORS = ['\x1b[36m', '\x1b[33m', '\x1b[35m', '\x1b[34m'];
const RESET = '\x1b[0m';
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';

// Launch all tests in parallel
const promises = TESTS.map((test, index) => {
  return new Promise((resolve) => {
    const color = COLORS[index % COLORS.length];
    const prefix = `${color}[${test.name}]${RESET}`;
    const testStart = Date.now();

    console.log(`${prefix} ▶ Launching now...`);

    const proc = spawn('node', [test.file], {
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env },
    });

    // Stream STDOUT with color prefix
    proc.stdout.on('data', (data) => {
      const lines = data.toString().split('\n').filter(l => l.trim());
      lines.forEach(line => console.log(`${prefix} ${line}`));
    });

    // Stream STDERR with color prefix
    proc.stderr.on('data', (data) => {
      const lines = data.toString().split('\n').filter(l => l.trim());
      lines.forEach(line => console.log(`${prefix} ${RED}⚠ ${line}${RESET}`));
    });

    proc.on('close', (code) => {
      const duration = ((Date.now() - testStart) / 1000).toFixed(1);
      results[index].duration = duration;

      if (code === 0) {
        results[index].status = 'PASSED';
        console.log(`\n${prefix} ${GREEN}✅ PASSED${RESET} in ${duration}s\n`);
      } else {
        results[index].status = 'FAILED';
        console.log(`\n${prefix} ${RED}❌ FAILED${RESET} (exit code ${code}) in ${duration}s\n`);
      }
      resolve();
    });

    proc.on('error', (err) => {
      results[index].status = 'ERROR';
      results[index].duration = ((Date.now() - testStart) / 1000).toFixed(1);
      console.log(`\n${prefix} ${RED}💥 ERROR: ${err.message}${RESET}\n`);
      resolve();
    });
  });
});

// Wait for ALL tests to finish
Promise.all(promises).then(() => {
  const totalDuration = ((Date.now() - startTime) / 1000).toFixed(1);
  const passed = results.filter(r => r.status === 'PASSED').length;
  const failed = results.filter(r => r.status !== 'PASSED').length;

  console.log('\n╔══════════════════════════════════════════════════╗');
  console.log('║              PARALLEL RUN SUMMARY               ║');
  console.log('╚══════════════════════════════════════════════════╝\n');

  results.forEach((r, i) => {
    const icon = r.status === 'PASSED' ? `${GREEN}✅` : `${RED}❌`;
    console.log(`  ${icon} [${i + 1}] ${r.name}${RESET}`);
    console.log(`       Status: ${r.status} | Duration: ${r.duration}s\n`);
  });

  console.log('──────────────────────────────────────────────────');
  console.log(`  Total Tests  : ${TESTS.length}`);
  console.log(`  ${GREEN}Passed${RESET}       : ${passed}`);
  console.log(`  ${RED}Failed${RESET}       : ${failed}`);
  console.log(`  Total Time   : ${totalDuration}s`);
  console.log('──────────────────────────────────────────────────\n');

  if (passed === TESTS.length) {
    console.log(`${GREEN}🎉 ALL TESTS PASSED!${RESET}\n`);
  } else {
    console.log(`${RED}⚠  SOME TESTS FAILED — check logs above${RESET}\n`);
  }
});
