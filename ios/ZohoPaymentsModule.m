#import "ZohoPaymentsModule.h"
#import <React/RCTLog.h>
#import <React/RCTUtils.h>
#import <ZPaymentsSDK/ZPaymentsSDK-Swift.h>

@interface ZohoPaymentsModule () <ZohoPaymentsCheckoutDelegate>
@property (nonatomic, strong) RCTPromiseResolveBlock checkoutResolver;
@property (nonatomic, strong) RCTPromiseRejectBlock checkoutRejecter;
@end

@implementation ZohoPaymentsModule

RCT_EXPORT_MODULE(ZohoPaymentsModule);

+ (BOOL)requiresMainQueueSetup
{
    return YES;
}

RCT_EXPORT_METHOD(initialize:(NSString *)apiKey
                  accountId:(NSString *)accountId
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
    @try {
        [ZohoPaymentsCheckout initializeWithApiKey:apiKey
                                         accountId:accountId
                                            domain:ZohoPaymentsDomainIN
                              withCheckoutDelegate:self];
        resolve(nil);
    } @catch (NSException *exception) {
        reject(@"INIT_ERROR", @"Failed to initialize Zoho Payments SDK", nil);
    }
}

RCT_EXPORT_METHOD(showCheckout:(NSDictionary *)options
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
    if (self.checkoutResolver != nil) {
        reject(@"PROMISE_ERROR", @"Another checkout is already in progress", nil);
        return;
    }
    
    self.checkoutResolver = resolve;
    self.checkoutRejecter = reject;
    
    dispatch_async(dispatch_get_main_queue(), ^{
        @try {
            UIViewController *rootViewController = RCTPresentedViewController();
            
            if (rootViewController == nil) {
                reject(@"VIEW_CONTROLLER_ERROR", @"Could not find root view controller", nil);
                self.checkoutResolver = nil;
                self.checkoutRejecter = nil;
                return;
            }
            
            NSString *paymentSessionId = options[@"paymentSessionId"] ?: @"";
            NSString *description = options[@"description"] ?: @"";
            NSString *invoiceNumber = options[@"invoiceNumber"] ?: @"";
            NSString *referenceNumber = options[@"referenceNumber"] ?: @"";
            NSString *name = options[@"name"] ?: @"";
            NSString *email = options[@"email"] ?: @"";
            NSString *phone = options[@"phone"] ?: @"";
            
            PaymentMethod paymentMethod = PaymentMethodNone;
            NSString *methodString = options[@"paymentMethod"];
            if ([methodString isEqualToString:@"CARD"]) {
                paymentMethod = PaymentMethodCARD;
            } else if ([methodString isEqualToString:@"NET_BANKING"]) {
                paymentMethod = PaymentMethodNETBANKING;
            } else if ([methodString isEqualToString:@"UPI"]) {
                paymentMethod = PaymentMethodUPI;
            }
            
            CheckoutOptions *checkoutOptions = [[CheckoutOptions alloc] initWithPaymentSessionId:paymentSessionId
                                                                                      description:description
                                                                                    invoiceNumber:invoiceNumber
                                                                                  referenceNumber:referenceNumber
                                                                                             name:name
                                                                                            email:email
                                                                                            phone:phone
                                                                                    paymentMethod:paymentMethod];
            
            [ZohoPaymentsCheckout showCheckoutWithPresentingViewController:rootViewController
                                                            checkoutOptions:checkoutOptions];
        } @catch (NSException *exception) {
            reject(@"CHECKOUT_ERROR", [NSString stringWithFormat:@"Failed to show checkout: %@", exception.reason], nil);
            self.checkoutResolver = nil;
            self.checkoutRejecter = nil;
        }
    });
}

#pragma mark - ZohoPaymentsCheckoutDelegate

- (void)onPaymentSuccessWithPaymentId:(NSString *)paymentId signature:(NSString *)signature {
    if (self.checkoutResolver) {
        NSDictionary *result = @{
            @"paymentId": paymentId,
            @"signature": signature,
            @"status": @"success"
        };
        self.checkoutResolver(result);
        self.checkoutResolver = nil;
        self.checkoutRejecter = nil;
    }
}

- (void)onPaymentFailureWithError:(NSString *)error {
    if (self.checkoutRejecter) {
        self.checkoutRejecter(@"PAYMENT_FAILED", error, nil);
        self.checkoutResolver = nil;
        self.checkoutRejecter = nil;
    }
}

@end

