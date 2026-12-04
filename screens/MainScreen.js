import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert
} from 'react-native';

export default function MainScreen() {

  // User inputs
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // Results
  const [pay, setPay] = useState(0);
  const [overtime, setOvertime] = useState(0);
  const [total, setTotal] = useState(0);
  const [tax, setTax] = useState(0);

  const calculatePay = () => {

    const h = parseFloat(hours);
    const r = parseFloat(rate);
    const t = parseFloat(taxRate);

    // Check the input
    if (
      isNaN(h) || isNaN(r) || isNaN(t) ||
      h < 0 || r < 0 || t < 0
    ) {
      Alert.alert('Error', 'Please enter valid numbers.');
      return;
    }

    let regularPay;
    let overtimePay;

    // Calculate pay
    if (h <= 40) {
      regularPay = h * r;
      overtimePay = 0;
    } else {
      regularPay = 40 * r;
      overtimePay = (h - 40) * r * 1.5;
    }

    // Convert percent to decimal
    const taxDecimal = t / 100;

    setPay(regularPay);
    setOvertime(overtimePay);
    setTotal(regularPay + overtimePay);
    setTax(regularPay * taxDecimal);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Pay Calculator</Text>

      <View style={styles.card}>

        <Text style={styles.label}>Hours Worked</Text>
        <TextInput
          style={styles.input}
          value={hours}
          onChangeText={setHours}
          keyboardType="decimal-pad"
          placeholder="Example: 45"
        />

        <Text style={styles.label}>Hourly Rate</Text>
        <TextInput
          style={styles.input}
          value={rate}
          onChangeText={setRate}
          keyboardType="decimal-pad"
          placeholder="Example: 20"
        />

        <Text style={styles.label}>Tax Rate</Text>

        <View style={styles.taxInput}>
          <TextInput
            style={styles.taxTextInput}
            value={taxRate}
            onChangeText={setTaxRate}
            keyboardType="decimal-pad"
            placeholder="Example: 13"
          />

          <Text style={styles.percent}>%</Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={calculatePay}
        >
          <Text style={styles.buttonText}>Calculate</Text>
        </Pressable>

      </View>

      <View style={styles.results}>
        <Text style={styles.resultTitle}>Results</Text>
        <Text style={styles.result}>Pay: ${pay.toFixed(2)}</Text>
        <Text style={styles.result}>
          Overtime Pay: ${overtime.toFixed(2)}
        </Text>
        <Text style={styles.result}>
          Total Pay: ${total.toFixed(2)}
        </Text>
        <Text style={styles.result}>Tax: ${tax.toFixed(2)}</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 24
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16
  },

  taxInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8
  },

  taxTextInput: {
    flex: 1,
    padding: 12,
    fontSize: 16
  },

  percent: {
    fontSize: 18,
    marginRight: 15
  },

  button: {
    backgroundColor: '#6750A4',
    padding: 15,
    borderRadius: 10,
    marginTop: 25
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold'
  },

  results: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginTop: 20
  },

  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  },

  result: {
    fontSize: 18,
    marginVertical: 5
  }
});