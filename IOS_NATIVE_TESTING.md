## iOS Native Testing

This repo now includes a generated native iOS project in `ios/`.

### What is ready

- Expo app prebuilt for iOS native testing
- Xcode project: `ios/DopamineMeter.xcodeproj`
- Minimal app flow remains intact for device testing

### Current blocker

`pod install` failed because the local CocoaPods version is too old.

Detected version:

```bash
pod --version
# 1.10.0
```

This React Native / Expo stack needs a newer CocoaPods version that supports `visionos` podspec fields.

### Update CocoaPods

Use one of these on your Mac:

```bash
sudo gem install cocoapods
```

or

```bash
brew install cocoapods
```

Then verify:

```bash
pod --version
```

### Finish native setup

From the project root:

```bash
cd ios
pod install
```

### Run in Xcode

1. Open `ios/DopamineMeter.xcodeproj` in Xcode.
2. Select the `DopamineMeter` target.
3. Set your Team under Signing & Capabilities.
4. Connect a real iPhone.
5. Build and run.

### Notes

- Real iOS Screen Time data is still not implemented.
- This native project is for minimal iPhone testing of the app shell and UI.
- Screen Time access later will require Apple Family Controls / Screen Time entitlements and native module work.
