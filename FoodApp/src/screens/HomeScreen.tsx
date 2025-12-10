import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { categories } from '../data/categories';
import { useNavigation } from '@react-navigation/native';
import { useFavorites } from '../context/FavoritesContext';
import { recipes } from '../data/recipes';

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const navigation = useNavigation<any>();
  const { favorites } = useFavorites();

  const filteredRecipes = (() => {
    if (!selectedCategory || selectedCategory === 'Home') return recipes;

    if (selectedCategory === 'My Favorites') {
      return recipes.filter(r => favorites.some(f => f.id === r.id));
    }

    if (selectedCategory === 'My Food') {
      return recipes.filter(r => r.category === 'My Food');
    }

    return recipes.filter(r => r.category === selectedCategory);
  })();

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Recipe',
      'Are you sure you want to delete this recipe?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const index = recipes.findIndex(r => r.id === id);
            if (index !== -1) {
              recipes.splice(index, 1);
            }
            setSelectedCategory(c => c);
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/2922/2922510.png',
          }}
          style={styles.avatar}
        />
        <Text style={styles.hello}>Hello, Jagan!</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>
        Make your own food, {'\n'}
        stay at <Text style={styles.highlight}>home</Text>
      </Text>

      {/* Categories */}
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 12 }}
        keyExtractor={item => item.name}
        renderItem={({ item }) => {
          const isSelected = selectedCategory === item.name;
          return (
            <TouchableOpacity
              style={styles.categoryItem}
              onPress={() => setSelectedCategory(item.name)}
            >
              <View
                style={[
                  styles.imageWrapper,
                  isSelected && styles.imageWrapperSelected,
                ]}
              >
                <Image
                  source={
                    typeof item.image === 'string'
                      ? { uri: item.image }
                      : item.image
                  }
                  style={styles.categoryImage}
                />
              </View>
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.selectedCategoryText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Add Recipe Button for MY FOOD */}
      {selectedCategory === 'My Food' && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddRecipe')}
        >
          <Text style={styles.addButtonText}>+ Add New Recipe</Text>
        </TouchableOpacity>
      )}

      {/* Recipe Grid */}
      <FlatList
        data={filteredRecipes}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.recipeCard}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('MyRecipeDetails', { recipeId: item.id })
              }
            >
              <Image
                source={
                  typeof item.image === 'string'
                    ? { uri: item.image }
                    : item.image
                }
                style={styles.recipeImage}
              />

              <Text style={styles.recipeName}>{item.name}</Text>
            </TouchableOpacity>

            {/* EDIT + DELETE ONLY FOR MY FOOD */}
            {selectedCategory === 'My Food' && (
              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    navigation.navigate('EditRecipe', { recipeId: item.id })
                  }
                >
                  <Text style={styles.actionText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },

  // Header
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
  },
  hello: {
    fontSize: 16,
    color: '#666',
    backgroundColor: '#f1f1f1',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
  },

  // Title
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 20,
    lineHeight: 36,
  },
  highlight: {
    color: '#f4a024',
  },

  // Categories
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  imageWrapper: {
    width: 55,
    height: 55,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: '#fafafa',
  },
  imageWrapperSelected: {
    borderColor: '#32cd32',
  },
  categoryImage: {
    width: 40,
    height: 40,
    borderRadius: 25,
  },
  categoryText: {
    marginTop: 6,
    fontSize: 13,
    color: '#333',
    paddingBottom: 50,
  },
  selectedCategoryText: {
    color: '#32cd32',
    fontWeight: '700',
  },

  // Recipe Cards
  recipeCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 20,
    width: '48%',
    overflow: 'hidden',
    elevation: 3,
  },
  recipeImage: {
    width: '100%',
    height: 140,
  },
  recipeName: {
    padding: 10,
    fontWeight: '600',
    fontSize: 15,
  },

  // Edit + Delete Row
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingBottom: 10,
    marginTop: -5,
  },
  editButton: {
    backgroundColor: '#32cd32',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: '#ff4d4d',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  actionText: {
    color: '#fff',
    fontWeight: '700',
  },

  // Add New Recipe Button
  addButton: {
    backgroundColor: '#ff6b3d',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
    elevation: 3,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
