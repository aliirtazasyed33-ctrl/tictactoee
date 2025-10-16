import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import Cell from './cell';

export default function Board({ board, onCellPress, winningLine }) {
  return (
    <View style={styles.container}>
      <View style={styles.board}>
        {board.map((value, i) => (
          <Cell key={i} value={value} onPress={() => onCellPress(i)} />
        ))}
      </View>

      {winningLine && <WinningLine line={winningLine} />}
    </View>
  );
}

const WinningLine = ({ line }) => {
  // Map winning line index to coordinates
  const lineStyles = {
    '0,1,2': { top: 45, left: 0, width: 270, height: 4 },
    '3,4,5': { top: 135, left: 0, width: 270, height: 4 },
    '6,7,8': { top: 225, left: 0, width: 270, height: 4 },
    '0,3,6': { top: 0, left: 45, width: 4, height: 270 },
    '1,4,7': { top: 0, left: 135, width: 4, height: 270 },
    '2,5,8': { top: 0, left: 225, width: 4, height: 270 },
    '0,4,8': { top: 0, left: 0, width: 4, height: 380, transform: [{ rotate: '45deg' }] },
    '2,4,6': { top: 0, right: 0, width: 4, height: 380, transform: [{ rotate: '-45deg' }] },
  };

  const styleKey = line.join(',');
  const style = lineStyles[styleKey];

  if (!style) return null;

  return <Animated.View style={[styles.winningLine, style]} />;
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  board: {
    width: 3 * 90,
    height: 3 * 90,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    
  },
  winningLine: {
    position: 'absolute',
    backgroundColor: '#3c00c8ff',
    borderRadius: 2,
  },
});
