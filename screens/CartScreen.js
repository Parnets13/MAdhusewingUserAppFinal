import React, { useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useCart } from "../context/CartContext"; 
import { useCheckout } from "../context/CheckoutContext"; 

const CartPage = () => {
  const navigation = useNavigation();
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const { setCheckout } = useCheckout(); // Use Checkout Context
  const fadeAnim = useRef(new Animated.Value(0)).current; // For empty cart animation

  // Handle Place Order for all items in the cart
  const handlePlaceOrder = () => {
    setCheckout(cart); // Save all cart items to CheckoutContext
    navigation.navigate("CheckoutScreen"); // Navigate to CheckoutPage
  };

  // Animate the "Continue Shopping" button
  React.useEffect(() => {
    if (cart.length === 0) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();
    }
  }, [cart]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>

      {cart.length === 0 ? (
        <View style={styles.emptyCartContainer}>
          <Text style={styles.emptyCartText}>Your cart is empty! 🛒</Text>
          <Animated.View style={{ opacity: fadeAnim }}>
            <TouchableOpacity
              style={styles.continueShoppingButton}
              onPress={() => navigation.navigate("HomeScreen")}
            >
              <Text style={styles.continueShoppingText}>Continue Shopping</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.cartContent}>
          {cart.map((item) => (
            <View style={styles.cartItem} key={item._id}>
              {/* ✅ Fix: Check if item.images exists before accessing item.images[0] */}
              <Image
                source={{
                  uri:
                    item.images && item.images.length > 0
                      ? `https://madhusewingmachines.com/uploads/${typeof item.images[0] === "object" ? item.images[0].url : item.images[0]
                      }`
                      : "https://via.placeholder.com/80",
                }}
                style={styles.itemImage}
                onError={(e) => {
                  e.nativeEvent.target.src = "https://via.placeholder.com/80";
                }}
              />


              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>
                  ₹{typeof item.price === "number" ? (item.price * item.quantity).toLocaleString() : "N/A"}
                </Text>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity style={styles.quantityButton} onPress={() => decreaseQuantity(item._id)}>
                    <Text style={styles.quantityText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityValue}>{item.quantity}</Text>
                  <TouchableOpacity style={styles.quantityButton} onPress={() => increaseQuantity(item._id)}>
                    <Text style={styles.quantityText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <TouchableOpacity style={styles.removeButton} onPress={() => removeFromCart(item._id)}>
                <MaterialIcons name="delete" size={24} color="#23a2d7" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {cart.length > 0 && (
        <TouchableOpacity style={styles.checkoutButton} onPress={handlePlaceOrder}>
          <Text style={styles.checkoutButtonText}>Place Order</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#23a2d7",
    marginBottom: 10,
    textAlign: "center",
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyCartText: {
    fontSize: 18,
    textAlign: "center",
    color: "#777",
    marginBottom: 20,
  },
  continueShoppingButton: {
    backgroundColor: "#23a2d7",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  continueShoppingText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cartItem: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#23a2d7",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  quantityButton: {
    backgroundColor: "#23a2d7",
    borderRadius: 5,
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  quantityValue: {
    fontSize: 16,
    marginHorizontal: 10,
    fontWeight: "bold",
    color: "#333",
  },
  removeButton: {
    padding: 8,
  },
  checkoutButton: {
    backgroundColor: "#23a2d7",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  checkoutButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default CartPage;