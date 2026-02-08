# 🚀 Quick Start - Push to GitHub and Test

## TL;DR - 3 Commands to Test in the Cloud

```bash
# 1. Create GitHub repo at https://github.com/new (name: biohacker-app, public)

# 2. Push code
cd ~/.openclaw/workspace/biohacker-app
git remote add origin https://github.com/YOUR_USERNAME/biohacker-app.git
git branch -M main
git push -u origin main

# 3. Watch: https://github.com/YOUR_USERNAME/biohacker-app/actions
```

**That's it!** GitHub Actions will build both iOS and Android apps and capture screenshots automatically.

---

## 📸 After 15-20 Minutes

Download artifacts from Actions → Workflow run → Artifacts (bottom):
- `ios-screenshots.zip` 
- `android-screenshots.zip`
- `android-apk.zip` (installable Android app!)

---

## 📋 What's Been Set Up

✅ **Git repo initialized & committed**  
✅ **Bundle IDs fixed** (iOS: `ai.wintermute.biohacker`, Android: `com.biohacker`)  
✅ **GitHub Actions workflow** (`.github/workflows/test-ios-android.yml`)  
✅ **Documentation** (setup guides, report template)  
✅ **Helper scripts** (`push-to-github.sh`)

---

## 🎯 Expected Results

**iOS**:
- Builds on macOS runner (~10-15 min)
- Launches iPhone 15 simulator
- Captures home screen screenshot

**Android**:
- Builds on Ubuntu runner (~10-15 min)
- Launches Nexus 6 emulator (API 29)
- Captures home screen screenshot
- Generates installable APK

---

## 🔍 Need More Details?

- **Setup guide**: `GITHUB_SETUP_INSTRUCTIONS.md`
- **Full summary**: `SETUP_COMPLETE.md`
- **Report template**: `CLOUD_TEST_REPORT_TEMPLATE.md`

---

**Status**: ✅ Ready to push!
