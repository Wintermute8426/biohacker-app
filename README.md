# 💉 Biohacker - Peptide Protocol Tracker

**Version:** 0.1.0 (MVP)  
**Platform:** React Native (iOS & Android)  
**Aesthetic:** Cyberpunk / Wintermute Terminal  
**Purpose:** Smart peptide protocol tracker with intelligent cycling, automated reminders, and progress analytics

> **🔥 NEW:** Full cyberpunk transformation complete! Matrix rain backgrounds, neon glow effects, and terminal-style UI across all screens.

---

## 🎯 What This App Does

Biohacker helps biohackers and peptide users:
- Track multiple peptide protocols simultaneously
- Manage complex cycling schedules (on/off periods)
- Never miss a dose with smart notifications
- Monitor progress with charts and analytics
- Calculate reconstitution doses accurately
- Log side effects and injection sites

---

## ✅ Feature Checklist

### ✅ **Completed (MVP)**

**Core Functionality:**
- ✅ Protocol library with 5 pre-loaded stacks
- ✅ Home screen with today's schedule
- ✅ Dose logging with injection site tracking
- ✅ Progress tracking (energy, weight)
- ✅ Smart cycle management
- ✅ Local notifications/reminders
- ✅ Offline-first architecture (AsyncStorage)
- ✅ Dark mode UI

**Data & State:**
- ✅ Redux Toolkit state management
- ✅ Redux Persist (offline storage)
- ✅ TypeScript types
- ✅ Protocol templates (longevity, performance, body comp, recovery, cognitive)

**UI Components:**
- ✅ DoseCard component
- ✅ ProtocolCard component
- ✅ CycleProgress component
- ✅ QuickActionButton component

**Cyberpunk Aesthetic:**
- ✅ CyberpunkBackground (matrix rain)
- ✅ ScanlineOverlay (CRT effect)
- ✅ NeonText (glowing terminal text)
- ✅ GlowingCard (neon-bordered containers)
- ✅ PulsingButton (animated actions)
- ✅ TerminalInput (cyberpunk inputs)
- ✅ All 5 screens cyberpunk-styled
- ✅ Neon color system (cyan/magenta/green)
- ✅ Terminal formatting (`>>` prefixes, `[STATUS]` brackets)

**Utilities:**
- ✅ Reconstitution calculator
- ✅ Date/time helpers
- ✅ Cycle manager logic

### 🚧 **TODO (Post-MVP)**

**Firebase Integration:**
- 🚧 User authentication (sign up/in)
- 🚧 Cloud Firestore sync
- 🚧 Real-time protocol updates
- 🚧 Cloud backup/restore

**Advanced Features:**
- 🚧 Custom protocol builder
- 🚧 Photo tracking (progress pics)
- 🚧 Lab results integration
- 🚧 Community protocols (share/discover)
- 🚧 Apple Health / Google Fit integration
- 🚧 Smart reorder reminders (based on supply)
- 🚧 Dosing history charts per compound
- 🚧 Export to PDF reports

**UI Enhancements:**
- 🚧 Onboarding flow
- 🚧 Protocol detail screen
- 🚧 Calculator screen (standalone)
- 🚧 Calendar view
- 🚧 Light mode theme

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+
- React Native CLI
- Xcode (for iOS)
- Android Studio (for Android)
- CocoaPods (for iOS dependencies)

### Installation

```bash
# Navigate to project directory
cd biohacker-app

# Install dependencies
npm install

# iOS: Install pods
cd ios && pod install && cd ..

# Android: No additional steps needed
```

### Running on iOS

```bash
# Start Metro bundler
npm start

# In another terminal:
npm run ios

# Or for specific simulator:
npx react-native run-ios --simulator="iPhone 15 Pro"
```

### Running on Android

```bash
# Start Metro bundler
npm start

# In another terminal:
npm run android

# Make sure you have an Android emulator running or device connected
```

### Troubleshooting

**Metro bundler issues:**
```bash
# Clear cache
npm start -- --reset-cache
```

**iOS build errors:**
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

**Android build errors:**
```bash
cd android
./gradlew clean
cd ..
```

---

## 📱 How to Use

### 1. Home Screen (Today View)
- See upcoming doses with countdown timers
- View today's completed/pending doses
- Quick access to log doses
- Monitor active cycles

### 2. Protocols Screen
- Browse pre-loaded protocol templates:
  - **Longevity Stack:** GHK-Cu, Epitalon, BPC-157, TB-500
  - **Performance Stack:** NAD+, MOTS-c, SS-31
  - **Body Composition:** Retatrutide, CJC/Ipa, AOD-9604
  - **Recovery Stack:** BPC-157, TB-500, GHK-Cu
  - **Cognitive Stack:** Semax, Selank, Dihexa, Cerebrolysin
