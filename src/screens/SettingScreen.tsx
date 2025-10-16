import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

export default function SettingsScreen({ navigation }: any) {
  return (
    <LinearGradient
      colors={['#000000', '#0f2027', '#203a43', '#2c5364']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* 🔙 Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        {/* ⚙️ Title */}
        <Text style={styles.title}>⚙️ Settings</Text>

        {/* 🎵 Toggles */}
        <View style={styles.row}>
          <Text style={styles.label}>Sound</Text>
          <Switch thumbColor="#0f2027" trackColor={{ false: '#666', true: '#38ef7d' }} />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Haptics</Text>
          <Switch thumbColor="#0f2027" trackColor={{ false: '#666', true: '#38ef7d' }} />
        </View>

        {/* 📱 Info Section */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.infoButton}>
            <Icon name="shield-checkmark-outline" size={20} color="#38ef7d" />
            <Text style={styles.infoText}>Privacy Policy</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoButton}>
            <Icon name="document-text-outline" size={20} color="#38ef7d" />
            <Text style={styles.infoText}>Terms & Conditions</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoButton}>
            <Icon name="information-circle-outline" size={20} color="#38ef7d" />
            <Text style={styles.infoText}>About This App</Text>
          </TouchableOpacity>
        </View>

        {/* 📄 Footer */}
        <Text style={styles.footerText}>Version 1.0.0</Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingTop: 70,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 30,
    textAlign: 'center',
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  section: {
    marginTop: 30,
  },
  infoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    marginBottom: 10,
  },
  infoText: {
    color: '#fff',
    fontSize: 17,
    marginLeft: 10,
    fontWeight: '500',
  },
  footerText: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.5)',
    marginTop: 40,
    fontSize: 14,
  },
});
