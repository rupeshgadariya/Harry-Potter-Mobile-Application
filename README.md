# Project-Porter 🧙‍♂️

A magical Harry Potter catalog mobile application built with React Native and Expo. Explore books, characters, and movies from the wizarding world with a beautifully designed interface.

## Features

✨ **Magical Welcome Screen** - Full-screen banner with Harry Potter themed background and animated welcome message

📚 **Books Catalog** - Browse and search through all Harry Potter books with author information and ratings

👥 **Characters Directory** - Discover magical wizards and witches with house affiliations and house information

🎬 **Movies Library** - Explore all Harry Potter films with director and release date information

🎨 **Theme Toggle** - Switch between light and dark modes with ease

🔍 **Search Functionality** - Find books, characters, and movies instantly with real-time search

📱 **Responsive Design** - Beautiful card-based UI that adapts to all screen sizes

🎯 **Smooth Navigation** - Drawer navigation for easy access to all sections and details screen for in-depth information

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development framework and distribution platform
- **React Navigation** - Navigation library (Native Stack + Drawer)
- **Axios** - API requests
- **React Native Animated API** - Smooth animations
- **@expo/vector-icons** - Material Design icons

## Project Structure

```
src/
├── screens/           # Main screen components
│   ├── HomeScreen.js         # Welcome banner with animations
│   ├── BooksScreen.js        # Books catalog with search
│   ├── CharactersScreen.js   # Characters directory
│   ├── MoviesScreen.js       # Movies library
│   └── DetailsScreen.js      # Item details view
├── navigation/        # Navigation configuration
│   ├── AppNavigator.js       # Main navigation setup
│   └── CustomTabBar.js       # Custom tab bar component
├── context/          # Global state management
│   └── ThemeContext.js       # Theme provider (light/dark mode)
├── api/              # API integration
│   └── api.js         # Data fetching functions
└── components/       # Reusable components
    ├── BookCard.js
    └── Loader.js
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- Expo CLI
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd Project-Porter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/emulator**
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Scan QR code with Expo Go app on physical device

## Key Features

### Home Screen
- Full-screen animated welcome banner
- Harry Potter themed background image
- Welcome message with Dumbledore's quote
- Footer with creator attribution
- Smooth fade, scale, and slide animations on load

### List Screens (Books, Characters, Movies)
- Horizontal card layout with images
- Real-time search functionality
- Pull-to-refresh capability
- Loading and empty states
- Pagination support (Books)
- Touch feedback on interactions

### Details Screen
- Full-screen item image banner
- Rating and review information
- Dynamic info cards (author, director, house, release date)
- Description section
- Share and Save action buttons
- Favorite button with color feedback
- Smooth scrolling with visual hierarchy

### Theme System
- Light and dark mode toggle in header
- Persistent theme colors throughout app
- Smooth color transitions
- Context-based state management

## UI/UX Highlights

- **Modern Card Design** - Clean, rounded cards with shadows and elevation
- **Golden Accent Colors** - Harry Potter theme with #FFD700 golden color
- **Proper Spacing** - 35px top margin from status bar on all screens
- **Text Shadows** - Magical effect on welcome text
- **Smooth Animations** - Welcome screen animations with parallel timing
- **Pull-to-Refresh** - Easy data refresh on all list screens
- **Error Handling** - Graceful error messages and empty states

## Dependencies

### Production
- @expo/vector-icons
- @react-navigation/native
- @react-navigation/native-stack
- axios
- expo & expo-status-bar
- react & react-native
- react-native-safe-area-context
- react-native-screens

### Development
- @types/react
- typescript

## Building for Production

### Android
```bash
eas build --platform android
```

### iOS
```bash
eas build --platform ios
```

## Project Customization

### Change Theme Colors
Edit `src/context/ThemeContext.js` to modify the color scheme

### Update API Endpoints
Modify `src/api/api.js` to connect to your data source

### Customize Home Screen
Edit `src/screens/HomeScreen.js` to change welcome message, background image, or animations

## Notes

- All requests are made asynchronously with proper error handling
- Images are cached by React Native's image system
- Search functionality is case-insensitive
- The app uses SafeAreaView to handle notches and status bars

## Creator

~Rupesh Gadariya

## License

This project is open source and available for educational purposes.

---

Built with ❤️ and ✨ magic from the wizarding world.
