# 🔧 Biohacker App - Setup Guide

Complete installation and setup instructions for getting the Biohacker app running on your device.

---

## Prerequisites

### Required Software

1. **Node.js** (v18 or higher)
   ```bash
   node --version  # Should be v18+
   ```

2. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

3. **Xcode** (macOS only, for iOS)
   - Version 14.0 or higher
   - Install from Mac App Store
   - Install Command Line Tools:
     ```bash
     xcode-select --install
     ```

4. **Android Studio** (for Android)
   - Download from: https://developer.android.com/studio
   - Install Android SDK
   - Set up environment variables:
     ```bash
     export ANDROID_HOME=$HOME/Library/Android/sdk
     export PATH=$PATH:$ANDROID_HOME/emulator
     export PATH=$PATH:$ANDROID_HOME/tools
     export PATH=$PATH:$ANDROID_HOME/tools/bin
     export PATH=$PATH:$ANDROID_HOME/platform-tools
     ```

5. **CocoaPods** (iOS only)
   ```bash
   sudo gem install cocoapods
   ```

---

## Installation Steps

### 1. Install Dependencies

```bash
cd biohacker-app
npm install
```

### 2. iOS Setup

```bash
# Install iOS pods
cd ios
pod install
cd ..
```

**Common iOS Issues:**

- **Pod install fails:**
  ```bash
  cd ios
  pod deintegrate
  pod install
  cd ..
  ```

- **CocoaPods not found:**
  ```bash
  sudo gem install cocoapods
  ```

### 3. Android Setup

No additional steps needed! Gradle will download dependencies on first build.

**Android Emulator Setup:**
1. Open Android Studio
2. Tools → AVD Manager
3. Create Virtual Device
4. Choose Pixel 5 or similar
5. Download system image (API 33+)
6. Start emulator

---

## Running the App

### Start Metro Bundler

```bash
npm start
```

Keep this terminal open!

### Run on iOS

**Option 1: Default simulator**
```bash
npm run ios
```

**Option 2: Specific simulator**
```bash
npx react-native run-ios --simulator="iPhone 15 Pro"
```

**Option 3: Physical device**
1. Open `ios/Biohacker.xcworkspace` in Xcode
2. Select your device from dropdown
3. Click "Run" button
4. Accept any signing/provisioning prompts

### Run on Android

**Option 1: Emulator**
```bash
# Make sure emulator is running first
npm run android
```

**Option 2: Physical device**
1. Enable Developer Mode on your Android device
2. Enable USB Debugging
3. Connect via USB
4. Run:
   ```bash
   adb devices  # Verify device is connected
   npm run android
   ```

---

## First-Time Setup

### Enable Notifications

The app will request notification permissions on first launch.

**iOS:**
- Tap "Allow" when prompted
- If denied, go to Settings → Biohacker → Notifications

**Android:**
- Tap "Allow" when prompted
- If denied, go to Settings → Apps → Biohacker → Notifications

---

## Firebase Setup (Optional)

For cloud sync and authentication (not required for MVP):

### 1. Create Firebase Project

1. Go to https://console.firebase.google.com
2. Create new project: "Biohacker"
3. Enable Google Analytics (optional)

### 2. Add iOS App

1. Click "Add app" → iOS
2. Bundle ID: `com.biohacker.app`
3. Download `GoogleService-Info.plist`
4. Move to `ios/Biohacker/`
5. Add to Xcode project

### 3. Add Android App

1. Click "Add app" → Android
2. Package name: `com.biohacker`
3. Download `google-services.json`
4. Move to `android/app/`

### 4. Enable Services

In Firebase Console:
- Authentication → Enable Email/Password
- Firestore Database → Create database (start in test mode)
- Cloud Messaging → Enable (for push notifications)

---

## Development Tools

### React Native Debugger

```bash
# Install
brew install --cask react-native-debugger

# Run
open "rndebugger://set-debugger-loc?host=localhost&port=8081"
```

