import { View, ActivityIndicator, Text } from "react-native";
import { useEffect, useRef, useContext } from "react";
import { Animated } from "react-native";
import { ThemeContext } from "../context/ThemeContext";

export default function Loader({ message = "Loading..." }) {
    const { theme } = useContext(ThemeContext);
    const opacityAnim = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0.5,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    return (
        <Animated.View
            style={{
                marginTop: 20,
                opacity: opacityAnim,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={{ color: theme.colors.primary, marginTop: 10, fontSize: 13 }}>
                {message}
            </Text>
        </Animated.View>
    );
}