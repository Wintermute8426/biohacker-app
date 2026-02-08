# ✅ Setup Verification Guide

**For the next tester with macOS or proper Android environment**

This guide will help you verify the Biohacker app setup and run the complete simulator tests that were blocked on WSL2.

---

## 🚀 Quick Start (macOS)

### 1. Verify Prerequisites

```bash
# Check Node.js version (need 18+)
node --version

# Check npm
npm --version

# Check CocoaPods (macOS only)
pod --version

# Check Xcode Command Line Tools (macOS only)
xcode-select -p

# Check React Native CLI
npx react-native --version
```

**Expected outputs:**
- Node: v18.x or higher
- npm: 9.x or higher
- CocoaPods: 1.x
- Xcode tools: /Library/Developer/CommandLineTools or /Applications/Xcode.app
- React Native: 0.73.2

---

## 📦 Setup Steps

### Step 1: Install Dependencies (Already Done ✅)

```bash
cd ~/.openclaw/workspace/biohacker-app

# This was already completed on WSL2:
# npm install ✅ (1035 packages installed)
# node_modules/ exists ✅
# ios/ directory created ✅
# android/ directory created ✅

# Verify:
ls -la node_modules/ | wc -l  # Should show >1000
ls -la ios/
ls -la android/
```

### Step 2: Install iOS Pods (macOS Only)

```bash
cd ios
pod install
cd ..

# Expected output:
# Analyzing dependencies
# Downloading dependencies
# Installing <various pods>
# Generating Pods project
# Pod installation complete!
```

**If pod install fails:**
```bash
cd ios
sudo gem install cocoapods
pod deintegrate
pod install
cd ..
```

### Step 3: Verify Native Projects

**iOS (macOS only):**
```bash
# Check if workspace was created
ls -la ios/*.xcworkspace

# Should see: BiohackerTemp.xcworkspace (or Biohacker.xcworkspace)
```

**Android:**
```bash
# Check if gradle wrapper exists
ls -la android/gradlew

# Should be executable
file android/gradlew
```

---

## 🔧 Fix Bundle Identifiers (IMPORTANT)

The app was created from a template called "BiohackerTemp". Update to "Biohacker":

### iOS (macOS)

**Option 1: Using Xcode (Recommended)**
```bash
# Open workspace
cd ios
open BiohackerTemp.xcworkspace  # or use Xcode.app

# In Xcode:
# 1. Select project in navigator (BiohackerTemp)
# 2. Select target (BiohackerTemp)
# 3. General tab → Display Name: "Biohacker"
# 4. General tab → Bundle Identifier: "com.biohacker.app"
# 5. Build Settings → Product Name: "Biohacker"
# 6. Rename scheme: Product → Scheme → Manage Schemes → rename to "Biohacker"
```

**Option 2: Manual (Advanced)**
```bash
# Rename Xcode project and target
cd ios
mv BiohackerTemp.xcodeproj Biohacker.xcodeproj
mv BiohackerTemp.xcworkspace Biohacker.xcworkspace
mv BiohackerTemp Biohacker

# Update bundle identifier in project.pbxproj
sed -i '' 's/BiohackerTemp/Biohacker/g' Biohacker.xcodeproj/project.pbxproj
sed -i '' 's/com.biohackertemp/com.biohacker.app/g' Biohacker.xcodeproj/project.pbxproj

# Update Info.plist
sed -i '' 's/BiohackerTemp/Biohacker/g' Biohacker/Info.plist

# Re-run pod install
pod deintegrate
pod install
cd ..
```

### Android

```bash
# Update applicationId
nano android/app/build.gradle

# Find and change:
defaultConfig {
    applicationId "com.biohacker"  # Change from "com.biohackertemp"
    ...
}

# Update app name
nano android/app/src/main/res/values/strings.xml

# Change:
<string name="app_name">Biohacker</string>  # Change from "BiohackerTemp"
```

---

## 🎯 Run Tests (iOS Simulator)

### 1. List Available Simulators

```bash
xcrun simctl list devices available

# Example output:
# iPhone 15 Pro (UUID)
# iPhone 14 (UUID)
# iPad Pro (UUID)
```

### 2. Start Metro Bundler

