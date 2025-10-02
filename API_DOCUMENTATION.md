# API Documentation - ChefAI Kitchen

## Overview

This document outlines the current data structures and future API specifications for the ChefAI Kitchen application. Currently, the application operates with static data, but this documentation serves as a blueprint for future backend integration.

## Current Data Models

### Recipe Interface

```typescript
interface Recipe {
  id: number;
  name: string;
  time: number;           // Cooking time in minutes
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  rating: number;         // Rating from 1.0 to 5.0
  ingredients: string[];
  nutrition: NutritionInfo;
}
```

### Nutrition Information

```typescript
interface NutritionInfo {
  calories: number;       // Per serving
  protein: number;        // Grams per serving
  carbs: number;          // Grams per serving
  fat: number;            // Grams per serving
}
```

### Ingredient Model

```typescript
interface Ingredient {
  name: string;
  emoji: string;
  category: 'protein' | 'dairy' | 'vegetable' | 'grain' | 'oil' | 'seasoning';
}
```

### Cooking Statistics

```typescript
interface CookingStats {
  day: string;            // Day of week (Mon, Tue, etc.)
  recipes: number;        // Number of recipes cooked
  time: number;           // Total cooking time in minutes
}
```

### Nutrition Chart Data

```typescript
interface NutritionData {
  name: 'Protein' | 'Carbs' | 'Fat';
  value: number;          // Percentage
  color: string;          // Hex color code
}
```

## Static Data Collections

### Common Ingredients

```typescript
const commonIngredients: Ingredient[] = [
  { name: 'Chicken Breast', emoji: '🐔', category: 'protein' },
  { name: 'Eggs', emoji: '🥚', category: 'protein' },
  { name: 'Milk', emoji: '🥛', category: 'dairy' },
  { name: 'Cheese', emoji: '🧀', category: 'dairy' },
  { name: 'Tomatoes', emoji: '🍅', category: 'vegetable' },
  { name: 'Onions', emoji: '🧅', category: 'vegetable' },
  { name: 'Garlic', emoji: '🧄', category: 'vegetable' },
  { name: 'Rice', emoji: '🍚', category: 'grain' },
  { name: 'Pasta', emoji: '🍝', category: 'grain' },
  { name: 'Bread', emoji: '🍞', category: 'grain' },
  { name: 'Olive Oil', emoji: '🫒', category: 'oil' },
  { name: 'Salt', emoji: '🧂', category: 'seasoning' }
];
```

### Sample Recipes

```typescript
const generatedRecipes: Recipe[] = [
  {
    id: 1,
    name: 'Creamy Chicken Pasta',
    time: 25,
    difficulty: 'Easy',
    servings: 4,
    rating: 4.8,
    ingredients: ['Chicken Breast', 'Pasta', 'Cream', 'Garlic'],
    nutrition: { calories: 520, protein: 35, carbs: 45, fat: 18 }
  },
  {
    id: 2,
    name: 'Veggie Fried Rice',
    time: 15,
    difficulty: 'Easy',
    servings: 3,
    rating: 4.6,
    ingredients: ['Rice', 'Eggs', 'Mixed Vegetables', 'Soy Sauce'],
    nutrition: { calories: 380, protein: 12, carbs: 65, fat: 8 }
  },
  {
    id: 3,
    name: 'Cheese Omelette',
    time: 10,
    difficulty: 'Easy',
    servings: 2,
    rating: 4.7,
    ingredients: ['Eggs', 'Cheese', 'Milk', 'Butter'],
    nutrition: { calories: 290, protein: 22, carbs: 3, fat: 21 }
  }
];
```

## Future API Specifications

### Base URL
```
https://api.chefai-kitchen.com/v1
```

### Authentication
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

## Recipe Endpoints

### Generate Recipes

**POST** `/recipes/generate`

Generate AI-powered recipes based on available ingredients.

