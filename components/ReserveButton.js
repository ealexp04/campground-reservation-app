// components/ReserveButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function ReserveButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: 
  {
    backgroundColor: '#2a6f97',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 25,
    alignItems: 'center',
  },
  buttonText: 
  {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: '#fff',
  },
});
