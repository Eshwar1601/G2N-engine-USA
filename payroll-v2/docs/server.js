// ═══════════════════════════════════════════════════════════════
// SERVER.JS - Main entry point (starts both services)
// ═══════════════════════════════════════════════════════════════

const PAYROLL_PORT = process.env.PAYROLL_PORT || 5000;
const JURISDICTION_PORT = process.env.JURISDICTION_PORT || 3000;

// Start Jurisdiction Detector API
function startJurisdictionDetector() {
  try {
    const jurisdictionApp = require('./jurisdiction-detector/src/api/server');
    jurisdictionApp.listen(JURISDICTION_PORT, () => {
      console.log(`\n✓ Jurisdiction Detector running on http://localhost:${JURISDICTION_PORT}`);
      console.log(`  POST http://localhost:${JURISDICTION_PORT}/detect`);
      console.log(`  POST http://localhost:${JURISDICTION_PORT}/detect/batch\n`);
    });
  } catch (error) {
    console.error('Failed to start Jurisdiction Detector:', error.message);
  }
}

// Start Payroll App
function startPayrollApp() {
  try {
    const payrollApp = require('./src/api/server');
    payrollApp.listen(PAYROLL_PORT, () => {
      console.log(`✓ Payroll App running on http://localhost:${PAYROLL_PORT}`);
      console.log(`  Open browser: http://localhost:${PAYROLL_PORT}\n`);
    });
  } catch (error) {
    console.error('Failed to start Payroll App:', error.message);
  }
}

// Start both services
console.log('\n════════════════════════════════════════════════════');
console.log('  PAYROLL GROSS-TO-NET CALCULATOR');
console.log('  Starting services...');
console.log('════════════════════════════════════════════════════\n');

// Start jurisdiction detector first (required by payroll)
startJurisdictionDetector();

// Start payroll app
startPayrollApp();

// Handle graceful shutdown
process.on('SIGINT', function() {
  console.log('\n\nShutting down gracefully...');
  process.exit(0);
});

console.log('All services started. Press Ctrl+C to stop.\n');
