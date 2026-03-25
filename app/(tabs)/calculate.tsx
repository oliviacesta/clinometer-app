import { useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {

  const createCalcState = () => ({
    angleUp: '',
    angleDown: '',
    distance: '',
    result: 0
  });

  const [calc1, setCalc1] = useState(createCalcState());
  const [calc2, setCalc2] = useState(createCalcState());
  const [calc3, setCalc3] = useState(createCalcState());

  const calculate = (calc: any, setCalc: any) => {
    const aU = parseFloat(calc.angleUp) || 0;
    const aD = parseFloat(calc.angleDown) || 0;
    const d = parseFloat(calc.distance) || 0;
  
    // Convert degrees to radians
    const toRad = (deg: number) => deg * (Math.PI / 180);
  
    const result = (Math.tan(toRad(aU)) + Math.tan(toRad(aD))) * d;
  
    setCalc({
      ...calc,
      result
    });
  };

  const resetCalc = (setCalc: any) => {
    setCalc(createCalcState());
  };

  const renderCalculator = (calc: any, setCalc: any) => (
    <View style={styles.calcContainer}>
      <TextInput
        style={styles.input}
        placeholder="Angle Up (deg)"
        keyboardType="numeric"
        value={calc.angleUp}
        onChangeText={(text) => setCalc({ ...calc, angleUp: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Angle Down (deg)"
        keyboardType="numeric"
        value={calc.angleDown}
        onChangeText={(text) => setCalc({ ...calc, angleDown: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Distance"
        keyboardType="numeric"
        value={calc.distance}
        onChangeText={(text) => setCalc({ ...calc, distance: text })}
      />

      <Button title="Calculate" onPress={() => calculate(calc, setCalc)} />

      <ThemedText style={styles.result}>
        Result: {calc.result}
      </ThemedText>
    </View>
  );

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#215208', dark: '#215208' }}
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
      <Text style={styles.subtext}>
          Note: The unit of the inputted distance is the unit of the distance that will be calculated
        </Text>

      <Collapsible title="Racket method">
        {renderCalculator(calc1, setCalc1)}
      </Collapsible>

      <Collapsible title="Water bottle angle method">
        {renderCalculator(calc2, setCalc2)}
      </Collapsible>

      <Collapsible title="Phone angle method">
        {renderCalculator(calc3, setCalc3)}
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
    height: 250,
    width: 500,
    marginTop: 50,
    alignSelf: 'center'
  },

  subtext: {
    color: 'black',
  },
});