# ChefAI Kitchen - Smart Recipe Generator

## Overview

ChefAI Kitchen is an intelligent recipe generation system that creates personalized recipes based on available ingredients in your fridge. The application uses AI-powered algorithms to suggest optimal recipes, track nutrition, and provide cooking insights.

## Features

### 🍳 Core Functionality
- **Smart Recipe Generation**: AI-powered recipe creation based on available ingredients
- **Ingredient Management**: Visual ingredient selection with custom additions
- **Recipe Recommendations**: Personalized suggestions with ratings and difficulty levels
- **Nutrition Tracking**: Detailed nutritional information for each recipe
- **Cooking History**: Track your cooking activities and preferences

### 🎨 User Interface
- **Modern Design**: Glass morphism UI with gradient backgrounds
- **Responsive Layout**: Optimized for desktop and mobile devices
- **Interactive Animations**: Smooth transitions using Framer Motion
- **Real-time Updates**: Dynamic content updates and progress indicators

### 📊 Analytics & Insights
- **Nutrition Charts**: Visual breakdown of macronutrients
- **Cooking Statistics**: Weekly activity tracking and performance metrics
- **Recipe Analytics**: Ratings, cooking times, and difficulty assessments

## Technology Stack

### Frontend Framework
- **Next.js 14.0.0**: React-based framework for production-ready applications
- **React 18.2.0**: Modern React with hooks and concurrent features
- **TypeScript 5.2.0**: Type-safe JavaScript development

### UI & Styling
- **Tailwind CSS 3.3.0**: Utility-first CSS framework
- **Framer Motion 10.16.4**: Animation library for React
- **Lucide React 0.292.0**: Modern icon library

### Data Visualization
- **Recharts 2.8.0**: Composable charting library for React

## Project Structure

```
smart-recipe-generator/
├── pages/
│   ├── _app.tsx          # Application wrapper and global providers
│   └── index.tsx         # Main application component
├── styles/
│   └── globals.css       # Global styles and Tailwind imports
├── package.json          # Dependencies and scripts
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🚀 Como Iniciar o Projeto

### Pré-requisitos
- **Node.js 16.0 ou superior** - [Download aqui](https://nodejs.org/)
- **npm** (vem com Node.js) ou **yarn**
- **Git** (opcional, para clonar o repositório)

### Passos para Executar

#### 1. **Obter o Código**
```bash
# Se você tem o código via Git:
git clone <url-do-repositorio>
cd smart-recipe-generator

# Ou se você já tem a pasta do projeto:
cd smart-recipe-generator
```

#### 2. **Instalar Dependências**
```bash
# Usando npm (recomendado):
npm install

# Ou usando yarn:
yarn install
```

#### 3. **Executar o Projeto**
```bash
# IMPORTANTE: Use sempre npm run dev para desenvolvimento:
npm run dev

# Ou com yarn:
yarn dev

# ATENÇÃO: NÃO use "npm start" sem fazer build antes!
```

#### 4. **Acessar a Aplicação**
- Abra seu navegador
- Acesse: **http://localhost:4006**
- A aplicação será carregada automaticamente

### 🔧 Comandos Disponíveis

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Build para produção
npm run build

# Executar versão de produção
npm run start

# Verificar código (linting)
npm run lint
```

### ✅ Verificação da Instalação

Se tudo estiver funcionando, você verá:
1. Terminal mostrando: `Ready - started server on 0.0.0.0:4006`
2. Navegador abrindo automaticamente em `http://localhost:4006`
3. Interface do ChefAI Kitchen carregada com gradiente laranja/vermelho

### 🐛 Problemas Comuns

**Erro de porta ocupada:**
```bash
# Se a porta 4006 estiver ocupada, use outra:
npm run dev -- -p 3000
```

