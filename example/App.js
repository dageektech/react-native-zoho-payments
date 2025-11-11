import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { ZohoPayments, PaymentMethod } from 'react-native-zoho-payments';

const App = () => {
  const [apiKey, setApiKey] = useState('');
  const [accountId, setAccountId] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Payment form fields
  const [paymentSessionId, setPaymentSessionId] = useState('');
  const [description, setDescription] = useState('Test Payment');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-001');
  const [referenceNumber, setReferenceNumber] = useState('REF-001');
  const [customerName, setCustomerName] = useState('John Doe');
  const [customerEmail, setCustomerEmail] = useState('john@example.com');
  const [customerPhone, setCustomerPhone] = useState('9876543210');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(PaymentMethod.UPI);

  const handleInitialize = async () => {
    if (!apiKey.trim() || !accountId.trim()) {
      Alert.alert('Error', 'Please enter both API Key and Account ID');
      return;
    }

    setIsLoading(true);
    try {
      await ZohoPayments.initialize(apiKey.trim(), accountId.trim());
      setIsInitialized(true);
      Alert.alert('Success', 'Zoho Payments SDK initialized successfully');
    } catch (error) {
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
        description: description.trim(),
        invoiceNumber: invoiceNumber.trim(),
        referenceNumber: referenceNumber.trim(),
        name: customerName.trim(),
        email: customerEmail.trim(),
        phone: customerPhone.trim(),
        paymentMethod: selectedPaymentMethod,
      });

      Alert.alert(
        'Payment Successful',
        `Payment ID: ${result.paymentId}\nSignature: ${result.signature}`,
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert('Payment Failed', error.message || 'An error occurred during payment');
    } finally {
      setIsLoading(false);
    }
  };

  const PaymentMethodButton = ({ method, label }) => (
    <TouchableOpacity
      style={[
        styles.methodButton,
        selectedPaymentMethod === method && styles.methodButtonSelected,
      ]}
      onPress={() => setSelectedPaymentMethod(method)}
    >
      <Text
        style={[
          styles.methodButtonText,
          selectedPaymentMethod === method && styles.methodButtonTextSelected,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Zoho Payments Example</Text>

        {!isInitialized ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Initialize SDK</Text>
            <TextInput
              style={styles.input}
              placeholder="API Key"
              value={apiKey}
              onChangeText={setApiKey}
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Account ID"
              value={accountId}
              onChangeText={setAccountId}
              autoCapitalize="none"
            />
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handleInitialize}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Initialize</Text>
              )}
            </TouchableOpacity>
            
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                ℹ️ Enter your Zoho Payments API credentials to initialize the SDK.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.section}>
            <View style={styles.statusContainer}>
              <Text style={styles.statusText}>✓ SDK Initialized</Text>
            </View>

            <Text style={styles.sectionTitle}>Payment Details</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Payment Session ID *"
              value={paymentSessionId}
              onChangeText={setPaymentSessionId}
              autoCapitalize="none"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Invoice Number"
              value={invoiceNumber}
              onChangeText={setInvoiceNumber}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Reference Number"
              value={referenceNumber}
              onChangeText={setReferenceNumber}
            />

            <Text style={styles.sectionTitle}>Customer Information</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Customer Name"
              value={customerName}
              onChangeText={setCustomerName}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Customer Email"
              value={customerEmail}
              onChangeText={setCustomerEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Customer Phone"
              value={customerPhone}
              onChangeText={setCustomerPhone}
              keyboardType="phone-pad"
            />

            <Text style={styles.sectionTitle}>Payment Method</Text>
            <View style={styles.methodContainer}>
              <PaymentMethodButton method={PaymentMethod.CARD} label="Card" />
              <PaymentMethodButton method={PaymentMethod.NET_BANKING} label="Net Banking" />
              <PaymentMethodButton method={PaymentMethod.UPI} label="UPI" />
            </View>

            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={handlePayment}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Proceed to Payment</Text>
              )}
            </TouchableOpacity>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                ℹ️ Payment Session ID must be obtained from your backend server by calling the Zoho Payments API.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statusContainer: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  statusText: {
    color: '#2E7D32',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  methodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  methodButton: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F0F0F0',
  },
  methodButtonSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: '#007AFF',
  },
  methodButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  methodButtonTextSelected: {
    color: '#007AFF',
  },
  infoBox: {
    backgroundColor: '#FFF3E0',
    borderRadius: 8,
    padding: 12,
    marginTop: 20,
  },
  infoText: {
    color: '#E65100',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default App;

