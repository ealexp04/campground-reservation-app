import React from 'react';
import { View, Text, StyleSheet, ImageBackground, ScrollView } from 'react-native';
import backgroundImage from '../../assets/images/campground-bg.png';

// Custom components
import Title from '../../components/Title';
import PrimaryButton from '../../components/PrimaryButton';

export default function OrderReviewScreen({ route, navigation }) {
  // -----------------------------------------
  // Receive reservation data passed from Home
  // -----------------------------------------
  const { checkIn, checkOut, guests, campsites } = route.params;

  // Convert ISO strings back into Date objects
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="cover">
      {/* Light overlay for readability */}
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.container}>

          {/* Screen title */}
          <Title>Review Your Reservation</Title>

          {/* ----------------------------------------- */}
          {/* SUMMARY BOX — Displays all user selections */}
          {/* ----------------------------------------- */}
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Check-In:</Text>
            <Text style={styles.summaryValue}>{checkInDate.toLocaleString()}</Text>

            <Text style={styles.summaryLabel}>Check-Out:</Text>
            <Text style={styles.summaryValue}>{checkOutDate.toLocaleString()}</Text>

            <Text style={styles.summaryLabel}>Guests:</Text>
            <Text style={styles.summaryValue}>{guests}</Text>

            <Text style={styles.summaryLabel}>Campsites:</Text>
            <Text style={styles.summaryValue}>{campsites}</Text>
          </View>

          {/* Confirm reservation → go to confirmation screen */}
          <PrimaryButton onPress={() => navigation.navigate('Confirmation')}>
            Confirm Reservation
          </PrimaryButton>

          {/* Go back to HomeScreen to edit selections */}
          <PrimaryButton onPress={() => navigation.goBack()}>
            Go Back
          </PrimaryButton>

        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(255,255,255,0.55)' },
  container: { padding: 20, paddingBottom: 60 },

  summaryBox: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
  },

  summaryLabel: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#000',
    marginTop: 10,
  },

  summaryValue: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
    color: '#333',
    marginBottom: 5,
  },
});
