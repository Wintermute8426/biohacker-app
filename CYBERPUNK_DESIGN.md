# 🌃 Cyberpunk Design Reference

## Aesthetic Overview

This app uses a **Wintermute / Neuromancer** inspired cyberpunk aesthetic - a tactical biohacker interface that looks like operating a futuristic medical terminal.

---

## 🎨 Color Palette

### Primary Colors
```typescript
primary: '#00FFFF'    // Cyan neon (main accent)
secondary: '#FF00FF'  // Magenta neon (section headers)
accent: '#00FF00'     // Green terminal (success, status)
```

### Semantic Colors
```typescript
success: '#00FF00'   // Green neon (enabled states)
warning: '#FFD700'   // Gold neon (caution)
error: '#FF0000'     // Red neon (danger, sign out)
info: '#00FFFF'      // Cyan info
```

### Backgrounds
```typescript
background: '#000000'      // Pure black void
surface: '#0A0E27'         // Dark blue-black panel
surfaceLight: '#1a1f3a'    // Lighter surface
surfaceGlow: '#0A0E2780'   // Surface with transparency
```

### Borders
```typescript
border: '#00FFFF'          // Cyan border (primary)
borderSecondary: '#FF00FF' // Magenta border
borderAccent: '#00FF00'    // Green border
```

---

## 📝 Typography

### Font Family
- **Primary:** `'Courier New'` (cross-platform monospace)
- **Fallback:** `'Consolas'` (Windows), `'Menlo'` (macOS/iOS)

### Font Sizes
```typescript
xs: 10px
sm: 12px
md: 14px
lg: 16px
xl: 18px
xxl: 20px
xxxl: 24px
display: 32px
```

### Text Styles

**Terminal Headers:**
```
>> PROTOCOL LIBRARY
>> DOSE LOG
>> PROGRESS METRICS
```

**Status Indicators:**
```
[ENABLED]
[DISABLED]
[7D]
[30D]
[HH:MM:SS]
```

**System Messages:**
```
SYSTEM.STATUS: ONLINE
INJECTION.RECORDING
CONFIGURATION.INTERFACE.v1.0
```

---

## ✨ Visual Effects

### Neon Glow
All text and cards have shadow-based glow effects:

```typescript
textGlow: {
  cyan: {
    textShadowColor: '#00FFFF',
    textShadowRadius: 10,
  },
  magenta: {
    textShadowColor: '#FF00FF',
    textShadowRadius: 10,
  },
  green: {
    textShadowColor: '#00FF00',
    textShadowRadius: 10,
  },
}
```

### Pulsing Animation
Active elements pulse between opacity 0.8 and 1.0 over 1 second:

```typescript
Animated.loop(
  Animated.sequence([
    Animated.timing(pulseAnim, { toValue: 1.05, duration: 1000 }),
    Animated.timing(pulseAnim, { toValue: 1, duration: 1000 }),
  ])
).start()
```

### Border Shift
Some cards cycle through colors over 6 seconds:

```typescript
borderColor.interpolate({
  inputRange: [0, 1, 2, 3],
  outputRange: [
    colors.primary,    // Cyan
    colors.secondary,  // Magenta
    colors.accent,     // Green
    colors.primary,    // Back to cyan
  ],
})
```

