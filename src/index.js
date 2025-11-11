import { NativeModules, Platform } from 'react-native';

const LINKING_ERROR =
  `The package 'react-native-zoho-payments' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

const ZohoPaymentsModule = NativeModules.ZohoPaymentsModule
  ? NativeModules.ZohoPaymentsModule
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

/**
 * Payment method types supported by Zoho Payments
 */
export const PaymentMethod = {
  CARD: 'CARD',
  NET_BANKING: 'NET_BANKING',
  UPI: 'UPI',
};

/**
 * Zoho Payments API
 */
export const ZohoPayments = {
  /**
   * Initialize the Zoho Payments SDK
   * @param {string} apiKey - Your Zoho Payments API key
   * @param {string} accountId - Your Zoho Payments account ID
   * @returns {Promise<void>}
   */
  initialize: (apiKey, accountId) => {
    if (!apiKey || typeof apiKey !== 'string') {
      return Promise.reject(new Error('API key is required and must be a string'));
    }
    if (!accountId || typeof accountId !== 'string') {
      return Promise.reject(new Error('Account ID is required and must be a string'));
    }
    return ZohoPaymentsModule.initialize(apiKey, accountId);
  },

  /**
   * Show the Zoho Payments checkout widget
   * @param {Object} options - Checkout options
   * @param {string} options.paymentSessionId - Payment session ID (required)
   * @param {string} [options.description] - Payment description
   * @param {string} [options.invoiceNumber] - Invoice number
   * @param {string} [options.referenceNumber] - Reference number
   * @param {string} [options.name] - Customer name
   * @param {string} [options.email] - Customer email
   * @param {string} [options.phone] - Customer phone number
   * @param {string} [options.paymentMethod] - Payment method (CARD, NET_BANKING, or UPI)
   * @returns {Promise<{paymentId: string, signature: string, status: string}>}
   */
  showCheckout: (options) => {
    if (!options || typeof options !== 'object') {
      return Promise.reject(new Error('Checkout options are required'));
    }
    if (!options.paymentSessionId || typeof options.paymentSessionId !== 'string') {
      return Promise.reject(new Error('Payment session ID is required'));
    }
    
    // Validate payment method if provided
    if (options.paymentMethod && !Object.values(PaymentMethod).includes(options.paymentMethod)) {
      return Promise.reject(
        new Error(`Invalid payment method. Must be one of: ${Object.values(PaymentMethod).join(', ')}`)
      );
    }

    return ZohoPaymentsModule.showCheckout(options);
  },
};

export default ZohoPayments;

