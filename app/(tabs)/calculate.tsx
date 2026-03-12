import { useState } from 'react';
import { Button, Image, StyleSheet, TextInput, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {

  const createCalcState = () => ({
    height: '',
    width: '',
    angle: '',
    result: 0
  });

  const [calc1, setCalc1] = useState(createCalcState());
  const [calc2, setCalc2] = useState(createCalcState());
  const [calc3, setCalc3] = useState(createCalcState());
  const [calc4, setCalc4] = useState(createCalcState());

  const calculate = (calc: any, setCalc: any) => {
    const h = parseFloat(calc.height) || 0;
    const w = parseFloat(calc.width) || 0;
    const a = parseFloat(calc.angle) || 0;

    setCalc({
      ...calc,
      result: h + w + a
    });
  };

  const resetCalc = (setCalc: any) => {
    setCalc(createCalcState());
  };

  const renderCalculator = (calc: any, setCalc: any) => (
    <View style={styles.calcContainer}>
      <TextInput
        style={styles.input}
        placeholder="Height"
        keyboardType="numeric"
        value={calc.height}
        onChangeText={(text) => setCalc({ ...calc, height: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Width"
        keyboardType="numeric"
        value={calc.width}
        onChangeText={(text) => setCalc({ ...calc, width: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Angle"
        keyboardType="numeric"
        value={calc.angle}
        onChangeText={(text) => setCalc({ ...calc, angle: text })}
      />

      <Button title="Calculate" onPress={() => calculate(calc, setCalc)} />

      <ThemedText style={styles.result}>
        Result: {calc.result}
      </ThemedText>
    </View>
  );

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <Image 
          source={require('@/assets/images/trees.png')}
          style={styles.reactLogo}
        />
      }>

      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{ fontFamily: Fonts.rounded }}>
          Tree height calculator
        </ThemedText>
      </ThemedView>

      <Collapsible title="Lever method">
        {renderCalculator(calc1, setCalc1)}
      </Collapsible>

      <Collapsible title="Mirror reflection method">
        {renderCalculator(calc2, setCalc2)}
      </Collapsible>

      <Collapsible title="Water bottle angle method">
        {renderCalculator(calc3, setCalc3)}
      </Collapsible>

      <Collapsible title="Graph paper method">
        {renderCalculator(calc4, setCalc4)}
      </Collapsible>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },

  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },

  calcContainer: {
    gap: 10,
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 8,
  },

  result: {
    marginTop: 10,
    fontSize: 16,
  },

  reactLogo: {
    height: 178,
    width: 400,
    bottom: 0,
    position: 'absolute',
  },
});