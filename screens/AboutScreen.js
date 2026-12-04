import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

export default function AboutScreen({ navigation }) {

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>About</Text>

        <Text style={styles.name}>
          Jorge Echavarria
        </Text>

        <Text style={styles.text}>
          Student ID: 101507702
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('Pay Calculator')}
        >
          <Text style={styles.buttonText}>
            Back to Pay Calculator
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    padding: 24
  },

  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center'
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25
  },

  name: {
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 15
  },

  text: {
    fontSize: 18,
    marginBottom: 30
  },

  button: {
    backgroundColor: '#6750A4',
    padding: 15,
    borderRadius: 10,
    width: '100%'
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});