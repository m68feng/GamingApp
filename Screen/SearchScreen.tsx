import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { searchProducts, getColorsByProductId } from '../database';
import { imageMap } from '../imageMap';
import { getSoldCountApi } from '../cloudApi';

const BLUE = '#272C78';
const ORANGE = '#C94B4C';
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

const trendingKeywords = ['Gaming', 'Wireless', 'Pro', 'RGB'];

const SearchScreen = ({ navigation, signedInUser }: any) => {
  const [keyword, setKeyword] = useState('');
  const [products, setProducts] = useState<any[]>([]);

  const attachSoldCount = async (productList: any[]) => {
    return await Promise.all(
      productList.map(async (item: any) => {
        const colors = await getColorsByProductId(item.product_id);
        const colorIds = colors.map((color: any) => color.product_color_id);
        const soldCount = await getSoldCountApi(colorIds);

        return {
          ...item,
          sold_count: soldCount,
        };
      }),
    );
  };

  const handleSearch = async (text: string) => {
    setKeyword(text);

    if (text.trim() === '') {
      setProducts([]);
      return;
    }

    try {
      const result = await searchProducts(text);
      const productsWithSold = await attachSoldCount(result);
      setProducts(productsWithSold);
    } catch (error) {
      console.log('Search error:', error);
    }
  };

  const handleTrendingPress = async (text: string) => {
    setKeyword(text);

    try {
      const result = await searchProducts(text);
      const productsWithSold = await attachSoldCount(result);
      setProducts(productsWithSold);
    } catch (error) {
      console.log('Trending search error:', error);
    }
  };

  const renderProductItem = (item: any) => {
    const imageSource = imageMap[item.image_url];

    return (
      <TouchableOpacity
        key={item.product_id}
        style={styles.productCard}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
      >
        <View style={styles.productImageWrap}>
          {imageSource ? (
            <Image
              source={imageSource}
              style={styles.productImage}
              resizeMode="contain"
            />
          ) : (
            <Text style={styles.noImageText}>No Image</Text>
          )}
        </View>

        <Text style={styles.productPrice}>RM {Number(item.price).toFixed(2)}</Text>

        <Text style={styles.productName} numberOfLines={2}>
          {item.product_name || item.name}
        </Text>

        <Text style={styles.soldText}>{item.sold_count || 0} sold</Text>
      </TouchableOpacity>
    );
  };

  const displayName =
    signedInUser?.username && signedInUser.username.trim().length > 0
      ? signedInUser.username.trim()
      : null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.stickyHeader}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}
          >
            <Icon name="chevron-back" size={22} color={BLUE} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>SHOP</Text>

          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={() => {
            if (signedInUser) {
              navigation.navigate('MyAccount');
            } else {
              navigation.navigate('SignIn');
            }
            }}
            activeOpacity={0.85}
          >
  <View style={styles.avatarCircle}>
    {displayName ? (
      <Text style={styles.avatarText}>
        {displayName.charAt(0).toUpperCase()}
      </Text>
    ) : (
      <Icon name="person-outline" size={18} color="#FFFFFF" />
    )}
  </View>
</TouchableOpacity>
        </View>

        <View style={styles.searchCard}>
          <Icon
            name="search-outline"
            size={22}
            color={TEXT_GREY}
            style={styles.searchLeftIcon}
          />

          <TextInput
            placeholder="Search for anything"
            placeholderTextColor={TEXT_GREY}
            value={keyword}
            onChangeText={handleSearch}
            style={styles.searchInput}
          />

          <TouchableOpacity onPress={() => handleSearch(keyword)} activeOpacity={0.85}>
            <Icon name="search-outline" size={22} color={ORANGE} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>TRENDING SEARCHES</Text>

          <View style={styles.chipWrap}>
            {trendingKeywords.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.chip}
                onPress={() => handleTrendingPress(item)}
                activeOpacity={0.85}
              >
                <Text style={styles.chipText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {products.length > 0 && (
          <View style={styles.productSection}>
            <Text style={styles.sectionTitle}>PRODUCTS</Text>

            <View style={styles.productContainer}>
              {products.map(renderProductItem)}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SearchScreen;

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
    marginBottom: 14,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: BLUE,
    letterSpacing: 0.3,
  },

  headerIconButton: {
  width: 38,
  height: 38,
  justifyContent: 'center',
  alignItems: 'center',
},

avatarCircle: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: BLUE,
  justifyContent: 'center',
  alignItems: 'center',
},

avatarText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: '700',
},

  searchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 16,
    height: 68,
    ...SHADOW,
  },

  searchLeftIcon: {
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 28,
  },

  sectionBlock: {
    marginTop: 2,
  },

  productSection: {
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BLUE,
    marginBottom: 18,
  },

  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  chip: {
    backgroundColor: ORANGE,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginRight: 12,
    marginBottom: 12,
    ...SHADOW,
  },

  chipText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  productContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: BORDER,
    ...SHADOW,
  },

  productImageWrap: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  productPrice: {
    fontSize: 14,
    fontWeight: '800',
    color: BLUE,
    marginBottom: 4,
  },

  productName: {
    fontSize: 12,
    color: DARK,
    minHeight: 34,
    marginBottom: 4,
  },

  soldText: {
    fontSize: 11,
    color: '#999999',
  },

  noImageText: {
    textAlign: 'center',
    color: BLUE,
    fontSize: 12,
    marginTop: 40,
  },
});