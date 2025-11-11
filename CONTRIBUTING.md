# Contributing to react-native-zoho-payments

Thank you for your interest in contributing to react-native-zoho-payments! This document provides guidelines and instructions for contributing.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear description of the problem
- Steps to reproduce the issue
- Expected behavior vs actual behavior
- Platform (Android/iOS) and version information
- React Native version
- Code snippets or screenshots if applicable

### Suggesting Enhancements

We welcome suggestions for improvements! Please create an issue with:
- A clear description of the enhancement
- Use cases and benefits
- Any implementation ideas you might have

### Pull Requests

1. Fork the repository
2. Create a new branch for your feature (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test your changes thoroughly on both Android and iOS
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/react-native-zoho-payments.git
cd react-native-zoho-payments
```

2. Install dependencies:
```bash
npm install
```

3. Navigate to the example app and install its dependencies:
```bash
cd example
npm install
```

4. For iOS:
```bash
cd ios
pod install
cd ..
```

5. Run the example app:
```bash
# Android
npm run android

# iOS
npm run ios
```

### Code Style

- Follow the existing code style
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Testing

Before submitting a PR:
- Test on both Android and iOS
- Test with different payment methods
- Test error scenarios
- Ensure the example app works correctly

### Commit Messages

- Use clear and descriptive commit messages
- Start with a verb (Add, Fix, Update, Remove, etc.)
- Keep the first line under 50 characters
- Provide additional details in the body if needed

Example:
```
Add support for custom payment callbacks

- Implement custom callback interface
- Update documentation
- Add example usage
```

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them contribute
- Focus on constructive feedback
- Respect different viewpoints and experiences

## Questions?

Feel free to open an issue for any questions about contributing!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

