import { useEffect, useState, useContext } from "react";
import { View, FlatList, ActivityIndicator, TextInput, RefreshControl, Text, SafeAreaView, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemeContext } from "../context/ThemeContext";
import { fetchBooks } from "../api/api";

export default function BooksScreen({ navigation }) {
    const { theme, dark } = useContext(ThemeContext);
    const [books, setBooks] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const [error, setError] = useState(null);

    useEffect(() => {
        loadBooks();
    }, []);

    useEffect(() => {
        if (page > 1) {
            loadMoreBooks();
        }
    }, [page]);

    const loadBooks = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchBooks(1);
            setBooks(data);
            setPage(1);
        } catch (err) {
            setError("Failed to load books. Try again!");
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const loadMoreBooks = async () => {
        try {
            const data = await fetchBooks(page);
            setBooks([...books, ...data]);
        } catch (err) {
            console.log(err);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadBooks();
        setRefreshing(false);
    };

    const filteredBooks = books.filter((b) =>
        b.attributes.title.toLowerCase().includes(search.toLowerCase())
    );

    const renderBookCard = ({ item }) => (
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
                {/* Book Cover */}
                <Image
                    source={{ uri: item.attributes.cover }}
                    style={{
                        width: 100,
                        height: 140,
                        backgroundColor: theme.colors.background,
                    }}
                />
                {/* Book Info */}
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
                            {item.attributes.title}
                        </Text>
                        <Text
                            style={{
                                color: theme.colors.textSecondary,
                                fontSize: 13,
                                marginBottom: 4,
                            }}
                        >
                            By {item.attributes.author}
                        </Text>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <MaterialIcons name="star" size={14} color={theme.colors.primary} />
                            <Text
                                style={{
                                    color: theme.colors.primary,
                                    fontSize: 12,
                                    marginLeft: 4,
                                }}
                            >
                                4.5/5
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
                    📚 Books
                </Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Search Bar */}
            <TextInput
                placeholder="🔍 Search books..."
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

            {/* Error Message */}
            {error && (
                <View style={{ backgroundColor: "#FF6B6B", padding: 10, marginHorizontal: 12, marginBottom: 10, borderRadius: 8 }}>
                    <Text style={{ color: "white", textAlign: "center", fontSize: 13 }}>⚠️ {error}</Text>
                </View>
            )}

            {/* Books List */}
            {loading && filteredBooks.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                    <Text style={{ color: theme.colors.textSecondary, marginTop: 10, fontSize: 14 }}>
                        Loading books...
                    </Text>
                </View>
            ) : filteredBooks.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <MaterialIcons name="library-books" size={60} color={theme.colors.card} />
                    <Text style={{ color: theme.colors.primary, fontSize: 16, marginTop: 10 }}>
                        {search ? "No books found 🔍" : "No books available"}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={filteredBooks}
                    renderItem={renderBookCard}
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
                    onEndReached={() => setPage(page + 1)}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={
                        loading && books.length > 0 ? (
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