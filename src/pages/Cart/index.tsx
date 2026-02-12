import React, { useRef } from "react";
import { Animated, Easing } from "react-native";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "../../context/CartContext";
import CartItemRow from '../../components/CartIntemRow/CartItemRow'
import { Platform } from "react-native";

export default function Cart() {
    const { cart, increaseQty, decreaseQty, clearCart } = useCart();
    const plusScale = useRef(new Animated.Value(1)).current;
    const minusScale = useRef(new Animated.Value(1)).current;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    const isWeb = Platform.OS === "web";

    return (
        <SafeAreaView style={[styles.container, isWeb && { width: 600}] }>
            {cart.length === 0 ? (
                <Text style={styles.empty}>Seu carrinho está vazio</Text>
            ) : (
                <>
                    <FlatList
                        data={cart}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => <CartItemRow item={item} />}
                    />

                    <View style={styles.footer}>
                        <Text style={styles.total}>
                            Total: R$ {total.toFixed(2)}
                        </Text>

                        <TouchableOpacity
                            style={styles.clearButton}
                            onPress={clearCart}
                        >
                            <Text style={styles.clearText}>Limpar carrinho</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignSelf: "center",
        flex: 1,    
        paddingTop:16,
        marginTop: 0,
        paddingLeft: 16,
        paddingRight: 16,
        backgroundColor: "#62a8b1",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 16,
    },
    empty: {
        textAlign: "center",
        marginTop: 40,
        color: "#ffffff",
        fontSize: 18,
    },
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#FFF",
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: "bold",
    },
    price: {
        color: "#555",
        marginTop: 4,
    },
    actions: {
        flexDirection: "row",
        alignItems: "center",
    },
    qty: {
        marginHorizontal: 12,
        fontSize: 16,
    },
    footer: {
        marginTop: 16,
        borderTopWidth: 1,
        borderColor: "#EEE",
        paddingTop: 16,
    },
    total: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
        color: "#ffffff",
    },
    clearButton: {
        backgroundColor: "#fd943e",
        padding: 12,
        marginBottom:10,
        borderRadius: 6,
        alignItems: "center",
    },
    clearText: {
        color: "#FFF",
        fontWeight: "bold",
    },
    unitPrice: {
        fontSize: 13,
        color: "#666",
        marginTop: 4,
    },

    subtotal: {
        fontSize: 14,
        fontWeight: "bold",
        marginTop: 4,
    },
    plusButton: {
        backgroundColor: "#2ecc71",
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: "center",
        justifyContent: "center",
    },

    minusButton: {
        backgroundColor: "#e74c3c",
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: "center",
        justifyContent: "center",
    },
});
