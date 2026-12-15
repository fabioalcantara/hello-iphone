# Hello iPhone

A test iPhone app built and shipped without a Mac or Xcode, using Expo (React Native) and EAS Update.

- Expo project: `@fabioalcantara/hello-iphone`
- Runs in **Expo Go** on the `preview` channel

## Open it on an iPhone

Install Expo Go from the App Store, then open this link (paste it into Safari):

```
exp://u.expo.dev/ab2b7c94-4d33-496f-9776-483c4744a476?runtime-version=exposdk:58.0.0&channel-name=preview
```

## Publish a new version

```bash
npm install
EXPO_TOKEN=<expo access token> npx eas-cli update --channel preview --environment preview --platform ios --message "What changed"
```

Then reopen the app in Expo Go.

### Gotcha: runtime version

Expo Go only loads updates whose runtime version matches its SDK (`exposdk:58.0.0` for SDK 58).
`app.json` sets that at the top level. Don't add `ios.runtimeVersion` (EAS adds `{"policy": "appVersion"}` when you run
`eas update:configure`): it overrides the top-level value, publishes as `1.0.0`, and Expo Go won't open it.
When the SDK is upgraded, update `runtimeVersion` to the new `exposdk:<version>`.

## Next steps

- **TestFlight / App Store:** needs an Apple Developer account, then `eas build --platform ios` and `eas submit` (built in Expo's cloud, no Mac).
