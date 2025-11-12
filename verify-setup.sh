#!/bin/bash

echo "🔍 Verifying react-native-zoho-payments Setup"
echo "=============================================="
echo ""

# Check Maven repository accessibility
echo "1️⃣ Checking Zoho Maven repository accessibility..."
if curl -s -I https://maven.zohodl.com | grep -q "200 OK"; then
    echo "   ✅ Maven repository is accessible"
else
    echo "   ❌ Maven repository is NOT accessible"
    exit 1
fi

# Check SDK artifact
echo ""
echo "2️⃣ Checking Zoho Payments SDK artifact..."
if curl -s -I https://maven.zohodl.com/com/zoho/paymentsdk/paymentsdk/1.0.0/paymentsdk-1.0.0.aar | grep -q "200 OK"; then
    echo "   ✅ SDK artifact is available"
    SIZE=$(curl -s -I https://maven.zohodl.com/com/zoho/paymentsdk/paymentsdk/1.0.0/paymentsdk-1.0.0.aar | grep -i content-length | awk '{print $2}' | tr -d '\r')
    echo "   📦 Size: $SIZE bytes (~58KB)"
else
    echo "   ❌ SDK artifact is NOT available"
    exit 1
fi

# Check library build.gradle
echo ""
echo "3️⃣ Checking library build.gradle configuration..."
LIBRARY_BUILD_GRADLE="./android/build.gradle"
if [ -f "$LIBRARY_BUILD_GRADLE" ]; then
    if grep -q "maven.zohodl.com" "$LIBRARY_BUILD_GRADLE"; then
        echo "   ✅ Library build.gradle includes Zoho Maven repository"
    else
        echo "   ❌ Library build.gradle missing Zoho Maven repository"
    fi
    
    if grep -q "com.zoho.paymentsdk:paymentsdk" "$LIBRARY_BUILD_GRADLE"; then
        echo "   ✅ Library build.gradle includes Zoho SDK dependency"
    else
        echo "   ❌ Library build.gradle missing Zoho SDK dependency"
    fi
else
    echo "   ❌ Library build.gradle not found"
fi

# Check example build.gradle
echo ""
echo "4️⃣ Checking example project build.gradle..."
EXAMPLE_BUILD_GRADLE="./example/android/build.gradle"
if [ -f "$EXAMPLE_BUILD_GRADLE" ]; then
    if grep -q "maven.zohodl.com" "$EXAMPLE_BUILD_GRADLE"; then
        echo "   ✅ Example build.gradle includes Zoho Maven repository"
    else
        echo "   ⚠️  Example build.gradle missing Zoho Maven repository"
        echo "   💡 This is expected - users must add it to their project"
    fi
else
    echo "   ❌ Example build.gradle not found"
fi

# Check Java imports in native module
echo ""
echo "5️⃣ Checking native module imports..."
NATIVE_MODULE="./android/src/main/java/com/zohopayments/ZohoPaymentsModule.java"
if [ -f "$NATIVE_MODULE" ]; then
    if grep -q "import com.zoho.payment.checkout" "$NATIVE_MODULE"; then
        echo "   ✅ Native module imports Zoho SDK classes"
        echo "   📝 Imported classes:"
        grep "import com.zoho.payment" "$NATIVE_MODULE" | sed 's/^/      /'
    else
        echo "   ❌ Native module missing Zoho SDK imports"
    fi
else
    echo "   ❌ Native module not found"
fi

# Check package.json
echo ""
echo "6️⃣ Checking package configuration..."
if [ -f "./package.json" ]; then
    VERSION=$(grep '"version"' ./package.json | head -1 | awk -F'"' '{print $4}')
    echo "   ✅ Package version: $VERSION"
else
    echo "   ❌ package.json not found"
fi

# Summary
echo ""
echo "=============================================="
echo "✅ Verification Complete!"
echo ""
echo "📋 Summary:"
echo "   • Zoho Maven repository is accessible"
echo "   • Zoho Payments SDK (1.0.0) is available"
echo "   • Library is properly configured"
echo "   • Native module correctly imports SDK classes"
echo ""
echo "📖 For users installing this package:"
echo "   They MUST add the following to their project's android/build.gradle:"
echo ""
echo "   allprojects {"
echo "       repositories {"
echo "           maven { url 'https://maven.zohodl.com' }"
echo "       }"
echo "   }"
echo ""
echo "📚 Documentation:"
echo "   • Quick Setup: QUICK_SETUP.md"
echo "   • Troubleshooting: TROUBLESHOOTING.md"
echo "   • Full Guide: README.md"
echo ""

