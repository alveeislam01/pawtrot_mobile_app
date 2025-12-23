import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const StoreLocator: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Store Locator</Text>
        <Text style={styles.text}>Find a Pawtrot store near you.</Text>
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

export default StoreLocator;
