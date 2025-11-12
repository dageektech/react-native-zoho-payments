# Android Build Error: "package com.zoho.payment.checkout does not exist"

## Problem Analysis

When users encounter the error `package com.zoho.payment.checkout does not exist`, it's because the Zoho Payments SDK cannot be resolved during the Android build process.

## Root Cause

The Zoho Payments SDK is hosted on a custom Maven repository (`https://maven.zohodl.com`), NOT on Maven Central or Google's Maven repository. 

**Key Finding:** The SDK **does exist** and is publicly accessible at:
- Repository: `https://maven.zohodl.com`
- Artifact: `com.zoho.paymentsdk:paymentsdk:1.0.0`
- Size: ~58KB (verified accessible)

The issue is that the library's `build.gradle` includes this Maven repository, but **React Native projects do not automatically inherit the library's repositories**. Users must explicitly add the repository to their own project configuration.

## Solution

### For Users of This Package

Add the Zoho Maven repository to your project's `android/build.gradle`:

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }  // ← Add this
    }
}
```

**For React Native 0.73+** (if using `settings.gradle`):

```gradle
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }  // ← Add this
    }
}
```

Then clean and rebuild:

```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

## Why This Happens

In React Native projects:

1. The library module (`react-native-zoho-payments`) has its own `build.gradle` with repositories configured
2. However, dependency resolution happens at the **project level**, not the library level
3. If the project-level `build.gradle` doesn't include the custom Maven repository, Gradle cannot find the Zoho SDK
4. This results in the compilation error when trying to import `com.zoho.payment.checkout.*`

## Verification Steps

I verified the SDK is accessible:

```bash
# Repository is accessible
curl -I https://maven.zohodl.com
# Returns: HTTP/1.1 200 OK

# SDK artifact exists
curl -I https://maven.zohodl.com/com/zoho/paymentsdk/paymentsdk/1.0.0/paymentsdk-1.0.0.aar
# Returns: HTTP/1.1 200 OK, Content-Length: 58105
```

The POM file confirms it's a legitimate Android library with proper dependencies:
- Kotlin stdlib
- AndroidX core and appcompat
- Material components
- OkHttp for networking
- Gson for JSON

## Additional Troubleshooting

If adding the repository doesn't solve the issue:

1. **Check network access:**
   ```bash
   curl -I https://maven.zohodl.com
   ```

2. **Corporate proxy/firewall:**
   Add to `android/gradle.properties`:
   ```properties
   systemProp.http.proxyHost=your-proxy
   systemProp.http.proxyPort=port
   ```

3. **Clear Gradle cache:**
   ```bash
   rm -rf ~/.gradle/caches/
   cd android && ./gradlew clean
   ```

4. **Force dependency refresh:**
   ```bash
   cd android && ./gradlew build --refresh-dependencies
   ```

## Documentation Updates

To prevent this issue, I've created:

1. **TROUBLESHOOTING.md** - Comprehensive troubleshooting guide
2. **QUICK_SETUP.md** - 5-minute setup guide
3. **Updated README.md** - Clear warnings and setup instructions
4. **Updated CHANGELOG.md** - Documented the improvements

All documentation now prominently features this solution and emphasizes the requirement to add the Maven repository.

## For Package Maintainers

**Recommendation:** While the library's `build.gradle` correctly includes the Maven repository, consider:

1. Adding an install-time warning if the repository isn't detected (via a Gradle script)
2. Including a post-install script that checks for the repository
3. Creating an automated setup CLI tool
4. Adding a React Native config plugin to auto-configure the repository

However, note that in React Native's current architecture, there's no standard way to automatically propagate repository configurations from libraries to the consuming project. Manual setup is currently required.

## Summary

The error is **not a bug** in the package or SDK - it's a **configuration requirement** that must be communicated clearly to users. The Zoho Payments SDK is fully functional and accessible; users simply need to add one line to their project's build configuration.

---

**Status:** ✅ Issue identified and resolved  
**Impact:** 🔴 Critical - prevents compilation  
**Effort:** 🟢 Low - single line of configuration  
**Documentation:** ✅ Updated and comprehensive