### Flipper (recommended)

Built-in debugging tool:
1. Open Flipper app
2. Run your app
3. It should auto-connect

---

## Troubleshooting

### Metro Bundler Issues

```bash
# Clear cache
npm start -- --reset-cache

# Or
rm -rf node_modules
npm install
```

### iOS Build Errors

```bash
# Clean build
cd ios
xcodebuild clean
rm -rf build/
rm -rf ~/Library/Developer/Xcode/DerivedData
pod deintegrate
pod install
cd ..
```

### Android Build Errors

```bash
# Clean Gradle
cd android
./gradlew clean
cd ..

# Clear Gradle cache (if needed)
rm -rf ~/.gradle/caches/
```

### App Crashes on Launch

1. Check Metro bundler is running
2. Verify no port conflicts (8081, 8082)
3. Check device logs:
   ```bash
   # iOS
   npx react-native log-ios
   
   # Android
   npx react-native log-android
   ```

### Notifications Not Working

**iOS:**
- Check `AppDelegate.m` has notification setup
- Verify `Info.plist` has notification permissions
- Physical device required (simulator doesn't support notifications)

**Android:**
- Check `AndroidManifest.xml` has notification permissions
- Verify notification channel is created
- Test on API 26+ (Android 8+)

---

## Performance Tips

### Hermes Engine (Android)

Already enabled! Improves startup time and reduces memory usage.

### Release Build (Production)

**iOS:**
```bash
npx react-native run-ios --configuration Release
```

**Android:**
```bash
cd android
./gradlew assembleRelease
# APK output: android/app/build/outputs/apk/release/app-release.apk
```

---

## Development Workflow

### Recommended Flow

1. Start Metro bundler in one terminal
2. Run app in another terminal
3. Make code changes
4. Press `R` (iOS) or `RR` (Android) to reload
5. For bigger changes, rebuild: `Cmd+R` (iOS) or `RR` (Android)

### Fast Refresh

Enabled by default! Changes apply instantly without full reload.

**Disable if needed:**
```bash
# In Metro bundler terminal
Cmd+M (iOS) / Shake device (Android)
→ Settings → Disable Fast Refresh
```

---

## Testing on Physical Device

### iOS

1. Connect iPhone/iPad via USB
2. Open Xcode
3. Select device from dropdown
4. Trust computer on device
5. Accept provisioning prompts
6. Build and run

**Wireless debugging (iOS 16+):**
1. Connect via USB first
2. Window → Devices and Simulators
3. Check "Connect via network"
4. Unplug USB - device should stay connected

### Android

1. Enable Developer Options:
   - Settings → About Phone → Tap "Build Number" 7 times
2. Enable USB Debugging:
   - Settings → Developer Options → USB Debugging
3. Connect via USB
4. Accept debugging prompt on device
5. Run `adb devices` to verify
6. Build and run

---

## Next Steps

1. ✅ Verify app runs on simulator/emulator
2. ✅ Test on physical device
3. ✅ Enable notifications
4. ✅ Add sample protocol data
5. ✅ Log a test dose
6. ✅ Review progress charts
7. ⬜ Set up Firebase (optional)
8. ⬜ Customize protocol templates
9. ⬜ Deploy to TestFlight/Play Console

---

## Useful Commands

```bash
# View iOS simulators
xcrun simctl list devices

# View Android emulators
emulator -list-avds

# Check device connection
adb devices

# View logs
npx react-native log-ios
npx react-native log-android

# Check app bundle
du -sh node_modules/  # Node modules size
du -sh ios/build/     # iOS build size (after build)
du -sh android/app/build/  # Android build size (after build)
```

---

## Support

If you encounter issues:
1. Check error message in Metro bundler terminal
2. Review device logs
3. Search React Native docs: https://reactnative.dev
4. Check React Native Paper docs: https://callstack.github.io/react-native-paper/

---

**You're all set! 🚀**
