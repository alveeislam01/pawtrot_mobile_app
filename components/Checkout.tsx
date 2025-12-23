import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { CartItem } from '../types';

interface CheckoutProps {
  items: CartItem[];
  total: number;
  onBack: () => void;
  onPlaceOrder: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, total, onBack, onPlaceOrder }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Checkout</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {items.map((item) => (
            <View key={item.sku} style={styles.orderItem}>
              {item.foodImage && (
                <Image
                  source={typeof item.foodImage === 'string' ? { uri: item.foodImage } : item.foodImage}
                  style={styles.orderItemImage}
                />
              )}
              <View style={styles.orderItemInfo}>
                <Text style={styles.orderItemName}>{item.name}</Text>
                <Text style={styles.orderItemPrice}>
                  ৳{item.price} x {item.quantity} = ৳{item.price * item.quantity}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>৳{total}</Text>
        </View>

        <TouchableOpacity style={styles.placeOrderButton} onPress={onPlaceOrder}>
          <Text style={styles.placeOrderText}>PLACE ORDER</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>Back to Shopping</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBEB',
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#4A2C2A',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A2C2A',
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemName: {
    fontSize: 16,
    color: '#4A2C2A',
  },
  orderItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A2C2A',
  },
  orderItemImage: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  totalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderTopWidth: 2,
    borderTopColor: '#4A2C2A',
    marginBottom: 24,
  },
  totalLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A2C2A',
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: '900',
    color: '#DC2626',
  },
  placeOrderButton: {
    backgroundColor: '#10358E',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  placeOrderText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  backButton: {
    padding: 16,
    alignItems: 'center',
  },
  backText: {
    color: '#10358E',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Checkout;
