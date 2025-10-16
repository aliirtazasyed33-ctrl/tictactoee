import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import * as Animatable from 'react-native-animatable';

const HomeScreen = ({ navigation }: any) => {
  
  return (
    <ImageBackground
      source={require('../assets/images/ticctacc.png')}
      style={styles.background}
      
    >
      <View style={styles.overlay}>
       
        <Animatable.Text
          animation="fadeInDown"
          duration={1200}
          style={styles.title}
        >
          Tic Tac Toe
        </Animatable.Text>

      
        <Animatable.View
          animation="pulse"
          easing="ease-out"
          iterationCount="infinite"
          duration={1500}
          style={styles.buttonWrapper}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Game')}
          >
            <Text style={styles.buttonText}>Let's Start</Text>
          </TouchableOpacity>
        </Animatable.View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', 
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 58,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 40,
    textShadowColor: '#3c00c8',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  buttonWrapper: {
    marginTop: 20,
  },
  button: {
    backgroundColor: '#3c00c8',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: '#3c00c8',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});

export default HomeScreen;
