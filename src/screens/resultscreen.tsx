import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const ResultScreen = ({ route, navigation }: any) => {
  const { result } = route.params;

  return (
    <ImageBackground
      source={require('../assets/images/tictacimage.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* 🔙 Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={30} color="#fff" />
        </TouchableOpacity>

        {/* 🏆 Result Title */}
        <Animatable.Text animation="zoomIn" duration={1200} style={styles.resultText}>
          {result}
        </Animatable.Text>

        {/* 🔁 Play Again */}
        <LinearGradient
          colors={['#6a11cb', '#2575fc']}
          style={styles.playAgainContainer}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Game')}
            style={styles.playAgainButton}
          >
            <Text style={styles.playAgainText}>Play Again</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* 🏅 Leaderboard */}
        <LinearGradient
          colors={['#ff512f', '#dd2476']}
          style={styles.playAgainContainer}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Leaderboard')}
            style={styles.playAgainButton}
          >
            <Text style={styles.playAgainText}>Leaderboard</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* 🏡 Home Button (now with gradient) */}
        <LinearGradient
          colors={['#11998e', '#134d29ff']} // soft teal–green gradient
          style={styles.playAgainContainer}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Home')}
            style={styles.playAgainButton}
          >
            <Text style={styles.playAgainText}>Back to Home</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 25,
  },
  resultText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: '#6a11cb',
    textShadowRadius: 15,
    marginBottom: 60,
  },
  playAgainContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    width: 220,
  },
  playAgainButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  playAgainText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});

export default ResultScreen;
