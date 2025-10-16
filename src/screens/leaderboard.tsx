import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/Ionicons';

const LeaderboardScreen = ({ navigation }: any) => {
  const leaderboardData = [
    { id: '1', name: 'Player X', score: 15 },
    { id: '2', name: 'Player O', score: 12 },
    { id: '3', name: 'Player Z', score: 9 },
    { id: '4', name: 'Player A', score: 8 },
    { id: '5', name: 'Player B', score: 5 },
  ];

  const renderItem = ({ item, index }: any) => (
    <Animatable.View
      animation="fadeInUp"
      delay={index * 150}
      style={styles.cardContainer}
    >
      <LinearGradient
        colors={['#8E2DE2', '#4A00E0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.rankBox}>
          <Text style={styles.rank}>#{index + 1}</Text>
        </View>

        <View style={styles.nameContainer}>
          <Text style={styles.name}>{item.name}</Text>
        </View>

        <View style={styles.scoreBox}>
          <Text style={styles.score}>{item.score}</Text>
        </View>
      </LinearGradient>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background Image */}
      <Image
        source={require('../assets/images/ticctacc.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Dark overlay */}
      <View style={styles.overlay}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Title */}
        <Animatable.Text
          animation="fadeInDown"
          duration={1000}
          style={styles.title}
        >
          Leaderboard
        </Animatable.Text>

        {/* Leaderboard List */}
        <FlatList
          data={leaderboardData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        />

        {/* 🏠 Home Button */}
        <LinearGradient
          colors={['#ff416c', '#ff4b2b']}
          style={styles.homeButtonGradient}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.homeButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.homeButtonText}>🏠 Back to Home</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* ⚙️ Settings Button (below home) */}
        <LinearGradient
          colors={['#43cea2', '#185a9d']}
          style={[styles.homeButtonGradient, { marginTop: 10 }]}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.homeButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.homeButtonText}>⚙️ Settings</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#000',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingTop: 90,
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    top: 60,
    left: 10,
    zIndex: 10,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowRadius: 8,
    marginBottom: 170,
    letterSpacing: 1,
  },
  cardContainer: {
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 1,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  rankBox: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rank: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '800',
  },
  nameContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  scoreBox: {
    width: 90,
    alignItems: 'center',
  },
  score: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
  },
  homeButtonGradient: {
    alignSelf: 'center',
    borderRadius: 24,
    marginBottom: 10,
  },
  homeButton: {
    flexDirection: 'row',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 40,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default LeaderboardScreen;
