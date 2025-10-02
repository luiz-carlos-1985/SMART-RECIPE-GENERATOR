import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChefHat, Camera, Plus, X, Clock, Users, Flame, Star, Heart, Share2, ShoppingCart, Utensils, User, LogOut } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

const commonIngredients = [
  // Proteins
  { name: 'Chicken Breast', emoji: '🐔', category: 'protein' },
  { name: 'Beef', emoji: '🥩', category: 'protein' },
  { name: 'Pork', emoji: '🐷', category: 'protein' },
  { name: 'Salmon', emoji: '🐟', category: 'protein' },
  { name: 'Shrimp', emoji: '🦐', category: 'protein' },
  { name: 'Eggs', emoji: '🥚', category: 'protein' },
  { name: 'Tofu', emoji: '🧈', category: 'protein' },
  { name: 'Beans', emoji: '🌱', category: 'protein' },
  { name: 'Lentils', emoji: '🌰', category: 'protein' },
  { name: 'Tuna', emoji: '🐟', category: 'protein' },
  
  // Dairy
  { name: 'Milk', emoji: '🥛', category: 'dairy' },
  { name: 'Cheese', emoji: '🧀', category: 'dairy' },
  { name: 'Yogurt', emoji: '🥛', category: 'dairy' },
  { name: 'Butter', emoji: '🧈', category: 'dairy' },
  { name: 'Cream', emoji: '🥛', category: 'dairy' },
  { name: 'Mozzarella', emoji: '🧀', category: 'dairy' },
  { name: 'Parmesan', emoji: '🧀', category: 'dairy' },
  
  // Vegetables
  { name: 'Tomatoes', emoji: '🍅', category: 'vegetable' },
  { name: 'Onions', emoji: '🧅', category: 'vegetable' },
  { name: 'Garlic', emoji: '🧄', category: 'vegetable' },
  { name: 'Carrots', emoji: '🥕', category: 'vegetable' },
  { name: 'Potatoes', emoji: '🥔', category: 'vegetable' },
  { name: 'Bell Peppers', emoji: '🌶️', category: 'vegetable' },
  { name: 'Broccoli', emoji: '🥦', category: 'vegetable' },
  { name: 'Spinach', emoji: '🥬', category: 'vegetable' },
  { name: 'Mushrooms', emoji: '🍄', category: 'vegetable' },
  { name: 'Zucchini', emoji: '🥒', category: 'vegetable' },
  { name: 'Cucumber', emoji: '🥒', category: 'vegetable' },
  { name: 'Lettuce', emoji: '🥬', category: 'vegetable' },
  { name: 'Avocado', emoji: '🥑', category: 'vegetable' },
  { name: 'Corn', emoji: '🌽', category: 'vegetable' },
  { name: 'Eggplant', emoji: '🍆', category: 'vegetable' },
  
  // Grains
  { name: 'Rice', emoji: '🍚', category: 'grain' },
  { name: 'Pasta', emoji: '🍝', category: 'grain' },
  { name: 'Bread', emoji: '🍞', category: 'grain' },
  { name: 'Quinoa', emoji: '🌾', category: 'grain' },
  { name: 'Oats', emoji: '🌾', category: 'grain' },
  { name: 'Flour', emoji: '🌾', category: 'grain' },
  { name: 'Noodles', emoji: '🍜', category: 'grain' },
  
  // Fruits
  { name: 'Apples', emoji: '🍎', category: 'fruit' },
  { name: 'Bananas', emoji: '🍌', category: 'fruit' },
  { name: 'Lemons', emoji: '🍋', category: 'fruit' },
  { name: 'Oranges', emoji: '🍊', category: 'fruit' },
  { name: 'Berries', emoji: '🍇', category: 'fruit' },
  { name: 'Strawberries', emoji: '🍓', category: 'fruit' },
  
  // Oils & Seasonings
  { name: 'Olive Oil', emoji: '🍈', category: 'oil' },
  { name: 'Coconut Oil', emoji: '🥥', category: 'oil' },
  { name: 'Vegetable Oil', emoji: '🌻', category: 'oil' },
  { name: 'Salt', emoji: '🧂', category: 'seasoning' },
  { name: 'Black Pepper', emoji: '🌶️', category: 'seasoning' },
  { name: 'Basil', emoji: '🌿', category: 'seasoning' },
  { name: 'Oregano', emoji: '🌿', category: 'seasoning' },
  { name: 'Thyme', emoji: '🌿', category: 'seasoning' },
  { name: 'Paprika', emoji: '🌶️', category: 'seasoning' },
  { name: 'Cumin', emoji: '🌶️', category: 'seasoning' },
  
  // Nuts & Seeds
  { name: 'Almonds', emoji: '🥜', category: 'nuts' },
  { name: 'Walnuts', emoji: '🥜', category: 'nuts' },
  { name: 'Cashews', emoji: '🥜', category: 'nuts' },
  { name: 'Sunflower Seeds', emoji: '🌻', category: 'nuts' }
]

// Mapa de ingredientes para receitas - chave: ingrediente, valor: array de IDs de receitas
const ingredientToRecipes = {
  'Chicken Breast': [1, 2, 3, 23, 31, 53, 56, 58, 63, 66, 68, 73, 91, 96, 100, 120, 124, 130, 133, 138, 142, 148, 150],
  'Rice': [1, 5, 14, 15, 22, 51, 56, 57, 59, 60, 66, 67, 69, 75, 88, 96, 98, 101, 105, 106, 107, 115, 119, 129, 131, 134, 137, 141],
  'Eggs': [4, 5, 6, 21, 52, 57, 62, 67, 72, 94, 99, 113, 146, 149],
  'Pasta': [2, 11, 12, 25, 58, 61, 62, 65, 68, 71, 89, 97, 102, 114, 132, 135, 144],
  'Tomatoes': [6, 12, 15, 18, 19, 20, 28, 31, 35, 36, 37, 38, 39, 40, 41, 43, 65, 67, 68, 72, 76, 100, 108, 111, 121, 123, 125, 127, 151],
  'Onions': [1, 2, 5, 6, 7, 8, 13, 14, 15, 19, 32, 34, 35, 36, 37, 40, 44, 66, 73, 74, 75, 76, 97, 99, 126, 128, 134, 135, 136, 152],
  'Garlic': [1, 2, 3, 6, 7, 8, 9, 10, 11, 12, 15, 17, 20, 24, 25, 34, 36, 48, 96, 100, 104, 131, 132, 133, 153],
  'Potatoes': [7, 13, 16, 17, 32, 55, 63, 64, 70, 77, 99, 103, 116, 136, 143],
  'Beef': [7, 8, 32, 59, 64, 69, 74, 92, 97],
  'Salmon': [9, 10, 33, 60, 70, 93, 98, 103],
  'Cheese': [4, 45, 61, 71, 86, 89],
  'Milk': [16, 27, 42, 47, 84, 117, 118],
  'Butter': [3, 4, 16, 26, 87],
  'Olive Oil': [1, 2, 6, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 23, 24, 25, 28, 31, 33, 35, 38, 39, 40, 41, 114, 115, 116],
  'Salt': [1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 28, 32, 38, 39, 43, 44],
  'Mushrooms': [11, 24, 74, 79, 95, 158],
  'Carrots': [5, 7, 10, 33, 36, 69, 73, 77, 78, 90, 92, 147, 154],
  'Broccoli': [8, 33, 54, 70, 78, 91, 155],
  'Bell Peppers': [8, 13, 34, 80, 129, 130, 156],
  'Spinach': [39, 71, 79, 93, 94, 157],
  'Lettuce': [18, 31, 123, 124],
  'Avocado': [19, 43, 112],
  'Lemons': [9, 19, 98],
  'Bananas': [29, 42, 47, 49, 81, 82, 117],
  'Apples': [30, 49, 81, 83],
  'Oranges': [49, 50, 83],
  'Strawberries': [42, 46, 47, 49, 82, 118],
  'Berries': [46, 85],
  'Bread': [26, 43, 45, 72, 86, 87, 111, 112, 113, 139],
  'Oats': [27, 84, 109],
  'Quinoa': [41, 90, 150],
  'Flour': [145, 146],
  'Noodles': [44, 147, 148, 149],
  'Beans': [75, 88, 105, 108],
  'Lentils': [106],
  'Tofu': [35, 95, 107],
  'Shrimp': [34, 101, 104],
  'Tuna': [102],
  'Pork': [],
  'Mozzarella': [],
  'Parmesan': [48],
  'Cream': [48],
  'Yogurt': [46, 85, 110, 122, 140],
  'Thyme': [17],
  'Basil': [12, 20],
  'Oregano': [],
  'Paprika': [],
  'Cumin': [],
  'Black Pepper': [3, 9],
  'Almonds': [109],
  'Walnuts': [110],
  'Cashews': [137, 138],
  'Sunflower Seeds': [139, 140],
  'Coconut Oil': [141, 142],
  'Vegetable Oil': [143, 144],
  'Cucumber': [18, 41, 121, 122, 160],
  'Corn': [40, 119, 120],
  'Eggplant': [125, 126],
  'Zucchini': [38, 127, 128, 159],
  'Water': [21, 22, 145]
}

