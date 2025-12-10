import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import RecipeCard from '../componenets/RecipeCard';
import { useFavorites } from '../context/FavoritesContext';

const FavoritesScreen: React.FC = () => {
  const navigation = useNavigation();
  const { favorites, toggleFavorite } = useFavorites();

  if (!favorites.length)
    return <Text style={styles.empty}>No favorites yet!</Text>;

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() =>
              navigation.navigate('MyRecipeDetails', { recipeId: item.id })
            }
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
      />
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  empty: { marginTop: 50, textAlign: 'center', fontSize: 18 },
});
