import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import theme from './styles/theme';

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    // Navigate to Home after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image 
        source={require('./assets/images/tic.png')} 
        style={styles.logo} 
        resizeMode="contain"
      />
      <Text style={styles.title}>Tic Tac Toe</Text>
      <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: theme.colors.background 
  },
  logo: { 
    width: 180, 
    height: 180, 
    marginBottom: 30 
  },
  title: { 
    fontSize: 36, 
    fontWeight: '800', 
    color: theme.colors.primary 
  },
});

