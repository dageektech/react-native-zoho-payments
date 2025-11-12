# Zoho Payments Example App Setup

This example demonstrates how to integrate Zoho Payments into a React Native application.

## Prerequisites

- Node.js 20+ (required for React Native 0.82.1)
- Android Studio with Android SDK
- Zoho Payments account with API credentials

## Quick Start

### 1. Install Dependencies

```bash
# Switch to Node 20
nvm use 20

# Install npm dependencies
npm install
```

### 2. Run the App

#### Android

```bash
# Start Metro bundler
npm start

# In another terminal, run Android
npm run android
```

#### iOS

```bash
cd ios
pod install
cd ..
npm run ios
```

## Using the App

### Step 1: Initialize SDK

1. Open the app on your device/emulator
2. You'll see the "Initialize SDK" screen
3. Enter your Zoho Payments credentials:
   - **API Key**: Your Zoho API Key
   - **Account ID**: Your Zoho Account ID
4. Tap "Initialize SDK"

### Step 2: Make a Payment

After successful initialization:

1. You'll see the payment form
2. Enter the required information:
   - **Payment Session ID**: Must be created from your backend (see below)
   - **Customer Name**: Default provided
   - **Customer Email**: Default provided  
   - **Customer Phone**: Default provided
3. Tap "Proceed to Payment"
4. Complete the payment in the Zoho checkout widget

## Getting Zoho Credentials

### API Key and Account ID

1. Log in to [Zoho Payments Dashboard](https://payments.zoho.in)
2. Navigate to Settings → API Credentials
3. Copy your API Key and Account ID

### Creating Payment Session

**Important**: Payment sessions must ALWAYS be created from your backend server, never from the mobile app.

Example backend API call (Node.js):

```javascript
const response = await fetch('https://payments.zoho.in/api/v1/paymentsession', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Zoho-oauthtoken YOUR_ACCESS_TOKEN'
  },
  body: JSON.stringify({
    amount: 1000, // Amount in smallest currency unit (paise for INR)
    currency: 'INR',
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9876543210'
    }
  })
});

const data = await response.json();
const sessionId = data.payment_session.id;
```

## Testing Payments

### Test Mode

1. Use Zoho's sandbox/test environment credentials
2. No real money will be charged
3. Test with provided test card numbers from Zoho

### Live Mode

1. Use production credentials
2. Real transactions will occur
3. Ensure proper backend verification

## Security Best Practices

1. ✅ **NEVER** hardcode API keys in the app
2. ✅ **ALWAYS** create payment sessions from your backend
3. ✅ **ALWAYS** verify payment status on your backend after success
4. ✅ **NEVER** trust client-side payment status alone
5. ✅ Use HTTPS for all backend communication

## Payment Flow

```
Mobile App → Your Backend → Zoho Payments API (Create Session)
                              ↓
Mobile App ← Your Backend ← Session ID
     ↓
Mobile App → Zoho SDK (showCheckout with Session ID)
     ↓
User completes payment in Zoho widget
     ↓
Mobile App receives success/failure callback
     ↓
Mobile App → Your Backend → Verify payment with Zoho API
```

## Troubleshooting

### White Screen

- Make sure Metro bundler is running with Node 20
- Reload the app (double press R on emulator)

### "SDK not initialized" Error

- Ensure you've completed Step 1 (Initialize SDK)
- Check that API Key and Account ID are correct

### "Invalid Payment Session" Error

- Payment session must be created from your backend
- Sessions may expire - create a new one
- Verify your backend is calling the correct Zoho API endpoint

### Build Errors

- Ensure `minSdkVersion` is set to 26 or higher
- Verify Zoho Maven repository is added to `android/build.gradle`
- Clean and rebuild: `cd android && ./gradlew clean && cd ..`

## App Features

- ✅ SDK Initialization with credentials
- ✅ Payment checkout integration
- ✅ Customer information pre-fill
- ✅ Payment success/failure handling
- ✅ Clean, modern UI
- ✅ Form validation
- ✅ Loading states

## Next Steps

1. Set up your backend to create payment sessions
2. Add payment verification endpoint on your backend
3. Implement proper error handling
4. Add payment history/receipts
5. Customize UI to match your brand

## Resources

- [Zoho Payments Documentation](https://www.zoho.com/in/payments/developerdocs/)
- [Zoho Payments API Reference](https://www.zoho.com/in/payments/api/)
- [React Native Zoho Payments Package](../README.md)

## Support

For issues with:
- **This example app**: Check the main package [README](../README.md) and [TROUBLESHOOTING](../TROUBLESHOOTING.md)
- **Zoho Payments SDK**: Contact Zoho Support
- **Package bugs**: Open an issue on GitHub

