# Building APK for City Transit Authority App

## Prerequisites

1. **Expo Account**: You need a free Expo account
   - Sign up at: https://expo.dev/signup
   - Or login at: https://expo.dev/login

2. **EAS CLI**: Already installed ✅

## Steps to Build APK

### Method 1: Cloud Build (Recommended - No Android SDK needed)

1. **Login to Expo** (run in terminal):
   ```bash
   eas login
   ```
   Enter your Expo email and password when prompted.

2. **Configure the project** (first time only):
   ```bash
   eas build:configure
   ```

3. **Build the APK**:
   ```bash
   eas build -p android --profile preview
   ```
   
   This will:
   - Build your app in the cloud
   - Generate an APK file
   - Provide a download link when complete (usually takes 10-20 minutes)

4. **Download the APK**:
   - After the build completes, you'll get a URL to download the APK
   - Or check: https://expo.dev/accounts/[your-username]/projects/city-transit-authority/builds

### Method 2: Local Build (Requires Android SDK)

If you have Android Studio installed:

1. **Install Android SDK** (if not already installed)
2. **Set up environment variables**:
   - `ANDROID_HOME` pointing to your Android SDK location
   - Add `platform-tools` and `tools` to your PATH

3. **Build locally**:
   ```bash
   eas build -p android --profile preview --local
   ```

## Build Profiles

The `eas.json` file includes three profiles:
- **preview**: Builds APK for testing (no Google Play Store)
- **production**: Builds APK for release
- **development**: For development builds

## Notes

- The first build may take longer (15-30 minutes)
- Subsequent builds are usually faster (10-15 minutes)
- APK files are typically 20-50 MB in size
- The APK can be installed directly on Android devices

## Troubleshooting

If you encounter issues:
1. Make sure you're logged in: `eas whoami`
2. Check your app.json configuration
3. Ensure all dependencies are installed: `npm install`
4. Try clearing cache: `expo start --clear`



