# 🏗️ Biohacker App - Architecture Overview

Technical documentation of the codebase structure, design patterns, and architectural decisions.

---

## 📁 Project Structure

```
biohacker-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── DoseCard.tsx
│   │   ├── ProtocolCard.tsx
│   │   ├── CycleProgress.tsx
│   │   └── QuickActionButton.tsx
│   │
│   ├── screens/             # Main app screens
│   │   ├── HomeScreen.tsx
│   │   ├── ProtocolLibraryScreen.tsx
│   │   ├── DoseLogScreen.tsx
│   │   ├── ProgressScreen.tsx
│   │   └── SettingsScreen.tsx
│   │
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.tsx
│   │
│   ├── services/            # Business logic layer
│   │   ├── cycleManager.ts
│   │   ├── notificationService.ts
│   │   └── firebaseService.ts
│   │
│   ├── store/               # Redux state management
│   │   ├── index.ts
│   │   ├── protocolsSlice.ts
│   │   ├── dosesSlice.ts
│   │   ├── userSlice.ts
│   │   └── settingsSlice.ts
│   │
│   ├── utils/               # Helper functions
│   │   ├── calculator.ts
│   │   └── dateHelpers.ts
│   │
│   ├── data/                # Static data and templates
│   │   └── protocolTemplates.ts
│   │
│   ├── theme/               # Styling and theming
│   │   ├── colors.ts
│   │   └── theme.ts
│   │
│   └── types/               # TypeScript type definitions
│       └── index.ts
│
├── App.tsx                  # Root component
├── index.js                 # App entry point
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript config
```

---

## 🧩 Core Architecture Patterns

### 1. **Offline-First Architecture**

**Philosophy:** App works 100% without internet connection.

**Implementation:**
- Redux Persist stores entire state in AsyncStorage
- All mutations happen locally first
- Firebase sync is optional layer (future feature)

**Data Flow:**
```
User Action → Redux Action → Reducer → AsyncStorage
                                    ↓
                              React Component Re-render
```

### 2. **Component-Based UI**

**Pattern:** Atomic Design (atoms → molecules → organisms)

**Hierarchy:**
- **Atoms:** Text, Button, Icon (from React Native Paper)
- **Molecules:** DoseCard, ProtocolCard, CycleProgress
- **Organisms:** Screen components
- **Pages:** Screens with navigation

### 3. **State Management**

**Redux Toolkit** with typed hooks:

```typescript
// Typed hooks for type-safe state access
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

**State Slices:**
- `protocols`: All protocols (active + inactive)
- `doses`: Dose logs and scheduled doses
- `user`: Profile and progress data
- `settings`: App preferences

---

## 🔄 Data Flow

### Example: Logging a Dose

```
1. User taps "Log Dose" button
   ↓
2. DoseLogScreen renders
   ↓
3. User fills form and taps "Save"
   ↓
4. dispatch(addDoseLog(doseLog))
   ↓
5. dosesSlice.reducer updates state
   ↓
6. Redux Persist saves to AsyncStorage
   ↓
7. HomeScreen re-renders with updated data
   ↓
8. Notification cancelled for that dose
```

### Example: Cycle Management

```
1. Protocol activated with cycled compound
   ↓
2. getCycleStatus(compound) called
   ↓
3. Calculates days since cycle start
   ↓
4. Returns { isActive, currentDay, progress }
   ↓
5. CycleProgress component renders progress bar
   ↓
6. If cycle ending (3 days left):
   ↓
7. scheduleCycleEndingNotification()
```

---

## 🧠 Key Services

### 1. **Cycle Manager** (`services/cycleManager.ts`)

**Purpose:** Calculate cycle status and schedule logic

**Key Functions:**
- `getCycleStatus()` - Current cycle day and progress
- `isDoseScheduledToday()` - Check if dose should be taken today
- `getNextDoseDate()` - Find next scheduled dose
- `isCycleEndingSoon()` - Alert when cycle approaching end

**Algorithm:**
```typescript
if (daysSinceStart < cycleDays) {
  // Active cycle
  return { isActive: true, progress: ... }
} else if (daysSinceStart < cycleDays + offDays) {
  // Off period
  return { isActive: false, nextStart: ... }
} else {
  // Auto-restart cycle
  // (handle multiple completed cycles)
}
```

### 2. **Notification Service** (`services/notificationService.ts`)

**Purpose:** Schedule and manage local notifications

**Key Functions:**
- `initializeNotifications()` - Set up on app start
- `scheduleDoseNotification()` - Schedule reminder for single dose
- `scheduleDailyNotifications()` - Schedule all today's doses
- `cancelDoseNotification()` - Cancel when dose logged

**Flow:**
```typescript
scheduleDoseNotification(dose, 15) // 15 min before
  ↓
