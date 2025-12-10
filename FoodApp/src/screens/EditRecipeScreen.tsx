import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { recipes } from '../data/recipes';
import { launchImageLibrary } from 'react-native-image-picker';

type EditRecipeRouteProp = RouteProp<RootStackParamList, 'EditRecipe'>;

const EditRecipeScreen: React.FC = () => {
  const route = useRoute<EditRecipeRouteProp>();
  const navigation = useNavigation();

  const recipe = recipes.find(r => r.id === route.params.recipeId);
  if (!recipe) return <Text>Recipe not found</Text>;

  const safeIngredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : [];

  const safeInstructions = Array.isArray(recipe.instructions)
    ? recipe.instructions
    : [];

  const [name, setName] = useState(recipe.name ?? '');
  const [image, setImage] = useState(recipe.image ?? '');
  const [ingredients, setIngredients] = useState(safeIngredients.join(', '));
  const [instructions, setInstructions] = useState(safeInstructions.join('. '));

  const pickImage = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 1 }, res => {
      if (res.didCancel) return;
      if (res.errorCode) return;
      if (res.assets?.length) {
        setImage(res.assets[0].uri!);
      }
    });
  };

  const saveChanges = () => {
    recipe.name = name;
    recipe.image = image;

    recipe.ingredients = ingredients
      .split(',')
      .map(i => i.trim())
      .filter(i => i);

    recipe.instructions = instructions
      .split('.')
      .map(s => s.trim())
      .filter(s => s);

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Edit Recipe</Text>

      <View style={styles.card}>
        {/* Name */}
        <Text style={styles.label}>Recipe Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        {/* Image */}
        <Text style={styles.label}>Recipe Image</Text>

        <TouchableOpacity style={styles.imagePickerButton} onPress={pickImage}>
          <Text style={styles.imagePickerText}>Change Image</Text>
        </TouchableOpacity>

        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : null}

        {/* Ingredients */}
        <Text style={styles.label}>Ingredients</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          value={ingredients}
          onChangeText={setIngredients}
        />

        {/* Instructions */}
        <Text style={styles.label}>Instructions</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          value={instructions}
          onChangeText={setInstructions}
        />

        {/* Save */}
        <TouchableOpacity style={styles.saveButton} onPress={saveChanges}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default EditRecipeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#F8F9FB',
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 14,
    shadowColor: '#000',
    elevation: 5,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    fontSize: 15,
    backgroundColor: '#F9FAFB',
  },
  textArea: {
    minHeight: 90,
  },
  imagePickerButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  imagePickerText: {
    color: '#fff',
    fontWeight: '600',
  },
  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: '#FF6B3D',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
