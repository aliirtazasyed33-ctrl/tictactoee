import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  value: string | null;
  onPress: () => void;
};

const Cell = ({ value, onPress }: Props) => (
  <TouchableOpacity style={styles.cell} onPress={onPress}>
    <Text style={styles.text}>{value}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  cell: {
    width: 100,
    height: 100,
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 36,
    fontWeight: 'bold',
  },
});

export default Cell;
