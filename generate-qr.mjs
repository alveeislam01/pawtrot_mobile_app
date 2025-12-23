import QRCode from 'qrcode';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Get local IP address
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// Generate Expo connection URL
const ip = getLocalIP();
// Check which port Expo is using
let port = 8081;
try {
  const { execSync } = require('child_process');
  const port8081 = execSync('lsof -ti:8081 2>/dev/null || echo ""', { encoding: 'utf8' }).trim();
  if (!port8081) {
    port = 8082;
  }
} catch (e) {
  // Default to 8081 if check fails
  port = 8081;
}
const expoUrl = `exp://${ip}:${port}`;

console.log('📱 Expo Connection URL:', expoUrl);
console.log('🔗 Generating QR Code...\n');

// Generate QR code as ASCII art in terminal
QRCode.toString(expoUrl, { type: 'terminal', small: true }, (err, qr) => {
  if (err) {
    console.error('Error generating QR code:', err);
    return;
  }
  console.log(qr);
  console.log('\n📱 Scan this QR code with Expo Go app on your phone!');
  console.log(`\nOr manually enter: ${expoUrl}`);
});

// Also save as PNG file
QRCode.toFile(path.join(__dirname, 'expo-qr-code.png'), expoUrl, {
  width: 300,
  margin: 2,
  color: {
    dark: '#000000',
    light: '#FFFFFF'
  }
}, (err) => {
  if (err) {
    console.error('Error saving QR code image:', err);
  } else {
    console.log('\n✅ QR code saved as: expo-qr-code.png');
  }
});

