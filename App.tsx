import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "react-native";
import AppNavigator from "./src/navigation/AppNavigator";
import ThemeProvider from "./src/context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      {/* <StatusBar barStyle="dark-content" backgroundColor="#ffffff" /> */}
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </ThemeProvider>
  );
}