**Erro de dependências:**
```bash
# Limpar cache e reinstalar:
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Erro "BUILD_ID not found" ao usar npm start:**
```bash
# Primeiro faça o build:
npm run build
# Depois execute:
npm run start
```

**Erro de Node.js:**
- Verifique a versão: `node --version`
- Deve ser 16.0 ou superior

**Vulnerabilidade de segurança:**
```bash
# Para corrigir vulnerabilidades:
npm audit fix
```

## Application Components

### Main Interface Tabs

#### 1. My Fridge
- **Ingredient Selection**: Choose from common ingredients or add custom ones
- **Visual Grid**: Interactive ingredient cards with emojis and categories
- **Custom Additions**: Text input for adding unlisted ingredients
- **Recipe Generation**: AI-powered recipe creation based on selected ingredients

#### 2. AI Recipes
- **Recipe Cards**: Visual recipe display with ratings and metadata
- **Detailed View**: Comprehensive recipe information including:
  - Cooking time and servings
  - Difficulty level and ratings
  - Ingredient lists
  - Nutritional information
  - Step-by-step instructions
- **Interactive Actions**: Save, share, and start cooking features

#### 3. Nutrition
- **Macronutrient Breakdown**: Pie chart visualization of protein, carbs, and fats
- **Weekly Activity**: Bar chart showing cooking frequency and time spent

#### 4. Cooking History
- **Activity Tracking**: Monitor cooking patterns and preferences
- **Statistics Dashboard**: Personal cooking metrics and achievements

### Key Features

#### Recipe Generation Process
1. **Ingredient Selection**: Users select available ingredients from their fridge
2. **AI Processing**: System analyzes ingredient combinations and dietary preferences
3. **Recipe Creation**: AI generates personalized recipes with detailed information
4. **Nutritional Analysis**: Automatic calculation of nutritional values per serving

#### Smart Recommendations
- **Difficulty Assessment**: Recipes categorized as Easy, Medium, or Hard
- **Time Estimation**: Accurate cooking time predictions
- **Rating System**: Community-driven recipe ratings (1-5 stars)
- **Serving Calculations**: Adjustable portion sizes

## Data Models

### Recipe Structure
```typescript
interface Recipe {
  id: number;
  name: string;
  time: number;           // cooking time in minutes
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  rating: number;         // 1-5 star rating
  ingredients: string[];
  nutrition: {
    calories: number;
    protein: number;      // grams
    carbs: number;        // grams
    fat: number;          // grams
  };
}
```

### Ingredient Categories
- **Protein**: Chicken, eggs, fish, beans
- **Dairy**: Milk, cheese, yogurt, butter
- **Vegetables**: Tomatoes, onions, garlic, peppers
- **Grains**: Rice, pasta, bread, quinoa
- **Oils & Seasonings**: Olive oil, salt, herbs, spices

## Styling System

### Design Principles
- **Glass Morphism**: Translucent elements with backdrop blur effects
- **Gradient Backgrounds**: Warm color schemes (orange to red)
- **Responsive Design**: Mobile-first approach with breakpoint optimization
- **Accessibility**: High contrast ratios and keyboard navigation support

### CSS Classes
```css
.glass {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.gradient-text {
  background: linear-gradient(135deg, #f97316 0%, #dc2626 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## Performance Optimizations

### Next.js Features
- **Server-Side Rendering**: Improved initial page load times
- **Automatic Code Splitting**: Optimized bundle sizes
- **Image Optimization**: Built-in image optimization and lazy loading
- **Static Generation**: Pre-rendered pages for better performance

### Animation Performance
- **Hardware Acceleration**: GPU-accelerated animations using Framer Motion
- **Optimized Transitions**: Smooth 60fps animations with proper easing
- **Reduced Layout Shifts**: Stable layouts during state changes

## Development Guidelines

### Code Organization
- **Component Structure**: Single responsibility principle
- **Type Safety**: Comprehensive TypeScript usage
- **State Management**: React hooks for local state
- **Performance**: Memoization and optimization techniques

### Best Practices
- **Responsive Design**: Mobile-first CSS approach
- **Accessibility**: WCAG 2.1 compliance
- **SEO Optimization**: Proper meta tags and semantic HTML
- **Error Handling**: Graceful error states and user feedback

## Future Enhancements

### Planned Features
- **User Authentication**: Personal accounts and recipe saving
- **Meal Planning**: Weekly meal planning and shopping lists
- **Dietary Restrictions**: Filtering for allergies and preferences
- **Social Features**: Recipe sharing and community ratings
- **Mobile App**: Native iOS and Android applications

### Technical Improvements
- **Database Integration**: Persistent data storage
- **API Development**: RESTful API for recipe management
- **Machine Learning**: Enhanced AI recipe generation
- **Performance Monitoring**: Analytics and error tracking

## Support & Maintenance

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### System Requirements
- **Development**: Node.js 16+, 4GB RAM minimum
- **Production**: Modern web server with Node.js support

## License

This project is proprietary software. All rights reserved.

## Contact Information

For technical support or feature requests, please contact the development team.

---

*Last updated: December 2024*