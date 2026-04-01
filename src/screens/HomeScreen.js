import { useContext, useEffect, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    Animated,
    ImageBackground,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemeContext } from "../context/ThemeContext";

export default function HomeScreen({ navigation }) {
    const { theme, dark, toggleTheme } = useContext(ThemeContext);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;
    const scaleAnim = useRef(new Animated.Value(0.85)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <View
                style={{
                    marginTop: 35,
                    paddingHorizontal: 15,
                    paddingVertical: 14,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: theme.colors.card,
                    borderBottomWidth: 2,
                    borderBottomColor: theme.colors.primary,
                    elevation: 3,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                }}
            >
                <TouchableOpacity
                    onPress={() => navigation.openDrawer()}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        backgroundColor: theme.colors.background,
                        justifyContent: "center",
                        alignItems: "center",
                        elevation: 1,
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.08,
                        shadowRadius: 2,
                    }}
                >
                    <MaterialIcons name="menu" size={24} color={theme.colors.primary} />
                </TouchableOpacity>

                <Text
                    style={{
                        color: theme.colors.primary,
                        fontSize: 22,
                        fontWeight: "900",
                        letterSpacing: 0.5,
                    }}
                >
                    Home
                </Text>

                <TouchableOpacity
                    onPress={toggleTheme}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        backgroundColor: theme.colors.primary,
                        justifyContent: "center",
                        alignItems: "center",
                        elevation: 2,
                        shadowColor: theme.colors.primary,
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.2,
                        shadowRadius: 2,
                    }}
                >
                    <MaterialIcons
                        name={dark ? "light-mode" : "dark-mode"}
                        size={22}
                        color="#fff"
                    />
                </TouchableOpacity>
            </View>

            <ImageBackground
                source={require("../../assets/home.webp")}
                style={{
                    width: "100%",
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                }}
                imageStyle={{ opacity: 0.7 }}
            >
                <View
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: "#000",
                        opacity: 0.5,
                    }}
                />

                <Animated.View
                    style={{
                        opacity: fadeAnim,
                        transform: [
                            { scale: scaleAnim },
                            { translateY: slideAnim },
                        ],
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1,
                        flex: 1,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 42,
                            fontWeight: "900",
                            color: "#FFD700",
                            marginBottom: 20,
                            textAlign: "center",
                            letterSpacing: 2,
                            textShadowColor: "#000",
                            textShadowOffset: { width: 3, height: 3 },
                            textShadowRadius: 6,
                        }}
                    >
                        ⚡ Welcome to the Harry Potter World ⚡
                    </Text>
                    <Text
                        style={{
                            fontSize: 16,
                            fontStyle: "italic",
                            color: "#E8E8E8",
                            textAlign: "center",
                            paddingHorizontal: 30,
                            lineHeight: 24,
                            textShadowColor: "#000",
                            textShadowOffset: { width: 2, height: 2 },
                            textShadowRadius: 4,
                        }}
                    >
                        "The stories we love best do live in us forever..." ✨
                    </Text>
                </Animated.View>

                <View
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        paddingVertical: 15,
                        alignItems: "center",
                        backgroundColor: "rgba(0, 0, 0, 0.7)",
                    }}
                >
                    <Text
                        style={{
                            color: "#E8E8E8",
                            fontSize: 12,
                            marginBottom: 8,
                            letterSpacing: 0.5,
                        }}
                    >
                        ✨ Explore Books • Characters • Movies ✨
                    </Text>
                    <Text
                        style={{
                            color: "#FFD700",
                            fontSize: 14,
                            fontWeight: "600",
                            letterSpacing: 1,
                            textShadowColor: "#000",
                            textShadowOffset: { width: 1, height: 1 },
                            textShadowRadius: 2,
                        }}
                    >
                        ~Rupesh Gadariya
                    </Text>
                </View>
            </ImageBackground>
        </SafeAreaView>
    );
}
