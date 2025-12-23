import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Product } from '../types';

interface PrescriptionDietProps {
  onAddToCart: (product: Product) => void;
}

const PrescriptionDiet: React.FC<PrescriptionDietProps> = ({ onAddToCart }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Prescription Diet</Text>
        <Text style={styles.text}>
          Specialized nutrition for cats with specific health needs.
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
  content: {
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#4A2C2A',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    color: '#4A2C2A',
    lineHeight: 24,
  },
});

export default PrescriptionDiet;
