// scripts/copy-build.js
// Cross-platform script to copy React build to Express public folder
// Works on Windows, macOS, and Linux

const fs = require('fs');
const path = require('path');

// Define paths relative to project root
const src = path.join(__dirname, '..', 'client', 'build');
const dest = path.join(__dirname, '..', 'server', 'public');

console.log('📦 Preparing build for deployment...');

// Step 1: Remove existing server/public if it exists
if (fs.existsSync(dest)) {
  try {
    fs.rmSync(dest, { recursive: true, force: true });
    console.log('🗑️  Cleared old server/public folder');
  } catch (err) {
    console.error('❌ Error removing server/public:', err.message);
    process.exit(1);
  }
}

// Step 2: Verify client/build exists
if (!fs.existsSync(src)) {
  console.error('❌ Error: client/build folder not found!');
  console.error('💡 Run "npm run build:client" first');
  process.exit(1);
}

// Step 3: Copy client/build → server/public
try {
  fs.cpSync(src, dest, { recursive: true });
  console.log('✅ Copied client/build → server/public');
  console.log('🚀 Build ready for Azure deployment');
} catch (err) {
  console.error('❌ Error copying build:', err.message);
  process.exit(1);
}