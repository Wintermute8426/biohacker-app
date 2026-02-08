# 📸 Screenshots Directory

This directory is for capturing screenshots during simulator/emulator testing.

---

## 📁 Structure

```
screenshots/
├── ios/           # iOS Simulator screenshots (5 expected)
├── android/       # Android Emulator screenshots (5 expected)
└── README.md      # This file
```

---

## ✅ Required Screenshots

### iOS (5 screenshots needed)

1. **01-home.png** - Home screen
   - Today's schedule view
   - Active protocols
   - Upcoming doses
   - Bottom tab navigation visible

2. **02-protocols.png** - Protocol Library
   - All 5 protocol cards:
     - Longevity Stack
     - Performance Stack
     - Body Composition Stack
     - Recovery Stack
     - Cognitive Stack
   - "Start Protocol" buttons visible

3. **03-doselog.png** - Dose Log screen
   - Compound selector
   - Dose input field
   - Unit selector
   - Injection site picker
   - Notes field
   - "Log Dose" button

4. **04-progress.png** - Progress screen
   - Energy level chart
   - Weight trend chart
   - Active compounds list
   - Recent activity log
   - Stats summary

5. **05-settings.png** - Settings screen
   - Notification toggles
   - Reminder time selector
   - Unit preferences
   - Account section

### Android (5 screenshots needed)

Same as iOS:
- 01-home.png
- 02-protocols.png
- 03-doselog.png
- 04-progress.png
- 05-settings.png

---

## 📸 How to Capture (iOS)

### Method 1: Simulator UI
```bash
# While simulator is running:
1. Click simulator window to focus
2. Press Cmd+S to save screenshot
3. Rename and move to screenshots/ios/
```

### Method 2: Command Line
```bash
# Get booted simulator UUID:
xcrun simctl list devices | grep Booted

# Take screenshot:
xcrun simctl io booted screenshot screenshots/ios/01-home.png

# Navigate to next screen, repeat for 2-5
```

---

## 📸 How to Capture (Android)

### Method 1: Emulator UI
```bash
# While emulator is running:
1. Click emulator window
2. Click camera icon in emulator toolbar (right side)
3. Screenshot saved to /sdcard/Pictures/Screenshots/

# Pull to project:
adb pull /sdcard/Pictures/Screenshots/ screenshots/android/
# Rename files to match naming convention
```

### Method 2: Command Line
```bash
# Take screenshot directly:
adb exec-out screencap -p > screenshots/android/01-home.png

# Navigate to next screen, repeat for 2-5
```

---

## ✅ Screenshot Checklist

Use this to track progress:

### iOS Screenshots
- [ ] 01-home.png
- [ ] 02-protocols.png
- [ ] 03-doselog.png
- [ ] 04-progress.png
- [ ] 05-settings.png

### Android Screenshots
- [ ] 01-home.png
- [ ] 02-protocols.png
- [ ] 03-doselog.png
- [ ] 04-progress.png
- [ ] 05-settings.png

**Total:** 0/10 screenshots captured

---

## 🎨 What to Look For

When capturing screenshots, verify:

### Visual Elements
- ✅ Matrix rain animation visible (background)
- ✅ Neon glow effects on text/buttons
- ✅ Cyberpunk color scheme (cyan/magenta/green)
- ✅ Terminal-style formatting (`>>`, `[STATUS]`, `[HH:MM:SS]`)
- ✅ Scanline overlay (CRT effect)
- ✅ Icons display correctly (not boxes)
- ✅ Monospace font used for text

### UI Layout
- ✅ Bottom tab navigation visible
- ✅ Cards have neon borders
- ✅ Text is readable
- ✅ Buttons are tappable
- ✅ No overlapping elements
- ✅ Safe area respected (notch/home indicator)

### Platform-Specific
- **iOS:**
  - Status bar styled correctly
  - Rounded corners on cards
  - iOS-style navigation
  - Native gestures work

- **Android:**
  - Material Design elements
  - Back button in status bar
  - Android navigation gestures
  - Elevation/shadows render correctly

---

## 🐛 Document Issues

If you notice any visual bugs while taking screenshots, document them in `../BUGS.md`:

```markdown
### Visual Bug: [Title]
- **Screenshot:** screenshots/ios/02-protocols.png
- **Issue:** [Description]
- **Platform:** iOS / Android / Both
- **Severity:** 🔴/🟡/🟢
```

---

## 📊 Comparison

After capturing all screenshots, compare iOS vs Android:

### Should Look Identical:
- Matrix rain animation
- Neon glow effects
- Card layouts
- Button styles
- Typography

### May Differ (Platform-Specific):
- Status bar appearance
- Navigation gestures
- System font rendering
- Shadow/elevation rendering
- Safe area handling

---

## 📝 Notes

- **File format:** PNG (preferred) or JPEG
- **Naming:** Use lowercase with hyphens: `01-home.png`
- **Resolution:** Native simulator/emulator resolution (don't scale)
- **Orientation:** Portrait only (app doesn't support landscape)

---

**Status:** Awaiting screenshots (0/10 captured)

**See:** `../SETUP_VERIFICATION.md` for complete testing guide
