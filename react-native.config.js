module.exports = {
  dependency: {
    platforms: {
      android: {
        sourceDir: './android',
        packageImportPath: 'import com.zohopayments.ZohoPaymentsPackage;',
      },
      ios: {
        project: './ios/ZohoPayments.xcodeproj',
      },
    },
  },
};

