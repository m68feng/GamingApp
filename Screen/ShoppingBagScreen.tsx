import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Swipeable } from 'react-native-gesture-handler';
import { getProductByColorId } from '../database';
import { imageMap } from '../imageMap';
import {
  getCartByUserApi,
  updateCartQuantityApi,
  deleteCartItemApi,
} from '../cloudApi';

const BLUE = '#272c78';
const ORANGE = '#c94b4c';
const GREY = '#BDBDBD';
const BG = '#F6F7FB';
const CARD_BG = '#FFFFFF';
const BORDER = '#E8EBF3';
const TEXT_GREY = '#8A8FA3';
const DARK = '#1E1E1E';

const SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const ShoppingBagScreen = ({ navigation, route, signedInUser }: any) => {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarType, setSnackbarType] = useState<'info' | 'error' | 'success'>('info');
  const [snackbarOpacity] = useState(new Animated.Value(0));

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadCart();
    });

    return unsubscribe;
  }, [navigation, signedInUser]);

  const showAppMessage = (
    message: string,
    type: 'info' | 'error' | 'success' = 'info',
  ) => {
    setSnackbarMessage(message);
    setSnackbarType(type);
    setShowSnackbar(true);

    Animated.timing(snackbarOpacity, {
      toValue: 1,
      duration: 180,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      Animated.timing(snackbarOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }).start(() => {
        setShowSnackbar(false);
      });
    }, 2000);
  };

  const loadCart = async () => {
    if (!signedInUser) {
      setCartItems([]);
      return;
    }

    try {
      const cart = await getCartByUserApi(signedInUser.user_id);

      const fullCart = await Promise.all(
        cart.map(async (item: any) => {
          const productInfo = await getProductByColorId(item.product_color_id);

          return {
            ...item,
            ...productInfo,
            quantity: item.quantity,
          };
        }),
      );

      setCartItems(fullCart);
    } catch (error) {
      console.log('Load cart error:', error);
      showAppMessage('Failed to load shopping bag.', 'error');
    }
  };

  const toggleSelectItem = (cartId: string) => {
    setSelectedItems(prev =>
      prev.includes(cartId)
        ? prev.filter(id => id !== cartId)
        : [...prev, cartId],
    );
  };

  const increaseQuantity = async (cartId: string) => {
    const item = cartItems.find(item => String(item.cart_id) === cartId);
    if (!item) return;

    const newQuantity = Number(item.quantity || 1) + 1;

    try {
      await updateCartQuantityApi(Number(cartId), newQuantity);
      await loadCart();
    } catch (error) {
      console.log('Increase quantity error:', error);
      showAppMessage('Failed to update quantity.', 'error');
    }
  };

  const decreaseQuantity = async (cartId: string) => {
    const item = cartItems.find(item => String(item.cart_id) === cartId);
    if (!item) return;

    const currentQuantity = Number(item.quantity || 1);

    try {
      if (currentQuantity === 1) {
        await deleteCartItemApi(Number(cartId));
        setSelectedItems(prev => prev.filter(id => id !== cartId));
        await loadCart();
        showAppMessage('Item removed from bag.', 'success');
        return;
      }

      const newQuantity = currentQuantity - 1;
      await updateCartQuantityApi(Number(cartId), newQuantity);
      await loadCart();
    } catch (error) {
      console.log('Decrease quantity error:', error);
      showAppMessage('Failed to update cart.', 'error');
    }
  };

  const deleteCartItem = async (cartId: string) => {
    try {
      await deleteCartItemApi(Number(cartId));
      setSelectedItems(prev => prev.filter(id => id !== cartId));
      await loadCart();
      showAppMessage('Item removed from bag.', 'success');
    } catch (error) {
      console.log('Delete cart item error:', error);
      showAppMessage('Failed to delete item.', 'error');
    }
  };

  const renderRightActions = (cartId: string) => {
    return (
      <TouchableOpacity
        style={styles.deleteBox}
        activeOpacity={0.85}
        onPress={() => deleteCartItem(cartId)}
      >
        <Icon name="trash-outline" size={20} color="#FFFFFF" />
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    );
  };

  const subtotal = useMemo(() => {
    return cartItems
      .filter(item => selectedItems.includes(String(item.cart_id)))
      .reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
        0,
      );
  }, [cartItems, selectedItems]);

  const isCheckoutEnabled = selectedItems.length > 0;

  const handleCheckout = () => {
    if (!signedInUser) {
      navigation.navigate('SignIn');
      return;
    }

    if (!isCheckoutEnabled) {
      showAppMessage('Please select at least one item before checkout.', 'info');
      return;
    }

    const selectedCartItems = cartItems.filter(item =>
      selectedItems.includes(String(item.cart_id)),
    );

    navigation.navigate('Checkout', {
      cartItems: selectedCartItems,
      subtotal,
    });
  };

  const displayName =
    signedInUser?.username?.trim() ||
    signedInUser?.name?.trim() ||
    signedInUser?.email?.trim() ||
    null;

  const avatarLetter = displayName
    ? displayName.charAt(0).toUpperCase()
    : null;

  const openProductDetail = (item: any) => {
    navigation.navigate('ProductDetail', {
      product: {
        product_id: item.product_id,
        product_name: item.product_name || item.name,
        name: item.name || item.product_name,
        price: item.price,
        image_url: item.product_image_url || item.color_image_url || item.image_url,
        description: item.description,
        details: item.details,
        category_id: item.category_id,
        brand_id: item.brand_id,
        category_name: item.category_name,
        brand_name: item.brand_name,
        average_rating: item.average_rating,
        review_count: item.review_count,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.stickyHeader}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.85}
          >
            <Icon name="chevron-back" size={22} color={BLUE} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>SHOPPING BAG</Text>

          <TouchableOpacity
            style={styles.avatarButton}
            activeOpacity={0.85}
            onPress={() => {
              if (signedInUser) {
                navigation.navigate('MyAccount');
              } else {
                navigation.navigate('SignIn');
              }
            }}
          >
            <View style={styles.headerAvatar}>
              {avatarLetter ? (
                <Text style={styles.headerAvatarText}>{avatarLetter}</Text>
              ) : (
                <Icon name="person-outline" size={18} color="#FFFFFF" />
              )}
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {cartItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
              <Icon name="cart-outline" size={36} color={GREY} />
            </View>
            <Text style={styles.emptyTitle}>Your shopping bag is empty</Text>
            <Text style={styles.emptyText}>
              Add items first, then they will appear here.
            </Text>
          </View>
        ) : (
          <View>
            {cartItems.map((item) => {
              const isSelected = selectedItems.includes(String(item.cart_id));
              const itemImage =
                imageMap[item.color_image_url] || imageMap[item.product_image_url];

              return (
                <Swipeable
                  key={item.cart_id}
                  renderRightActions={() => renderRightActions(String(item.cart_id))}
                >
                  <View style={styles.cartItem}>
                    <TouchableOpacity
                      style={styles.checkTouch}
                      onPress={() => toggleSelectItem(String(item.cart_id))}
                    >
                      <Icon
                        name={isSelected ? 'checkbox' : 'square-outline'}
                        size={22}
                        color={ORANGE}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.itemMainTouch}
                      activeOpacity={0.85}
                      onPress={() => openProductDetail(item)}
                    >
                      <View style={styles.itemImageBox}>
                        {itemImage ? (
                          <Image
                            source={itemImage}
                            style={styles.itemImage}
                            resizeMode="contain"
                          />
                        ) : (
                          <Text style={styles.placeholderText}>IMG</Text>
                        )}
                      </View>

                      <View style={styles.itemInfo}>
                        <Text style={styles.itemPrice}>
                          RM {Number(item.price || 0).toFixed(2)}
                        </Text>
                        <Text style={styles.itemName}>
                          {item.name || item.product_name || 'Product Name'}
                        </Text>
                        <Text style={styles.itemColor}>
                          COLOR: {item.color_name || '-'}
                        </Text>
                      </View>
                    </TouchableOpacity>

                    <View style={styles.qtyBox}>
                      <TouchableOpacity
                        style={styles.qtyTouch}
                        onPress={() => decreaseQuantity(String(item.cart_id))}
                      >
                        <Text style={styles.qtyButton}>−</Text>
                      </TouchableOpacity>

                      <Text style={styles.qtyText}>{item.quantity}</Text>

                      <TouchableOpacity
                        style={styles.qtyTouch}
                        onPress={() => increaseQuantity(String(item.cart_id))}
                      >
                        <Text style={styles.qtyButton}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Swipeable>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomSection}>
        <View style={styles.subtotalRow}>
          <Text style={styles.subtotalLabel}>Subtotal</Text>
          <Text style={styles.subtotalValue}>RM {subtotal.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.checkoutButton,
            !isCheckoutEnabled && styles.checkoutButtonDisabled,
          ]}
          activeOpacity={0.85}
          onPress={handleCheckout}
        >
          <Text
            style={[
              styles.checkoutText,
              !isCheckoutEnabled && styles.checkoutTextDisabled,
            ]}
          >
            CHECKOUT
          </Text>

          <Icon
            name="arrow-forward"
            size={18}
            color={isCheckoutEnabled ? '#FFFFFF' : '#EEEEEE'}
          />
        </TouchableOpacity>
      </View>

      {showSnackbar && (
        <Animated.View
          style={[
            styles.snackbar,
            snackbarType === 'error' && styles.snackbarError,
            snackbarType === 'success' && styles.snackbarSuccess,
            { opacity: snackbarOpacity },
          ]}
        >
          <Text style={styles.snackbarText}>{snackbarMessage}</Text>
        </Animated.View>
      )}
    </SafeAreaView>
  );
};

export default ShoppingBagScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  stickyHeader: {
    backgroundColor: BG,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F6',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    zIndex: 10,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerIconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: BORDER,
    ...SHADOW,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: BLUE,
    fontFamily: 'Inter',
    letterSpacing: 0.3,
  },

  avatarButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BLUE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerAvatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Inter',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },

  emptyIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: BORDER,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOW,
  },

  emptyTitle: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: '700',
    color: BLUE,
    fontFamily: 'Inter',
  },

  emptyText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    fontFamily: 'Inter',
    paddingHorizontal: 24,
  },

  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 10,
    marginBottom: 12,
    ...SHADOW,
  },

  checkTouch: {
    paddingRight: 8,
    paddingLeft: 2,
  },

  itemMainTouch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  itemImageBox: {
    width: 76,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },

  itemImage: {
    width: '88%',
    height: '88%',
  },

  itemInfo: {
    flex: 1,
    paddingRight: 8,
  },

  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: BLUE,
    marginBottom: 4,
    fontFamily: 'Inter',
  },

  itemName: {
    fontSize: 13,
    fontWeight: '700',
    color: DARK,
    marginBottom: 4,
    fontFamily: 'Inter',
  },

  itemColor: {
    fontSize: 11,
    color: TEXT_GREY,
    fontFamily: 'Inter',
  },

  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingHorizontal: 2,
  },

  qtyTouch: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },

  qtyButton: {
    color: ORANGE,
    fontSize: 16,
    fontWeight: '700',
  },

  qtyText: {
    paddingHorizontal: 6,
    fontSize: 13,
    color: '#111111',
    fontWeight: '700',
    fontFamily: 'Inter',
  },

  bottomSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 18,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
  },

  subtotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  subtotalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: BLUE,
    fontFamily: 'Inter',
  },

  subtotalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: BLUE,
    fontFamily: 'Inter',
  },

  checkoutButton: {
    backgroundColor: ORANGE,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...SHADOW,
  },

  checkoutButtonDisabled: {
    backgroundColor: GREY,
  },

  checkoutText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    fontFamily: 'Inter',
  },

  checkoutTextDisabled: {
    color: '#F4F4F4',
  },

  placeholderText: {
    fontSize: 10,
    color: BLUE,
    fontFamily: 'Inter',
  },

  deleteBox: {
    backgroundColor: ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    width: 85,
    marginBottom: 12,
    borderRadius: 16,
  },

  deleteText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
    fontFamily: 'Inter',
  },

  snackbar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 95,
    backgroundColor: BLUE,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  snackbarError: {
    backgroundColor: ORANGE,
  },

  snackbarSuccess: {
    backgroundColor: BLUE,
  },

  snackbarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter',
    textAlign: 'center',
  },
});