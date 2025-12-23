import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Hero from './Hero';
import Benefits from './Benefits';
import ProductList from './ProductList';
import { Product } from '../types';

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  return (
    <ScrollView style={styles.container}>
      <Hero />
      <Benefits />
      <ProductList onAddToCart={onAddToCart} />
      
      {/* Newsletter Section */}
      <View style={styles.newsletter}>
        <Text style={styles.newsletterLabel}>Stay Connected</Text>
        <Text style={styles.newsletterTitle}>Join the Pawtrot Pack!</Text>
        <Text style={styles.newsletterText}>
          Subscribe for exclusive treats, health tips, and adorable cat content.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBEB',
  },
  newsletter: {
    backgroundColor: 'white',
    padding: 32,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  newsletterLabel: {
    color: '#10358E',
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 12,
    marginBottom: 8,
  },
  newsletterTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#4A2C2A',
    marginBottom: 16,
    textAlign: 'center',
  },
  newsletterText: {
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
});

export default Home;
