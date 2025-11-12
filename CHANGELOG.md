# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] - 2025-11-12

### Added
- Comprehensive TROUBLESHOOTING.md guide
- QUICK_SETUP.md for faster onboarding
- Detailed solution for common Android build error: "package com.zoho.payment.checkout does not exist"

### Improved
- Enhanced README.md with prominent troubleshooting notices
- Clearer Android setup instructions emphasizing Maven repository requirement
- Added support for React Native 0.73+ with settings.gradle configuration
- Better documentation structure with quick links to troubleshooting

### Fixed
- Documentation now clearly states that Zoho Maven repository MUST be added to project-level build.gradle
- Added network troubleshooting steps for corporate proxies and firewalls

## [1.0.1] - 2025-11-11

### Fixed
- Minor documentation improvements

## [1.0.0] - 2025-11-11

### Added
- Initial release of react-native-zoho-payments
- Support for Android platform (SDK 1.0.0)
- Support for iOS platform (SDK 1.0.0)
- SDK initialization with API key and account ID
- Checkout widget integration
- Support for multiple payment methods:
  - Credit/Debit Cards
  - Net Banking
  - UPI
- Promise-based JavaScript API
- Comprehensive error handling
- Example React Native application
- Complete documentation and integration guide
- Security best practices documentation

### Platform Support
- Android: Minimum SDK 26 (Android 8.0)
- iOS: Minimum version 13.0
- React Native: 0.60+

### Features
- Initialize SDK with credentials
- Show checkout widget with custom options
- Receive payment success/failure callbacks
- Get payment ID and signature for verification
- Pre-select payment method
- Custom payment descriptions and invoice numbers

[1.0.0]: https://github.com/yourusername/react-native-zoho-payments/releases/tag/v1.0.0

