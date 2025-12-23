import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

interface ProductListProps {
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product; onAddToCart: (p: Product) => void }> = ({ product, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants ? product.variants[0] : null);

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentWeight = selectedVariant ? selectedVariant.weight : product.weight;

  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      price: currentPrice,
      weight: currentWeight,
      sku: selectedVariant?.sku || product.sku
    };
    onAddToCart(productToAdd);
  };

  const getColor = (colorName: string) => {
    const colors: { [key: string]: string } = {
      'bg-pawtrot-yellow': '#FFFBEB',
      'bg-green-100': '#D1FAE5',
      'bg-pawtrot-blue': '#E0F2FE',
      'bg-pawtrot-pink': '#FCE7F3',
    };
    return colors[colorName] || '#FFFBEB';
  };

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <View style={[styles.cardContent, { backgroundColor: getColor(product.imageColor) }]}>
        <View style={styles.cardHeader}>
          <View style={styles.logoBadge}>
            <Ionicons name="paw" size={16} color="#4A2C2A" />
          </View>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#FCD34D" />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>

        <Text style={styles.flavorText}>{product.flavor}</Text>
        <Text style={styles.flavorLabel}>Flavour</Text>

        <View style={styles.imageContainer}>
          {product.foodImage && (
            <Image
              source={typeof product.foodImage === 'string' ? { uri: product.foodImage } : product.foodImage}
              style={styles.foodImage}
              resizeMode="cover"
            />
          )}
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>৳{currentPrice}</Text>
        </View>

        {product.variants && (
          <View style={styles.variants}>
            {product.variants.map((v) => (
              <TouchableOpacity
                key={v.weight}
                style={[
                  styles.variantButton,
                  selectedVariant?.weight === v.weight && styles.variantButtonActive
                ]}
                onPress={() => setSelectedVariant(v)}
              >
                <Text style={[
                  styles.variantText,
                  selectedVariant?.weight === v.weight && styles.variantTextActive
                ]}>
                  {v.weight}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.productDescription} numberOfLines={2}>
          {product.description}
        </Text>
      </View>
    </View>
  );
};

const ProductList: React.FC<ProductListProps> = ({ onAddToCart }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Our Menu</Text>
        <Text style={styles.title}>
          Flavors They'll <Text style={styles.titleAccent}>Love</Text>
        </Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {MOCK_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingVertical: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  label: {
    color: '#DC2626',
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#4A2C2A',
    textAlign: 'center',
  },
  titleAccent: {
    fontSize: 36,
    fontStyle: 'italic',
    color: '#F59E0B',
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  card: {
    marginRight: 16,
  },
  cardContent: {
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(74, 44, 42, 0.1)',
    padding: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  logoBadge: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 8,
    borderRadius: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4A2C2A',
  },
  flavorText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#4A2C2A',
    marginBottom: 4,
  },
  flavorLabel: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#4A2C2A',
    opacity: 0.7,
    marginBottom: 16,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 16,
    marginBottom: 12,
  },
  foodImage: {
    width: '100%',
    height: '100%',
  },
  addButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -28 }, { translateY: -28 }],
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4A2C2A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  cardFooter: {
    marginTop: 16,
    paddingHorizontal: 8,
  },
  productInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A2C2A',
    flex: 1,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: '900',
    color: '#DC2626',
  },
  variants: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  variantButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: 'white',
  },
  variantButtonActive: {
    backgroundColor: '#4A2C2A',
    borderColor: '#4A2C2A',
  },
  variantText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6b7280',
  },
  variantTextActive: {
    color: 'white',
  },
  productDescription: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 4,
  },
});

export default ProductList;
