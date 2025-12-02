# Breez SDK Spark React Native Multi-Version Test

This repository contains test implementations of `@breeztech/breez-sdk-spark-react-native` (v0.5.1) across multiple React Native versions.

## Compatibility

**✅ Compatible React Native Versions: 0.74.0+**

The Breez SDK 0.5.1 requires:
- New TurboModules/Codegen architecture with `ObjCTurboModule` (stabilized in RN 0.74+)
- Updated JSI APIs with implicit type conversions (RN 0.74+)

**❌ Incompatible: React Native 0.73.x and earlier**

These versions lack the required TurboModule APIs and JSI improvements, resulting in compilation errors.

## React Native Versions

Each version is maintained in its own git branch:

### ✅ Compatible Versions (Tested)
- [rn-0.78.3](../../tree/rn-0.78.3) - React Native 0.78.3 ✅ Tested
- [rn-0.77.3](../../tree/rn-0.77.3) - React Native 0.77.3
- [rn-0.76.9](../../tree/rn-0.76.9) - React Native 0.76.9
- [rn-0.75.5](../../tree/rn-0.75.5) - React Native 0.75.5
- [rn-0.74.7](../../tree/rn-0.74.7) - React Native 0.74.7 (Minimum supported version)

### ❌ Incompatible Versions (For reference only)
- [rn-0.73.11](../../tree/rn-0.73.11) - React Native 0.73.11 ❌ Incompatible
- [rn-0.72.9](../../tree/rn-0.72.9) - React Native 0.72.9 ❌ Incompatible
- [rn-0.71.19](../../tree/rn-0.71.19) - React Native 0.71.19 ❌ Incompatible
- [rn-0.70.15](../../tree/rn-0.70.15) - React Native 0.70.15 ❌ Incompatible

## Purpose

Each branch contains a minimal React Native application that:
- Installs `@breeztech/breez-sdk-spark-react-native@0.5.1`
- Calls `defaultConfig(Network.Mainnet)`
- Displays the configuration result

## Usage

To test a specific React Native version:

```bash
git checkout rn-<version>
cd BreezTest
npm install  # or yarn install
npx pod-install  # for iOS
npx react-native run-android  # for Android
npx react-native run-ios  # for iOS
```

## New Architecture

React Native New Architecture is enabled where supported (0.70+).
