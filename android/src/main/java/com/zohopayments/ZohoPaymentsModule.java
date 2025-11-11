package com.zohopayments;

import android.app.Activity;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeMap;

import com.zoho.payment.checkout.CheckoutOptions;
import com.zoho.payment.checkout.CheckoutSDK;
import com.zoho.payment.checkout.PaymentMethod;
import com.zoho.payment.checkout.ZohoPaymentsCheckoutCallback;
import com.zoho.payment.checkout.ZohoPaymentsDomain;

public class ZohoPaymentsModule extends ReactContextBaseJavaModule implements ActivityEventListener {
    private static final String MODULE_NAME = "ZohoPaymentsModule";
    private final ReactApplicationContext reactContext;
    private Promise checkoutPromise;

    public ZohoPaymentsModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        reactContext.addActivityEventListener(this);
    }

    @NonNull
    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @ReactMethod
    public void initialize(String apiKey, String accountId, Promise promise) {
        try {
            CheckoutSDK.INSTANCE.initialize(apiKey, accountId);
            promise.resolve(null);
        } catch (Exception e) {
            promise.reject("INIT_ERROR", "Failed to initialize Zoho Payments SDK: " + e.getMessage(), e);
        }
    }

    @ReactMethod
    public void showCheckout(ReadableMap options, Promise promise) {
        Activity currentActivity = getCurrentActivity();
        
        if (currentActivity == null) {
            promise.reject("ACTIVITY_ERROR", "Current activity is null");
            return;
        }

        if (checkoutPromise != null) {
            promise.reject("PROMISE_ERROR", "Another checkout is already in progress");
            return;
        }

        try {
            checkoutPromise = promise;

            String paymentSessionId = options.hasKey("paymentSessionId") ? options.getString("paymentSessionId") : "";
            String description = options.hasKey("description") ? options.getString("description") : "";
            String invoiceNumber = options.hasKey("invoiceNumber") ? options.getString("invoiceNumber") : "";
            String referenceNumber = options.hasKey("referenceNumber") ? options.getString("referenceNumber") : "";
            String name = options.hasKey("name") ? options.getString("name") : "";
            String email = options.hasKey("email") ? options.getString("email") : "";
            String phone = options.hasKey("phone") ? options.getString("phone") : "";
            
            PaymentMethod paymentMethod = null;
            if (options.hasKey("paymentMethod")) {
                String method = options.getString("paymentMethod");
                if ("CARD".equals(method)) {
                    paymentMethod = PaymentMethod.CARD;
                } else if ("NET_BANKING".equals(method)) {
                    paymentMethod = PaymentMethod.NET_BANKING;
                } else if ("UPI".equals(method)) {
                    paymentMethod = PaymentMethod.UPI;
                }
            }

            CheckoutOptions checkoutOptions = new CheckoutOptions(
                paymentSessionId,
                description,
                invoiceNumber,
                referenceNumber,
                name,
                email,
                phone,
                paymentMethod
            );

            CheckoutSDK.INSTANCE.showCheckout(
                currentActivity,
                checkoutOptions,
                ZohoPaymentsDomain.IN,
                new ZohoPaymentsCheckoutCallback() {
                    @Override
                    public void onPaymentSuccess(@NonNull String paymentId, @NonNull String signature) {
                        if (checkoutPromise != null) {
                            WritableMap result = new WritableNativeMap();
                            result.putString("paymentId", paymentId);
                            result.putString("signature", signature);
                            result.putString("status", "success");
                            checkoutPromise.resolve(result);
                            checkoutPromise = null;
                        }
                    }

                    @Override
                    public void onPaymentFailure(@NonNull String error) {
                        if (checkoutPromise != null) {
                            checkoutPromise.reject("PAYMENT_FAILED", error);
                            checkoutPromise = null;
                        }
                    }
                }
            );
        } catch (Exception e) {
            if (checkoutPromise != null) {
                checkoutPromise.reject("CHECKOUT_ERROR", "Failed to show checkout: " + e.getMessage(), e);
                checkoutPromise = null;
            }
        }
    }

    @Override
    public void onActivityResult(Activity activity, int requestCode, int resultCode, android.content.Intent data) {
        // Handle activity result if needed
    }

    @Override
    public void onNewIntent(android.content.Intent intent) {
        // Handle new intent if needed
    }
}

