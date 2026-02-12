import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Product } from "../../models/Product";
import { useCart } from "../../context/CartContext";

interface Props {
  item: Product;
}

export default function ProductItem({ item }: Props) {
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
      </View>

      <TouchableOpacity
        style={styles.styleButton}
        onPress={() => addToCart(item)}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginBottom: 8,
    backgroundColor: "#fcfdfd",
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  price: {
    color: "#555",
    marginTop: 4,
  },
  styleButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#09914dda",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom:8
  },
});
