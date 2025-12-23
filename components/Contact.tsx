import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Contact: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Contact Us</Text>
        <View style={styles.info}>
          <Ionicons name="call" size={20} color="#10358E" />
          <Text style={styles.text}>+880 1712-345678</Text>
        </View>
        <View style={styles.info}>
          <Ionicons name="mail" size={20} color="#10358E" />
          <Text style={styles.text}>contact@pawtrot.com</Text>
        </View>
        <View style={styles.info}>
          <Ionicons name="location" size={20} color="#10358E" />
          <Text style={styles.text}>123 Purrfect Lane, Dhaka, Bangladesh</Text>
        </View>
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
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    color: '#4A2C2A',
  },
});

export default Contact;
