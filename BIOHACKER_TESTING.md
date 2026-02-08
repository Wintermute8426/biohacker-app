# 🧪 Biohacker App - Testing Guide

Complete guide for testing the Biohacker app on real devices and simulators.

---

## 📱 Device Testing Checklist

### iOS Testing

**Simulators to Test:**
- [ ] iPhone 15 Pro (iOS 17+)
- [ ] iPhone SE (small screen)
- [ ] iPad Pro (tablet layout)

**Physical Devices:**
- [ ] iPhone 14/15 series
- [ ] iPhone 12/13 series (older but common)

**Key Tests:**
1. **Notifications**
   - ⚠️ **Simulators don't support notifications!** Must test on physical device
   - Grant permission on first launch
   - Schedule dose reminder (15 min before)
   - Verify notification appears
   - Tap notification → should open app to log screen

2. **Animations**
   - Matrix rain background (smooth, no lag)
   - Neon glow effects (visible, not too intense)
   - Pulsing buttons (smooth 1s pulse)
   - Border shift animation (2s color cycle)

3. **Touch Targets**
   - All buttons tappable (minimum 44x44pt)
   - Cards tappable where expected
   - Input fields focusable

4. **Performance**
   - App launches < 3 seconds
   - Smooth scrolling (60 FPS)
   - No frame drops on animations
   - Redux persist rehydrates quickly

### Android Testing

**Emulators to Test:**
- [ ] Pixel 5 (API 33)
- [ ] Samsung Galaxy S21 (API 31)
- [ ] Small screen device (480x800)

**Physical Devices:**
- [ ] Samsung Galaxy series
- [ ] Google Pixel series
- [ ] OnePlus / Xiaomi (test OEM skins)

**Key Tests:**
1. **Notifications**
   - Grant permission on first launch
   - Test notification channel creation
   - Verify sound/vibration
   - Test "Do Not Disturb" mode

2. **Permissions**
   - Notification permission flow
   - Storage permission (for export)
   - Handle denied permissions gracefully

3. **Back Button**
   - Back button navigation works correctly
   - Doesn't exit app unexpectedly
   - Returns to correct screen

4. **Performance**
   - Test on lower-end devices (4GB RAM)
   - Hermes engine enabled (check logs)
   - No ANR (Application Not Responding)

---

## 🔍 Feature Testing

### 1. Protocol Management

**Start Protocol:**
- [ ] Tap protocol template
- [ ] Protocol appears in "My Protocols"
- [ ] Active status indicator shows
- [ ] Compounds listed correctly

**Pause/Resume Protocol:**
- [ ] Tap pause button
- [ ] Status changes to inactive
- [ ] Doses no longer scheduled
- [ ] Resume works correctly

**Custom Protocol (future):**
- [ ] Create custom protocol
- [ ] Add compounds
- [ ] Set dosing schedule
- [ ] Save and activate

### 2. Dose Logging

**Manual Dose Log:**
- [ ] Navigate to "Log Dose" tab
- [ ] Select compound
- [ ] Enter dose amount
- [ ] Select unit (mg/mcg/ml)
- [ ] Choose injection site
- [ ] Add notes
- [ ] Select side effects
- [ ] Save → appears in history

**Quick Log from Home:**
- [ ] Tap "Log" on dose card
- [ ] Pre-filled with scheduled dose info
- [ ] Edit if needed
- [ ] Save → marks dose complete

**Validation:**
- [ ] Can't save without compound
- [ ] Can't save without dose amount
- [ ] Unit selector works
- [ ] Time picker works

### 3. Cycle Management

**Continuous Cycle:**
- [ ] Shows "CONTINUOUS" badge
- [ ] No progress bar
- [ ] Doses scheduled correctly

**Cycling Protocol:**
- [ ] Progress bar shows current day
- [ ] "Day X of Y" displayed
- [ ] Days remaining accurate
- [ ] Notification when 3 days left
- [ ] Auto-switches to off period
- [ ] Auto-restarts after off period

