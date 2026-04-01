import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useContext } from "react";
import { TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemeContext } from "../context/ThemeContext";

import HomeScreen from "../screens/HomeScreen";
import BooksScreen from "../screens/BooksScreen";
import CharactersScreen from "../screens/CharactersScreen";
import MoviesScreen from "../screens/MoviesScreen";
import DetailsScreen from "../screens/DetailsScreen";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function DrawerScreens() {
    const { theme } = useContext(ThemeContext);

    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerActiveBackgroundColor: theme.colors.primary,
                drawerActiveTintColor: "#000",
                drawerInactiveTintColor: theme.colors.textSecondary,
                drawerStyle: {
                    backgroundColor: theme.colors.card,
                },
            }}
        >
            <Drawer.Screen
                name="HomeDrawer"
                component={HomeScreen}
                options={{
                    drawerLabel: "Home",
                    drawerIcon: ({ color, size }) => (
                        <MaterialIcons name="home" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Books"
                component={BooksScreen}
                options={{
                    drawerLabel: "Books",
                    drawerIcon: ({ color, size }) => (
                        <MaterialIcons name="library-books" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Characters"
                component={CharactersScreen}
                options={{
                    drawerLabel: "Characters",
                    drawerIcon: ({ color, size }) => (
                        <MaterialIcons name="people" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Movies"
                component={MoviesScreen}
                options={{
                    drawerLabel: "Movies",
                    drawerIcon: ({ color, size }) => (
                        <MaterialIcons name="movie" size={size} color={color} />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}

export default function AppNavigator() {
    const { theme, dark, toggleTheme } = useContext(ThemeContext);

    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: theme.colors.card,
                    borderBottomColor: theme.colors.primary,
                    borderBottomWidth: 2,
                },
                headerTintColor: theme.colors.primary,
                headerTitleStyle: {
                    fontWeight: "bold",
                    fontSize: 18,
                    color: theme.colors.primary,
                },
                headerBackTitleVisible: false,
                headerRight: () => (
                    <TouchableOpacity
                        onPress={toggleTheme}
                        style={{ marginRight: 15 }}
                    >
                        <MaterialIcons
                            name={dark ? "light-mode" : "dark-mode"}
                            size={24}
                            color={theme.colors.primary}
                        />
                    </TouchableOpacity>
                ),
            }}
        >
            <Stack.Screen
                name="Home"
                component={DrawerScreens}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="Details"
                component={DetailsScreen}
                options={{
                    headerShown: false,
                }}
            />
        </Stack.Navigator>
    );
}