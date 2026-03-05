// components/Title.js
import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function Title({ children }) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',   // matches your App.js font loading
    textAlign: 'center',
    marginBottom: 25,
    color: '#000',
  },
});
