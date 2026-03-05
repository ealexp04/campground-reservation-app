import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import WheelPicker from 'react-native-wheely';

import Title from '../../components/Title';
import PrimaryButton from '../../components/PrimaryButton';

import backgroundImage from '../../assets/images/campground-bg.png';

export default function HomeScreen({ navigation }) {
  // -----------------------------
  // STATE: Reservation selections
  // -----------------------------
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date());

  // Android-safe date + time pickers (separate pickers required)
  const [showCheckInDate, setShowCheckInDate] = useState(false);
  const [showCheckInTime, setShowCheckInTime] = useState(false);

  const [showCheckOutDate, setShowCheckOutDate] = useState(false);
  const [showCheckOutTime, setShowCheckOutTime] = useState(false);

  // Guest and campsite wheel pickers
  const [guests, setGuests] = useState(1);
  const [showGuestPicker, setShowGuestPicker] = useState(false);

  const [campsites, setCampsites] = useState(1);
  const [showCampsitePicker, setShowCampsitePicker] = useState(false);

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="cover">
      {/* Semi-transparent overlay for readability */}
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.container}>

          {/* App Title (custom component) */}
          <Title>Campground Reservation</Title>

          {/* ----------------------------- */}
          {/* CHECK-IN SECTION              */}
          {/* ----------------------------- */}
          <Text style={styles.label}>Check-In</Text>

          {/* When tapped, open date picker */}
          <TouchableOpacity style={styles.selector} onPress={() => setShowCheckInDate(true)}>
            <Text style={styles.selectorText}>{checkIn.toLocaleString()}</Text>
          </TouchableOpacity>

          {/* Check-In Date Picker */}
          {showCheckInDate && (
            <DateTimePicker
              value={checkIn}
              mode="date"
              display="default"
              // First update date, then open time picker
              onChange={(event, date) => {
                if (date) {
                  const updated = new Date(checkIn);
                  updated.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
                  setCheckIn(updated);
                }
                setShowCheckInDate(false);
                setTimeout(() => setShowCheckInTime(true), 50);
              }}
            />
          )}

          {/* Check-In Time Picker */}
          {showCheckInTime && (
            <DateTimePicker
              value={checkIn}
              mode="time"
              display="default"
              onChange={(event, time) => {
                if (time) {
                  const updated = new Date(checkIn);
                  updated.setHours(time.getHours(), time.getMinutes());
                  setCheckIn(updated);
                }
                setShowCheckInTime(false);
              }}
            />
          )}

          {/* ----------------------------- */}
          {/* CHECK-OUT SECTION             */}
          {/* ----------------------------- */}
          <Text style={styles.label}>Check-Out</Text>

          <TouchableOpacity style={styles.selector} onPress={() => setShowCheckOutDate(true)}>
            <Text style={styles.selectorText}>{checkOut.toLocaleString()}</Text>
          </TouchableOpacity>

          {/* Check-Out Date Picker */}
          {showCheckOutDate && (
            <DateTimePicker
              value={checkOut}
              mode="date"
              display="default"
              onChange={(event, date) => {
                if (date) {
                  const updated = new Date(checkOut);
                  updated.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
                  setCheckOut(updated);
                }
                setShowCheckOutDate(false);
                setTimeout(() => setShowCheckOutTime(true), 50);
              }}
            />
          )}

          {/* Check-Out Time Picker */}
          {showCheckOutTime && (
            <DateTimePicker
              value={checkOut}
              mode="time"
              display="default"
              onChange={(event, time) => {
                if (time) {
                  const updated = new Date(checkOut);
                  updated.setHours(time.getHours(), time.getMinutes());
                  setCheckOut(updated);
                }
                setShowCheckOutTime(false);
              }}
            />
          )}

          {/* ----------------------------- */}
          {/* GUEST PICKER                  */}
          {/* ----------------------------- */}
          <Text style={styles.label}>Number of Guests</Text>

          <TouchableOpacity style={styles.selector} onPress={() => setShowGuestPicker(true)}>
            <Text style={styles.selectorText}>{guests} Guest(s)</Text>
          </TouchableOpacity>

          {/* Guest Wheel Picker Modal */}
          <Modal visible={showGuestPicker} transparent animationType="slide">
            <View style={styles.modalContainer}>
              <View style={styles.modalBox}>
                <WheelPicker
                  selectedIndex={guests - 1}
                  options={Array.from({ length: 15 }, (_, i) => `${i + 1}`)}
                  onChange={(index) => setGuests(index + 1)}
                />
                <TouchableOpacity style={styles.modalButton} onPress={() => setShowGuestPicker(false)}>
                  <Text style={styles.modalButtonText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

          {/* ----------------------------- */}
          {/* CAMPSITE PICKER               */}
          {/* ----------------------------- */}
          <Text style={styles.label}>Number of Campsites</Text>

          <TouchableOpacity style={styles.selector} onPress={() => setShowCampsitePicker(true)}>
            <Text style={styles.selectorText}>{campsites} Campsite(s)</Text>
          </TouchableOpacity>

          {/* Campsite Wheel Picker Modal */}
          <Modal visible={showCampsitePicker} transparent animationType="slide">
            <View style={styles.modalContainer}>
              <View style={styles.modalBox}>
                <WheelPicker
                  selectedIndex={campsites - 1}
                  options={Array.from({ length: 5 }, (_, i) => `${i + 1}`)}
                  onChange={(index) => setCampsites(index + 1)}
                />
                <TouchableOpacity style={styles.modalButton} onPress={() => setShowCampsitePicker(false)}>
                  <Text style={styles.modalButtonText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

          {/* ----------------------------- */}
          {/* NAVIGATE TO REVIEW SCREEN     */}
          {/* ----------------------------- */}
          <PrimaryButton
          onPress={() =>
            navigation.navigate('Review', {
              checkIn: checkIn.toISOString(),
              checkOut: checkOut.toISOString(),
              guests,
              campsites,
            })
            }
            >
              Reserve Now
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
  label: { fontSize: 20, fontWeight: '600', marginTop: 20, marginBottom: 10, color: '#000' },
  selector: { backgroundColor: '#e0e0e0', padding: 15, borderRadius: 10 },
  selectorText: { fontSize: 18, color: '#000' },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalBox: { backgroundColor: '#fff', margin: 40, padding: 20, borderRadius: 12, alignItems: 'center' },
  modalButton: { marginTop: 20, backgroundColor: '#336699', padding: 10, borderRadius: 8 },
  modalButtonText: { color: '#fff', fontSize: 18 },
});
