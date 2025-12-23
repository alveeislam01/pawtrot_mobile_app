import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick, onNavigate, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const insets = useSafeAreaInsets();

  const menuItems = [
    { label: 'ABOUT US' },
    { label: 'FOR CATS' },
    { label: 'PRESCRIPTION DIET' },
    { label: 'BLOGS' },
    { label: 'STORE LOCATOR' },
    { label: 'DONATION', highlight: true },
    { label: 'CONTACT US' },
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <View style={[styles.navbar, { paddingTop: insets.top }]}>
        {/* Top utility bar - RED */}
        <View style={styles.topBar}>
          <View style={styles.topBarContent}>
            <View style={styles.topBarLeft}>
              <Ionicons name="call" size={12} color="white" />
              <Text style={styles.topBarText}> +880 1712-345678</Text>
            </View>
            <Text style={styles.topBarText} numberOfLines={1}>
              FREE SHIPPING ON ORDERS OVER ৳1500
            </Text>
          </View>
        </View>

        {/* Main Navbar - NAVY BLUE */}
        <View style={styles.mainNav}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => setIsMobileMenuOpen(true)}
          >
            <Ionicons name="menu" size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.logoContainer}
            onPress={() => handleNavClick('HOME')}
          >
            <View style={styles.logoIcon}>
              <Ionicons name="paw" size={20} color="#10358E" />
            </View>
            <View>
              <Text style={styles.logoText}>PAWTROT</Text>
              <Text style={styles.logoSubtext}>Fetch Good Health</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.iconsContainer}>
            <TouchableOpacity>
              <Ionicons name="search" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onCartClick} style={styles.cartButton}>
              <Ionicons name="cart" size={24} color="white" />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Mobile Drawer Menu */}
      <Modal
        visible={isMobileMenuOpen}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsMobileMenuOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setIsMobileMenuOpen(false)}
          />
          <View style={styles.drawer}>
            <View style={styles.drawerHeader}>
              <View style={styles.drawerLogo}>
                <View style={styles.drawerLogoIcon}>
                  <Ionicons name="paw" size={20} color="#DC2626" />
                </View>
                <Text style={styles.drawerLogoText}>PAWTROT</Text>
              </View>
              <TouchableOpacity onPress={() => setIsMobileMenuOpen(false)}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.drawerContent}>
              {menuItems.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.drawerItem,
                    currentPage === item.label && styles.drawerItemActive
                  ]}
                  onPress={() => handleNavClick(item.label)}
                >
                  <Text style={styles.drawerItemText}>{item.label}</Text>
                  {item.highlight && (
                    <View style={styles.highlightBar} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.drawerFooter}>
              <Text style={styles.drawerFooterText}>Only Real Chicken. No By-Products</Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: '#10358E',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  topBar: {
    backgroundColor: '#DC2626',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  topBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBarText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    flex: 1,
  },
  mainNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuButton: {
    padding: 4,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'center',
  },
  logoIcon: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 6,
  },
  logoText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
  },
  logoSubtext: {
    color: 'white',
    fontSize: 12,
    fontStyle: 'italic',
  },
  iconsContainer: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  cartButton: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    flexDirection: 'row',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  drawer: {
    width: 280,
    backgroundColor: '#10358E',
    height: '100%',
  },
  drawerHeader: {
    backgroundColor: '#DC2626',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  drawerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  drawerLogoIcon: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 4,
  },
  drawerLogoText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  drawerContent: {
    flex: 1,
  },
  drawerItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    position: 'relative',
  },
  drawerItemActive: {
    backgroundColor: '#1e3a8a',
  },
  drawerItemText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  highlightBar: {
    position: 'absolute',
    bottom: 12,
    left: 20,
    width: 96,
    height: 6,
    backgroundColor: '#10b981',
    borderRadius: 3,
  },
  drawerFooter: {
    backgroundColor: '#DC2626',
    padding: 16,
    alignItems: 'center',
  },
  drawerFooterText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default Navbar;
