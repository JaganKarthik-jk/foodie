import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

interface Props {
  isFavorite: boolean;
  onPress: () => void;
}

const FavoriteButton: React.FC<Props> = ({ isFavorite, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    <Text style={{ fontSize: 20 }}>{isFavorite ? '❤️' : '🤍'}</Text>
  </TouchableOpacity>
);

export default FavoriteButton;
