import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from "react-native";
import { useRef, useEffect, useContext } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemeContext } from "../context/ThemeContext";

export default function BookCard({ item, onPress }) {
    const { theme } = useContext(ThemeContext);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.95,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    return (
        <Animated.View style={{ transform: [{ scale: scaleAnim }], margin: 6 }}>
            <TouchableOpacity
                style={[
                    styles.card,
                    {
                        backgroundColor: theme.colors.card,
                        borderColor: theme.colors.primary,
                    },
                ]}
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={0.8}
            >
                <Image
                    source={{ uri: item.attributes.cover }}
                    style={styles.image}
                />
                <View style={styles.info}>
                    <Text style={[styles.title, { color: theme.colors.primary }]} numberOfLines={2}>
                        {item.attributes.title}
                    </Text>
                    <Text style={[styles.author, { color: theme.colors.textSecondary }]} numberOfLines={1}>
                        {item.attributes.author || item.attributes.director}
                    </Text>
                    <View style={styles.ratingContainer}>
                        <MaterialIcons name="star" size={14} color={theme.colors.primary} />
                        <Text style={[styles.rating, { color: theme.colors.primary }]}>4.5</Text>
                    </View>
                </View>
                <View style={styles.arrow}>
                    <MaterialIcons name="arrow-forward" size={22} color={theme.colors.primary} />
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        marginHorizontal: 10,
        marginVertical: 6,
        padding: 10,
        borderRadius: 12,
        elevation: 4,
        borderWidth: 1,
        alignItems: "center",
    },
    image: {
        width: 65,
        height: 90,
        borderRadius: 8,
    },
    info: {
        marginLeft: 10,
        flex: 1,
    },
    title: {
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 3,
    },
    author: {
        fontSize: 12,
        marginBottom: 4,
    },
    ratingContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    rating: {
        fontSize: 12,
        marginLeft: 3,
        fontWeight: "600",
    },
    arrow: {
        padding: 6,
    },
});