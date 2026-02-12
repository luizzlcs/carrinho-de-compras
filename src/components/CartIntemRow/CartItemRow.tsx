import React, { useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from "react-native";
import { Feather } from "@expo/vector-icons";
import { CartItem, useCart } from "../../context/CartContext";

interface Props {
    item: CartItem;
}

export default function CartItemRow({ item }: Props) {
    const { increaseQty, decreaseQty } = useCart();

    const plusScale = useRef(new Animated.Value(1)).current;
    const minusScale = useRef(new Animated.Value(1)).current;

    function animatePlus() {
        Animated.sequence([
            Animated.timing(plusScale, {
                toValue: 1.4,
                duration: 120,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }),
            Animated.spring(plusScale, {
                toValue: 1,
                friction: 3,
                useNativeDriver: true,
            }),
        ]).start();

        increaseQty(item.id);
    }

    function animateMinus() {
        Animated.sequence([
            Animated.timing(minusScale, {
                toValue: 0.7,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(minusScale, {
                toValue: 1,
                duration: 120,
                useNativeDriver: true,
            }),
        ]).start();

        decreaseQty(item.id);
    }

    const subtotal = item.price * item.qty;

    return (
        <View style={styles.item}>
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text>Unitário: R$ {item.price.toFixed(2)}</Text>
                <Text style={styles.subtotal}>
                    Subtotal: R$ {subtotal.toFixed(2)}
                </Text>
            </View>

            <View style={styles.actions}>
                <Animated.View style={{ transform: [{ scale: minusScale }] }}>
                    <TouchableOpacity style={styles.minusButton} onPress={animateMinus}>
                        <Feather name="minus" size={18} color="#fff" />
                    </TouchableOpacity>
                </Animated.View>

                <Text style={styles.qty}>{item.qty}</Text>

                <Animated.View style={{ transform: [{ scale: plusScale }] }}>
                    <TouchableOpacity style={styles.plusButton} onPress={animatePlus}>
                        <Feather name="plus" size={18} color="#fff" />
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 12,
        backgroundColor: "#FFF",
        marginBottom: 8,
        borderRadius: 8,
    },
    info: {
        flex: 1,
    },
    name: {
        fontWeight: "bold",
    },
    subtotal: {
        marginTop: 4,
        fontWeight: "600",
    },
    actions: {
        flexDirection: "row",
        alignItems: "center",
    },
    qty: {
        marginHorizontal: 10,
        fontSize: 16,
        fontWeight: "bold",
    },
    plusButton: {
        backgroundColor: "green",
        padding: 8,
        borderRadius: 20,
    },
    minusButton: {
        backgroundColor: "red",
        padding: 8,
        borderRadius: 20,
    },
});
