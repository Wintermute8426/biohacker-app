# Biohacker - Peptide Protocol Tracker

A React Native mobile app for tracking peptide protocols with cyberpunk aesthetics.

## Features

- **Protocol Library**: Browse and manage peptide protocols
- **Dose Logging**: Track daily peptide doses
- **Progress Tracking**: Monitor your biohacking journey
- **Cyberpunk UI**: Matrix rain effects, neon colors, terminal aesthetics

## Tech Stack

- React Native 0.73.2
- TypeScript
- React Navigation
- AsyncStorage for local data persistence

## CI/CD

This repo uses GitHub Actions to:
- Build iOS app on macOS runners
- Build Android app on Ubuntu runners
- Capture screenshots from both platforms
- Upload build artifacts

## Development

```bash
# Install dependencies
npm install

# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android
npx react-native run-android
```

## App Structure

- **HomeScreen**: Main dashboard with protocol overview
- **ProtocolLibraryScreen**: Browse available protocols
- **DoseLogScreen**: Log individual doses
- **ProgressScreen**: View progress charts
- **SettingsScreen**: App configuration

## Testing

GitHub Actions workflow automatically builds and tests on:
- iOS Simulator (iPhone 15)
- Android Emulator (API 29, Nexus 6)

Screenshots are captured and uploaded as artifacts after each run.

## Bundle Identifiers

- **iOS**: `ai.wintermute.biohacker`
- **Android**: `com.biohacker`

---

Built for the Wintermute Protocol 🧬
