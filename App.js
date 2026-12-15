import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [taps, setTaps] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>BUILT FROM YOUR IPHONE</Text>
      <Text style={styles.title}>Hello, Fabio 👋</Text>
      <Text style={styles.body}>
        This app was written by Claude in the cloud and is running on your phone. No Mac, no Xcode.
      </Text>
      <Pressable style={styles.button} onPress={() => setTaps(taps + 1)}>
        <Text style={styles.buttonText}>Tap me</Text>
      </Pressable>
      <Text style={styles.counter}>{taps} {taps === 1 ? 'tap' : 'taps'}</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1115',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  kicker: { color: '#7c8aff', fontSize: 12, letterSpacing: 2, fontWeight: '700', marginBottom: 12 },
  title: { color: '#fff', fontSize: 34, fontWeight: '800', marginBottom: 16 },
  body: { color: '#b4b9c6', fontSize: 16, textAlign: 'center', lineHeight: 23, marginBottom: 32 },
  button: { backgroundColor: '#7c8aff', paddingVertical: 14, paddingHorizontal: 36, borderRadius: 14 },
  buttonText: { color: '#0f1115', fontSize: 17, fontWeight: '700' },
  counter: { color: '#fff', fontSize: 20, marginTop: 20, fontVariant: ['tabular-nums'] },
});