### Matrix Rain
Falling characters with peptide codes:
- Characters: `NAD+`, `BPC`, `TB5`, `0xFF`, `mg`, `mcg`, `█`, `▓`, `>`, `*`
- Speed: Random 1-3x
- Color: Green (#00FF00)
- Glow: Cyan shadow

### CRT Scanlines
- Horizontal line overlay
- Animated vertical scanline sweeping down
- Creates retro monitor aesthetic

---

## 🧩 Component Anatomy

### NeonText
```tsx
<NeonText 
  size="lg" 
  color="cyan" 
  glow 
  terminal  // Adds >> prefix
  status    // Wraps in [brackets]
>
  PROTOCOL LIBRARY
</NeonText>

// Renders: >> PROTOCOL LIBRARY (with cyan glow)
```

### GlowingCard
```tsx
<GlowingCard 
  glowColor="cyan" 
  pulse           // Pulsing animation
  borderShift     // Color-shifting border
>
  {children}
</GlowingCard>
```

### PulsingButton
```tsx
<PulsingButton 
  onPress={handleSave} 
  color="cyan"
>
  <NeonText size="lg" color="cyan" glow terminal>
    COMMIT TO LOG
  </NeonText>
</PulsingButton>
```

### TerminalInput
```tsx
<TerminalInput
  placeholder="SEARCH.PROTOCOLS..."
  value={searchQuery}
  onChangeText={setSearchQuery}
/>
```

---

## 📱 Screen-Specific Design

### HomeScreen
- **Background:** Matrix rain (20 columns)
- **Header:** `>> BIOHACKER` in display size
- **Time:** `[HH:MM:SS] SYSTEM.STATUS: ONLINE`
- **Sections:** Terminal headers (`>> NEXT DOSE`, `>> TODAY.SCHEDULE`)
- **Cards:** DoseCards with cyan/magenta glow
- **Footer:** Quick action buttons (cyan/magenta/green)

### ProtocolLibraryScreen
- **Background:** Matrix rain
- **Header:** `>> PROTOCOL LIBRARY`
- **Search:** TerminalInput with cyan border
- **Filters:** `[ALL]` `[ACTIVE]` `[TEMPLATES]` status badges
- **Protocol cards:** Pulsing cyan glow (active), static green (inactive)
- **Templates:** Color-shifting borders
- **FAB:** Cyan neon + button

### DoseLogScreen
- **Background:** Matrix rain
- **Header:** `>> DOSE LOG` + `[HH:MM:SS] INJECTION.RECORDING`
- **Sections:** Color-coded cards (cyan/magenta/green/red)
- **Inputs:** TerminalInput style
- **Units:** `[MG]` `[MCG]` `[ML]` `[IU]` status badges
- **Sites:** Neon-highlighted chips
- **Side effects:** Red neon (danger aesthetic)
- **Save:** Pulsing cyan button

### ProgressScreen
- **Background:** Matrix rain
- **Header:** `>> PROGRESS METRICS` + `SYSTEM.ANALYTICS.MODULE`
- **Time range:** `[7D]` `[30D]` `[90D]` badges
- **Energy chart:** Cyan neon line with glow
- **Weight chart:** Magenta neon line with glow
- **Stats:** Pulsing cards (cyan/magenta/green)
- **Tables:** Terminal-indexed lists `[01]` `[02]` `[03]`
- **Activity log:** Status badges for dates

### SettingsScreen
- **Background:** Matrix rain
- **Header:** `>> SYSTEM CONFIG` + `CONFIGURATION.INTERFACE.v1.0`
- **Sections:** Magenta terminal headers
- **Settings:** Cyan/green GlowingCards
- **Toggles:** `[ENABLED]` / `[DISABLED]` status
- **Reminder:** `[5M]` `[10M]` `[15M]` `[30M]` badges
- **Info:** `[0.1.0-MVP]` version badge
- **Sign out:** Red pulsing button

---

## 🎯 Design Principles

### 1. Terminal First
Everything looks like terminal output:
- Monospace fonts everywhere
- Status indicators in brackets
- Command-style headers with `>>`
- Uppercase for system messages

### 2. Neon Glow Always
Every interactive element glows:
- Text has shadow glow
- Cards have border glow
- Buttons pulse
- Active states glow brighter

### 3. Pure Black Background
Never use gray backgrounds:
- #000000 for main background
- #0A0E27 for raised surfaces
- No gradients (sharp contrast)

### 4. Minimal Border Radius
Sharp edges, not rounded:
- 2px (sharp)
- 4px (medium)
- 6px (max for cards)
- Never use 16px+ rounded corners

### 5. Color Coding
Consistent color meaning:
- **Cyan:** Primary actions, active states
- **Magenta:** Section headers, alternating highlights
- **Green:** Success, enabled, terminal text
- **Red:** Danger, errors, sign out
- **Gold:** Warnings (rarely used)

### 6. Animation Purpose
Animations convey state:
- **Pulsing:** Active/important
- **Border shift:** Interactive/selectable
- **Matrix rain:** Background ambiance
- **Scanlines:** Retro aesthetic

---

## 📐 Spacing System

```typescript
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
xxl: 48px
```

**Usage:**
- Use `xs` for tight gaps (status badges)
- Use `sm` for chip gaps
- Use `md` for card padding
- Use `lg` for screen padding
- Use `xl` for section spacing
- Use `xxl` for bottom padding

---

## 🔧 Border Radius System

```typescript
none: 0px
sm: 2px   // Sharp edges (cyberpunk)
md: 4px   // Standard cards
lg: 6px   // Large cards
xl: 8px   // Max radius
full: 9999px  // Circular (avoid)
```

**Prefer `sm` and `md` for cyberpunk aesthetic.**

---

## 🎬 Animation Timings

```typescript
fast: 150ms      // Hover effects
normal: 300ms    // Standard transitions
slow: 500ms      // Modal open/close
pulse: 1000ms    // Breathing animations
glitch: 100ms    // Glitch effects
borderShift: 2000ms  // Color cycling
```

---

## 🌟 Example Code Patterns

### Screen Template
```tsx
<View style={styles.container}>
  <CyberpunkBackground />
  <ScanlineOverlay />
  
  <View style={styles.header}>
    <NeonText size="xxl" color="cyan" glow terminal>
      SCREEN NAME
    </NeonText>
    <NeonText size="sm" color="green">
      [HH:MM:SS] SYSTEM.MODULE.NAME
    </NeonText>
  </View>

  <ScrollView style={styles.content}>
    <GlowingCard glowColor="cyan">
      {/* Content */}
    </GlowingCard>
  </ScrollView>
</View>
```

### Status Badge
```tsx
<NeonText size="xs" color="green" glow status>
  ENABLED
</NeonText>
// Renders: [ENABLED]
```

### Terminal Header
```tsx
<NeonText size="lg" color="magenta" terminal>
  MY SECTION
</NeonText>
// Renders: >> MY SECTION
```

### Time Display
```tsx
const getTimeString = () => {
  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');
  const seconds = currentTime.getSeconds().toString().padStart(2, '0');
  return `[${hours}:${minutes}:${seconds}]`;
};

<NeonText size="sm" color="green">
  {getTimeString()} SYSTEM.STATUS: ONLINE
</NeonText>
```

---

## 🚀 Adding New Screens

When creating a new screen, follow this checklist:

1. ✅ Add `<CyberpunkBackground />` as first child
2. ✅ Add `<ScanlineOverlay />` as second child
3. ✅ Use `NeonText` with `terminal` prop for headers
4. ✅ Wrap content in `GlowingCard` components
5. ✅ Use status badges `[LIKE THIS]` for indicators
6. ✅ Add time display `[HH:MM:SS]` where relevant
7. ✅ Use color coding: cyan (primary), magenta (headers), green (success)
8. ✅ Add pulsing to active/important elements
9. ✅ Use `TerminalInput` for text inputs
10. ✅ Use `PulsingButton` for primary actions

---

## 📦 Component Library

### Background Components
- `CyberpunkBackground` - Matrix rain
- `ScanlineOverlay` - CRT effect

### Text Components
- `NeonText` - Glowing terminal text

### Container Components
- `GlowingCard` - Neon-bordered card

### Input Components
- `TerminalInput` - Cyberpunk text input

### Button Components
- `PulsingButton` - Animated action button
- `QuickActionButton` - Icon + label button

### Data Display Components
- `DoseCard` - Dose information card
- `ProtocolCard` - Protocol summary card
- `CycleProgress` - Cycle progress bar

---

## 🎨 Inspiration

**Visual References:**
- Wintermute AI from *Neuromancer*
- Matrix digital rain
- Retro CRT monitors
- 1980s hacker terminals
- Neon-lit cyberpunk cityscapes

**Core Vibe:**
> "You're not tracking peptides. You're operating a tactical biohacker terminal in a dystopian future where optimization is survival."

---

**Design Status:** ✅ Complete  
**Screens Styled:** 5/5  
**Components:** All cyberpunk-themed  
**Next:** Screenshots + device testing
