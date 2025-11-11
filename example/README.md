# Zoho Payments Example App

This is an example React Native application demonstrating the integration of `react-native-zoho-payments` plugin.

## Prerequisites

- Node.js >= 16
- React Native development environment set up for Android and/or iOS
- For iOS: Xcode and CocoaPods installed
- For Android: Android Studio and Android SDK

## Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. For iOS, install CocoaPods:

```bash
cd ios
pod install
cd ..
```

## Running the Example

### Android

```bash
npm run android
# or
yarn android
```

### iOS

```bash
npm run ios
# or
yarn ios
```

## Using the Example

1. **Initialize the SDK**: Enter your Zoho Payments API Key and Account ID, then tap "Initialize"
2. **Configure Payment**: Fill in the payment details including:
   - Payment Session ID (obtain from your backend)
   - Customer information
   - Select payment method
3. **Proceed to Payment**: Tap the button to launch the Zoho Payments checkout widget

## Getting Payment Session ID

The Payment Session ID must be obtained from your backend server by calling the Zoho Payments API:

```bash
POST https://payments.zoho.in/api/v1/paymentsession
```

See [Zoho Payments API Documentation](https://www.zoho.com/in/payments/api/v1/payment-session/#create-payment-session) for details.

## Note

This is a demo application. In production, you should:
- Never expose API keys in the client app
- Always create payment sessions from your secure backend server
- Verify payment signatures on your backend
- Implement proper error handling and logging

