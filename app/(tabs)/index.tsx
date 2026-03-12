import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image 
          source={require('@/assets/images/trees.png')}
          style={styles.reactLogo}
        />
      }>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Welcome!</Text>
        <HelloWave />
      </View>
      <ThemedView style={styles.stepContainer}>
        <ThemedText>Try our clinometer calculator! Click the calculator tab to begin.</ThemedText>
        <ThemedText type="subtitle">How it works</ThemedText>
        <ThemedText>This app can calculate tree height using various clinometer designs. It currently supports the following designs: </ThemedText>
        <ThemedText type="defaultSemiBold">• Lever method</ThemedText>
        <ThemedText type="defaultSemiBold">• Mirror reflection method</ThemedText>
        <ThemedText type="defaultSemiBold">• Water bottle angle method</ThemedText>
        <ThemedText type="defaultSemiBold">• Graph paper method</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Designers</ThemedText>
        <ThemedText>
          These designs were created by 362 group members Victoria, Olivia W., Kelly, and Olivia C.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
  },
  reactLogo: {
    height: 178,
    width: 400,
    bottom: 0,
    position: 'absolute',
  },
});
