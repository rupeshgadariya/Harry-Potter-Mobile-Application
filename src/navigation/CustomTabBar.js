import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function CustomTabBar({ state, descriptors, navigation }) {
    const { theme } = useContext(ThemeContext);

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.card, borderTopColor: theme.colors.primary },
            ]}
        >
            {/* Tab Navigation */}
            <View style={styles.tabsContainer}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: "tabPress",
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    // Tab icons
                    let iconName = "help";
                    if (route.name === "Books") iconName = "library-books";
                    if (route.name === "Characters") iconName = "people";
                    if (route.name === "Movies") iconName = "movie";

                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={onPress}
                            style={[
                                styles.tab,
                                {
                                    backgroundColor: isFocused
                                        ? theme.colors.primary
                                        : "transparent",
                                    borderRadius: 10,
                                },
                            ]}
                        >
                            <MaterialIcons
                                name={iconName}
                                size={22}
                                color={isFocused ? "#000" : theme.colors.textSecondary}
                            />
                            <Text
                                style={[
                                    styles.label,
                                    {
                                        color: isFocused ? "#000" : theme.colors.textSecondary,
                                    },
                                ]}
                                numberOfLines={1}
                            >
                                {route.name}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        paddingHorizontal: 8,
        paddingVertical: 8,
        borderTopWidth: 2,
        height: 65,
    },
    tabsContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        flex: 1,
        alignItems: "center",
    },
    tab: {
        flex: 1,
        alignItems: "center",
        padding: 8,
        marginHorizontal: 4,
        maxWidth: "33.33%",
    },
    label: {
        fontSize: 11,
        fontWeight: "bold",
        marginTop: 2,
    },
});
