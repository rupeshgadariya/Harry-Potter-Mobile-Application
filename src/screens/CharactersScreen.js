import { useEffect, useState, useContext } from "react";
import { View, FlatList, Text, TextInput, ActivityIndicator, RefreshControl, SafeAreaView, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemeContext } from "../context/ThemeContext";
import { fetchCharacters } from "../api/api";

export default function CharactersScreen({ navigation }) {
    const { theme } = useContext(ThemeContext);
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadCharacters = async () => {
        try {
            setLoading(true);
            const characters = await fetchCharacters();
            setData(characters);
        } catch (err) {
            console.log("Error loading characters:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCharacters();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadCharacters();
        setRefreshing(false);
    };

    const filteredData = data.filter((c) =>
        c.attributes.name.toLowerCase().includes(search.toLowerCase())
    );

    const renderCharacterCard = ({ item }) => (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('Details', { item })}
            style={{
                backgroundColor: theme.colors.card,
                borderRadius: 12,
                overflow: "hidden",
                marginHorizontal: 12,
                marginBottom: 12,
                elevation: 3,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 4,
            }}
        >
            <View style={{ flexDirection: "row" }}>
                {/* Character Image */}
                <Image
                    source={{ uri: item.attributes.image }}
                    style={{
                        width: 100,
                        height: 140,
                        backgroundColor: theme.colors.background,
                    }}
                />
                {/* Character Info */}
                <View style={{ flex: 1, padding: 12, justifyContent: "space-between" }}>
                    <View>
                        <Text
                            style={{
                                color: theme.colors.primary,
                                fontSize: 16,
                                fontWeight: "bold",
                                marginBottom: 6,
                            }}
                            numberOfLines={2}
                        >
                            {item.attributes.name}
                        </Text>
                        <Text
                            style={{
                                color: theme.colors.textSecondary,
                                fontSize: 13,
                                marginBottom: 4,
                            }}
                            numberOfLines={2}
                        >
                            {item.attributes.house}
                        </Text>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <MaterialIcons name="wand-magic-beam" size={14} color={theme.colors.primary} />
                            <Text
                                style={{
                                    color: theme.colors.textSecondary,
                                    fontSize: 12,
                                    marginLeft: 4,
                                }}
                            >
                                Wizard
                            </Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Text style={{ color: theme.colors.textSecondary, fontSize: 12 }}>
                            Tap to view details
                        </Text>
                        <MaterialIcons name="arrow-forward" size={16} color={theme.colors.primary} />
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            {/* Header */}
            <View
                style={{
                    marginTop: 35,
                    paddingHorizontal: 15,
                    paddingVertical: 12,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottomWidth: 1,
                    borderBottomColor: theme.colors.card,
                }}
            >
                <TouchableOpacity
                    onPress={() => navigation.openDrawer()}
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        backgroundColor: theme.colors.card,
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <MaterialIcons name="menu" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <Text
                    style={{
                        color: theme.colors.primary,
                        fontSize: 20,
                        fontWeight: "bold",
                    }}
                >
                    👥 Characters
                </Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Search Bar */}
            <TextInput
                placeholder="🔍 Search characters..."
                placeholderTextColor={theme.colors.secondary}
                style={{
                    backgroundColor: theme.colors.card,
                    marginHorizontal: 12,
                    marginTop: 12,
                    marginBottom: 10,
                    paddingHorizontal: 15,
                    paddingVertical: 10,
                    borderRadius: 12,
                    color: theme.colors.text,
                    fontSize: 14,
                    borderWidth: 1.5,
                    borderColor: theme.colors.primary,
                }}
                onChangeText={setSearch}
            />

            {/* Characters List */}
            {loading && filteredData.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                    <Text style={{ color: theme.colors.textSecondary, marginTop: 10, fontSize: 14 }}>
                        Loading characters...
                    </Text>
                </View>
            ) : filteredData.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <MaterialIcons name="people" size={60} color={theme.colors.card} />
                    <Text style={{ color: theme.colors.primary, fontSize: 16, marginTop: 10 }}>
                        {search ? "No characters found 🔍" : "No characters available"}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredData}
                    renderItem={renderCharacterCard}
                    keyExtractor={(item) => item.id}
                    scrollEventThrottle={16}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            colors={[theme.colors.primary]}
                            tintColor={theme.colors.primary}
                        />
                    }
                    ListFooterComponent={
                        loading && data.length > 0 ? (
                            <ActivityIndicator
                                size="large"
                                color={theme.colors.primary}
                                style={{ marginVertical: 15 }}
                            />
                        ) : null
                    }
                />
            )}
        </SafeAreaView>
    );
}