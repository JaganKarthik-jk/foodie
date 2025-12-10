import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import FavoriteButton from './FavoriteButton';
import { Recipe } from '../../types';

interface Props {
  recipe: Recipe;
  onPress: () => void;
  onToggleFavorite: () => void;
}

const RecipeCard: React.FC<Props> = ({ recipe, onPress, onToggleFavorite }) => (
  <TouchableOpacity onPress={onPress} style={styles.card}>
    <Image
      source={
        typeof recipe.image === 'string' ? { uri: recipe.image } : recipe.image
      }
      style={styles.image}
    />

    <View style={styles.info}>
      <Text style={styles.name}>{recipe.name}</Text>
      <FavoriteButton
        isFavorite={recipe.isFavorite ?? false}
        onPress={onToggleFavorite}
      />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  image: { width: '100%', height: 150 },
  info: { flexDirection: 'row', justifyContent: 'space-between', padding: 10 },
  name: { fontWeight: 'bold', fontSize: 16 },
});

export default RecipeCard;