**Request Body:**
```json
{
  "ingredients": ["chicken breast", "rice", "tomatoes"],
  "dietary_restrictions": ["gluten-free"],
  "cuisine_preference": "italian",
  "cooking_time_max": 30,
  "servings": 4,
  "difficulty": "easy"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "recipes": [
      {
        "id": 123,
        "name": "Italian Chicken Rice Bowl",
        "description": "A delicious and healthy meal combining tender chicken with seasoned rice",
        "time": 25,
        "difficulty": "easy",
        "servings": 4,
        "rating": 4.7,
        "ingredients": [
          {
            "name": "Chicken Breast",
            "amount": "500g",
            "preparation": "diced"
          },
          {
            "name": "Rice",
            "amount": "2 cups",
            "preparation": "uncooked"
          }
        ],
        "instructions": [
          {
            "step": 1,
            "instruction": "Heat oil in a large pan over medium heat",
            "time": 2
          },
          {
            "step": 2,
            "instruction": "Add diced chicken and cook until golden brown",
            "time": 8
          }
        ],
        "nutrition": {
          "calories": 520,
          "protein": 35,
          "carbs": 45,
          "fat": 18,
          "fiber": 3,
          "sugar": 2
        },
        "tags": ["high-protein", "gluten-free", "italian"],
        "image_url": "https://images.chefai.com/recipes/123.jpg",
        "created_at": "2024-12-01T10:30:00Z"
      }
    ],
    "total_count": 5,
    "generation_time": 2.3
  }
}
```

### Get Recipe Details

**GET** `/recipes/{recipe_id}`

Retrieve detailed information about a specific recipe.

**Response:**
```json
{
  "success": true,
  "data": {
    "recipe": {
      "id": 123,
      "name": "Italian Chicken Rice Bowl",
      "description": "A delicious and healthy meal",
      "time": 25,
      "difficulty": "easy",
      "servings": 4,
      "rating": 4.7,
      "ingredients": [...],
      "instructions": [...],
      "nutrition": {...},
      "reviews": [
        {
          "user_id": 456,
          "username": "foodlover123",
          "rating": 5,
          "comment": "Amazing recipe! Easy to follow and delicious.",
          "created_at": "2024-11-28T15:20:00Z"
        }
      ],
      "cooking_tips": [
        "Let the chicken rest for 5 minutes before serving",
        "Use jasmine rice for best flavor"
      ]
    }
  }
}
```

### Save Recipe

**POST** `/recipes/{recipe_id}/save`

Save a recipe to user's favorites.

**Response:**
```json
{
  "success": true,
  "message": "Recipe saved successfully",
  "data": {
    "saved_at": "2024-12-01T10:35:00Z"
  }
}
```

### Rate Recipe

**POST** `/recipes/{recipe_id}/rate`

Submit a rating for a recipe.

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Excellent recipe! Will make again."
}
```

## Ingredient Endpoints

### Get Ingredients

**GET** `/ingredients`

Retrieve list of available ingredients with categories.

**Query Parameters:**
- `category` (optional): Filter by ingredient category
- `search` (optional): Search ingredients by name
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Pagination offset (default: 0)

**Response:**
```json
{
  "success": true,
  "data": {
    "ingredients": [
      {
        "id": 1,
        "name": "Chicken Breast",
        "category": "protein",
        "emoji": "🐔",
        "nutrition_per_100g": {
          "calories": 165,
          "protein": 31,
          "carbs": 0,
          "fat": 3.6
        },
        "common_preparations": ["grilled", "baked", "pan-fried"],
        "storage_tips": "Store in refrigerator for up to 2 days"
      }
    ],
    "total_count": 150,
    "categories": ["protein", "dairy", "vegetable", "grain", "oil", "seasoning"]
  }
}
```

### Add Custom Ingredient

**POST** `/ingredients/custom`

Add a custom ingredient to the user's ingredient list.

**Request Body:**
```json
{
  "name": "Quinoa Flour",
  "category": "grain",
  "nutrition_per_100g": {
    "calories": 368,
    "protein": 14,
    "carbs": 64,
    "fat": 6
  }
}
```

## User Profile Endpoints

### Get User Profile

**GET** `/user/profile`

Retrieve user profile information and preferences.

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 456,
      "username": "foodlover123",
      "email": "user@example.com",
      "dietary_restrictions": ["vegetarian", "gluten-free"],
      "cuisine_preferences": ["italian", "asian", "mediterranean"],
      "cooking_skill": "intermediate",
      "favorite_ingredients": ["tomatoes", "basil", "mozzarella"],
      "cooking_stats": {
        "recipes_cooked": 47,
        "total_cooking_time": 720,
        "favorite_cuisine": "italian",
        "average_rating_given": 4.3
      },
      "created_at": "2024-01-15T09:00:00Z"
    }
  }
}
```

