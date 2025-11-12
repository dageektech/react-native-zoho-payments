# Troubleshooting Guide

## Common Android Build Errors

### Error: "package com.zoho.payment.checkout does not exist"

This error occurs when the Zoho Payments SDK cannot be resolved during the Android build process. Follow these steps to resolve it:

#### Solution 1: Add Maven Repository to Project-Level build.gradle (REQUIRED)

The most common cause is that the Zoho Maven repository is not added to your **project's** `build.gradle` file.

1. Open `android/build.gradle` in your React Native project (NOT the app-level build.gradle)

2. Add the Zoho Maven repository to the `allprojects` repositories section:

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }  // Add this line
    }
}
```

**Complete example:**

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven {
            // All of React Native (JS, Obj-C sources, Android binaries) is installed from npm
            url("$rootDir/../node_modules/react-native/android")
        }
        maven {
            // Android JSC is installed from npm
            url("$rootDir/../node_modules/jsc-android/dist")
        }
        maven { url 'https://www.jitpack.io' }
        maven { url 'https://maven.zohodl.com' }  // Add Zoho Maven repository
    }
}
```

3. For React Native 0.73+ (using `settings.gradle` instead):

If your project uses `settings.gradle` for dependency resolution, add the repository there:

```gradle
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }  // Add this line
    }
}
```

#### Solution 2: Clean and Rebuild

After adding the Maven repository:

```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

#### Solution 3: Verify Network Access

The Maven repository `https://maven.zohodl.com` must be accessible from your network. Test accessibility:

```bash
curl -I https://maven.zohodl.com
```

If this fails, check:
- Firewall settings
- Corporate proxy settings
- VPN configuration

If behind a corporate proxy, add proxy settings to `android/gradle.properties`:

```properties
systemProp.http.proxyHost=your-proxy-host
systemProp.http.proxyPort=your-proxy-port
systemProp.https.proxyHost=your-proxy-host
systemProp.https.proxyPort=your-proxy-port
```

#### Solution 4: Force Dependency Resolution

If the issue persists, try forcing dependency resolution:

1. Delete the Gradle cache:
```bash
rm -rf ~/.gradle/caches/
```

2. Delete build folders:
```bash
cd android
rm -rf .gradle build app/build
cd ..
```

3. Rebuild:
```bash
npx react-native run-android
```

### Error: "SDK version mismatch" or "Duplicate class found"

This occurs when there are conflicting versions of dependencies.

**Solution:**

Add this to your app-level `android/app/build.gradle`:

```gradle
android {
    packagingOptions {
        pickFirst 'lib/x86/libc++_shared.so'
        pickFirst 'lib/x86_64/libc++_shared.so'
        pickFirst 'lib/armeabi-v7a/libc++_shared.so'
        pickFirst 'lib/arm64-v8a/libc++_shared.so'
    }
}
```

### Error: "Minimum SDK version"

**Solution:**

Ensure your `android/build.gradle` has minimum SDK version 26 or higher:

```gradle
buildscript {
    ext {
        minSdkVersion = 26  // Must be 26 or higher
        compileSdkVersion = 33
        targetSdkVersion = 33
    }
}
```

## Common iOS Build Errors

### Error: "Module 'ZohoPaymentsSDK' not found"

**Solution:**

1. Install CocoaPods dependencies:
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

2. Clean build folder:
```bash
cd ios
xcodebuild clean
cd ..
```

3. Rebuild:
```bash
npx react-native run-ios
```

### Error: "Undefined symbol" or linking errors

**Solution:**

Ensure your `ios/Podfile` has the correct platform version:

```ruby
platform :ios, '13.0'
```

## Runtime Errors

### Error: "SDK not initialized"

**Cause:** Attempting to call `showCheckout()` before initializing the SDK.

**Solution:**

Always call `initialize()` first:

```javascript
// Initialize once when app starts
useEffect(() => {
  const initSDK = async () => {
    try {
      await ZohoPayments.initialize('YOUR_API_KEY', 'YOUR_ACCOUNT_ID');
    } catch (error) {
      console.error('SDK initialization failed:', error);
    }
  };
  initSDK();
}, []);
```

