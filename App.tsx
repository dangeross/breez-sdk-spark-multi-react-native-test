/**
 * Breez SDK Spark React Native Test
 * Tests @breeztech/breez-sdk-spark-react-native@0.5.1
 * React Native version: 0.71.19
 *
 * @format
 */

import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';

import {defaultConfig, Network} from '@breeztech/breez-sdk-spark-react-native';

declare global {
  interface BigInt {
    toJSON(): Number;
  }
}
BigInt.prototype.toJSON = function () {
  return Number(this);
};

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [config, setConfig] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const cfg = defaultConfig(Network.Mainnet);
      setConfig(cfg);
      console.log('Breez SDK Config:', cfg);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(errorMessage);
      console.error('Error getting Breez SDK config:', err);
    }
  }, []);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
    flex: 1,
  };

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <View style={styles.container}>
          <Text style={[styles.title, {color: isDarkMode ? '#fff' : '#000'}]}>
            Breez SDK Spark Test
          </Text>
          <Text style={[styles.subtitle, {color: isDarkMode ? '#ccc' : '#666'}]}>
            React Native 0.71.19
          </Text>
          <Text style={[styles.subtitle, {color: isDarkMode ? '#ccc' : '#666'}]}>
            @breeztech/breez-sdk-spark-react-native@0.5.1
          </Text>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: isDarkMode ? '#fff' : '#000'}]}>
              Configuration Result:
            </Text>
            {error ? (
              <Text style={styles.error}>{error}</Text>
            ) : config ? (
              <Text style={[styles.code, {color: isDarkMode ? '#0f0' : '#060'}]}>
                {JSON.stringify(config, null, 2)}
              </Text>
            ) : (
              <Text style={[styles.loading, {color: isDarkMode ? '#ccc' : '#666'}]}>
                Loading...
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 5,
  },
  section: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 12,
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 5,
  },
  error: {
    color: '#ff0000',
    fontSize: 14,
    padding: 10,
  },
  loading: {
    fontSize: 14,
    fontStyle: 'italic',
  },
});

export default App;
