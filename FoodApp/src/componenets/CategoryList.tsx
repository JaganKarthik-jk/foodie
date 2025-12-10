import React from 'react';
import {
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

const CategoryList = ({ categories, selectedCategory, onSelect }) => {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={categories}
      keyExtractor={item => item.name}
      renderItem={({ item }) => {
        const isSelected = selectedCategory === item.name;

        return (
          <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => onSelect(item.name)}
          >
            <Image
              source={{ uri: item.image }}
              style={[
                styles.image,
                isSelected && styles.selectedCircle, // Apply green border
              ]}
            />

            <Text style={[styles.label, isSelected && styles.selectedLabel]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    marginRight: 16,
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: '#eee',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  selectedCircle: {
    borderColor: '#32cd32', // light green
  },
  label: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '500',
    paddingBottom: 50,
  },
  selectedLabel: {
    color: '#32cd32',
    fontWeight: '700',
  },
});

export default CategoryList;
