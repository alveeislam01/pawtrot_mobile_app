import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const Hero: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.leftColumn}>
          <View style={styles.logoArea}>
            <Text style={styles.logoText}>PAWTROT</Text>
            <Text style={styles.logoSubtext}>Fetch Good Health</Text>
          </View>

          <View style={styles.headlineBlock}>
            <Text style={styles.headline}>
              Tender{'\n'}
              <Text style={styles.headlineAccent}>Chicken</Text>{'\n'}
              Delight
            </Text>
            <View style={styles.divider} />
            <Text style={styles.subheadline}>
              The purr-fect blend of nutrition and taste.{'\n'}
              <Text style={styles.highlight}>Made for Picky Kitties!</Text>
            </Text>

            <View style={styles.badgeLine}>
              <Text style={styles.badgeText}>Real Chicken as</Text>
              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>#1</Text>
              </View>
              <Text style={styles.badgeText}>Ingredient</Text>
            </View>

            <TouchableOpacity style={styles.shopButton}>
              <Text style={styles.shopButtonText}>SHOP NOW</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.rightColumn}>
          <View style={styles.imageFrame}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop' }}
              style={styles.mainImage}
              resizeMode="cover"
            />
            <View style={styles.imageBadge}>
              <Text style={styles.badgeEmoji}>🍗</Text>
              <View>
                <Text style={styles.badgeTitle}>100% Real</Text>
                <Text style={styles.badgeSubtitle}>Chicken Breast</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FEF9C3',
    paddingVertical: 32,
    minHeight: 500,
  },
  content: {
    flexDirection: width > 768 ? 'row' : 'column',
    paddingHorizontal: 16,
    gap: 24,
  },
  leftColumn: {
    flex: width > 768 ? 0.4 : 1,
    justifyContent: 'center',
  },
  logoArea: {
    marginBottom: 24,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#4A2C2A',
    letterSpacing: 2,
  },
  logoSubtext: {
    fontSize: 20,
    color: '#4A2C2A',
    fontStyle: 'italic',
    marginTop: -4,
  },
  headlineBlock: {
    marginBottom: 24,
  },
  headline: {
    fontSize: 42,
    fontWeight: '900',
    color: '#4A2C2A',
    lineHeight: 48,
  },
  headlineAccent: {
    fontSize: 56,
    color: '#DC2626',
    fontStyle: 'italic',
  },
  divider: {
    width: 96,
    height: 4,
    backgroundColor: '#4A2C2A',
    marginVertical: 16,
  },
  subheadline: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A2C2A',
    marginBottom: 24,
    lineHeight: 24,
  },
  highlight: {
    backgroundColor: '#FCD34D',
  },
  badgeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  badgeText: {
    fontSize: 20,
    fontStyle: 'italic',
    color: '#4A2C2A',
  },
  numberBadge: {
    width: 48,
    height: 48,
    backgroundColor: '#FCD34D',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#4A2C2A',
  },
  shopButton: {
    backgroundColor: '#4A2C2A',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  shopButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  rightColumn: {
    flex: width > 768 ? 0.6 : 1,
    height: 400,
  },
  imageFrame: {
    flex: 1,
    borderWidth: 4,
    borderColor: '#60A5FA',
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#059669',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  imageBadge: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    maxWidth: 200,
  },
  badgeEmoji: {
    fontSize: 32,
  },
  badgeTitle: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#4A2C2A',
  },
  badgeSubtitle: {
    fontSize: 10,
    color: '#6b7280',
  },
});

export default Hero;
