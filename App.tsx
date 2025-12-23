import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Donation from './components/Donation';
import Contact from './components/Contact';
import Blogs from './components/Blogs';
import StoreLocator from './components/StoreLocator';
import PrescriptionDiet from './components/PrescriptionDiet';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AiAssistant from './components/AiAssistant';
import { CartItem, Product } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('HOME');

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.sku === product.sku);
      if (existing) {
        return prev.map(item => 
          item.sku === product.sku ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (sku: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.sku === sku) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (sku: string) => {
    setCartItems(prev => prev.filter(item => item.sku !== sku));
  };
  
  const clearCart = () => {
    setCartItems([]);
    setCurrentPage('HOME');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const onNavigate = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Navbar 
          cartCount={cartCount} 
          onCartClick={() => setIsCartOpen(true)} 
          onNavigate={onNavigate}
          currentPage={currentPage}
        />
        
        <View style={styles.content}>
          {currentPage === 'HOME' && <Home onAddToCart={addToCart} />}
          {currentPage === 'ABOUT US' && <About />}
          {currentPage === 'FOR CATS' && <Home onAddToCart={addToCart} />}
          {currentPage === 'PRESCRIPTION DIET' && <PrescriptionDiet onAddToCart={addToCart} />}
          {currentPage === 'BLOGS' && <Blogs />}
          {currentPage === 'STORE LOCATOR' && <StoreLocator />}
          {currentPage === 'DONATION' && <Donation />}
          {currentPage === 'CONTACT US' && <Contact />}
          {currentPage === 'CHECKOUT' && (
            <Checkout 
              items={cartItems} 
              total={cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)} 
              onBack={() => onNavigate('HOME')} 
              onPlaceOrder={clearCart} 
            />
          )}
        </View>

        <Cart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          items={cartItems} 
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
          onCheckout={() => {
            setIsCartOpen(false);
            onNavigate('CHECKOUT');
          }}
        />
        
        <AiAssistant />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBEB',
  },
  content: {
    flex: 1,
  },
});

export default App;