### Update Dietary Preferences

**PUT** `/user/preferences`

Update user's dietary restrictions and preferences.

**Request Body:**
```json
{
  "dietary_restrictions": ["vegetarian", "low-sodium"],
  "cuisine_preferences": ["italian", "mediterranean"],
  "cooking_skill": "advanced",
  "allergens": ["nuts", "shellfish"]
}
```

## Nutrition Endpoints

### Get Nutrition Analysis

**GET** `/nutrition/analysis`

Get nutrition breakdown for user's recent recipes.

**Query Parameters:**
- `period`: Time period (week, month, year)
- `start_date`: Start date (YYYY-MM-DD)
- `end_date`: End date (YYYY-MM-DD)

**Response:**
```json
{
  "success": true,
  "data": {
    "period": "week",
    "nutrition_summary": {
      "total_calories": 8400,
      "avg_calories_per_day": 1200,
      "macronutrients": {
        "protein": { "grams": 420, "percentage": 25 },
        "carbs": { "grams": 840, "percentage": 50 },
        "fat": { "grams": 280, "percentage": 25 }
      },
      "micronutrients": {
        "vitamin_c": { "mg": 180, "daily_value_percentage": 200 },
        "iron": { "mg": 45, "daily_value_percentage": 250 }
      }
    },
    "daily_breakdown": [
      {
        "date": "2024-12-01",
        "calories": 1250,
        "protein": 65,
        "carbs": 120,
        "fat": 35,
        "recipes_count": 3
      }
    ]
  }
}
```

## Cooking History Endpoints

### Get Cooking History

**GET** `/cooking/history`

Retrieve user's cooking history and statistics.

**Query Parameters:**
- `limit`: Number of records (default: 20)
- `offset`: Pagination offset (default: 0)
- `period`: Filter by time period

**Response:**
```json
{
  "success": true,
  "data": {
    "cooking_sessions": [
      {
        "id": 789,
        "recipe_id": 123,
        "recipe_name": "Italian Chicken Rice Bowl",
        "cooked_at": "2024-12-01T18:30:00Z",
        "actual_cooking_time": 28,
        "estimated_cooking_time": 25,
        "rating_given": 5,
        "notes": "Added extra garlic - delicious!",
        "servings_made": 4
      }
    ],
    "statistics": {
      "total_recipes_cooked": 47,
      "total_cooking_time": 720,
      "average_cooking_time": 15.3,
      "most_cooked_recipe": "Pasta Carbonara",
      "favorite_cooking_day": "Sunday",
      "cooking_streak": 5
    }
  }
}
```

## Error Responses

### Standard Error Format

```json
{
  "success": false,
  "error": {
    "code": "INVALID_INGREDIENTS",
    "message": "At least 2 ingredients are required to generate recipes",
    "details": {
      "provided_ingredients": 1,
      "minimum_required": 2
    }
  }
}
```

### Common Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `INVALID_INGREDIENTS` | 400 | Invalid or insufficient ingredients provided |
| `RECIPE_NOT_FOUND` | 404 | Recipe with specified ID not found |
| `UNAUTHORIZED` | 401 | Invalid or missing authentication token |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests in time window |
| `GENERATION_FAILED` | 500 | AI recipe generation service unavailable |
| `INVALID_DIETARY_RESTRICTION` | 400 | Unsupported dietary restriction specified |

## Rate Limiting

### Current Limits
- **Recipe Generation**: 10 requests per minute per user
- **General API**: 100 requests per minute per user
- **Image Upload**: 5 requests per minute per user

### Headers
```http
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 7
X-RateLimit-Reset: 1701436800
```

## Webhooks (Future Feature)

### Recipe Generation Complete

**POST** `{webhook_url}`

Triggered when AI recipe generation is complete for async requests.

**Payload:**
```json
{
  "event": "recipe.generation.complete",
  "data": {
    "request_id": "req_123456",
    "user_id": 456,
    "recipes_count": 5,
    "generation_time": 3.2,
    "timestamp": "2024-12-01T10:35:00Z"
  }
}
```

---

*API Documentation v1.0 - December 2024*