```bash
cd ~/.openclaw/workspace/biohacker-app
npm start

# Keep this terminal open!
# You should see:
# "Welcome to Metro"
# "Listening on http://localhost:8081"
```

### 3. Launch iOS App (New Terminal)

```bash
cd ~/.openclaw/workspace/biohacker-app

# Option 1: Default simulator
npm run ios

# Option 2: Specific simulator
npx react-native run-ios --simulator="iPhone 15 Pro"

# Option 3: Physical device (USB connected)
npx react-native run-ios --device
```

### 4. Verify App Launch

**Success indicators:**
- ✅ Simulator opens
- ✅ App installs
- ✅ Splash screen appears
- ✅ Matrix rain animation visible
- ✅ Bottom tab navigation appears
- ✅ No red error screen

**If app crashes:**
```bash
# Check Metro logs in first terminal
# Look for error messages

# Check simulator logs:
npx react-native log-ios

# Common fixes:
# - Clean build: Product → Clean Build Folder in Xcode
# - Reset cache: npm start -- --reset-cache
# - Reinstall pods: cd ios && pod install && cd ..
```

---

## 🤖 Run Tests (Android Emulator)

### 1. List Available Emulators

```bash
emulator -list-avds

# Example output:
# Pixel_4_API_33
# Pixel_5_API_30
```

**If no emulators exist:**
```bash
# Open Android Studio
# Tools → Device Manager → Create Device
# Choose Pixel 4 or similar
# Download system image (API 33 recommended)
# Finish setup
```

### 2. Start Emulator

```bash
# Start emulator in background
emulator -avd Pixel_4_API_33 &

# Wait 30-60 seconds for boot
# Verify with:
adb devices

# Should show:
# emulator-5554	device
```

### 3. Launch Android App

```bash
cd ~/.openclaw/workspace/biohacker-app

# Make sure Metro is running (from iOS test or start new):
# npm start

# In new terminal:
npm run android

# Or:
npx react-native run-android
```

### 4. Verify App Launch

**Success indicators:**
- ✅ App installs on emulator
- ✅ Splash screen appears
- ✅ Matrix rain animation visible
- ✅ Bottom tab navigation appears
- ✅ No crash dialogs

**If app crashes:**
```bash
# Check Metro logs

# Check Android logs:
npx react-native log-android

# Or more detailed:
adb logcat *:E  # Errors only

# Common fixes:
# - Clean build: cd android && ./gradlew clean && cd ..
# - Clear cache: npm start -- --reset-cache
# - Reinstall app: adb uninstall com.biohacker && npm run android
```

---

## 📸 Capture Screenshots

### iOS

**Method 1: Simulator**
```bash
# While simulator is running:
# - Click simulator window
# - Cmd+S to save screenshot
# - Or: Screenshot toolbar button

# Save to project:
mv ~/Desktop/Simulator*.png ~/.openclaw/workspace/biohacker-app/screenshots/ios/
```

**Method 2: Command Line**
```bash
# Get simulator UUID:
xcrun simctl list devices | grep Booted

# Take screenshot:
xcrun simctl io <UUID> screenshot ~/Desktop/screenshot.png

# Or use this script:
mkdir -p screenshots/ios

# Home screen
xcrun simctl io booted screenshot screenshots/ios/01-home.png

# Switch to Protocols tab, then:
xcrun simctl io booted screenshot screenshots/ios/02-protocols.png

# Continue for all 5 screens...
```

### Android

**Method 1: Emulator**
```bash
# Click emulator window
# Use camera button on emulator toolbar
# Or: Volume Down + Power button

# Save to project:
adb pull /sdcard/Pictures/Screenshots/ screenshots/android/
```

**Method 2: Command Line**
```bash
mkdir -p screenshots/android

# Take screenshot
adb exec-out screencap -p > screenshots/android/01-home.png

# Repeat for each screen after navigating
```

### Screenshot Checklist

Capture these 5 screens on both iOS and Android:
- [ ] 01-home.png - Home screen with today's schedule
- [ ] 02-protocols.png - Protocol library (5 stacks)
- [ ] 03-doselog.png - Dose logging screen
- [ ] 04-progress.png - Progress charts (energy/weight)
- [ ] 05-settings.png - Settings screen