const generatedRecipes = [
  // Chicken recipes
  {
    id: 1,
    name: 'Chicken and Rice Bowl',
    time: 25,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.8,
    ingredients: ['Chicken Breast', 'Rice', 'Onions', 'Garlic', 'Salt', 'Olive Oil'],
    nutrition: { calories: 420, protein: 35, carbs: 45, fat: 12 },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Chicken Tomato Pasta',
    time: 30,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.7,
    ingredients: ['Chicken Breast', 'Pasta', 'Tomatoes', 'Garlic', 'Onions', 'Olive Oil'],
    nutrition: { calories: 480, protein: 32, carbs: 52, fat: 14 },
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Garlic Butter Chicken',
    time: 20,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.9,
    ingredients: ['Chicken Breast', 'Garlic', 'Butter', 'Salt', 'Black Pepper'],
    nutrition: { calories: 350, protein: 40, carbs: 2, fat: 20 },
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop'
  },
  
  // Egg recipes
  {
    id: 4,
    name: 'Scrambled Eggs with Cheese',
    time: 8,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.5,
    ingredients: ['Eggs', 'Cheese', 'Butter', 'Salt'],
    nutrition: { calories: 280, protein: 20, carbs: 2, fat: 22 },
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Veggie Fried Rice',
    time: 15,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.6,
    ingredients: ['Rice', 'Eggs', 'Carrots', 'Onions', 'Garlic', 'Salt'],
    nutrition: { calories: 320, protein: 12, carbs: 48, fat: 8 },
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Tomato Egg Stir Fry',
    time: 12,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.4,
    ingredients: ['Eggs', 'Tomatoes', 'Onions', 'Garlic', 'Salt', 'Olive Oil'],
    nutrition: { calories: 220, protein: 14, carbs: 8, fat: 16 },
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop'
  },
  
  // Beef recipes
  {
    id: 7,
    name: 'Beef and Potato Stew',
    time: 45,
    difficulty: 'Medium',
    servings: 4,
    rating: 4.8,
    ingredients: ['Beef', 'Potatoes', 'Carrots', 'Onions', 'Garlic', 'Salt'],
    nutrition: { calories: 380, protein: 28, carbs: 25, fat: 18 },
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop'
  },
  {
    id: 8,
    name: 'Beef Stir Fry',
    time: 18,
    difficulty: 'Medium',
    servings: 3,
    rating: 4.5,
    ingredients: ['Beef', 'Bell Peppers', 'Broccoli', 'Onions', 'Garlic', 'Salt'],
    nutrition: { calories: 340, protein: 32, carbs: 12, fat: 18 },
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop'
  },
  
  // Salmon recipes
  {
    id: 9,
    name: 'Baked Salmon with Lemon',
    time: 25,
    difficulty: 'Medium',
    servings: 2,
    rating: 4.9,
    ingredients: ['Salmon', 'Lemons', 'Olive Oil', 'Garlic', 'Salt', 'Black Pepper'],
    nutrition: { calories: 350, protein: 40, carbs: 3, fat: 20 },
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop'
  },
  {
    id: 10,
    name: 'Salmon Rice Bowl',
    time: 30,
    difficulty: 'Medium',
    servings: 3,
    rating: 4.7,
    ingredients: ['Salmon', 'Rice', 'Broccoli', 'Carrots', 'Garlic', 'Olive Oil'],
    nutrition: { calories: 420, protein: 35, carbs: 38, fat: 16 },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop'
  },
  
  // Vegetarian recipes
  {
    id: 11,
    name: 'Mushroom Pasta',
    time: 20,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.6,
    ingredients: ['Pasta', 'Mushrooms', 'Garlic', 'Onions', 'Olive Oil', 'Salt'],
    nutrition: { calories: 320, protein: 12, carbs: 58, fat: 8 },
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop'
  },
  {
    id: 12,
    name: 'Tomato Basil Pasta',
    time: 18,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.5,
    ingredients: ['Pasta', 'Tomatoes', 'Basil', 'Garlic', 'Olive Oil', 'Salt'],
    nutrition: { calories: 280, protein: 10, carbs: 52, fat: 6 },
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop'
  },
  {
    id: 13,
    name: 'Roasted Vegetables',
    time: 35,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.3,
    ingredients: ['Potatoes', 'Carrots', 'Bell Peppers', 'Onions', 'Olive Oil', 'Salt'],
    nutrition: { calories: 180, protein: 4, carbs: 32, fat: 6 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  
  // Rice dishes
  {
    id: 14,
    name: 'Garlic Rice',
    time: 15,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.4,
    ingredients: ['Rice', 'Garlic', 'Onions', 'Olive Oil', 'Salt'],
    nutrition: { calories: 220, protein: 5, carbs: 42, fat: 4 },
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop'
  },
  {
    id: 15,
    name: 'Tomato Rice',
    time: 20,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.2,
    ingredients: ['Rice', 'Tomatoes', 'Onions', 'Garlic', 'Olive Oil', 'Salt'],
    nutrition: { calories: 240, protein: 6, carbs: 46, fat: 5 },
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop'
  },
  
  // Potato dishes
  {
    id: 16,
    name: 'Mashed Potatoes',
    time: 25,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.6,
    ingredients: ['Potatoes', 'Milk', 'Butter', 'Salt'],
    nutrition: { calories: 180, protein: 4, carbs: 28, fat: 6 },
    image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop'
  },
  {
    id: 17,
    name: 'Roasted Potatoes with Herbs',
    time: 40,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.5,
    ingredients: ['Potatoes', 'Olive Oil', 'Garlic', 'Thyme', 'Salt'],
    nutrition: { calories: 160, protein: 3, carbs: 26, fat: 5 },
    image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop'
  },
  
  // Salads
  {
    id: 18,
    name: 'Simple Green Salad',
    time: 10,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.1,
    ingredients: ['Lettuce', 'Tomatoes', 'Cucumber', 'Olive Oil', 'Salt'],
    nutrition: { calories: 80, protein: 2, carbs: 8, fat: 5 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  {
    id: 19,
    name: 'Avocado Salad',
    time: 8,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.7,
    ingredients: ['Avocado', 'Tomatoes', 'Onions', 'Olive Oil', 'Salt', 'Lemons'],
    nutrition: { calories: 220, protein: 3, carbs: 12, fat: 20 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  
  // Soup
  {
    id: 20,
    name: 'Tomato Soup',
    time: 30,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.4,
    ingredients: ['Tomatoes', 'Onions', 'Garlic', 'Olive Oil', 'Salt', 'Basil'],
    nutrition: { calories: 120, protein: 3, carbs: 18, fat: 4 },
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop'
  },
  
  // Simple single-ingredient recipes
  {
    id: 21,
    name: 'Boiled Eggs',
    time: 10,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.2,
    ingredients: ['Eggs', 'Water', 'Salt'],
    nutrition: { calories: 140, protein: 12, carbs: 1, fat: 10 },
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop'
  },
  {
    id: 22,
    name: 'Steamed Rice',
    time: 20,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.0,
    ingredients: ['Rice', 'Water', 'Salt'],
    nutrition: { calories: 200, protein: 4, carbs: 44, fat: 0 },
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop'
  },
  {
    id: 23,
    name: 'Grilled Chicken',
    time: 15,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.6,
    ingredients: ['Chicken Breast', 'Salt', 'Olive Oil'],
    nutrition: { calories: 300, protein: 35, carbs: 0, fat: 16 },
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop'
  },
  {
    id: 24,
    name: 'Sautéed Mushrooms',
    time: 8,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.3,
    ingredients: ['Mushrooms', 'Garlic', 'Olive Oil', 'Salt'],
    nutrition: { calories: 80, protein: 3, carbs: 6, fat: 6 },
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop'
  },
  {
    id: 25,
    name: 'Pasta with Oil',
    time: 12,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.1,
    ingredients: ['Pasta', 'Olive Oil', 'Garlic', 'Salt'],
    nutrition: { calories: 320, protein: 10, carbs: 60, fat: 8 },
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop'
  },
  {
    id: 26,
    name: 'Buttered Toast',
    time: 5,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.0,
    ingredients: ['Bread', 'Butter'],
    nutrition: { calories: 180, protein: 4, carbs: 20, fat: 10 },
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop'
  },
  {
    id: 27,
    name: 'Milk with Oats',
    time: 5,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.2,
    ingredients: ['Oats', 'Milk'],
    nutrition: { calories: 220, protein: 8, carbs: 32, fat: 6 },
    image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=300&fit=crop'
  },
  {
    id: 28,
    name: 'Sliced Tomatoes',
    time: 3,
    difficulty: 'Easy',
    servings: 2,
    rating: 3.8,
    ingredients: ['Tomatoes', 'Salt', 'Olive Oil'],
    nutrition: { calories: 60, protein: 1, carbs: 8, fat: 3 },
    image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&h=300&fit=crop'
  },
  {
    id: 29,
    name: 'Banana Snack',
    time: 1,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.0,
    ingredients: ['Bananas'],
    nutrition: { calories: 105, protein: 1, carbs: 27, fat: 0 },
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop'
  },
  {
    id: 30,
    name: 'Apple Slices',
    time: 2,
    difficulty: 'Easy',
    servings: 1,
    rating: 3.9,
    ingredients: ['Apples'],
    nutrition: { calories: 80, protein: 0, carbs: 22, fat: 0 },
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop'
  },
  
  // More protein combinations
  {
    id: 31,
    name: 'Chicken Salad',
    time: 15,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.5,
    ingredients: ['Chicken Breast', 'Lettuce', 'Tomatoes', 'Olive Oil'],
    nutrition: { calories: 280, protein: 30, carbs: 8, fat: 14 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  {
    id: 32,
    name: 'Beef with Potatoes',
    time: 35,
    difficulty: 'Medium',
    servings: 3,
    rating: 4.6,
    ingredients: ['Beef', 'Potatoes', 'Onions', 'Salt'],
    nutrition: { calories: 350, protein: 25, carbs: 30, fat: 15 },
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop'
  },
  {
    id: 33,
    name: 'Salmon with Vegetables',
    time: 25,
    difficulty: 'Medium',
    servings: 2,
    rating: 4.8,
    ingredients: ['Salmon', 'Broccoli', 'Carrots', 'Olive Oil'],
    nutrition: { calories: 320, protein: 35, carbs: 12, fat: 16 },
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop'
  },
  {
    id: 34,
    name: 'Shrimp Stir Fry',
    time: 12,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.4,
    ingredients: ['Shrimp', 'Bell Peppers', 'Onions', 'Garlic'],
    nutrition: { calories: 180, protein: 22, carbs: 8, fat: 6 },
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop'
  },
  {
    id: 35,
    name: 'Tofu Scramble',
    time: 10,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.2,
    ingredients: ['Tofu', 'Onions', 'Tomatoes', 'Olive Oil'],
    nutrition: { calories: 160, protein: 12, carbs: 8, fat: 10 },
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop'
  },
  
  // Vegetable combinations
  {
    id: 36,
    name: 'Mixed Vegetable Curry',
    time: 30,
    difficulty: 'Medium',
    servings: 4,
    rating: 4.3,
    ingredients: ['Potatoes', 'Carrots', 'Onions', 'Tomatoes', 'Garlic'],
    nutrition: { calories: 140, protein: 4, carbs: 28, fat: 3 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  {
    id: 37,
    name: 'Stuffed Bell Peppers',
    time: 40,
    difficulty: 'Medium',
    servings: 3,
    rating: 4.5,
    ingredients: ['Bell Peppers', 'Rice', 'Onions', 'Tomatoes'],
    nutrition: { calories: 200, protein: 6, carbs: 38, fat: 4 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  {
    id: 38,
    name: 'Zucchini Noodles',
    time: 15,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.1,
    ingredients: ['Zucchini', 'Garlic', 'Olive Oil', 'Tomatoes'],
    nutrition: { calories: 90, protein: 3, carbs: 12, fat: 4 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  {
    id: 39,
    name: 'Spinach Salad',
    time: 8,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.0,
    ingredients: ['Spinach', 'Tomatoes', 'Olive Oil', 'Salt'],
    nutrition: { calories: 60, protein: 3, carbs: 6, fat: 4 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  {
    id: 40,
    name: 'Corn Salad',
    time: 10,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.2,
    ingredients: ['Corn', 'Tomatoes', 'Onions', 'Olive Oil'],
    nutrition: { calories: 120, protein: 4, carbs: 22, fat: 3 },
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
  },
  
  // Grain-based dishes
  {
    id: 41,
    name: 'Quinoa Bowl',
    time: 20,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.4,
    ingredients: ['Quinoa', 'Tomatoes', 'Cucumber', 'Olive Oil'],
    nutrition: { calories: 220, protein: 8, carbs: 35, fat: 6 },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop'
  },
  {
    id: 42,
    name: 'Oatmeal with Fruit',
    time: 8,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.3,
    ingredients: ['Oats', 'Milk', 'Bananas', 'Strawberries'],
    nutrition: { calories: 280, protein: 10, carbs: 45, fat: 8 },
    image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=300&fit=crop'
  },
  {
    id: 43,
    name: 'Bread with Avocado',
    time: 5,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.5,
    ingredients: ['Bread', 'Avocado', 'Salt', 'Tomatoes'],
    nutrition: { calories: 250, protein: 6, carbs: 25, fat: 16 },
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop'
  },
  {
    id: 44,
    name: 'Noodle Soup',
    time: 15,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.2,
    ingredients: ['Noodles', 'Carrots', 'Onions', 'Salt'],
    nutrition: { calories: 180, protein: 6, carbs: 32, fat: 3 },
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop'
  },
  
  // Dairy combinations
  {
    id: 45,
    name: 'Cheese and Crackers',
    time: 2,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.0,
    ingredients: ['Cheese', 'Bread'],
    nutrition: { calories: 200, protein: 12, carbs: 15, fat: 12 },
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop'
  },
  {
    id: 46,
    name: 'Yogurt with Berries',
    time: 3,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.4,
    ingredients: ['Yogurt', 'Berries', 'Strawberries'],
    nutrition: { calories: 150, protein: 8, carbs: 20, fat: 4 },
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
  },
  {
    id: 47,
    name: 'Milk Smoothie',
    time: 5,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.3,
    ingredients: ['Milk', 'Bananas', 'Strawberries'],
    nutrition: { calories: 180, protein: 8, carbs: 28, fat: 4 },
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
  },
  {
    id: 48,
    name: 'Cream Pasta',
    time: 18,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.6,
    ingredients: ['Pasta', 'Cream', 'Garlic', 'Parmesan'],
    nutrition: { calories: 380, protein: 12, carbs: 45, fat: 18 },
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop'
  },
  
  // Fruit combinations
  {
    id: 49,
    name: 'Fruit Salad',
    time: 10,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.2,
    ingredients: ['Apples', 'Bananas', 'Oranges', 'Strawberries'],
    nutrition: { calories: 120, protein: 2, carbs: 30, fat: 0 },
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop'
  },
  {
    id: 50,
    name: 'Orange Juice',
    time: 5,
    difficulty: 'Easy',
    servings: 1,
    rating: 4.0,
    ingredients: ['Oranges'],
    nutrition: { calories: 110, protein: 2, carbs: 26, fat: 0 },
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop'
  },
  
  // Simple 1-2 ingredient recipes
  { id: 51, name: 'Boiled Rice', time: 18, difficulty: 'Easy', servings: 4, rating: 4.0, ingredients: ['Rice'], nutrition: { calories: 200, protein: 4, carbs: 44, fat: 0 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 52, name: 'Fried Eggs', time: 5, difficulty: 'Easy', servings: 1, rating: 4.3, ingredients: ['Eggs'], nutrition: { calories: 140, protein: 12, carbs: 1, fat: 10 }, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
  { id: 53, name: 'Grilled Chicken', time: 15, difficulty: 'Easy', servings: 2, rating: 4.5, ingredients: ['Chicken Breast'], nutrition: { calories: 300, protein: 35, carbs: 0, fat: 16 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  { id: 54, name: 'Steamed Broccoli', time: 8, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Broccoli'], nutrition: { calories: 55, protein: 4, carbs: 11, fat: 0 }, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop' },
  { id: 55, name: 'Baked Potato', time: 45, difficulty: 'Easy', servings: 1, rating: 4.2, ingredients: ['Potatoes'], nutrition: { calories: 160, protein: 4, carbs: 37, fat: 0 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  
  // 2-ingredient combinations
  { id: 56, name: 'Chicken Rice', time: 25, difficulty: 'Easy', servings: 3, rating: 4.4, ingredients: ['Chicken Breast', 'Rice'], nutrition: { calories: 380, protein: 32, carbs: 42, fat: 8 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 57, name: 'Egg Rice', time: 15, difficulty: 'Easy', servings: 2, rating: 4.3, ingredients: ['Eggs', 'Rice'], nutrition: { calories: 320, protein: 14, carbs: 45, fat: 8 }, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' },
  { id: 58, name: 'Chicken Pasta', time: 20, difficulty: 'Easy', servings: 3, rating: 4.5, ingredients: ['Chicken Breast', 'Pasta'], nutrition: { calories: 420, protein: 30, carbs: 48, fat: 10 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 59, name: 'Beef Rice', time: 30, difficulty: 'Medium', servings: 3, rating: 4.4, ingredients: ['Beef', 'Rice'], nutrition: { calories: 450, protein: 28, carbs: 42, fat: 18 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 60, name: 'Salmon Rice', time: 25, difficulty: 'Medium', servings: 2, rating: 4.6, ingredients: ['Salmon', 'Rice'], nutrition: { calories: 420, protein: 35, carbs: 42, fat: 12 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 61, name: 'Cheese Pasta', time: 15, difficulty: 'Easy', servings: 2, rating: 4.2, ingredients: ['Cheese', 'Pasta'], nutrition: { calories: 380, protein: 16, carbs: 48, fat: 14 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 62, name: 'Egg Pasta', time: 12, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Eggs', 'Pasta'], nutrition: { calories: 350, protein: 16, carbs: 48, fat: 10 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 63, name: 'Chicken Potatoes', time: 35, difficulty: 'Medium', servings: 3, rating: 4.3, ingredients: ['Chicken Breast', 'Potatoes'], nutrition: { calories: 380, protein: 32, carbs: 35, fat: 12 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  { id: 64, name: 'Beef Potatoes', time: 40, difficulty: 'Medium', servings: 3, rating: 4.2, ingredients: ['Beef', 'Potatoes'], nutrition: { calories: 420, protein: 26, carbs: 35, fat: 18 }, image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop' },
  { id: 65, name: 'Tomato Pasta', time: 15, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Tomatoes', 'Pasta'], nutrition: { calories: 280, protein: 10, carbs: 52, fat: 4 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  
  // 3-ingredient combinations
  { id: 66, name: 'Chicken Rice Onions', time: 25, difficulty: 'Easy', servings: 3, rating: 4.4, ingredients: ['Chicken Breast', 'Rice', 'Onions'], nutrition: { calories: 390, protein: 32, carbs: 44, fat: 8 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 67, name: 'Egg Rice Tomatoes', time: 15, difficulty: 'Easy', servings: 2, rating: 4.2, ingredients: ['Eggs', 'Rice', 'Tomatoes'], nutrition: { calories: 330, protein: 14, carbs: 47, fat: 8 }, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop' },
  { id: 68, name: 'Chicken Pasta Tomatoes', time: 22, difficulty: 'Easy', servings: 3, rating: 4.5, ingredients: ['Chicken Breast', 'Pasta', 'Tomatoes'], nutrition: { calories: 430, protein: 30, carbs: 50, fat: 10 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 69, name: 'Beef Rice Carrots', time: 32, difficulty: 'Medium', servings: 3, rating: 4.3, ingredients: ['Beef', 'Rice', 'Carrots'], nutrition: { calories: 460, protein: 28, carbs: 45, fat: 18 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 70, name: 'Salmon Potatoes Broccoli', time: 30, difficulty: 'Medium', servings: 2, rating: 4.6, ingredients: ['Salmon', 'Potatoes', 'Broccoli'], nutrition: { calories: 380, protein: 35, carbs: 32, fat: 12 }, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
  { id: 71, name: 'Cheese Pasta Spinach', time: 18, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Cheese', 'Pasta', 'Spinach'], nutrition: { calories: 390, protein: 18, carbs: 50, fat: 14 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 72, name: 'Egg Bread Tomatoes', time: 8, difficulty: 'Easy', servings: 1, rating: 4.0, ingredients: ['Eggs', 'Bread', 'Tomatoes'], nutrition: { calories: 280, protein: 16, carbs: 25, fat: 12 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 73, name: 'Chicken Carrots Onions', time: 25, difficulty: 'Easy', servings: 3, rating: 4.2, ingredients: ['Chicken Breast', 'Carrots', 'Onions'], nutrition: { calories: 320, protein: 32, carbs: 12, fat: 16 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  { id: 74, name: 'Beef Mushrooms Onions', time: 28, difficulty: 'Medium', servings: 3, rating: 4.4, ingredients: ['Beef', 'Mushrooms', 'Onions'], nutrition: { calories: 350, protein: 26, carbs: 8, fat: 22 }, image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop' },
  { id: 75, name: 'Rice Beans Onions', time: 35, difficulty: 'Easy', servings: 4, rating: 4.1, ingredients: ['Rice', 'Beans', 'Onions'], nutrition: { calories: 280, protein: 12, carbs: 52, fat: 2 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  
  // Vegetable combinations
  { id: 76, name: 'Tomato Onion Salad', time: 10, difficulty: 'Easy', servings: 2, rating: 3.9, ingredients: ['Tomatoes', 'Onions'], nutrition: { calories: 60, protein: 2, carbs: 12, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 77, name: 'Carrot Potato Mash', time: 25, difficulty: 'Easy', servings: 3, rating: 4.0, ingredients: ['Carrots', 'Potatoes'], nutrition: { calories: 140, protein: 3, carbs: 32, fat: 0 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  { id: 78, name: 'Broccoli Carrots', time: 12, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Broccoli', 'Carrots'], nutrition: { calories: 80, protein: 5, carbs: 16, fat: 0 }, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop' },
  { id: 79, name: 'Spinach Mushrooms', time: 8, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Spinach', 'Mushrooms'], nutrition: { calories: 60, protein: 5, carbs: 8, fat: 1 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 80, name: 'Bell Pepper Onions', time: 10, difficulty: 'Easy', servings: 2, rating: 3.8, ingredients: ['Bell Peppers', 'Onions'], nutrition: { calories: 50, protein: 2, carbs: 10, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  
  // Fruit combinations
  { id: 81, name: 'Apple Banana Mix', time: 3, difficulty: 'Easy', servings: 1, rating: 4.0, ingredients: ['Apples', 'Bananas'], nutrition: { calories: 185, protein: 1, carbs: 49, fat: 0 }, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop' },
  { id: 82, name: 'Strawberry Banana', time: 2, difficulty: 'Easy', servings: 1, rating: 4.2, ingredients: ['Strawberries', 'Bananas'], nutrition: { calories: 140, protein: 2, carbs: 35, fat: 0 }, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop' },
  { id: 83, name: 'Orange Apple Juice', time: 8, difficulty: 'Easy', servings: 1, rating: 4.1, ingredients: ['Oranges', 'Apples'], nutrition: { calories: 190, protein: 2, carbs: 48, fat: 0 }, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop' },
  
  // Dairy combinations
  { id: 84, name: 'Milk Oats', time: 5, difficulty: 'Easy', servings: 1, rating: 4.2, ingredients: ['Milk', 'Oats'], nutrition: { calories: 220, protein: 8, carbs: 32, fat: 6 }, image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=300&fit=crop' },
  { id: 85, name: 'Yogurt Berries', time: 2, difficulty: 'Easy', servings: 1, rating: 4.4, ingredients: ['Yogurt', 'Berries'], nutrition: { calories: 150, protein: 8, carbs: 20, fat: 4 }, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
  { id: 86, name: 'Cheese Bread', time: 5, difficulty: 'Easy', servings: 1, rating: 4.0, ingredients: ['Cheese', 'Bread'], nutrition: { calories: 280, protein: 14, carbs: 20, fat: 16 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 87, name: 'Butter Bread', time: 2, difficulty: 'Easy', servings: 1, rating: 3.9, ingredients: ['Butter', 'Bread'], nutrition: { calories: 220, protein: 4, carbs: 20, fat: 14 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  
  // Grain combinations
  { id: 88, name: 'Rice Beans', time: 30, difficulty: 'Easy', servings: 4, rating: 4.2, ingredients: ['Rice', 'Beans'], nutrition: { calories: 260, protein: 10, carbs: 50, fat: 2 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 89, name: 'Pasta Cheese', time: 12, difficulty: 'Easy', servings: 2, rating: 4.3, ingredients: ['Pasta', 'Cheese'], nutrition: { calories: 380, protein: 16, carbs: 48, fat: 14 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 90, name: 'Quinoa Vegetables', time: 20, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Quinoa', 'Carrots'], nutrition: { calories: 200, protein: 7, carbs: 35, fat: 3 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  
  // Protein + Vegetable combinations
  { id: 91, name: 'Chicken Broccoli', time: 18, difficulty: 'Easy', servings: 2, rating: 4.5, ingredients: ['Chicken Breast', 'Broccoli'], nutrition: { calories: 280, protein: 35, carbs: 8, fat: 12 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  { id: 92, name: 'Beef Carrots', time: 25, difficulty: 'Medium', servings: 2, rating: 4.3, ingredients: ['Beef', 'Carrots'], nutrition: { calories: 320, protein: 26, carbs: 8, fat: 20 }, image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop' },
  { id: 93, name: 'Salmon Spinach', time: 15, difficulty: 'Medium', servings: 2, rating: 4.6, ingredients: ['Salmon', 'Spinach'], nutrition: { calories: 280, protein: 35, carbs: 4, fat: 14 }, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
  { id: 94, name: 'Eggs Spinach', time: 8, difficulty: 'Easy', servings: 1, rating: 4.2, ingredients: ['Eggs', 'Spinach'], nutrition: { calories: 160, protein: 14, carbs: 3, fat: 11 }, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
  { id: 95, name: 'Tofu Mushrooms', time: 12, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Tofu', 'Mushrooms'], nutrition: { calories: 140, protein: 12, carbs: 6, fat: 8 }, image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop' },
  
  // More complex but still simple combinations
  { id: 96, name: 'Chicken Rice Garlic', time: 25, difficulty: 'Easy', servings: 3, rating: 4.5, ingredients: ['Chicken Breast', 'Rice', 'Garlic'], nutrition: { calories: 390, protein: 32, carbs: 44, fat: 8 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 97, name: 'Beef Pasta Onions', time: 25, difficulty: 'Medium', servings: 3, rating: 4.4, ingredients: ['Beef', 'Pasta', 'Onions'], nutrition: { calories: 480, protein: 26, carbs: 48, fat: 20 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 98, name: 'Salmon Rice Lemon', time: 25, difficulty: 'Medium', servings: 2, rating: 4.7, ingredients: ['Salmon', 'Rice', 'Lemons'], nutrition: { calories: 420, protein: 35, carbs: 42, fat: 12 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 99, name: 'Eggs Potatoes Onions', time: 20, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Eggs', 'Potatoes', 'Onions'], nutrition: { calories: 280, protein: 14, carbs: 32, fat: 12 }, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop' },
  { id: 100, name: 'Chicken Tomatoes Garlic', time: 20, difficulty: 'Easy', servings: 2, rating: 4.6, ingredients: ['Chicken Breast', 'Tomatoes', 'Garlic'], nutrition: { calories: 320, protein: 32, carbs: 8, fat: 16 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  
  // Seafood combinations
  { id: 101, name: 'Shrimp Rice', time: 15, difficulty: 'Easy', servings: 2, rating: 4.4, ingredients: ['Shrimp', 'Rice'], nutrition: { calories: 320, protein: 22, carbs: 42, fat: 6 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 102, name: 'Tuna Pasta', time: 15, difficulty: 'Easy', servings: 2, rating: 4.2, ingredients: ['Tuna', 'Pasta'], nutrition: { calories: 380, protein: 28, carbs: 48, fat: 8 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 103, name: 'Salmon Potatoes', time: 30, difficulty: 'Medium', servings: 2, rating: 4.5, ingredients: ['Salmon', 'Potatoes'], nutrition: { calories: 380, protein: 35, carbs: 32, fat: 12 }, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop' },
  { id: 104, name: 'Shrimp Garlic', time: 8, difficulty: 'Easy', servings: 2, rating: 4.3, ingredients: ['Shrimp', 'Garlic'], nutrition: { calories: 180, protein: 22, carbs: 2, fat: 8 }, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop' },
  
  // Vegetarian protein combinations
  { id: 105, name: 'Beans Rice', time: 35, difficulty: 'Easy', servings: 4, rating: 4.1, ingredients: ['Beans', 'Rice'], nutrition: { calories: 260, protein: 10, carbs: 50, fat: 2 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 106, name: 'Lentils Rice', time: 30, difficulty: 'Easy', servings: 3, rating: 4.0, ingredients: ['Lentils', 'Rice'], nutrition: { calories: 280, protein: 12, carbs: 52, fat: 2 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 107, name: 'Tofu Rice', time: 20, difficulty: 'Easy', servings: 2, rating: 3.9, ingredients: ['Tofu', 'Rice'], nutrition: { calories: 300, protein: 14, carbs: 44, fat: 8 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  { id: 108, name: 'Beans Tomatoes', time: 25, difficulty: 'Easy', servings: 3, rating: 4.0, ingredients: ['Beans', 'Tomatoes'], nutrition: { calories: 180, protein: 8, carbs: 32, fat: 1 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  
  // Nuts and seeds combinations
  { id: 109, name: 'Oats Almonds', time: 8, difficulty: 'Easy', servings: 1, rating: 4.2, ingredients: ['Oats', 'Almonds'], nutrition: { calories: 280, protein: 10, carbs: 30, fat: 14 }, image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=300&fit=crop' },
  { id: 110, name: 'Yogurt Walnuts', time: 2, difficulty: 'Easy', servings: 1, rating: 4.1, ingredients: ['Yogurt', 'Walnuts'], nutrition: { calories: 220, protein: 10, carbs: 12, fat: 16 }, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
  
  // Bread combinations
  { id: 111, name: 'Bread Tomatoes', time: 5, difficulty: 'Easy', servings: 1, rating: 3.8, ingredients: ['Bread', 'Tomatoes'], nutrition: { calories: 180, protein: 5, carbs: 28, fat: 4 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 112, name: 'Bread Avocado', time: 3, difficulty: 'Easy', servings: 1, rating: 4.3, ingredients: ['Bread', 'Avocado'], nutrition: { calories: 250, protein: 6, carbs: 25, fat: 16 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 113, name: 'Bread Eggs', time: 8, difficulty: 'Easy', servings: 1, rating: 4.2, ingredients: ['Bread', 'Eggs'], nutrition: { calories: 280, protein: 16, carbs: 20, fat: 14 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  
  // Oil-based simple dishes
  { id: 114, name: 'Pasta Olive Oil', time: 10, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Pasta', 'Olive Oil'], nutrition: { calories: 320, protein: 10, carbs: 60, fat: 8 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 115, name: 'Rice Olive Oil', time: 18, difficulty: 'Easy', servings: 3, rating: 3.9, ingredients: ['Rice', 'Olive Oil'], nutrition: { calories: 220, protein: 4, carbs: 44, fat: 4 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 116, name: 'Potatoes Olive Oil', time: 25, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Potatoes', 'Olive Oil'], nutrition: { calories: 180, protein: 3, carbs: 32, fat: 5 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  
  // Milk-based combinations
  { id: 117, name: 'Milk Bananas', time: 3, difficulty: 'Easy', servings: 1, rating: 4.0, ingredients: ['Milk', 'Bananas'], nutrition: { calories: 230, protein: 9, carbs: 35, fat: 6 }, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
  { id: 118, name: 'Milk Strawberries', time: 3, difficulty: 'Easy', servings: 1, rating: 4.1, ingredients: ['Milk', 'Strawberries'], nutrition: { calories: 180, protein: 8, carbs: 20, fat: 6 }, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
  
  // Corn-based dishes
  { id: 119, name: 'Corn Rice', time: 20, difficulty: 'Easy', servings: 3, rating: 4.0, ingredients: ['Corn', 'Rice'], nutrition: { calories: 240, protein: 6, carbs: 50, fat: 2 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 120, name: 'Corn Chicken', time: 20, difficulty: 'Easy', servings: 2, rating: 4.2, ingredients: ['Corn', 'Chicken Breast'], nutrition: { calories: 320, protein: 32, carbs: 18, fat: 12 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  
  // Cucumber combinations
  { id: 121, name: 'Cucumber Tomatoes', time: 5, difficulty: 'Easy', servings: 2, rating: 3.8, ingredients: ['Cucumber', 'Tomatoes'], nutrition: { calories: 40, protein: 2, carbs: 8, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 122, name: 'Cucumber Yogurt', time: 3, difficulty: 'Easy', servings: 1, rating: 4.0, ingredients: ['Cucumber', 'Yogurt'], nutrition: { calories: 120, protein: 6, carbs: 12, fat: 4 }, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
  
  // Lettuce combinations
  { id: 123, name: 'Lettuce Tomatoes', time: 5, difficulty: 'Easy', servings: 2, rating: 3.7, ingredients: ['Lettuce', 'Tomatoes'], nutrition: { calories: 35, protein: 2, carbs: 6, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 124, name: 'Lettuce Chicken', time: 10, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Lettuce', 'Chicken Breast'], nutrition: { calories: 280, protein: 32, carbs: 4, fat: 14 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  
  // Eggplant combinations
  { id: 125, name: 'Eggplant Tomatoes', time: 20, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Eggplant', 'Tomatoes'], nutrition: { calories: 80, protein: 3, carbs: 16, fat: 1 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 126, name: 'Eggplant Onions', time: 18, difficulty: 'Easy', servings: 2, rating: 3.9, ingredients: ['Eggplant', 'Onions'], nutrition: { calories: 70, protein: 2, carbs: 14, fat: 1 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  
  // Zucchini combinations
  { id: 127, name: 'Zucchini Tomatoes', time: 12, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Zucchini', 'Tomatoes'], nutrition: { calories: 60, protein: 3, carbs: 12, fat: 1 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 128, name: 'Zucchini Onions', time: 10, difficulty: 'Easy', servings: 2, rating: 3.8, ingredients: ['Zucchini', 'Onions'], nutrition: { calories: 50, protein: 2, carbs: 10, fat: 1 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  
  // Bell pepper combinations
  { id: 129, name: 'Bell Peppers Rice', time: 18, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Bell Peppers', 'Rice'], nutrition: { calories: 220, protein: 5, carbs: 46, fat: 1 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 130, name: 'Bell Peppers Chicken', time: 15, difficulty: 'Easy', servings: 2, rating: 4.3, ingredients: ['Bell Peppers', 'Chicken Breast'], nutrition: { calories: 300, protein: 32, carbs: 8, fat: 14 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  
  // Garlic-based simple dishes
  { id: 131, name: 'Garlic Rice', time: 18, difficulty: 'Easy', servings: 3, rating: 4.1, ingredients: ['Garlic', 'Rice'], nutrition: { calories: 200, protein: 4, carbs: 44, fat: 0 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 132, name: 'Garlic Pasta', time: 12, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Garlic', 'Pasta'], nutrition: { calories: 280, protein: 10, carbs: 60, fat: 2 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 133, name: 'Garlic Chicken', time: 15, difficulty: 'Easy', servings: 2, rating: 4.4, ingredients: ['Garlic', 'Chicken Breast'], nutrition: { calories: 300, protein: 35, carbs: 2, fat: 16 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  
  // Onion-based dishes
  { id: 134, name: 'Onions Rice', time: 20, difficulty: 'Easy', servings: 3, rating: 3.9, ingredients: ['Onions', 'Rice'], nutrition: { calories: 210, protein: 4, carbs: 46, fat: 1 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 135, name: 'Onions Pasta', time: 15, difficulty: 'Easy', servings: 2, rating: 3.8, ingredients: ['Onions', 'Pasta'], nutrition: { calories: 290, protein: 10, carbs: 62, fat: 2 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  { id: 136, name: 'Onions Potatoes', time: 25, difficulty: 'Easy', servings: 3, rating: 4.0, ingredients: ['Onions', 'Potatoes'], nutrition: { calories: 170, protein: 3, carbs: 38, fat: 1 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  
  // Cashew combinations
  { id: 137, name: 'Cashews Rice', time: 20, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Cashews', 'Rice'], nutrition: { calories: 320, protein: 8, carbs: 46, fat: 12 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 138, name: 'Cashews Chicken', time: 18, difficulty: 'Medium', servings: 2, rating: 4.4, ingredients: ['Cashews', 'Chicken Breast'], nutrition: { calories: 420, protein: 36, carbs: 8, fat: 26 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  
  // Sunflower seeds combinations
  { id: 139, name: 'Sunflower Seeds Bread', time: 3, difficulty: 'Easy', servings: 1, rating: 3.9, ingredients: ['Sunflower Seeds', 'Bread'], nutrition: { calories: 280, protein: 8, carbs: 22, fat: 18 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 140, name: 'Sunflower Seeds Yogurt', time: 2, difficulty: 'Easy', servings: 1, rating: 4.0, ingredients: ['Sunflower Seeds', 'Yogurt'], nutrition: { calories: 220, protein: 10, carbs: 12, fat: 16 }, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop' },
  
  // Coconut oil combinations
  { id: 141, name: 'Coconut Oil Rice', time: 18, difficulty: 'Easy', servings: 3, rating: 4.0, ingredients: ['Coconut Oil', 'Rice'], nutrition: { calories: 240, protein: 4, carbs: 44, fat: 6 }, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 142, name: 'Coconut Oil Chicken', time: 15, difficulty: 'Easy', servings: 2, rating: 4.2, ingredients: ['Coconut Oil', 'Chicken Breast'], nutrition: { calories: 320, protein: 35, carbs: 0, fat: 18 }, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
  
  // Vegetable oil combinations
  { id: 143, name: 'Vegetable Oil Potatoes', time: 25, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Vegetable Oil', 'Potatoes'], nutrition: { calories: 200, protein: 3, carbs: 32, fat: 7 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  { id: 144, name: 'Vegetable Oil Pasta', time: 12, difficulty: 'Easy', servings: 2, rating: 3.9, ingredients: ['Vegetable Oil', 'Pasta'], nutrition: { calories: 340, protein: 10, carbs: 60, fat: 8 }, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop' },
  
  // Flour-based simple dishes
  { id: 145, name: 'Flour Water Bread', time: 60, difficulty: 'Medium', servings: 4, rating: 4.1, ingredients: ['Flour', 'Water'], nutrition: { calories: 220, protein: 6, carbs: 46, fat: 1 }, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 146, name: 'Flour Eggs Pancake', time: 15, difficulty: 'Easy', servings: 2, rating: 4.3, ingredients: ['Flour', 'Eggs'], nutrition: { calories: 280, protein: 12, carbs: 40, fat: 8 }, image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop' },
  
  // Noodle combinations
  { id: 147, name: 'Noodles Vegetables', time: 12, difficulty: 'Easy', servings: 2, rating: 4.0, ingredients: ['Noodles', 'Carrots'], nutrition: { calories: 220, protein: 6, carbs: 42, fat: 3 }, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
  { id: 148, name: 'Noodles Chicken', time: 15, difficulty: 'Easy', servings: 2, rating: 4.2, ingredients: ['Noodles', 'Chicken Breast'], nutrition: { calories: 380, protein: 28, carbs: 40, fat: 12 }, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
  { id: 149, name: 'Noodles Eggs', time: 10, difficulty: 'Easy', servings: 2, rating: 4.1, ingredients: ['Noodles', 'Eggs'], nutrition: { calories: 320, protein: 14, carbs: 40, fat: 12 }, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
  
  // Final simple combination
  { id: 150, name: 'Quinoa Chicken', time: 25, difficulty: 'Easy', servings: 2, rating: 4.4, ingredients: ['Quinoa', 'Chicken Breast'], nutrition: { calories: 380, protein: 36, carbs: 32, fat: 12 }, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop' },
  
  // Receitas de ingrediente único para garantir sempre ter opções
  { id: 151, name: 'Simple Tomato', time: 2, difficulty: 'Easy', servings: 1, rating: 3.5, ingredients: ['Tomatoes'], nutrition: { calories: 30, protein: 1, carbs: 6, fat: 0 }, image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&h=300&fit=crop' },
  { id: 152, name: 'Raw Onion', time: 1, difficulty: 'Easy', servings: 1, rating: 3.0, ingredients: ['Onions'], nutrition: { calories: 40, protein: 1, carbs: 9, fat: 0 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  { id: 153, name: 'Garlic Clove', time: 1, difficulty: 'Easy', servings: 1, rating: 3.2, ingredients: ['Garlic'], nutrition: { calories: 5, protein: 0, carbs: 1, fat: 0 }, image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&h=300&fit=crop' },
  { id: 154, name: 'Raw Carrots', time: 1, difficulty: 'Easy', servings: 1, rating: 3.8, ingredients: ['Carrots'], nutrition: { calories: 25, protein: 1, carbs: 6, fat: 0 }, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop' },
  { id: 155, name: 'Fresh Broccoli', time: 1, difficulty: 'Easy', servings: 1, rating: 3.6, ingredients: ['Broccoli'], nutrition: { calories: 25, protein: 3, carbs: 5, fat: 0 }, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop' },
  { id: 156, name: 'Bell Pepper Slice', time: 1, difficulty: 'Easy', servings: 1, rating: 3.4, ingredients: ['Bell Peppers'], nutrition: { calories: 20, protein: 1, carbs: 5, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 157, name: 'Fresh Spinach', time: 1, difficulty: 'Easy', servings: 1, rating: 3.7, ingredients: ['Spinach'], nutrition: { calories: 7, protein: 1, carbs: 1, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 158, name: 'Raw Mushrooms', time: 1, difficulty: 'Easy', servings: 1, rating: 3.3, ingredients: ['Mushrooms'], nutrition: { calories: 15, protein: 2, carbs: 2, fat: 0 }, image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&h=300&fit=crop' },
  { id: 159, name: 'Zucchini Slice', time: 1, difficulty: 'Easy', servings: 1, rating: 3.1, ingredients: ['Zucchini'], nutrition: { calories: 10, protein: 1, carbs: 2, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' },
  { id: 160, name: 'Cucumber Slice', time: 1, difficulty: 'Easy', servings: 1, rating: 3.5, ingredients: ['Cucumber'], nutrition: { calories: 8, protein: 0, carbs: 2, fat: 0 }, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop' }
]

const nutritionData = [
  { name: 'Protein', value: 25, color: '#ef4444' },
  { name: 'Carbs', value: 50, color: '#f97316' },
  { name: 'Fat', value: 25, color: '#eab308' }
]

const cookingData = [
  { day: 'Mon', recipes: 2, time: 45 },
  { day: 'Tue', recipes: 3, time: 60 },
  { day: 'Wed', recipes: 1, time: 20 },
  { day: 'Thu', recipes: 4, time: 80 },
  { day: 'Fri', recipes: 2, time: 35 },
  { day: 'Sat', recipes: 5, time: 120 },
  { day: 'Sun', recipes: 3, time: 75 }
]

export default function SmartRecipeGenerator() {
  const [activeTab, setActiveTab] = useState('fridge')
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [showRecipeDetail, setShowRecipeDetail] = useState<number | null>(null)
  const [customIngredient, setCustomIngredient] = useState('')
  const [filteredRecipes, setFilteredRecipes] = useState(generatedRecipes)
  const [isScanning, setIsScanning] = useState(false)
  const [showPremiumModal, setShowPremiumModal] = useState(false)
  const [isUpgrading, setIsUpgrading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [voiceText, setVoiceText] = useState('')
  const [isTesting, setIsTesting] = useState(false)
  const [micStatus, setMicStatus] = useState('')
  const [user, setUser] = useState(null)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [detectedIngredients, setDetectedIngredients] = useState<string[]>([])
  const [scanProgress, setScanProgress] = useState(0)
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null)
  const [scanStatus, setScanStatus] = useState('')
  const [confidenceScores, setConfidenceScores] = useState<{[key: string]: number}>({})
  const [scanMode, setScanMode] = useState<'auto' | 'manual'>('auto')
  
  useEffect(() => {
    const savedUser = localStorage.getItem('chefai-user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  useEffect(() => {
    if (user) {
      localStorage.setItem('chefai-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('chefai-user')
    }
  }, [user])

  const toggleIngredient = (ingredient: string) => {
    if (selectedIngredients.includes(ingredient)) {
      setSelectedIngredients(selectedIngredients.filter(i => i !== ingredient))
    } else {
      setSelectedIngredients([...selectedIngredients, ingredient])
    }
  }

  const removeIngredient = (ingredient: string) => {
    setSelectedIngredients(selectedIngredients.filter(i => i !== ingredient))
  }

  const addCustomIngredient = () => {
    if (customIngredient.trim() && !selectedIngredients.includes(customIngredient.trim())) {
      setSelectedIngredients([...selectedIngredients, customIngredient.trim()])
      setCustomIngredient('')
    }
  }

  const startVoiceRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Reconhecimento de voz não suportado neste navegador')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.lang = 'pt-BR'
    recognition.continuous = false
    recognition.interimResults = false
    
    setIsListening(true)
    setVoiceText('Escutando...')
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase()
      setVoiceText(transcript)
      
      // Map Portuguese ingredient names to English
      const ingredientMap = {
        'frango': 'Chicken Breast',
        'peito de frango': 'Chicken Breast',
        'carne': 'Beef',
        'carne bovina': 'Beef',
        'porco': 'Pork',
        'salmão': 'Salmon',
        'camarão': 'Shrimp',
        'ovos': 'Eggs',
        'ovo': 'Eggs',
        'tofu': 'Tofu',
        'feijão': 'Beans',
        'lentilha': 'Lentils',
        'atum': 'Tuna',
        'leite': 'Milk',
        'queijo': 'Cheese',
        'iogurte': 'Yogurt',
        'manteiga': 'Butter',
        'creme': 'Cream',
        'mussarela': 'Mozzarella',
        'parmesão': 'Parmesan',
        'tomate': 'Tomatoes',
        'tomates': 'Tomatoes',
        'cebola': 'Onions',
        'cebolas': 'Onions',
        'alho': 'Garlic',
        'cenoura': 'Carrots',
        'cenouras': 'Carrots',
        'batata': 'Potatoes',
        'batatas': 'Potatoes',
        'pimentão': 'Bell Peppers',
        'brócolis': 'Broccoli',
        'espinafre': 'Spinach',
        'cogumelo': 'Mushrooms',
        'cogumelos': 'Mushrooms',
        'abobrinha': 'Zucchini',
        'pepino': 'Cucumber',
        'alface': 'Lettuce',
        'abacate': 'Avocado',
        'milho': 'Corn',
        'berinjela': 'Eggplant',
        'arroz': 'Rice',
        'macarrão': 'Pasta',
        'massa': 'Pasta',
        'pão': 'Bread',
        'quinoa': 'Quinoa',
        'aveia': 'Oats',
        'farinha': 'Flour',
        'macarrão instantâneo': 'Noodles',
        'maçã': 'Apples',
        'maçãs': 'Apples',
        'banana': 'Bananas',
        'bananas': 'Bananas',
        'limão': 'Lemons',
        'limões': 'Lemons',
        'laranja': 'Oranges',
        'laranjas': 'Oranges',
        'frutas vermelhas': 'Berries',
        'morango': 'Strawberries',
        'morangos': 'Strawberries',
        'azeite': 'Olive Oil',
        'óleo de coco': 'Coconut Oil',
        'óleo': 'Vegetable Oil',
        'sal': 'Salt',
        'pimenta': 'Black Pepper',
        'manjericão': 'Basil',
        'orégano': 'Oregano',
        'tomilho': 'Thyme',
        'páprica': 'Paprika',
        'cominho': 'Cumin',
        'amêndoa': 'Almonds',
        'amêndoas': 'Almonds',
        'nozes': 'Walnuts',
        'castanha de caju': 'Cashews'
      }
      
      // Find matching ingredients
      const foundIngredients = []
      Object.keys(ingredientMap).forEach(portuguese => {
        if (transcript.includes(portuguese)) {
          const englishName = ingredientMap[portuguese]
          if (!selectedIngredients.includes(englishName)) {
            foundIngredients.push(englishName)
          }
        }
      })
      
      if (foundIngredients.length > 0) {
        setSelectedIngredients([...selectedIngredients, ...foundIngredients])
        setVoiceText(`Adicionado: ${foundIngredients.join(', ')}`)
      } else {
        setVoiceText('Nenhum ingrediente reconhecido')
      }
      
      setTimeout(() => {
        setIsListening(false)
        setVoiceText('')
      }, 2000)
    }
    
    recognition.onerror = () => {
      setIsListening(false)
      setVoiceText('Erro no reconhecimento de voz')
      setTimeout(() => setVoiceText(''), 2000)
    }
    
    recognition.onend = () => {
      setIsListening(false)
    }
    
    recognition.start()
  }

  const handleLogin = () => {
    setIsLoggingIn(true)
    setTimeout(() => {
      const mockUser = {
        name: 'Chef Master',
        email: loginForm.email,
        avatar: '👨🍳',
        plan: 'Free'
      }
      setUser(mockUser)
      setShowLoginModal(false)
      setLoginForm({ email: '', password: '' })
      setIsLoggingIn(false)
    }, 1500)
  }

  const handleLogout = () => {
    setUser(null)
  }

  const openLoginModal = () => {
    setShowLoginModal(true)
    setLoginForm({ email: '', password: '' })
  }

  const testMicrophone = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setMicStatus('❌ Reconhecimento de voz não suportado')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.lang = 'pt-BR'
    recognition.continuous = false
    recognition.interimResults = false
    
    setIsTesting(true)
    setMicStatus('🎤 Testando microfone... Diga algo!')
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setMicStatus(`✅ Microfone funcionando! Você disse: "${transcript}"`)
      setTimeout(() => {
        setIsTesting(false)
        setMicStatus('')
      }, 3000)
    }
    
    recognition.onerror = (event) => {
      setMicStatus(`❌ Erro no microfone: ${event.error}`)
      setTimeout(() => {
        setIsTesting(false)
        setMicStatus('')
      }, 3000)
    }
    
    recognition.onend = () => {
      if (isTesting && !micStatus.includes('✅') && !micStatus.includes('❌')) {
        setMicStatus('⚠️ Nenhum áudio detectado')
        setTimeout(() => {
          setIsTesting(false)
          setMicStatus('')
        }, 3000)
      }
    }
    
    recognition.start()
  }

  const scanFridge = () => {
    const ingredients = ['Chicken Breast', 'Tomatoes', 'Onions', 'Garlic', 'Rice', 'Eggs']
    setSelectedIngredients(prev => [...new Set([...prev, ...ingredients])])
    alert('Ingredientes adicionados: ' + ingredients.join(', '))
  }
  
  const performAutoScan = async (stream: MediaStream) => {
    setIsScanning(true)
    setScanStatus('Analisando com IA...')
    
    const detectionSteps = [
      { progress: 15, status: 'Carregando modelo de IA...', ingredients: [], confidence: {} },
      { progress: 30, status: 'Detectando objetos...', ingredients: ['Tomatoes'], confidence: { 'Tomatoes': 0.92 } },
      { progress: 45, status: 'Classificando alimentos...', ingredients: ['Tomatoes', 'Onions'], confidence: { 'Tomatoes': 0.95, 'Onions': 0.88 } },
      { progress: 60, status: 'Verificando frescor...', ingredients: ['Tomatoes', 'Onions', 'Chicken Breast'], confidence: { 'Tomatoes': 0.96, 'Onions': 0.91, 'Chicken Breast': 0.87 } },
      { progress: 75, status: 'Identificando variedades...', ingredients: ['Tomatoes', 'Onions', 'Chicken Breast', 'Eggs'], confidence: { 'Tomatoes': 0.97, 'Onions': 0.93, 'Chicken Breast': 0.89, 'Eggs': 0.94 } },
      { progress: 90, status: 'Finalizando detecção...', ingredients: ['Tomatoes', 'Onions', 'Chicken Breast', 'Eggs', 'Rice'], confidence: { 'Tomatoes': 0.98, 'Onions': 0.94, 'Chicken Breast': 0.91, 'Eggs': 0.96, 'Rice': 0.85 } },
      { progress: 100, status: 'Scan completo!', ingredients: ['Tomatoes', 'Onions', 'Chicken Breast', 'Eggs', 'Rice', 'Garlic'], confidence: { 'Tomatoes': 0.98, 'Onions': 0.95, 'Chicken Breast': 0.92, 'Eggs': 0.97, 'Rice': 0.87, 'Garlic': 0.83 } }
    ]
    
    for (const step of detectionSteps) {
      await new Promise(resolve => setTimeout(resolve, 800))
      setScanProgress(step.progress)
      setScanStatus(step.status)
      setDetectedIngredients(step.ingredients)
      setConfidenceScores(step.confidence)
    }
    
    const finalIngredients = ['Tomatoes', 'Onions', 'Chicken Breast', 'Eggs', 'Rice', 'Garlic']
    setSelectedIngredients(prev => [...new Set([...prev, ...finalIngredients])])
    
    stream.getTracks().forEach(track => track.stop())
    
    setTimeout(() => {
      setIsScanning(false)
      setShowCamera(false)
      setScanProgress(0)
      setDetectedIngredients([])
      setConfidenceScores({})
      setScanStatus('')
    }, 2000)
  }
  
  const performMockScan = async () => {
    setIsScanning(true)
    const mockIngredients = ['Chicken Breast', 'Tomatoes', 'Onions', 'Garlic', 'Rice', 'Eggs']
    
    for (let i = 0; i <= 100; i += 20) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setScanProgress(i)
      setScanStatus(`Simulando detecção... ${i}%`)
    }
    
    setSelectedIngredients(prev => [...new Set([...prev, ...mockIngredients])])
    
    setTimeout(() => {
      setIsScanning(false)
      setShowCamera(false)
      setScanProgress(0)
      setScanStatus('')
    }, 1000)
  }
  
  const capturePhoto = async () => {
    console.log('Capture button clicked')
    setScanStatus('Capturando foto...')
    
    if (videoRef) {
      const canvas = document.createElement('canvas')
      canvas.width = videoRef.videoWidth
      canvas.height = videoRef.videoHeight
      const ctx = canvas.getContext('2d')
      ctx?.drawImage(videoRef, 0, 0)
      
      setScanStatus('Analisando foto capturada...')
      await performAutoScan(videoRef.srcObject as MediaStream)
    } else {
      console.log('Video ref not available')
      setScanStatus('Erro: câmera não disponível')
    }
  }
  
  const stopScan = () => {
    if (videoRef?.srcObject) {
      const stream = videoRef.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
    }
    setIsScanning(false)
    setShowCamera(false)
    setScanProgress(0)
    setDetectedIngredients([])
    setConfidenceScores({})
    setScanStatus('')
  }

  const handleUpgrade = () => {
    setIsUpgrading(true)
    setTimeout(() => {
      setIsUpgrading(false)
      setShowPremiumModal(false)
      // Simulate redirect to payment
      alert('Upgrade para Pro Plan iniciado! Redirecionando para pagamento...')
    }, 2000)
  }

  const generateRecipes = () => {
    if (selectedIngredients.length === 0) {
      setFilteredRecipes(generatedRecipes.slice(0, 12))
      setActiveTab('recipes')
      return
    }

    setIsGenerating(true)
    setTimeout(() => {
      const basicIngredients = ['Salt', 'Black Pepper', 'Olive Oil', 'Water', 'Oil']
      const availableIngredients = [...selectedIngredients, ...basicIngredients]
      
      // Filtrar receitas que usam APENAS ingredientes disponíveis
      const validRecipes = generatedRecipes.filter(recipe => 
        recipe.ingredients.every(ingredient => availableIngredients.includes(ingredient))
      )
      
      setFilteredRecipes(validRecipes)
      setIsGenerating(false)
      setActiveTab('recipes')
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass border-b border-white/20 p-6"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg"
            >
              <ChefHat className="w-8 h-8" />
            </motion.div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">ChefAI Kitchen</h1>
              <p className="text-sm text-gray-200">Smart Recipe Generator from Your Fridge</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scanFridge}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
            >
              <Camera className="w-5 h-5" />
              <span>Scan Fridge</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowPremiumModal(true)}
              className="px-6 py-2 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg font-medium"
            >
              Premium Chef
            </motion.button>
            
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-2 glass rounded-lg">
                  <span className="text-2xl">{user.avatar}</span>
                  <div className="text-sm">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-gray-300 text-xs">{user.plan} Plan</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="p-2 glass rounded-lg hover:bg-red-500/20"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </motion.button>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openLoginModal}
                className="flex items-center space-x-2 px-4 py-2 glass rounded-lg"
              >
                <User className="w-5 h-5" />
                <span>Login</span>
              </motion.button>
            )}
          </div>
        </div>
      </motion.header>

      {/* Navigation */}
      <motion.nav 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto p-6"
      >
        <div className="flex space-x-2 glass rounded-xl p-2">
          {[
            { id: 'fridge', label: 'My Fridge', icon: ShoppingCart },
            { id: 'recipes', label: 'AI Recipes', icon: Utensils },
            { id: 'nutrition', label: 'Nutrition', icon: Heart },
            { id: 'history', label: 'Cooking History', icon: Clock }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all flex-1 justify-center ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 shadow-lg' 
                  : 'hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="font-medium">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowLoginModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-xl p-8 max-w-md w-full"
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  👨🍳
                </motion.div>
                <h2 className="text-2xl font-bold mb-2">Bem-vindo ao ChefAI</h2>
                <p className="text-gray-300">Entre para salvar suas receitas favoritas</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Senha"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-orange-500"
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  />
                </div>
              </div>
              
              <div className="flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowLoginModal(false)}
                  className="flex-1 py-3 glass rounded-lg font-medium"
                >
                  Cancelar
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogin}
                  disabled={isLoggingIn || !loginForm.email || !loginForm.password}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  {isLoggingIn && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                  )}
                  <span>{isLoggingIn ? 'Entrando...' : 'Entrar'}</span>
                </motion.button>
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-400">Não tem conta? <span className="text-orange-400 cursor-pointer hover:underline">Criar conta</span></p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Modal */}
      <AnimatePresence>
        {showPremiumModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowPremiumModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-xl p-8 max-w-md w-full"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  👨🍳
                </motion.div>
                <h2 className="text-2xl font-bold mb-4">Premium Chef</h2>
                <p className="text-gray-300 mb-6">Unlock unlimited recipes, meal planning, and advanced nutrition tracking</p>
                
                <div className="space-y-3 mb-6 text-left">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-sm">Unlimited AI recipe generation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-sm">Advanced meal planning</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-sm">Detailed nutrition analysis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-sm">Shopping list generator</span>
                  </div>
                </div>
                
                <div className="text-3xl font-bold mb-6">
                  <span className="gradient-text">$19</span>
                  <span className="text-lg text-gray-400">/month</span>
                </div>
                
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowPremiumModal(false)}
                    className="flex-1 py-3 glass rounded-lg font-medium"
                  >
                    Maybe Later
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUpgrade}
                    disabled={isUpgrading}
                    className="flex-1 py-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    {isUpgrading && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                    )}
                    <span>{isUpgrading ? 'Processing...' : 'Upgrade Now'}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recipe Detail Modal */}
      <AnimatePresence>
        {showRecipeDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowRecipeDetail(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              {(() => {
                const recipe = filteredRecipes.find(r => r.id === showRecipeDetail)
                if (!recipe) return null
                
                return (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold">{recipe.name}</h2>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowRecipeDetail(null)}
                        className="p-2 hover:bg-white/20 rounded-lg"
                      >
                        <X className="w-6 h-6" />
                      </motion.button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                          <img 
                            src={recipe.image} 
                            alt={recipe.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="text-center p-3 glass rounded-lg">
                            <Clock className="w-6 h-6 mx-auto mb-1" />
                            <p className="text-sm font-medium">{recipe.time} min</p>
                          </div>
                          <div className="text-center p-3 glass rounded-lg">
                            <Users className="w-6 h-6 mx-auto mb-1" />
                            <p className="text-sm font-medium">{recipe.servings} servings</p>
                          </div>
                          <div className="text-center p-3 glass rounded-lg">
                            <Star className="w-6 h-6 mx-auto mb-1 text-yellow-400" />
                            <p className="text-sm font-medium">{recipe.rating}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Ingredients</h3>
                        <div className="space-y-2 mb-6">
                          {recipe.ingredients.map((ingredient, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center space-x-2 p-2 glass rounded-lg"
                            >
                              <div className="w-2 h-2 bg-orange-400 rounded-full" />
                              <span className="text-sm">{ingredient}</span>
                            </motion.div>
                          ))}
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-3">Nutrition (per serving)</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 glass rounded-lg text-center">
                            <p className="text-2xl font-bold text-orange-400">{recipe.nutrition.calories}</p>
                            <p className="text-xs text-gray-300">Calories</p>
                          </div>
                          <div className="p-3 glass rounded-lg text-center">
                            <p className="text-2xl font-bold text-red-400">{recipe.nutrition.protein}g</p>
                            <p className="text-xs text-gray-300">Protein</p>
                          </div>
                          <div className="p-3 glass rounded-lg text-center">
                            <p className="text-2xl font-bold text-yellow-400">{recipe.nutrition.carbs}g</p>
                            <p className="text-xs text-gray-300">Carbs</p>
                          </div>
                          <div className="p-3 glass rounded-lg text-center">
                            <p className="text-2xl font-bold text-green-400">{recipe.nutrition.fat}g</p>
                            <p className="text-xs text-gray-300">Fat</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold mb-3">Instructions</h3>
                      <div className="space-y-3">
                        {[
                          'Prepare all ingredients and heat oil in a large pan',
                          'Cook protein until golden brown and set aside',
                          'Sauté vegetables until tender',
                          'Combine all ingredients and season to taste',
                          'Serve hot and enjoy your delicious meal!'
                        ].map((step, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-3 p-3 glass rounded-lg"
                          >
                            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </div>
                            <p className="text-sm">{step}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-medium"
                      >
                        Start Cooking
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 glass rounded-lg"
                      >
                        <Heart className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 glass rounded-lg"
                      >
                        <Share2 className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
        <AnimatePresence mode="wait">
          {activeTab === 'fridge' && (
            <motion.div
              key="fridge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Ingredient Selection */}
              <div className="lg:col-span-2 space-y-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass rounded-xl p-6"
                >
                  <h2 className="text-xl font-bold mb-6">What's in Your Fridge?</h2>
                  
                  {/* Add Custom Ingredient */}
                  <div className="space-y-3 mb-6">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={customIngredient}
                        onChange={(e) => setCustomIngredient(e.target.value)}
                        placeholder="Adicionar ingrediente personalizado..."
                        className="flex-1 px-4 py-2 bg-black/30 border border-white/20 rounded-lg focus:outline-none focus:border-orange-500"
                        onKeyPress={(e) => e.key === 'Enter' && addCustomIngredient()}
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={addCustomIngredient}
                        className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
                        title="Adicionar ingrediente"
                      >
                        <Plus className="w-5 h-5" />
                      </motion.button>
                    </div>
                    

                  </div>

                  {/* Common Ingredients Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {commonIngredients.map((ingredient, index) => (
                      <motion.button
                        key={ingredient.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleIngredient(ingredient.name)}
                        className={`p-3 rounded-lg transition-all ${
                          selectedIngredients.includes(ingredient.name)
                            ? 'bg-orange-600 shadow-lg'
                            : 'glass hover:bg-white/20'
                        }`}
                      >
                        <div className="text-2xl mb-1">{ingredient.emoji}</div>
                        <p className="text-xs font-medium">{ingredient.name}</p>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* Selected Ingredients */}
                {selectedIngredients.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-xl p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold">Selected Ingredients ({selectedIngredients.length})</h3>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedIngredients([])}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium"
                      >
                        Clear All
                      </motion.button>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedIngredients.map((ingredient, index) => (
                        <motion.div
                          key={ingredient}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center space-x-2 px-3 py-2 bg-orange-600 rounded-lg"
                        >
                          <span className="text-sm font-medium">{ingredient}</span>
                          <motion.button
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.8 }}
                            onClick={() => removeIngredient(ingredient)}
                            className="p-1 hover:bg-white/20 rounded"
                          >
                            <X className="w-3 h-3" />
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={generateRecipes}
                      disabled={selectedIngredients.length < 2 || isGenerating}
                      className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                    >
                      <ChefHat className="w-6 h-6" />
                      <span>{isGenerating ? 'Cooking up recipes...' : 'Generate AI Recipes'}</span>
                    </motion.button>
                  </motion.div>
                )}



                {/* Recipe Generation Progress */}
                {isGenerating && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-xl p-6"
                  >
                    <div className="text-center mb-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
                      />
                      <h3 className="text-lg font-semibold mb-2">AI Chef is creating recipes...</h3>
                      <p className="text-gray-200 text-sm">Analyzing your ingredients and dietary preferences</p>
                    </div>
                    <div className="space-y-2 text-sm text-gray-200">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        ✓ Scanning ingredient combinations
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                      >
                        ✓ Calculating nutritional values
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.5 }}
                      >
                        ✓ Generating personalized recipes
                      </motion.p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold mb-4">Kitchen Stats</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Recipes Created', value: '47', icon: '👨‍🍳', color: 'text-orange-400' },
                      { label: 'Ingredients Used', value: '156', icon: '🥕', color: 'text-green-400' },
                      { label: 'Cooking Time Saved', value: '12h', icon: '⏰', color: 'text-blue-400' },
                      { label: 'Favorite Cuisine', value: 'Italian', icon: '🍝', color: 'text-red-400' }
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center justify-between p-3 glass rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{stat.icon}</span>
                          <span className="text-sm text-gray-200">{stat.label}</span>
                        </div>
                        <span className={`font-bold text-lg ${stat.color}`}>{stat.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Recent Recipes */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold mb-4">Recent Recipes</h3>
                  <div className="space-y-3">
                    {generatedRecipes.slice(0, 3).map((recipe, index) => (
                      <motion.div
                        key={recipe.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ x: 5 }}
                        className="p-3 glass rounded-lg hover:bg-white/20 transition-all cursor-pointer"
                        onClick={() => setShowRecipeDetail(recipe.id)}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{recipe.name}</span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400" />
                            <span className="text-xs">{recipe.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-300">
                          <span>{recipe.time} min • {recipe.servings} servings</span>
                          <span className={`px-2 py-1 rounded ${
                            recipe.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                            recipe.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {recipe.difficulty}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Upgrade Card */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass rounded-xl p-6 border border-orange-500/50"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="text-4xl mb-3"
                    >
                      👨‍🍳
                    </motion.div>
                    <h3 className="text-lg font-bold mb-2">Premium Chef</h3>
                    <p className="text-gray-200 text-sm mb-4">Unlimited recipes, meal planning & nutrition tracking</p>
                    <div className="text-2xl font-bold mb-4">
                      <span className="gradient-text">$19</span>
                      <span className="text-sm text-gray-300">/month</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowPremiumModal(true)}
                      className="w-full py-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg font-medium"
                    >
                      Upgrade Now
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {activeTab === 'recipes' && (
            <motion.div
              key="recipes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="glass rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">AI Generated Recipes</h2>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-200">Found {filteredRecipes.length} recipes</span>
                    {selectedIngredients.length > 0 && (
                      <>
                        <span className="text-xs bg-green-600 px-2 py-1 rounded">Based on your ingredients</span>

                      </>
                    )}
                  </div>
                </div>

                {filteredRecipes.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🍳</div>
                    <h3 className="text-xl font-bold mb-2">Selecione ingredientes para começar</h3>
                    <p className="text-gray-400 mb-4">Vá para "Minha Geladeira" e escolha os ingredientes disponíveis.</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveTab('fridge')}
                      className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-medium"
                    >
                      Ir para Minha Geladeira
                    </motion.button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRecipes.map((recipe, index) => {
                      // Calculate exact compatibility percentage
                      const basicIngredients = ['Salt', 'Black Pepper', 'Olive Oil', 'Water', 'Oil']
                      const availableIngredients = [...selectedIngredients, ...basicIngredients]
                      const matchCount = recipe.ingredients.filter(ingredient =>
                        availableIngredients.includes(ingredient)
                      ).length
                      const compatibilityPercentage = Math.round((matchCount / recipe.ingredients.length) * 100)
                      
                      return (
                    <motion.div
                      key={recipe.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="glass rounded-xl p-4 cursor-pointer group relative"
                      onClick={() => setShowRecipeDetail(recipe.id)}
                    >
                      <div className="aspect-video rounded-lg mb-4 relative overflow-hidden">
                        <img 
                          src={recipe.image} 
                          alt={recipe.name}
                          className="w-full h-full object-cover"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                        />
                        
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="absolute inset-0 bg-black/50 flex items-center justify-center space-x-3 z-20"
                        >
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-white/20 rounded-lg backdrop-blur-sm"
                          >
                            <Heart className="w-5 h-5" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-white/20 rounded-lg backdrop-blur-sm"
                          >
                            <Share2 className="w-5 h-5" />
                          </motion.button>
                        </motion.div>
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="font-bold text-lg">{recipe.name}</h3>
                        
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{recipe.time}m</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{recipe.servings}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span>{recipe.rating}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              recipe.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                              recipe.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-red-500/20 text-red-400'
                            }`}>
                              {recipe.difficulty}
                            </span>
                            {selectedIngredients.length > 0 && (
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                compatibilityPercentage >= 70 ? 'bg-green-500/20 text-green-400' :
                                compatibilityPercentage >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-orange-500/20 text-orange-400'
                              }`}>
                                {compatibilityPercentage}% match
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-300">
                            {recipe.nutrition.calories} cal
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {recipe.ingredients.slice(0, 3).map((ingredient, i) => (
                            <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded">
                              {ingredient}
                            </span>
                          ))}
                          {recipe.ingredients.length > 3 && (
                            <span className="text-xs bg-white/10 px-2 py-1 rounded">
                              +{recipe.ingredients.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                      )
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'nutrition' && (
            <motion.div
              key="nutrition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-bold mb-6">Nutrition Breakdown</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={nutritionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      dataKey="value"
                    >
                      {nutritionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-bold mb-6">Weekly Cooking Activity</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={cookingData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="day" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip />
                    <Bar dataKey="recipes" fill="#f97316" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}