import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { Product } from "../../models/Product";
import { listProducts } from "../../mocks/products";
import ProductItem from "../../components/Product";
import { useCart } from "../../context/CartContext";
import { LinearGradient } from 'expo-linear-gradient';


export default function Home() {
    const navigation = useNavigation<any>();
    const { cart } = useCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const [products] = useState<Product[]>(listProducts);
    const isWeb = Platform.OS === "web";

    return (
        <View style={styles.safeAreaWrapper}>

            <SafeAreaView style={[styles.container, isWeb && { width: 600 }]}>



                <View style={styles.cartContent}>
                    <Text style={styles.title}>Lista de produtos</Text>

                    <TouchableOpacity
                        style={styles.cartButton}
                        onPress={() => navigation.navigate("Cart")}
                    >
                        {cart.length > 0 && (
                            <View style={styles.dot}>
                                <Text style={styles.dotText}>{totalItems}</Text>
                            </View>
                        )}

                        <Feather name="shopping-cart" size={30} color="#f8f5f5" />
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ProductItem item={item} />
                    )}
                />
                {/* conteúdo */}
            
        </SafeAreaView>
        </View >

    );
}



const styles = StyleSheet.create({
    safeAreaWrapper: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#bdbdbd",
    },
    container: {
        flex: 1,
        borderTopRightRadius:16,
        borderTopLeftRadius:16,
        marginTop: 0,
        paddingTop:16,
        paddingLeft:16,
        paddingRight:16,
        backgroundColor: "#13899efb",
        width: "100%",
    },
    gradient: {
        flex: 1,
        paddingHorizontal: 14,
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
    },
    cartContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: 'white'
    },
    cartButton: {
        position: "relative",
    },
    dot: {
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "red",
        width: 20,
        height: 20,
        borderRadius: 10,
        position: "absolute",
        zIndex: 99,
        bottom: -2,
        left: -4,
    },
    dotText: {
        fontSize: 12,
        color: "#FFF",
    },
});
