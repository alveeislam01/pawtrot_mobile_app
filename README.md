# Pawtrot - Pet Nutrition Mobile App

A React Native mobile app built with Expo. Scan the QR code to test on your phone!

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your phone (download from [App Store](https://apps.apple.com/app/expo-go/id982107779) or [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

3. **Scan the QR code:**
   - The QR code will appear in your terminal
   - Open the Expo Go app on your phone
   - Scan the QR code with:
     - **iOS**: Use the Camera app
     - **Android**: Use the Expo Go app's built-in scanner

## 📱 Running on Your Phone

### Method 1: QR Code (Easiest)

1. Run `npm start` or `npx expo start`
2. A QR code will appear in your terminal
3. Open Expo Go on your phone
4. Scan the QR code
5. The app will load on your phone!

### Method 2: Development Build

```bash
# For Android
npm run android

# For iOS (Mac only)
npm run ios

# For Web
npm run web
```

## 🛠️ Available Scripts

- `npm start` - Start Expo development server with QR code
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator (Mac only)
- `npm run web` - Run in web browser

## 📁 Project Structure

```
pawtrot/
├── App.tsx              # Main app component
├── app.json             # Expo configuration
├── babel.config.js      # Babel configuration
├── components/          # React Native components
│   ├── Navbar.tsx
│   ├── Home.tsx
│   ├── Hero.tsx
│   ├── ProductList.tsx
│   ├── Cart.tsx
│   └── ...
├── constants.ts         # App constants
├── types.ts             # TypeScript types
└── package.json
```

## 🎨 Features

- ✅ Product catalog with variants
- ✅ Shopping cart
- ✅ Checkout flow
- ✅ Navigation menu
- ✅ Responsive design
- ✅ Native mobile experience

## 🔧 Configuration

- **App Name:** Pawtrot
- **Package:** com.pawtrot.app
- **Platform:** iOS & Android

## 📦 Technologies Used

- React Native
- Expo
- TypeScript
- React Navigation
- Expo Vector Icons

## 🐛 Troubleshooting

### QR Code Not Working?

1. **Make sure your phone and computer are on the same WiFi network**
2. **Check firewall settings** - Expo needs to communicate over your network
3. **Try tunnel mode:**
   ```bash
   npx expo start --tunnel
   ```

### App Won't Load?

1. Clear Expo cache:
   ```bash
   npx expo start -c
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules
   npm install
   ```

### Metro Bundler Issues?

```bash
# Reset Metro cache
npx expo start --clear
```

## 📝 Development Tips

- Hot reloading is enabled by default
- Shake your device to open the developer menu
- Press `r` in the terminal to reload the app
- Press `m` to toggle the menu

## 🚀 Building for Production

### Android APK

```bash
eas build --platform android
```

### iOS App

```bash
eas build --platform ios
```

(Requires Expo Application Services account)

## 📄 License

Private project

---

**Need help?** Check the [Expo documentation](https://docs.expo.dev/) or open an issue.