**Edge Cases:**
- [ ] First day of cycle
- [ ] Last day of cycle
- [ ] First day of off period
- [ ] Cycle restart after off period

### 4. Progress Tracking

**Charts:**
- [ ] Energy level chart displays
- [ ] Weight chart displays
- [ ] 7/30/90 day ranges work
- [ ] Charts scroll/zoom smoothly
- [ ] No data shows empty state

**Stats:**
- [ ] Total doses count accurate
- [ ] Active protocols count accurate
- [ ] Compounds count accurate

**Data Entry:**
- [ ] Can add progress data
- [ ] Date picker works
- [ ] Numeric inputs validated
- [ ] Updates chart immediately

### 5. Settings

**Notifications:**
- [ ] Toggle on/off
- [ ] Reminder time changes (5/10/15/30 min)
- [ ] Changes persist after app restart

**Units:**
- [ ] Toggle metric/imperial
- [ ] Weight units update
- [ ] Persists after restart

**Export:**
- [ ] Export data button works
- [ ] JSON generated correctly
- [ ] Includes all data
- [ ] Can share/save file

---

## 🎨 Visual Testing

### Cyberpunk Aesthetic

**Colors:**
- [ ] Cyan (#00FFFF) neon primary
- [ ] Magenta (#FF00FF) neon secondary
- [ ] Green (#00FF00) terminal accent
- [ ] Pure black (#000000) background

**Effects:**
- [ ] Matrix rain visible in background
- [ ] Scanline overlay present (subtle)
- [ ] Neon glow on text (not too bright)
- [ ] Card borders glow
- [ ] Pulsing animations smooth

**Typography:**
- [ ] Monospace font (Courier New)
- [ ] Terminal prefixes: `>>`
- [ ] Status brackets: `[STATUS]`
- [ ] Timestamps: `[HH:MM:SS]`
- [ ] All caps for headers

**Components:**
- [ ] Glowing cards have neon borders
- [ ] Buttons pulse on press
- [ ] Border shift animation (cyan→magenta→green)
- [ ] Input fields have neon focus state

### Dark Mode Only

- [ ] No light mode toggle (future feature)
- [ ] All screens use dark background
- [ ] Text readable (high contrast)
- [ ] No white flashes on transitions

---

## 🧪 Integration Testing

### Offline Mode

1. **Enable Airplane Mode**
   - [ ] App still launches
   - [ ] All local data visible
   - [ ] Can log doses
   - [ ] Can view history
   - [ ] No crashes

2. **Go Back Online**
   - [ ] Firebase sync queued (future)
   - [ ] No data loss
   - [ ] Notifications work again

### Redux Persist

1. **Add Data**
   - [ ] Create protocol
   - [ ] Log doses
   - [ ] Add progress data

2. **Kill App**
   - [ ] Force quit app

3. **Reopen**
   - [ ] All data still there
   - [ ] Protocols active/inactive state preserved
   - [ ] Settings preserved

### Notifications

1. **Schedule Dose**
   - [ ] Create dose for 15 minutes from now
   - [ ] Verify notification scheduled
   - [ ] Wait for notification
   - [ ] Notification appears at correct time

2. **Complete Dose**
   - [ ] Log dose before scheduled time
   - [ ] Notification should cancel
   - [ ] Verify notification removed

---

## 🐛 Bug Testing

### Edge Cases

**Date/Time:**
- [ ] Test at midnight (day rollover)
- [ ] Test during DST change
- [ ] Test in different timezones
- [ ] Test with future dates
- [ ] Test with past dates

**Large Datasets:**
- [ ] 100+ dose logs
- [ ] 10+ active protocols
- [ ] 50+ compounds
- [ ] Check scroll performance
- [ ] Check load times

**Empty States:**
- [ ] No protocols
- [ ] No doses logged
- [ ] No progress data
- [ ] No scheduled doses today

**Input Validation:**
- [ ] Negative dose amounts
- [ ] Zero dose amounts
- [ ] Extremely large numbers (999999)
- [ ] Special characters in notes
- [ ] Empty required fields

### Crash Testing

**Memory:**
- [ ] Navigate rapidly between screens
- [ ] Open/close app repeatedly
- [ ] Background/foreground cycling
- [ ] Check for memory leaks

**Network:**
- [ ] Disable WiFi during Firebase call
- [ ] Slow connection (3G simulation)
- [ ] Connection drops mid-sync

---

## 📊 Performance Benchmarks

### Target Metrics

**App Launch:**
- Cold start: < 3 seconds
- Warm start: < 1 second

**Navigation:**
- Screen transitions: < 300ms
- Tab switches: < 100ms

**Animations:**
- 60 FPS on main thread
- No dropped frames

**Memory:**
- < 150 MB RAM usage
- No memory leaks after 1 hour use

**Battery:**
- < 2% drain per hour (idle)
- < 5% drain per hour (active use)

---

## 🔐 Security Testing

**Data Privacy:**
- [ ] No data sent without consent
- [ ] Firebase auth only with user approval
- [ ] No analytics without opt-in
- [ ] Export only with user action

**Local Storage:**
- [ ] AsyncStorage encrypted (future)
- [ ] No sensitive data in logs
- [ ] Screenshots disabled for sensitive screens (future)

---

## ✅ Release Checklist

### Pre-Launch

- [ ] All critical bugs fixed
- [ ] Performance targets met
- [ ] Tested on 3+ physical devices
- [ ] Notifications working
- [ ] Redux persist working
- [ ] No console warnings
- [ ] No console errors

### App Store Submission

**iOS:**
- [ ] Increment build number
- [ ] Create release build
- [ ] Test release build
- [ ] Upload to TestFlight
- [ ] Get beta feedback
- [ ] Submit to App Store

**Android:**
- [ ] Increment version code
- [ ] Generate signed APK/AAB
- [ ] Test signed build
- [ ] Upload to Play Console
- [ ] Create internal test
- [ ] Submit for review

---

## 🎯 Test Scenarios

### User Story 1: New User

1. Install app
2. Open app (onboarding - future)
3. Grant notification permission
4. Browse protocol templates
5. Start "Longevity Stack"
6. View today's schedule
7. Log first dose
8. Check progress screen

### User Story 2: Daily Use

1. Open app in morning
2. View next dose countdown
3. Wait for notification
4. Tap notification
5. Log dose with injection site
6. Add side effects note
7. View cycle progress
8. Check if any cycles ending soon

### User Story 3: Protocol Management

1. Pause active protocol
2. Start new protocol
3. View all protocols
4. Check compound details
5. Adjust notification time
6. Export data for backup

---

## 📝 Automated Testing (Future)

### Unit Tests

```bash
npm test

# Test coverage targets:
# - Utils: 90%
# - Services: 80%
# - Redux slices: 100%
```

### E2E Tests (Detox)

```bash
detox test --configuration ios.sim.debug

# Critical paths:
# - Log dose flow
# - Start protocol flow
# - View progress flow
```

---

## 🚨 Known Issues to Test

1. **iOS Simulator Notifications**
   - Don't work on simulator
   - Must test on device

2. **Android Notification Channels**
   - Channel creation (API 26+)
   - Verify channel settings

3. **Redux Persist Delay**
   - First load shows empty state briefly
   - Acceptable < 500ms

4. **Matrix Rain Performance**
   - May lag on old devices
   - Consider disabling on low-end hardware

---

## 📞 Reporting Issues

**Bug Report Template:**
```
**Device:** iPhone 14, iOS 17.2
**Steps to Reproduce:**
1. Open app
2. Navigate to X
3. Tap Y

**Expected:** Z should happen
**Actual:** W happened instead

**Logs:** (paste console logs)
**Screenshots:** (attach)
```

---

**Test thoroughly. Ship confidently. 🚀**