### Error: "Invalid payment session ID"

**Cause:** Payment session ID is expired, invalid, or not created correctly.

**Solution:**

1. Ensure payment session is created from your backend server
2. Use the session immediately after creation (sessions may expire)
3. Verify your backend is calling the correct Zoho Payments API endpoint

Example backend call:
```javascript
// Node.js example
const response = await fetch('https://payments.zoho.in/api/v1/paymentsession', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Zoho-oauthtoken YOUR_ACCESS_TOKEN'
  },
  body: JSON.stringify({
    amount: 1000,
    currency: 'INR',
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9876543210'
    }
  })
});

const data = await response.json();
return data.payment_session.id;
```

### Error: "Another checkout is already in progress"

**Cause:** Attempting to open multiple checkout widgets simultaneously.

**Solution:**

Only one checkout can be active at a time. Ensure previous checkout is completed:

```javascript
const [isCheckoutInProgress, setIsCheckoutInProgress] = useState(false);

const handlePayment = async () => {
  if (isCheckoutInProgress) {
    Alert.alert('Error', 'A payment is already in progress');
    return;
  }

  setIsCheckoutInProgress(true);
  try {
    const result = await ZohoPayments.showCheckout(options);
    // Handle success
  } catch (error) {
    // Handle error
  } finally {
    setIsCheckoutInProgress(false);
  }
};
```

## Network Issues

### Error: "Network request failed" or timeout errors

**Solution:**

1. Verify internet connectivity
2. Check if Zoho Payments API endpoints are accessible
3. Add network security configuration for Android (if needed)

For Android, ensure `android/src/main/AndroidManifest.xml` has:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

For Android 9+ (API 28+), if using HTTP endpoints, add network security config:

Create `android/app/src/main/res/xml/network_security_config.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <base-config cleartextTrafficPermitted="true">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>
</network-security-config>
```

Reference it in `AndroidManifest.xml`:

```xml
<application
    android:networkSecurityConfig="@xml/network_security_config"
    ...>
```

## Verification Checklist

Before reporting an issue, verify:

- [ ] Maven repository (`https://maven.zohodl.com`) is added to project-level `build.gradle`
- [ ] Minimum SDK version is 26 or higher (Android)
- [ ] Minimum iOS version is 13.0 (iOS)
- [ ] Clean build performed after configuration changes
- [ ] Network connectivity and firewall settings allow access to Zoho servers
- [ ] SDK is initialized before calling `showCheckout()`
- [ ] Payment session ID is valid and created from backend
- [ ] Using latest version of the package: `npm update react-native-zoho-payments`

## Still Having Issues?

1. **Enable verbose logging:**
   - Android: `cd android && ./gradlew assembleDebug --stacktrace --info`
   - iOS: Check Xcode console for detailed error messages

2. **Check package version:**
   ```bash
   npm list react-native-zoho-payments
   ```

3. **Verify React Native setup:**
   ```bash
   npx react-native doctor
   ```

4. **Create a minimal reproduction:**
   - Use the example app in this package
   - If example works but your app doesn't, compare configurations

## Getting Help

When reporting issues, please include:

1. Error message (complete stack trace)
2. Operating system and version
3. React Native version
4. Package version
5. Relevant configuration files:
   - `android/build.gradle`
   - `android/app/build.gradle`
   - `package.json`
6. Steps to reproduce
7. Output of `npx react-native doctor`

## Useful Commands

```bash
# Clean everything and rebuild
cd android
./gradlew clean
cd ..
rm -rf node_modules
rm -rf ios/Pods
rm -rf ios/Podfile.lock
npm install
cd ios && pod install && cd ..
npx react-native run-android
# or
npx react-native run-ios

# Check React Native environment
npx react-native doctor

# View detailed build logs
cd android
./gradlew assembleDebug --stacktrace --info > build.log 2>&1
```

## Additional Resources

- [Zoho Payments Documentation](https://www.zoho.com/in/payments/developerdocs/)
- [Zoho Payments Android Integration](https://www.zoho.com/in/payments/developerdocs/android/)
- [Zoho Payments iOS Integration](https://www.zoho.com/in/payments/developerdocs/iOS/)
- [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting)

