# Quick Setup Guide

## 5-Minute Setup for react-native-zoho-payments

### Step 1: Install the Package

```bash
npm install react-native-zoho-payments
# or
yarn add react-native-zoho-payments
```

### Step 2: Android Configuration (CRITICAL)

**You MUST add this to your project's `android/build.gradle` file:**

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }  // ← Add this line
    }
}
```

**For React Native 0.73+ (if using `android/settings.gradle`):**

```gradle
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }  // ← Add this line
    }
}
```

**Clean and rebuild:**

```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Step 3: iOS Configuration

```bash
cd ios
pod install
cd ..
```

### Step 4: Basic Usage

```javascript
import React, { useEffect, useState } from 'react';
import { Button, Alert } from 'react-native';
import { ZohoPayments, PaymentMethod } from 'react-native-zoho-payments';

function PaymentScreen() {
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize SDK once
  useEffect(() => {
    initializeSDK();
  }, []);

  const initializeSDK = async () => {
    try {
      await ZohoPayments.initialize('YOUR_API_KEY', 'YOUR_ACCOUNT_ID');
      setIsInitialized(true);
    } catch (error) {
      Alert.alert('Init Error', error.message);
    }
  };

  const handlePayment = async () => {
    if (!isInitialized) {
      Alert.alert('Error', 'SDK not initialized');
      return;
    }

    try {
      // Get payment session ID from your backend
      const sessionId = await createPaymentSessionOnBackend();

      // Show checkout
      const result = await ZohoPayments.showCheckout({
        paymentSessionId: sessionId,
        description: 'Payment for Order #123',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        paymentMethod: PaymentMethod.UPI,
      });

      Alert.alert('Success', `Payment ID: ${result.paymentId}`);
      
      // Verify payment on your backend
      await verifyPaymentOnBackend(result.paymentId, result.signature);
      
    } catch (error) {
      Alert.alert('Payment Failed', error.message);
    }
  };

  const createPaymentSessionOnBackend = async () => {
    // Call your backend API
    const response = await fetch('https://your-backend.com/api/create-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 1000, currency: 'INR' }),
    });
    const data = await response.json();
    return data.sessionId;
  };

  const verifyPaymentOnBackend = async (paymentId, signature) => {
    // Verify payment on your backend
    await fetch('https://your-backend.com/api/verify-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentId, signature }),
    });
  };

  return (
    <Button 
      title="Pay Now" 
      onPress={handlePayment}
      disabled={!isInitialized}
    />
  );
}

export default PaymentScreen;
```

## That's It! 🎉

You're ready to accept payments. For detailed documentation, see [README.md](./README.md).

## Common Issues

### ❌ "package com.zoho.payment.checkout does not exist"

**Fix:** Add `maven { url 'https://maven.zohodl.com' }` to your project's `android/build.gradle` (Step 2 above).

### ❌ "SDK not initialized"

**Fix:** Call `ZohoPayments.initialize()` before `showCheckout()`.

### ❌ "Invalid payment session"

**Fix:** Payment sessions must be created from your backend server, not from the mobile app.

## Need Help?

- 📖 [Full Documentation](./README.md)
- 🔧 [Troubleshooting Guide](./TROUBLESHOOTING.md)
- 💬 [Open an Issue](https://github.com/dageektech/react-native-zoho-payments/issues)

