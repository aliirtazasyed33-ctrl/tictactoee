import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const GameScreen = ({ navigation }: any) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(board);
  const isDraw = board.every(cell => cell !== null) && !winner;

  const handlePress = (index: number) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  useEffect(() => {
    if (winner || isDraw) {
      setTimeout(() => {
        navigation.navigate('Result', {
          result: winner ? `Winner: ${winner}` : "It's a Draw!",
        });
      }, 800);
    }
  }, [winner, isDraw]);

  return (
    <ImageBackground
      source={require('../assets/images/ticimg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* 🔙 Animated Back Button */}
        <Animatable.View animation="fadeInLeft" duration={800} style={styles.backButton}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
        </Animatable.View>

        {/* ✨ Animated Title */}
        <Animatable.Text animation="fadeInDown" duration={1000} style={styles.title}>
          Tic Tac Toe
        </Animatable.Text>

        {/* 🎮 Game Board */}
        <LinearGradient colors={['#ffffff99', '#d1c4e980']} style={styles.boardContainer}>
          {board.map((cell, index) => (
            <TouchableOpacity
              key={index}
              style={styles.cell}
              activeOpacity={0.7}
              onPress={() => handlePress(index)}
            >
              <Animatable.Text
                animation={cell ? 'zoomIn' : undefined}
                duration={300}
                style={[
                  styles.cellText,
                  { color: cell === 'X' ? '#ff3b3b' : '#2b6eff' },
                  cell && styles.glowText,
                ]}
              >
                {cell}
              </Animatable.Text>
            </TouchableOpacity>
          ))}
        </LinearGradient>

        {/* 🏆 Status Text */}
        <Animatable.Text animation="fadeInUp" duration={800} style={styles.status}>
          {winner
            ? `🏆 Winner: ${winner}`
            : isDraw
            ? "🤝 It's a Draw!"
            : `Next Player: ${xIsNext ? '❌' : '⭕'}`}
        </Animatable.Text>
      </View>
    </ImageBackground>
  );
};

/* 🧠 Helper: Winner Logic */
function calculateWinner(board: string[]) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

/* 🎨 Styles */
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
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 10,
    borderRadius: 30,
    zIndex: 10,
  },
  title: {
    fontSize: 46,
    fontWeight: '900',
    color: '#fff',
    textShadowColor: '#6a11cb',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    marginBottom: 40,
  },
  boardContainer: {
    width: width * 0.85,
    aspectRatio: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  cell: {
    width: '33.33%',
    height: '33.33%',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellText: {
    fontSize: 52,
    fontWeight: 'bold',
  },
  glowText: {
    textShadowColor: '#fff',
    textShadowRadius: 20,
  },
  status: {
    marginTop: 40,
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    textShadowColor: '#000',
    textShadowRadius: 10,
  },
});

export default GameScreen;