- Start a protocol with one tap
- Pause/resume active protocols

### 3. Log Dose Screen
- Select compound from active protocols
- Enter exact dose and unit
- Record injection site
- Add notes and side effects
- Time stamp automatically recorded

### 4. Progress Screen
- Energy level charts (30/60/90 days)
- Weight trend tracking
- Active compounds overview
- Recent activity log
- Stats summary

### 5. Settings Screen
- Toggle notifications on/off
- Set reminder time (5/10/15/30 min before)
- Change units (metric/imperial)
- Export data
- Account management

---

## 🧪 Protocol Templates Included

### Longevity Stack
- **GHK-Cu:** 1.5mg daily (continuous)
- **Epitalon:** 10mg daily (20 days on, 180 days off)
- **BPC-157:** 250mcg 2x daily (30 on, 30 off)
- **TB-500:** 2.5mg Mon/Thu (30 on, 30 off)

### Performance Stack
- **NAD+:** 100mg Mon/Wed/Fri (continuous)
- **MOTS-c:** 5mg Tue/Thu/Sat (continuous)
- **SS-31:** 5mg daily (60 on, 30 off)

### Body Composition Stack
- **Retatrutide:** 4mg weekly (continuous)
- **CJC-1295:** 100mcg Mon/Wed/Fri at night (continuous)
- **Ipamorelin:** 200mcg Mon/Wed/Fri at night (continuous)
- **AOD-9604:** 300mcg daily morning (60 on, 30 off)

*(See `src/data/protocolTemplates.ts` for complete details)*

---

## 🔧 Development Notes

### Tech Stack
- **Framework:** React Native 0.73
- **Language:** TypeScript
- **State Management:** Redux Toolkit + Redux Persist
- **UI Library:** React Native Paper
- **Navigation:** React Navigation (Bottom Tabs)
- **Charts:** react-native-chart-kit
- **Notifications:** react-native-push-notification
- **Storage:** AsyncStorage
- **Backend (future):** Firebase (Auth, Firestore)

### Project Structure
```
src/
├── components/     # Reusable UI components
├── screens/        # Main app screens
├── navigation/     # Navigation config
├── services/       # Business logic (notifications, cycles, Firebase)
├── store/          # Redux slices
├── utils/          # Helper functions
├── data/           # Protocol templates, static data
├── theme/          # Colors, styles
└── types/          # TypeScript interfaces
```

### Code Quality
- TypeScript strict mode enabled
- All components are functional with hooks
- Redux follows best practices (slices, typed hooks)
- Offline-first architecture (works without internet)

---

## 📊 Data Model

### Key Types
- **Protocol:** Group of compounds with metadata
- **Compound:** Individual peptide with dosing schedule
- **DoseLog:** Recorded dose with timestamp, site, notes
- **ScheduledDose:** Upcoming dose for today's schedule
- **ProgressData:** Daily energy/weight tracking

*(See `src/types/index.ts` for complete definitions)*

---

## 🎨 Design Philosophy

**Cyberpunk Aesthetic (Wintermute Theme):**
- Pure black (#000000) backgrounds
- Neon glow effects (cyan, magenta, green)
- Matrix rain with peptide codes
- CRT scanline overlays
- Terminal-style typography (Courier New / Consolas)
- Status indicators: `[ENABLED]`, `[7D]`, `[HH:MM:SS]`
- Command syntax: `>> PROTOCOL LIBRARY`, `SYSTEM.STATUS: ONLINE`

**Minimal Taps:**
- Log a dose in 3 taps
- Start a protocol in 2 taps
- No unnecessary screens

**Offline First:**
- All data stored locally
- No internet required for core features
- Firebase sync is optional enhancement

---

## 📝 Next Steps for Rooz

### Immediate (Week 1)
1. Test on physical device (iOS/Android)
2. Add Firebase config files (google-services.json, GoogleService-Info.plist)
3. Test notification permissions
4. Add your actual protocol data

### Short-Term (Weeks 2-4)
1. Implement Firebase authentication
2. Enable cloud sync
3. Build custom protocol creator
4. Add photo tracking for progress

### Long-Term (Month 2+)
1. Share protocols with community
2. Lab results tracking
3. Health app integrations
4. Smart reorder system
5. iOS/Android app store release

---

## 🐛 Known Issues

- Firebase not configured (auth/sync disabled)
- No onboarding flow for first-time users
- Progress charts require manual data entry
- No photo tracking yet
- Notifications need device permission on first run

---

## 📄 License

MIT License - Free for personal and commercial use

---

## 🙋 Support

For issues or questions:
1. Check `BIOHACKER_TODO.md` for known limitations
2. Review `BIOHACKER_ARCHITECTURE.md` for code structure
3. See `BIOHACKER_TESTING.md` for testing guide

---

**Built for biohackers, by biohackers. 🧬**
