# ✅ Biohacker App - TODO List

Comprehensive list of remaining tasks to complete MVP and future enhancements.

---

## 🚨 Critical (MVP Blockers)

### Firebase Setup
- [ ] Add `google-services.json` to `android/app/`
- [ ] Add `GoogleService-Info.plist` to `ios/Biohacker/`
- [ ] Configure Firebase Authentication
- [ ] Test Firestore connection
- [ ] Enable Firebase Cloud Messaging

### Notification Permissions
- [ ] Test on physical iOS device (simulator doesn't support notifications)
- [ ] Test on Android device (API 26+)
- [ ] Handle permission denial gracefully
- [ ] Add settings deep link for re-enabling permissions

### First-Time User Experience
- [ ] Create onboarding flow (3-4 screens)
- [ ] Explain app purpose and key features
- [ ] Request notification permissions in context
- [ ] Add sample protocol for demo

---

## 🔥 High Priority (Week 1-2)

### Core Functionality

#### Protocol Builder
- [ ] Custom protocol creation screen
- [ ] Add/remove compounds dynamically
- [ ] Compound editor (dose, times, cycle settings)
- [ ] Validate protocol before saving
- [ ] Edit existing protocols

#### Calculator Screen
- [ ] Standalone reconstitution calculator
- [ ] Input: peptide amount, vial size, desired dose
- [ ] Output: ml volume + syringe units
- [ ] Save calculator history
- [ ] Presets for common peptides

#### Protocol Detail Screen
- [ ] View full protocol info
- [ ] Edit protocol name/description
- [ ] Add/remove compounds
- [ ] View dosing history for protocol
- [ ] Archive/delete protocol

### Data Management

#### Cloud Sync
- [ ] Implement Firebase auth flow
- [ ] Sync protocols to Firestore
- [ ] Sync dose logs to Firestore
- [ ] Sync progress data to Firestore
- [ ] Handle offline queue (sync when online)

#### Import/Export
- [ ] Export data to JSON file
- [ ] Share exported data
- [ ] Import data from JSON
- [ ] Validate imported data

---

## 📊 Medium Priority (Week 3-4)

### Progress Tracking

#### Enhanced Charts
- [ ] Add date range picker for charts
- [ ] Add more metrics: sleep, mood, strength
- [ ] Dose compliance chart (% completed)
- [ ] Side effects frequency chart
- [ ] Compound comparison charts

#### Photo Tracking
- [ ] Add progress photos (before/after)
- [ ] Camera integration
- [ ] Photo gallery with timeline
- [ ] Compare photos side-by-side
- [ ] Privacy: local storage only

#### Lab Results
- [ ] Add lab result entry screen
- [ ] Track biomarkers over time
- [ ] Chart lab values
- [ ] Flag abnormal values
- [ ] Export lab data

### Notifications

#### Advanced Reminders
- [ ] Multiple reminder times per dose
- [ ] Custom notification sounds
- [ ] Snooze functionality
- [ ] Persistent notification when overdue
- [ ] Weekly summary notifications

#### Smart Notifications
- [ ] Notify when cycle ending (3 days)
- [ ] Notify when supply running low
- [ ] Remind to log progress data
- [ ] Suggest protocol adjustments

---

## 🎨 UI/UX Improvements

### Navigation
- [ ] Add stack navigator for detail screens
- [ ] Implement back button behavior
- [ ] Add drawer navigation (optional)
- [ ] Deep linking support

### Theming
- [ ] Implement light mode
- [ ] Theme toggle in settings
- [ ] System theme follow (iOS/Android)
- [ ] Custom theme editor

### Accessibility
- [ ] Screen reader support
- [ ] High contrast mode
- [ ] Font size adjustments
- [ ] Haptic feedback

### Animations
- [ ] Smooth screen transitions
- [ ] Progress bar animations
- [ ] Button press feedback
- [ ] Loading states

---

## 🔮 Future Features (Post-MVP)

### Community Features
- [ ] Share protocols with others
- [ ] Discover popular protocols
- [ ] Protocol ratings and reviews
- [ ] Follow other biohackers
- [ ] Community forum integration

### Advanced Analytics
- [ ] Correlation analysis (e.g., energy vs dose timing)
- [ ] Predictive cycle recommendations
- [ ] Optimal dosing time suggestions
- [ ] Side effect pattern detection

### Integrations
- [ ] Apple Health integration (iOS)
- [ ] Google Fit integration (Android)
- [ ] Fitness tracker sync (Oura, Whoop)
- [ ] Wearable data import
- [ ] Calendar sync (add doses to calendar)

### Supply Management
- [ ] Track inventory (vials on hand)
- [ ] Calculate supply remaining
- [ ] Auto-reorder reminders
- [ ] Vendor links
- [ ] Price tracking
- [ ] Cost per dose calculator

### AI Features
- [ ] AI protocol recommendations
- [ ] Dose optimization suggestions
- [ ] Side effect risk prediction
- [ ] Natural language dose logging ("took BPC this morning")

### Social/Sharing
- [ ] Export protocol as shareable card
- [ ] Generate progress reports (PDF)
- [ ] Share charts on social media
- [ ] Protocol QR codes

---

## 🐛 Known Issues

### Critical
- [ ] Firebase not configured (auth/sync disabled)
- [ ] Notifications don't work on iOS simulator
- [ ] Redux persist hydration delay on first load

### Minor
- [ ] Chart labels overlap on small screens
- [ ] No haptic feedback on button press
- [ ] Search bar doesn't filter in real-time
- [ ] No pull-to-refresh on some screens
- [ ] Loading states missing in some places

### UI Polish
- [ ] Empty states need illustrations
- [ ] Error states not user-friendly
- [ ] Success feedback not always visible
- [ ] Form validation messages unclear

---

## 🧪 Testing Tasks

### Manual Testing
- [ ] Test all flows on iOS device
- [ ] Test all flows on Android device
- [ ] Test offline mode (airplane mode)
- [ ] Test notification scheduling
- [ ] Test with large datasets (100+ doses)
- [ ] Test with 10+ active protocols
- [ ] Test date/time edge cases (midnight, DST)

### Automated Testing
- [ ] Set up Jest
- [ ] Write unit tests for utils
- [ ] Write unit tests for services
- [ ] Write Redux slice tests
- [ ] Set up E2E testing (Detox)
- [ ] Write critical path E2E tests

---

## 📱 Platform-Specific

### iOS
- [ ] Configure App Store Connect
- [ ] Create app screenshots
- [ ] Write App Store description
- [ ] Set up TestFlight beta
- [ ] Handle iOS-specific permissions
- [ ] Test on various iPhone models
- [ ] Test on iPad (responsive layout)

### Android
- [ ] Configure Google Play Console
- [ ] Create app screenshots
- [ ] Write Play Store description
- [ ] Set up internal testing track
- [ ] Handle Android-specific permissions
- [ ] Test on various screen sizes
- [ ] Test on Android tablets

---

## 🚀 Deployment

### Pre-Launch
- [ ] Security audit
- [ ] Privacy policy
- [ ] Terms of service
- [ ] Analytics setup (optional)
- [ ] Crash reporting (Sentry/Crashlytics)
- [ ] Performance monitoring

### Launch
- [ ] Submit to App Store (iOS)
- [ ] Submit to Play Store (Android)
- [ ] Create landing page
- [ ] Write launch announcement
- [ ] Set up user feedback system

### Post-Launch
- [ ] Monitor crash reports
- [ ] Monitor user feedback
- [ ] A/B test onboarding flow
- [ ] Iterate on UX pain points

---

## 📚 Documentation

### User-Facing
- [ ] In-app help/FAQ
- [ ] Video tutorials
- [ ] Blog posts (how-to guides)
- [ ] Community Discord/Slack

### Developer-Facing
- [ ] API documentation
- [ ] Contribution guidelines
- [ ] Code style guide
- [ ] Release process docs

---

## 🎯 Priority Matrix

```
High Impact, Low Effort:
- Firebase setup
- Protocol builder
- Calculator screen

High Impact, High Effort:
- Cloud sync
- Community features
- AI recommendations

Low Impact, Low Effort:
- Theme toggle
- Empty state illustrations
- Success animations

Low Impact, High Effort:
- iPad optimization
- Wearable integrations
- Advanced analytics
```

---

## 📅 Suggested Timeline

### Week 1-2: MVP Completion
- Firebase setup
- Notification testing
- Onboarding flow
- Protocol builder

### Week 3-4: Polish
- UI improvements
- Bug fixes
- Performance optimization
- Testing

### Week 5-6: Cloud Sync
- Firebase integration
- Offline queue
- Conflict resolution

### Week 7-8: Launch Prep
- App store setup
- Marketing materials
- Beta testing
- Final QA

### Month 3+: Post-Launch
- User feedback iteration
- Advanced features
- Community building

---

## 🤝 Help Wanted

Areas where contributions would be valuable:

1. **UI/UX Design** - Onboarding flow, empty states, illustrations
2. **Testing** - Manual testing on various devices
3. **Documentation** - User guides, video tutorials
4. **Marketing** - App store optimization, social media
5. **Community** - Discord moderation, user support

---

## 📝 Notes

- **MVP** = Minimum Viable Product (what's needed for first release)
- **P0** = Blocker (must be done before launch)
- **P1** = High priority (should be in v1.0)
- **P2** = Medium priority (can wait for v1.1)
- **P3** = Low priority (nice to have)

**Remember:** Ship early, iterate often. Don't let perfect be the enemy of good!

---

**Last Updated:** 2024-01-15
