import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import EditRecipeScreen from '../screens/EditRecipeScreen';
import MyRecipeDetails from '../screens/MyRecipeDetails';
import AddRecipeScreen from '../screens/AddRecipeScreen';
import SplashScreen from '../screens/SplashScreen';

export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  RecipeDetails: { recipeId: string };
  Favorites: undefined;
  MyFood: undefined;
  AddRecipe: undefined;
  EditRecipe: { recipeId: string };
  MyRecipeDetails: { recipeId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
  <Stack.Navigator initialRouteName="Splash">
    <Stack.Screen
      name="Splash"
      component={SplashScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Favorites" component={FavoritesScreen} />
    <Stack.Screen
      name="AddRecipe"
      component={AddRecipeScreen}
      options={{ title: 'Add Recipe' }}
    />
    <Stack.Screen name="EditRecipe" component={EditRecipeScreen} />
    <Stack.Screen
      name="MyRecipeDetails"
      component={MyRecipeDetails}
      options={{ title: 'My Recipe Details' }}
    />
  </Stack.Navigator>
);

export default AppNavigator;
