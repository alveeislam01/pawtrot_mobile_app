import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const About: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>About Us</Text>
        <Text style={styles.text}>
          Pawtrot is dedicated to providing premium nutrition for your feline friends.
          We believe every cat deserves the best quality food made with real ingredients.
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

export default About;
