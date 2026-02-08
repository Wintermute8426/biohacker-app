# GitHub Repository Setup Instructions

## Current Status ✅

- [x] Git repository initialized
- [x] Bundle identifiers fixed (iOS: `ai.wintermute.biohacker`, Android: `com.biohacker`)
- [x] GitHub Actions workflow created
- [x] All code committed locally
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Actions running

## Step 1: Create GitHub Repository (5 minutes)

### Option A: Using GitHub Web Interface

1. Go to https://github.com/new
2. Repository settings:
   - **Owner**: roozbeh (or your GitHub username)
   - **Repository name**: `biohacker-app`
   - **Description**: "Peptide protocol tracker with cyberpunk UI - React Native app"
   - **Visibility**: 
     - **Public** (recommended - free GitHub Actions)
     - OR **Private** (requires GitHub Pro for macOS runners)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
3. Click **"Create repository"**

### Option B: Using GitHub CLI (if installed)

```bash
gh repo create biohacker-app \
  --public \
  --description "Peptide protocol tracker with cyberpunk UI - React Native app" \
  --source=. \
  --remote=origin \
  --push
```

## Step 2: Push Code to GitHub (2 minutes)

After creating the repository on GitHub, copy the repository URL and run:

```bash
cd ~/.openclaw/workspace/biohacker-app

# Add remote (replace URL with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/biohacker-app.git

# OR if you prefer SSH:
# git remote add origin git@github.com:YOUR_USERNAME/biohacker-app.git

# Rename branch to main (GitHub default)
git branch -M main

# Push code
git push -u origin main
```

**Example with actual URL:**
```bash
git remote add origin https://github.com/roozbeh/biohacker-app.git
git branch -M main
git push -u origin main
```

## Step 3: Verify GitHub Actions Started

1. Go to your repository on GitHub
2. Click the **"Actions"** tab
3. You should see the workflow **"Test iOS & Android"** running
4. Click on it to view live logs

## Step 4: Monitor Build Progress (~15-20 minutes)

### iOS Build (macOS runner)
- Checkout code
- Install Node.js & npm dependencies
- Install CocoaPods
- Build iOS app with Xcode
- Launch iPhone 15 simulator
- Capture screenshots
- Upload artifacts

**Expected time**: ~10-15 minutes

### Android Build (Ubuntu runner)
- Checkout code
- Install Node.js, Java, Android SDK
- Build Android APK
- Launch Android emulator (Nexus 6, API 29)
- Install and run app
- Capture screenshots
- Upload artifacts

**Expected time**: ~10-15 minutes

## Step 5: Download Screenshots & Build Artifacts

Once the workflow completes:

1. Go to the workflow run page
2. Scroll to **"Artifacts"** section at the bottom
3. Download:
   - `ios-screenshots` (ZIP file with iOS screenshots)
   - `android-screenshots` (ZIP file with Android screenshots)
   - `android-apk` (Debug APK you can install on real devices)

## Expected Artifacts

```
ios-screenshots/
  ├── 01-home.png          # iOS home screen

android-screenshots/
  ├── 01-home.png          # Android home screen

android-apk/
  └── app-debug.apk        # Installable Android app
```

## Troubleshooting

### If iOS build fails:
- Check CocoaPods installation logs
- Verify Xcode version (should be latest on `macos-latest`)
- Check bundle identifier is set correctly

### If Android build fails:
- Check Gradle build logs
- Verify Java 17 is being used
- Check emulator boot logs

### If no screenshots captured:
- This is expected for the first run (no E2E navigation yet)
- We'll only get home screen initially
- Next iteration will add Maestro/Detox for multi-screen screenshots

## Next Steps (After First Run)

1. ✅ Verify builds complete successfully
2. ✅ Download and review screenshots
3. 📋 Create `CLOUD_TEST_REPORT.md` with findings
4. 🔧 Add Maestro for automated navigation (if needed)
5. 📸 Capture all 5 screens (Home, Protocols, Log, Progress, Settings)

## GitHub Actions Quotas

**Free tier limits:**
- macOS runners: 2,000 minutes/month
- Ubuntu runners: 3,000 minutes/month
- This test uses ~15-20 minutes total
- **You have plenty of quota for testing!**

## Notes

- Builds run automatically on every push to `main` branch
- You can also trigger manually from Actions tab → "Run workflow"
- Artifacts are kept for 90 days by default
- First run might be slower (downloading dependencies)
- Subsequent runs will be faster (caching enabled)

---

**Ready to create the repo and push!** 🚀
