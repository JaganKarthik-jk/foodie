import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  ToastAndroid,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { recipes } from '../data/recipes';
import { useFavorites } from '../context/FavoritesContext';

const MyRecipeDetails = () => {
  const route = useRoute();
  const { recipeId } = route.params as { recipeId: string };

  const { favorites, toggleFavorite } = useFavorites();
  const recipeIndex = recipes.findIndex(r => r.id === recipeId);

  const recipe = recipes[recipeIndex];
  const isFavorite = recipe.isFavorite;

  const handleToggleFavorite = () => {
    toggleFavorite(recipe.id);

    const message = !isFavorite
      ? 'Added to favorites!'
      : 'Removed from favorites!';
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert(message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image
          source={
            typeof recipe.image === 'string'
              ? { uri: recipe.image }
              : recipe.image
          }
          style={styles.image}
        />

        <TouchableOpacity style={styles.heart} onPress={handleToggleFavorite}>
          <Text style={[styles.heartText, isFavorite && styles.heartActive]}>
            {isFavorite ? '❤️' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>{recipe.name}</Text>
      <Text style={styles.categoryText}>{recipe.category} | Home Recipe</Text>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>🕒</Text>
          <Text style={styles.statText}>{recipe.prepTime}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>👥</Text>
          <Text style={styles.statText}>{recipe.servings} Servings</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>🔥</Text>
          <Text style={styles.statText}>{recipe.calories} Cal</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>📊</Text>
          <Text style={styles.statText}>{recipe.difficulty}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((i, idx) => (
        <View key={idx} style={styles.ingredientItem}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.ingredientText}>{i}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Instructions</Text>
      {recipe.instructions.map((step, idx) => (
        <Text key={idx} style={styles.instructionText}>
          {idx + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
};

export default MyRecipeDetails;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imageWrapper: {
    width: '100%',
    height: 300,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  image: { width: '100%', height: '100%' },

  heart: {
    position: 'absolute',
    top: 15,
    right: 20,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 3,
  },
  heartText: { fontSize: 22, color: 'red' },
  heartActive: { fontSize: 22 },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },
  categoryText: { textAlign: 'center', color: '#777', marginBottom: 20 },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  statBox: {
    backgroundColor: '#f6f6f6',
    width: 80,
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  statIcon: { fontSize: 20, marginBottom: 4 },
  statText: { fontSize: 13, fontWeight: '600' },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 20,
    paddingLeft: 20,
    marginBottom: 10,
  },
  ingredientItem: {
    flexDirection: 'row',
    backgroundColor: '#fff6c4',
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  dot: { fontSize: 20, marginRight: 10, color: '#e7c00d' },
  ingredientText: { fontSize: 16 },
  instructionText: {
    fontSize: 15,
    paddingHorizontal: 20,
    marginBottom: 6,
    color: '#444',
  },
});
