/**
 * Zoho Payments Example App
 * 
 * @format
 */

import React, { useState, useEffect } from 'react';
import { 
  StatusBar, 
  StyleSheet, 
  useColorScheme, 
  View, 
  Text, 
  Alert, 
  Button,
  TextInput,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { ZohoPayments, PaymentMethod } from 'react-native-zoho-payments';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // SDK Init fields
  const [apiKey, setApiKey] = useState('');
  const [accountId, setAccountId] = useState('');
  
  // Payment fields
  const [paymentSessionId, setPaymentSessionId] = useState('');
  const [customerName, setCustomerName] = useState('John Doe');
  const [customerEmail, setCustomerEmail] = useState('john@example.com');
  const [customerPhone, setCustomerPhone] = useState('9876543210');

  const handleInitialize = async () => {
    if (!apiKey.trim() || !accountId.trim()) {
      Alert.alert('Error', 'Please enter API Key and Account ID');
      return;
    }

    setIsLoading(true);
    try {
      await ZohoPayments.initialize(apiKey.trim(), accountId.trim());
      setIsInitialized(true);
      Alert.alert('Success', 'Zoho Payments SDK initialized successfully!');
    } catch (error: any) {
      Alert.alert('Initialization Failed', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    if (!paymentSessionId.trim()) {
      Alert.alert('Error', 'Please enter a Payment Session ID');
      return;
    }

    setIsLoading(true);
    try {
      const result = await ZohoPayments.showCheckout({
        paymentSessionId: paymentSessionId.trim(),
        description: 'Test Payment',
        name: customerName.trim(),
        email: customerEmail.trim(),
        phone: customerPhone.trim(),
        paymentMethod: PaymentMethod.UPI,
      });

      Alert.alert(
        'Payment Successful!',
        `Payment ID: ${result.paymentId}\n\nPlease verify this payment on your backend.`,
        [{ text: 'OK' }]
      );
    } catch (error: any) {
      Alert.alert('Payment Failed', error.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isInitialized) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Zoho Payments Example</Text>
        <Text style={styles.subtitle}>Initialize SDK</Text>
        
        <View style={styles.card}>
          <Text style={styles.label}>API Key</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your Zoho API Key"
            value={apiKey}
            onChangeText={setApiKey}
            autoCapitalize="none"
          />
          
          <Text style={styles.label}>Account ID</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your Zoho Account ID"
            value={accountId}
            onChangeText={setAccountId}
            autoCapitalize="none"
          />
          
          <TouchableOpacity 
            style={[styles.button, isLoading && styles.buttonDisabled]} 
            onPress={handleInitialize}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'Initializing...' : 'Initialize SDK'}
            </Text>
          </TouchableOpacity>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              ℹ️ Get your credentials from Zoho Payments Dashboard
            </Text>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.title}>Zoho Payments Example</Text>
      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>✓ SDK Initialized</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
        
        <Text style={styles.label}>Payment Session ID *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Payment Session ID from backend"
          value={paymentSessionId}
          onChangeText={setPaymentSessionId}
          autoCapitalize="none"
        />
        
        <Text style={styles.label}>Customer Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Customer Name"
          value={customerName}
          onChangeText={setCustomerName}
        />
        
        <Text style={styles.label}>Customer Email</Text>
        <TextInput
          style={styles.input}
          placeholder="email@example.com"
          value={customerEmail}
          onChangeText={setCustomerEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <Text style={styles.label}>Customer Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="9876543210"
          value={customerPhone}
          onChangeText={setCustomerPhone}
          keyboardType="phone-pad"
        />
        
        <TouchableOpacity 
          style={[styles.button, styles.buttonPrimary, isLoading && styles.buttonDisabled]} 
          onPress={handlePayment}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Processing...' : 'Proceed to Payment'}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            ℹ️ Payment Session ID must be created from your backend server
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonPrimary: {
    backgroundColor: '#34C759',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    marginBottom: 10,
  },
  statusText: {
    color: '#2E7D32',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    padding: 12,
    marginTop: 15,
  },
  infoText: {
    color: '#E65100',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default App;
