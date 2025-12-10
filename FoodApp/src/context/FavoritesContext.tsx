import React, { createContext, useContext, useState, ReactNode } from 'react';
import { recipes } from '../data/recipes';
import { Recipe } from '../../types';

interface FavoritesContextType {
  favorites: Recipe[];
  toggleFavorite: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  toggleFavorite: () => {},
});

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Recipe[]>(
    recipes.filter(r => r.isFavorite),
  );

  const toggleFavorite = (id: string) => {
    const recipe = recipes.find(r => r.id === id);
    if (!recipe) return;
    recipe.isFavorite = !recipe.isFavorite; // update global data
    setFavorites(recipes.filter(r => r.isFavorite)); // update reactive state
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
