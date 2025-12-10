// data/recipes.ts
import { Recipe } from '../../types';
import { ImageAssets } from '../assets/index';

export const recipes: Recipe[] = [
  // Dessert (Already exists)
  {
    id: '3',
    name: 'Chocolate Cake',
    image: ImageAssets.cake,
    ingredients: ['Flour', 'Cocoa', 'Sugar', 'Eggs'],
    instructions: ['Mix ingredients', 'Bake in oven', 'Let cool and serve'],
    prepTime: '45 min',
    servings: 4,
    calories: 520,
    difficulty: 'Medium',
    isFavorite: false,
    category: 'Dessert',
  },

  // Soup (Already)
  {
    id: '4',
    name: 'Tomato Soup',
    image: ImageAssets.soup,
    ingredients: ['Tomatoes', 'Onion', 'Garlic', 'Cream'],
    instructions: [
      'Cook tomatoes and onion',
      'Blend until smooth',
      'Add cream and simmer',
    ],
    prepTime: '25 min',
    servings: 2,
    calories: 180,
    difficulty: 'Easy',
    isFavorite: false,
    category: 'Soup',
  },

  {
    id: '5',
    name: 'Fresh Lemon Juice',
    image: ImageAssets.lemon,
    ingredients: ['Lemons', 'Sugar', 'Water'],
    instructions: ['Squeeze lemons', 'Mix with sugar water', 'Serve chilled'],
    prepTime: '5 min',
    servings: 1,
    calories: 90,
    difficulty: 'Easy',
    isFavorite: false,
    category: 'Drinks',
  },

  {
    id: '6',
    name: 'Garlic Butter Beef Steak',
    image: ImageAssets.beef,
    ingredients: ['Beef Steak', 'Butter', 'Garlic', 'Salt', 'Pepper'],
    instructions: [
      'Season steak with salt and pepper',
      'Sear both sides in butter',
      'Add garlic and baste',
      'Rest and serve',
    ],
    prepTime: '20 min',
    servings: 1,
    calories: 650,
    difficulty: 'Medium',
    isFavorite: false,
    category: 'Beef',
  },

  // ⭐ Chicken Category
  {
    id: '7',
    name: 'Grilled Chicken Breast',
    image: ImageAssets.chicken,
    ingredients: ['Chicken Breast', 'Olive Oil', 'Lemon', 'Salt', 'Pepper'],
    instructions: [
      'Marinate chicken in lemon and spices',
      'Heat grill pan',
      'Grill 6–8 minutes each side',
      'Serve hot',
    ],
    prepTime: '15 min',
    servings: 1,
    calories: 300,
    difficulty: 'Easy',
    isFavorite: false,
    category: 'Chicken',
  },

  // ⭐ Lamb Category
  {
    id: '8',
    name: 'Lamb Rogan Josh',
    image: ImageAssets.lamb,
    ingredients: ['Lamb', 'Tomatoes', 'Onion', 'Masala', 'Yogurt'],
    instructions: [
      'Fry onions and spices',
      'Add lamb and sauté',
      'Add tomatoes and cook slowly',
      'Simmer until tender',
    ],
    prepTime: '40 min',
    servings: 3,
    calories: 540,
    difficulty: 'Hard',
    isFavorite: false,
    category: 'Lamb',
  },

  // ⭐ Miscellaneous Category
  {
    id: '9',
    name: 'Veg Stir Fry',
    image: ImageAssets.veg,
    ingredients: ['Mixed Veggies', 'Soy Sauce', 'Garlic', 'Oil'],
    instructions: [
      'Heat oil and add garlic',
      'Add vegetables and stir fry',
      'Add soy sauce and mix well',
      'Serve hot',
    ],
    prepTime: '10 min',
    servings: 2,
    calories: 150,
    difficulty: 'Easy',
    isFavorite: false,
    category: 'Miscellaneous',
  },
];
