import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BENEFITS = [
  { title: 'Healthy Digestion', icon: 'checkmark-circle' },
  { title: 'Shiny Coat', icon: 'sparkles' },
  { title: 'Strong Muscles', icon: 'fitness' },
  { title: 'Immune Support', icon: 'shield' },
];

const Benefits: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.label}>Benefits</Text>
        <Text style={styles.title}>Why Choose Pawtrot?</Text>
        
        <View style={styles.grid}>
          {BENEFITS.map((benefit, index) => (
            <View key={index} style={styles.benefitCard}>
              <View style={styles.iconContainer}>
                <Ionicons name={benefit.icon as any} size={32} color="#10358E" />
              </View>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingVertical: 48,
  },
  content: {
    paddingHorizontal: 16,
    alignItems: 'center',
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
    marginBottom: 32,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  benefitCard: {
    width: '45%',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    marginBottom: 16,
  },
  iconContainer: {
    marginBottom: 12,
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4A2C2A',
    textAlign: 'center',
  },
});

export default Benefits;
