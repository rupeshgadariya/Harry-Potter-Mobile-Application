import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function DetailsScreen({ route, navigation }) {
    const { theme } = useContext(ThemeContext);
    const { item } = route.params;
    const [isFavorite, setIsFavorite] = useState(false);

    const attrs = item.attributes;
    const title = attrs.title || attrs.name;
    const cover = attrs.cover || attrs.image || attrs.poster;
    const summary = attrs.summary || attrs.description || "No description available";

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            {/* Header with Back Button */}
            <View
                style={{
                    marginTop: 35,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingHorizontal: 15,
                    paddingVertical: 12,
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
                    onPress={() => navigation.goBack()}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        backgroundColor: theme.colors.background,
                        justifyContent: "center",
                        alignItems: "center",
                        elevation: 1,
                    }}
                >
                    <MaterialIcons name="arrow-back" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <Text
                    style={{
                        color: theme.colors.primary,
                        fontSize: 19,
                        fontWeight: "800",
                        flex: 1,
                        marginLeft: 12,
                        letterSpacing: 0.3,
                    }}
                    numberOfLines={1}
                >
                    Details
                </Text>
                <TouchableOpacity
                    onPress={() => setIsFavorite(!isFavorite)}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        backgroundColor: isFavorite ? "#FF6B6B" : theme.colors.primary,
                        justifyContent: "center",
                        alignItems: "center",
                        elevation: 2,
                    }}
                >
                    <MaterialIcons
                        name={isFavorite ? "favorite" : "favorite-border"}
                        size={22}
                        color="#fff"
                    />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.container(theme)} showsVerticalScrollIndicator={false}>
                {/* Image Banner */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: cover }}
                        style={styles.image}
                        onError={(error) => console.log("Image loading error:", error)}
                    />
                    <View style={styles.imageShadow} />
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {/* Title */}
                    <Text style={[styles.title, { color: theme.colors.primary }]}>
                        {title}
                    </Text>

                    {/* Rating */}
                    <View style={styles.ratingRow}>
                        <MaterialIcons name="star" size={18} color={theme.colors.primary} />
                        <Text style={[styles.ratingText, { color: theme.colors.primary }]}>
                            ★ 4.5/5
                        </Text>
                        <Text style={[styles.reviewCount, { color: theme.colors.textSecondary }]}>
                            (1200+ reviews)
                        </Text>
                    </View>

                    {/* Info Cards */}
                    <View style={styles.infoGrid}>
                        {attrs.author && (
                            <View
                                style={[
                                    styles.infoCard,
                                    { backgroundColor: theme.colors.card, borderLeftColor: theme.colors.primary },
                                ]}
                            >
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    Author
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.primary }]}>
                                    {attrs.author}
                                </Text>
                            </View>
                        )}
                        {attrs.director && (
                            <View
                                style={[
                                    styles.infoCard,
                                    { backgroundColor: theme.colors.card, borderLeftColor: theme.colors.primary },
                                ]}
                            >
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    Director
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.primary }]}>
                                    {attrs.director}
                                </Text>
                            </View>
                        )}
                        {attrs.house && (
                            <View
                                style={[
                                    styles.infoCard,
                                    { backgroundColor: theme.colors.card, borderLeftColor: theme.colors.primary },
                                ]}
                            >
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    House
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.primary }]}>
                                    {attrs.house}
                                </Text>
                            </View>
                        )}
                        {attrs.releaseDate && (
                            <View
                                style={[
                                    styles.infoCard,
                                    { backgroundColor: theme.colors.card, borderLeftColor: theme.colors.primary },
                                ]}
                            >
                                <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                    Released
                                </Text>
                                <Text style={[styles.infoValue, { color: theme.colors.primary }]}>
                                    {attrs.releaseDate}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Description Section */}
                    <View style={styles.descriptionSection}>
                        <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>
                            📖 Description
                        </Text>
                        <Text style={[styles.description, { color: theme.colors.text }]}>
                            {summary}
                        </Text>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actionButtons}>
                        <TouchableOpacity
                            style={[styles.btn, { backgroundColor: theme.colors.primary }]}
                            activeOpacity={0.7}
                        >
                            <MaterialIcons name="share" size={20} color="#fff" />
                            <Text style={styles.btnText}>Share</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.btn, { backgroundColor: theme.colors.primary }]}
                            activeOpacity={0.7}
                        >
                            <MaterialIcons name="bookmark" size={20} color="#fff" />
                            <Text style={styles.btnText}>Save</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Extra Info */}
                    {(attrs.pages || attrs.species) && (
                        <View
                            style={[
                                styles.extraInfo,
                                { backgroundColor: theme.colors.card, borderLeftColor: theme.colors.primary },
                            ]}
                        >
                            {attrs.pages && (
                                <Text style={[styles.extraText, { color: theme.colors.text }]}>
                                    📄 Pages: {attrs.pages}
                                </Text>
                            )}
                            {attrs.species && (
                                <Text style={[styles.extraText, { color: theme.colors.text }]}>
                                    🧬 Species: {attrs.species}
                                </Text>
                            )}
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: (theme) => ({
        flex: 1,
        backgroundColor: theme.colors.background,
    }),
    imageContainer: {
        position: "relative",
        width: "100%",
        height: 320,
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    image: {
        width: "100%",
        height: "100%",
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    imageShadow: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 50,
        backgroundColor: "rgba(0,0,0,0.08)",
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    content: {
        padding: 18,
    },
    title: {
        fontSize: 26,
        fontWeight: "900",
        marginBottom: 12,
        letterSpacing: 0.3,
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 18,
    },
    ratingText: {
        fontSize: 16,
        fontWeight: "bold",
        marginLeft: 6,
    },
    reviewCount: {
        fontSize: 13,
        marginLeft: 8,
    },
    infoGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: 20,
        gap: 10,
    },
    infoCard: {
        padding: 12,
        borderRadius: 10,
        borderLeftWidth: 4,
        flex: 1,
        minWidth: "45%",
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
    },
    infoLabel: {
        fontSize: 12,
        marginBottom: 4,
        fontWeight: "500",
    },
    infoValue: {
        fontSize: 14,
        fontWeight: "700",
    },
    descriptionSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "800",
        marginBottom: 10,
        letterSpacing: 0.3,
    },
    description: {
        fontSize: 14,
        lineHeight: 22,
    },
    actionButtons: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 20,
    },
    btn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    btnText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 15,
    },
    extraInfo: {
        padding: 14,
        borderRadius: 10,
        borderLeftWidth: 4,
        marginBottom: 20,
        elevation: 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
    },
    extraText: {
        fontSize: 14,
        marginVertical: 4,
        fontWeight: "500",
    },
});