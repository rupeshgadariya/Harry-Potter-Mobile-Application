import { createContext, useState } from "react";

// Create Theme Context
export const ThemeContext = createContext();

// Theme Provider Component
export default function ThemeProvider({ children }) {
    // Dark mode state - true for dark, false for light
    const [dark, setDark] = useState(true);

    // Toggle theme function
    const toggleTheme = () => {
        setDark(!dark);
    };

    // Theme colors object - Light and Dark themes
    const theme = {
        dark,
        colors: {
            background: dark ? "#0f1419" : "#f8f8f8",
            card: dark ? "#1a2332" : "#ffffff",
            text: dark ? "#e0e0e0" : "#000000",
            textSecondary: dark ? "#8a92a0" : "#666666",
            primary: dark ? "#00bcd4" : "#FF6B35",
            secondary: dark ? "#4a5568" : "#cccccc",
            border: dark ? "#00bcd4" : "#FF6B35",
            success: dark ? "#4CAF50" : "#4CAF50",
            error: dark ? "#ff6b6b" : "#d32f2f",
        },
    };

    // Provide theme context to children
    return (
        <ThemeContext.Provider value={{ dark, toggleTheme, theme }}>
            {children}
        </ThemeContext.Provider>
    );
}