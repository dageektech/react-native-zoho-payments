# React Native Zoho Payments - Project Structure

This document provides an overview of the project structure and key files.

## Root Directory

```
react-native-zoho-payments/
├── android/                          # Android native module
│   ├── src/main/
│   │   ├── AndroidManifest.xml
│   │   └── java/com/zohopayments/
│   │       ├── ZohoPaymentsModule.java    # Main Android native module
│   │       └── ZohoPaymentsPackage.java   # Package registration
│   └── build.gradle                       # Android build configuration
│
├── ios/                              # iOS native module
│   ├── ZohoPaymentsModule.h         # Header file
│   └── ZohoPaymentsModule.m         # Objective-C implementation
│
├── src/                              # JavaScript bridge layer
│   └── index.js                      # Main JavaScript API
│
├── example/                          # Example React Native app
│   ├── android/                      # Example Android app
│   ├── ios/                          # Example iOS app
│   ├── App.js                        # Example app UI
│   ├── index.js                      # App entry point
│   ├── package.json                  # Example app dependencies
│   └── README.md                     # Example app documentation
│
├── package.json                      # Plugin package configuration
├── react-native.config.js            # React Native CLI configuration
├── react-native-zoho-payments.podspec # iOS CocoaPods specification
├── README.md                         # Main documentation
├── LICENSE                           # MIT license
├── CHANGELOG.md                      # Version history
├── CONTRIBUTING.md                   # Contribution guidelines
├── .gitignore                        # Git ignore rules
├── .npmignore                        # NPM ignore rules
└── index.js                          # Package entry point
```

## Key Files Explained

### Android Native Module

**`android/src/main/java/com/zohopayments/ZohoPaymentsModule.java`**
- Main Android native module implementation
- Integrates with Zoho Payments Android SDK
- Handles SDK initialization and checkout widget display
- Manages payment callbacks and promises

**`android/build.gradle`**
- Android build configuration
- Includes Zoho Payments Maven repository
- Adds Zoho Payments SDK dependency (v1.0.0)

### iOS Native Module

**`ios/ZohoPaymentsModule.m`**
- Main iOS native module implementation
- Integrates with Zoho Payments iOS SDK
- Handles SDK initialization and checkout widget display
- Manages payment callbacks and promises

**`react-native-zoho-payments.podspec`**
- CocoaPods specification for iOS
- Defines iOS dependencies including Zoho Payments SDK

### JavaScript Bridge

**`src/index.js`**
- JavaScript API that bridges React Native to native modules
- Exports `ZohoPayments` object with methods:
  - `initialize(apiKey, accountId)` - Initialize SDK
  - `showCheckout(options)` - Show payment widget
- Exports `PaymentMethod` enum for payment types
- Includes input validation and error handling

### Configuration Files

**`package.json`**
- NPM package metadata
- Dependencies and peer dependencies
- Package version and description

**`react-native.config.js`**
- React Native CLI configuration
- Defines how the native modules are linked

**`react-native-zoho-payments.podspec`**
- iOS CocoaPods specification
- Defines iOS SDK dependencies

## Example App Structure

The example app demonstrates complete integration:

- **App.js**: Complete UI with payment form and SDK initialization
- **android/**: Android-specific configuration and entry points
- **ios/**: iOS-specific configuration and entry points
- **package.json**: Includes parent plugin as dependency

## Integration Flow

1. **Initialize SDK** (once at app startup)
   - Call `ZohoPayments.initialize(apiKey, accountId)`
   - Native modules initialize Zoho Payments SDK

2. **Create Payment Session** (from backend)
   - Backend calls Zoho Payments API
   - Returns payment session ID

3. **Show Checkout**
   - Call `ZohoPayments.showCheckout(options)` with session ID
   - Native module displays Zoho checkout widget
   - User completes payment

4. **Handle Result**
   - Success: Receive paymentId and signature
   - Failure: Receive error message
   - Verify payment on backend

## Native Dependencies

### Android
- `com.zoho.paymentsdk:paymentsdk:1.0.0`
- Minimum SDK: 26 (Android 8.0)
- Maven repository: https://maven.zohodl.com

### iOS
- `ZPaymentsSDK` version 1.0.0
- Minimum iOS: 13.0
- Installed via CocoaPods

## Development Workflow

### Testing Changes

1. Make changes to native or JavaScript code
2. Navigate to example app: `cd example`
3. Install dependencies: `npm install`
4. Run on platform:
   - Android: `npm run android`
   - iOS: `cd ios && pod install && cd .. && npm run ios`

### Publishing Updates

1. Update version in `package.json`
2. Update `CHANGELOG.md` with changes
3. Build and test on both platforms
4. Publish to npm: `npm publish`

## Security Notes

- API keys should be stored securely (backend, not in app)
- Payment sessions must be created from backend
- Always verify payments on backend after completion
- Use signature verification for additional security

## Support & Resources

- Plugin Documentation: README.md
- Zoho Payments Android Docs: https://www.zoho.com/in/payments/developerdocs/android/
- Zoho Payments iOS Docs: https://www.zoho.com/in/payments/developerdocs/iOS/
- Zoho Payments API: https://www.zoho.com/in/payments/api/

## Next Steps

1. Add TypeScript type definitions
2. Add automated tests
3. Add CI/CD pipeline
4. Add more payment customization options
5. Add webhook handling examples