Calculate notification time (scheduledTime - 15min)
  ↓
PushNotification.localNotificationSchedule({
  id: dose.id,
  title: "💉 BPC-157 Dose Reminder",
  message: "250 mcg dose in 15 minutes"
})
```

### 3. **Firebase Service** (`services/firebaseService.ts`)

**Purpose:** Cloud sync and authentication (future)

**Modules:**
- `authService` - Sign up, sign in, sign out
- `firestoreService` - CRUD for protocols, doses, progress
- `exportUserData()` - Export all data to JSON

**Note:** Currently stubbed out. Needs Firebase config files to enable.

---

## 📊 State Schema

### Protocols Slice

```typescript
{
  protocols: Protocol[],        // All protocols
  activeProtocols: Protocol[],  // Filtered active
  loading: boolean,
  error: string | null
}
```

### Doses Slice

```typescript
{
  doseLogs: DoseLog[],          // Historical logs
  scheduledDoses: ScheduledDose[], // Upcoming
  todayDoses: ScheduledDose[],  // Today only
  loading: boolean,
  error: string | null
}
```

### User Slice

```typescript
{
  profile: UserProfile | null,
  progressData: ProgressData[],  // Daily metrics
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null
}
```

### Settings Slice

```typescript
{
  notificationsEnabled: boolean,
  reminderMinutes: number,  // 5, 10, 15, 30
  timezone: string,
  units: 'metric' | 'imperial',
  theme: 'dark' | 'light'
}
```

---

## 🎨 Styling System

### Theme Structure

```typescript
// colors.ts
export const colors = {
  primary: '#1E3A8A',      // Deep blue
  accent: '#06B6D4',       // Cyan
  success: '#10B981',      // Green
  warning: '#F59E0B',      // Amber
  error: '#EF4444',        // Red
  background: '#0F172A',   // Dark background
  surface: '#1E293B',      // Card background
  text: '#F1F5F9',         // Primary text
  textSecondary: '#94A3B8' // Secondary text
}

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48
}

export const fontSize = {
  xs: 12, sm: 14, md: 16, lg: 18, xl: 20, xxl: 24, xxxl: 32
}
```

### Design Principles

1. **Dark Mode First:** Reduces eye strain, professional aesthetic
2. **High Contrast:** Ensures readability in all conditions
3. **Consistent Spacing:** Uses multiples of 4px
4. **Color Semantics:** 
   - Blue = Actions/Primary
   - Cyan = Highlights/Info
   - Green = Success/Completed
   - Amber = Warnings/Alerts
   - Red = Errors/Overdue

---

## 🔧 Utilities

### Calculator (`utils/calculator.ts`)

Peptide reconstitution math:

```typescript
calculateDose(5, 2, 250, 'mcg')
// Input:  5mg peptide in 2ml water, want 250mcg dose
// Output: { volumeMl: "0.10", units: 10 }
// Meaning: Draw 0.10ml (10 units on insulin syringe)
```

### Date Helpers (`utils/dateHelpers.ts`)

Common date operations:

```typescript
formatCountdown("2024-01-15T14:30:00Z")
// → "2h 15m" (if current time is 12:15)

getRelativeDateString("2024-01-14T12:00:00Z")
// → "Yesterday"

