import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import backgroundImage from '../../assets/images/campground-bg.png';

// Custom components
import Title from '../../components/Title';
import PrimaryButton from '../../components/PrimaryButton';

export default function ConfirmationScreen({ navigation }) {
  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="cover">
      {/* Light overlay for readability */}
      <View style={styles.overlay}>
        <View style={styles.container}>

          {/* Checkmark icon for visual confirmation */}
          <Text style={styles.icon}>✓</Text>

          {/* Screen title */}
          <Title>Reservation Confirmed</Title>

          {/* ----------------------------------------- */}
          {/* Confirmation message box                  */}
          {/* ----------------------------------------- */}
          <View style={styles.box}>
            <Text style={styles.message}>
              Your campground reservation has been successfully submitted.
            </Text>
            <Text style={styles.message}>
              A confirmation email will be sent shortly.
            </Text>
          </View>

          {/* Return to the HomeScreen */}
          <PrimaryButton onPress={() => navigation.navigate('Home')}>
            Return to Home
          </PrimaryButton>

        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(255,255,255,0.55)' },

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
  },

  icon: {
    fontSize: 60,
    textAlign: 'center',
    color: '#336699',
    marginBottom: 10,
  },

  box: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 25,
    borderRadius: 12,
    marginBottom: 40,
  },

  message: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
    color: '#333',
    textAlign: 'center',
    marginVertical: 5,
  },
});