---

## 🧪 Feature Testing Checklist

### Test 1: Protocol Management (5 min)

**On iOS:**
- [ ] Navigate to "Protocols" tab
- [ ] See 5 protocol cards:
  - [ ] Longevity Stack
  - [ ] Performance Stack
  - [ ] Body Composition Stack
  - [ ] Recovery Stack
  - [ ] Cognitive Stack
- [ ] Tap "Start Protocol" on Longevity Stack
- [ ] Verify protocol appears on Home screen
- [ ] Check cycle day shows "Day 1"

**On Android:**
- [ ] Repeat same tests
- [ ] Compare with iOS screenshots (should look identical except platform differences)

### Test 2: Dose Logging (5 min)

**On iOS:**
- [ ] Navigate to "Log Dose" tab
- [ ] Select compound from dropdown (e.g., "GHK-Cu")
- [ ] Enter dose: 1.5
- [ ] Select unit: mg
- [ ] Select injection site: "Abdomen"
- [ ] Add note: "Morning dose"
- [ ] Tap "Log Dose" button
- [ ] Verify success message
- [ ] Navigate to Home → see logged dose with timestamp `[HH:MM:SS]`

**On Android:**
- [ ] Repeat same tests

### Test 3: Progress Tracking (5 min)

**On iOS:**
- [ ] Navigate to "Progress" tab
- [ ] Check if charts render (may be empty on first install)
- [ ] Look for:
  - [ ] Energy level chart
  - [ ] Weight trend chart
  - [ ] Active compounds list
  - [ ] Recent activity log
- [ ] Verify layout doesn't crash

**On Android:**
- [ ] Repeat same tests

### Test 4: Settings (5 min)

**On iOS:**
- [ ] Navigate to "Settings" tab
- [ ] Toggle "Enable Notifications" (should work)
- [ ] Change "Reminder Time" (dropdown)
- [ ] Toggle "Metric Units" / "Imperial Units"
- [ ] Verify toggles respond immediately

**On Android:**
- [ ] Repeat same tests

### Test 5: Redux Persist (5 min)

**Critical test - does data persist?**
- [ ] Log a dose (any compound)
- [ ] Navigate to Home → verify dose shows
- [ ] **Force close app** (swipe away in app switcher)
- [ ] Reopen app
- [ ] Navigate to Home → **dose should still be there**
- [ ] If dose disappeared → CRITICAL BUG (Redux Persist not working)

---

## 🔍 Performance Testing

### FPS Monitoring (iOS)

```bash
# Enable FPS monitor in simulator:
# 1. Shake device (Cmd+D in simulator)
# 2. Select "Show Perf Monitor"
# 3. Watch FPS counter while matrix rain plays

# Target: >30 FPS (ideally 60 FPS)
```

**Record FPS:**
- Home screen: _____ FPS
- Protocols screen: _____ FPS
- DoseLog screen: _____ FPS
- Progress screen: _____ FPS (with charts)
- Settings screen: _____ FPS

### Memory Profiling (iOS)

```bash
# Open Xcode
# Product → Profile (Cmd+I)
# Choose "Allocations" template
# Run app for 5 minutes
# Navigate between screens

# Record:
# - Initial memory: _____ MB
# - After 5 min: _____ MB
# - Peak memory: _____ MB
```

### Load Time (Both Platforms)

**Cold start:**
```bash
# Close app completely
# Start timer
# Tap app icon
# Stop timer when first screen fully rendered

# Record:
# iOS cold start: _____ seconds
# Android cold start: _____ seconds
```

**Screen transitions:**
```bash
# Measure time from tap to screen fully rendered
# Home → Protocols: _____ ms
# Protocols → DoseLog: _____ ms
# DoseLog → Progress: _____ ms
# Progress → Settings: _____ ms
```

---

## 🐛 Bug Hunting

### Common Issues to Check

**Visual bugs:**
- [ ] Matrix rain: Does it play smoothly?
- [ ] Neon glow: Is it visible on text/cards?
- [ ] Icons: Do they display correctly (not boxes)?
- [ ] Fonts: Is text readable (no strange characters)?
- [ ] Colors: Are neon colors (cyan/magenta/green) visible?
- [ ] Scanlines: Is CRT effect visible?