isTodayScheduled(['Mon', 'Wed', 'Fri'])
// → true (if today is Monday, Wednesday, or Friday)
```

---

## 🧪 Protocol Templates

### Template Structure

```typescript
{
  name: string,
  description: string,
  isCustom: boolean,
  compounds: [
    {
      id: string,
      name: string,
      dose: number,
      unit: 'mg' | 'mcg' | 'ml' | 'IU',
      frequency: 'daily' | 'custom' | 'weekly',
      times: ['08:00', '20:00'],  // HH:MM
      days: ['Mon', 'Wed', 'Fri'], // Optional
      cycleType: 'continuous' | 'cycle',
      cycleDays: 30,    // Optional
      offDays: 30,      // Optional
      injectionSites: ['Abdomen', 'Thigh']
    }
  ]
}
```

### Included Templates

1. **Longevity Stack** - Anti-aging and longevity
2. **Performance Stack** - Energy and mitochondrial support
3. **Body Composition** - Fat loss and muscle gain
4. **Recovery Stack** - Injury healing and tissue repair
5. **Cognitive Stack** - Mental clarity and neuroprotection

---

## 🔐 Type Safety

### Key TypeScript Interfaces

```typescript
// Core domain types
interface Protocol {
  id: string;
  name: string;
  compounds: Compound[];
  isActive: boolean;
  // ...
}

interface Compound {
  id: string;
  name: string;
  dose: number;
  cycleType: 'continuous' | 'cycle';
  // ...
}

interface DoseLog {
  id: string;
  compoundId: string;
  scheduledTime: string;  // ISO 8601
  actualTime: string;
  completed: boolean;
  // ...
}
```

**Benefits:**
- Compile-time error detection
- IntelliSense autocomplete
- Refactoring safety
- Self-documenting code

---

## 🚀 Performance Optimizations

### 1. **Redux Persist**
- Async rehydration
- Selective state persistence
- Minimal impact on startup time

### 2. **Component Memoization**
```typescript
// Not needed yet (premature optimization)
// Add React.memo() if re-render issues arise
```

### 3. **Lazy Loading**
- Screens load on-demand via navigation
- Large data (charts) renders after mount

### 4. **Date Calculations**
- Cached in component state when expensive
- Re-calculated only when dependencies change

---

## 🔄 Future Architecture Plans

### Phase 2: Cloud Sync
```
Local State (Redux) ⟷ Firestore
                    ↓
            Conflict Resolution
                    ↓
            Last-Write-Wins
```

### Phase 3: Real-Time Updates
```
Firestore.onSnapshot() → Redux Action → UI Update
```

### Phase 4: Offline Queue
```
Action (offline) → Queue → Sync when online → Dequeue
```

---

## 🧪 Testing Strategy (Future)

### Unit Tests
- Utils: calculator.ts, dateHelpers.ts
- Services: cycleManager.ts logic
- Reducers: Redux slices

### Integration Tests
- Redux store interactions
- Navigation flows
- Notification scheduling

### E2E Tests
- Full user flows (Detox)
- Critical paths: log dose, start protocol

---

## 📝 Code Style

### Conventions

1. **TypeScript strict mode** - No implicit any
2. **Functional components** - Hooks over classes
3. **Named exports** - Except for screen components
4. **Async/await** - Prefer over promises
5. **Early returns** - Reduce nesting

### Example

```typescript
// ❌ Bad
export default function MyComponent(props: any) {
  if (props.data) {
    return <View>{props.data.map(...)}</View>
  } else {
    return <Text>No data</Text>
  }
}

// ✅ Good
interface MyComponentProps {
  data: DataType[];
}

const MyComponent: React.FC<MyComponentProps> = ({ data }) => {
  if (data.length === 0) {
    return <Text>No data</Text>;
  }

  return (
    <View>
      {data.map((item) => ...)}
    </View>
  );
};

export default MyComponent;
```

---

## 🔗 Dependencies

### Production
- `react-native` - Framework
- `@reduxjs/toolkit` - State management
- `react-native-paper` - UI components
- `react-native-chart-kit` - Charts
- `react-native-push-notification` - Local notifications
- `@react-native-async-storage/async-storage` - Storage
- `victory-native` - Advanced charts (future)

### Dev
- `typescript` - Type safety
- `@types/*` - Type definitions
- `eslint` - Linting
- `prettier` - Formatting

---

## 📚 Learning Resources

- **React Native:** https://reactnative.dev
- **Redux Toolkit:** https://redux-toolkit.js.org
- **React Native Paper:** https://callstack.github.io/react-native-paper/
- **TypeScript:** https://www.typescriptlang.org/docs/

---

**This architecture is designed for scalability, maintainability, and developer experience. 🏗️**