**Functional bugs:**
- [ ] Navigation: Do all 5 tabs work?
- [ ] Back button (Android): Does it work correctly?
- [ ] Dose logging: Does it save data?
- [ ] Charts: Do they render without crashing?
- [ ] Settings: Do toggles persist?
- [ ] Keyboard: Does it appear/dismiss correctly?

**Platform-specific bugs:**
- [ ] iOS: Status bar visible? (should be styled dark)
- [ ] Android: Back button doesn't crash app?
- [ ] iOS: Safe area working? (notch/home indicator)
- [ ] Android: Navigation gestures work?

---

## 📝 Report Template

After completing tests, update `SIMULATOR_TEST_REPORT.md`:

```markdown
## iOS Results

- Launch: ✅/❌
- Screens: 5/5 or X/5 working
- Features: X/Y working
- Performance: Good/Fair/Poor (FPS: XX)
- Bugs: X critical, Y major, Z minor

### Bugs Found (iOS)
1. [Bug title] - Severity - Description - Reproduction steps

## Android Results

(same format)

### Bugs Found (Android)
1. [Bug title] - Severity - Description - Reproduction steps

## Screenshots
- iOS: ✅ 5/5 captured (see screenshots/ios/)
- Android: ✅ 5/5 captured (see screenshots/android/)

## Performance Data
- iOS cold start: X.Xs
- Android cold start: X.Xs
- Matrix rain FPS (iOS): XX FPS
- Matrix rain FPS (Android): XX FPS
- Memory usage (iOS): XXX MB
- Memory usage (Android): XXX MB

## Overall Assessment
[Your conclusion: Is the app ready? What needs fixing?]
```

---

## 🚨 If Something Goes Wrong

### App Won't Build (iOS)

```bash
# 1. Clean build folder
cd ios
rm -rf build/
rm -rf Pods/ Podfile.lock
pod install
cd ..

# 2. Clean derived data
rm -rf ~/Library/Developer/Xcode/DerivedData

# 3. Reset Metro cache
npm start -- --reset-cache

# 4. Rebuild
npm run ios
```

### App Won't Build (Android)

```bash
# 1. Clean Gradle
cd android
./gradlew clean
cd ..

# 2. Clear Gradle cache
rm -rf ~/.gradle/caches/

# 3. Reset Metro cache
npm start -- --reset-cache

# 4. Rebuild
npm run android
```

### App Crashes on Launch

```bash
# Check logs:
npx react-native log-ios    # or log-android

# Look for:
# - JavaScript errors (red text)
# - Native crashes (stack traces)
# - Missing dependencies
# - Firebase config errors (expected if no config files)

# Common fixes:
# - Update package.json versions
# - Reinstall node_modules: rm -rf node_modules && npm install
# - Check React Native compatibility
```

---

## ✅ Success Criteria

### Minimum (MVP Pass)
- ✅ App launches without crashing
- ✅ All 5 screens accessible
- ✅ Can log a dose
- ✅ Data persists after restart
- ✅ No critical bugs

### Ideal (Full Pass)
- ✅ All above +
- ✅ Matrix rain runs at >30 FPS
- ✅ All features functional
- ✅ Screenshots captured
- ✅ Performance acceptable
- ✅ No major bugs

---

## 📊 Deliverables Checklist

When complete, you should have:
- [ ] `SIMULATOR_TEST_REPORT.md` updated with real results
- [ ] `screenshots/ios/` with 5 screenshots
- [ ] `screenshots/android/` with 5 screenshots
- [ ] `BUGS.md` updated with actual bugs found (if any)
- [ ] `PERFORMANCE_NOTES.md` updated with real FPS/memory data

---

## 🙋 Questions?

If you encounter issues not covered here:
1. Check React Native docs: https://reactnative.dev/docs/troubleshooting
2. Check Metro logs for error messages
3. Search Stack Overflow for specific error messages
4. Consult `BIOHACKER_SETUP.md` for additional troubleshooting

---

**Good luck! The app is ready for you to test. 🚀**

**Estimated time:** 1-2 hours for complete iOS + Android testing
