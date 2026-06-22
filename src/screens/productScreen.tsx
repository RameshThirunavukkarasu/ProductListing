import React, { useState,useEffect } from 'react';
import { View, StyleSheet, SafeAreaView ,Text, TextInput, FlatList,RefreshControl} from 'react-native';
import {getProducts, searchProducts,getMoreProducts } from '@/api/api';

export default function ProductScreen() {
  const [productList, setProductList] = useState<any[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    const [page, setPage] = useState(0);
    const [searchText, setSearchText] = useState('');
    const [loadingMore, setLoadingMore] = useState(false);

    const Limit =20;

    const loadMoreData = async () =>{
        if(loadingMore || searchText) return;
        setLoadingMore(true);
        try{
            const nextPage = page+1
            const newProducts = await getMoreProducts(Limit,nextPage*Limit);
            setProductList((prevList) => [...prevList, ...newProducts]);
            setPage((prevPage) => prevPage + 1);
        }catch(err){
            console.error('Error loading more products:', err);
        }finally{
            setLoadingMore(false);
        }
    }

    const handleSearch = async (text: string) => {
        setSearchText(text);
        try{
            const products = await searchProducts(text);
            setProductList(products);   
        }catch(err){
            console.error('Error searching products:', err);
        }
    };

    const onRefresh = () => { 
        setRefreshing(false);
        setPage(0);
        loadProducts();
      }
    const renderProduct = ({ item }: { item: any }) => (
        <View style={styles.productItem}>
            <Text>{item.title}</Text>
            <Text>{item.price}</Text>
        </View>
    );

    const loadProducts = async () => {
        try {
            const products = await getProducts();
            setProductList(products);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setRefreshing(false);
        }
    };

    useEffect(() => {
        // console.log('Fetched products:');
        loadProducts()
    }, []);
    
  return (
    <SafeAreaView style={styles.container}>
      {/* <Text style={styles.title}>Product Dashboard</Text> */}
      <TextInput
        placeholder="Search products..."
        style={styles.searchInput}
        value={searchText}
        onChangeText={handleSearch}
      />
      <FlatList
      data={productList}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderProduct}
      refreshControl={
        <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
        />
      }
      onEndReached={loadMoreData}
      onEndReachedThreshold={0.3}
      />
      {/* Render product list here */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  searchInput: {
    marginHorizontal: 16,
    height: 40,
    borderWidth:1,
    borderColor:'#ccc',
    borderRadius: 8,
    paddingHorizontal: 8,
    marginVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    // marginBottom: 16,
  },
  productItem:{
    flexDirection:'row',
    justifyContent:'space-between',
    padding:16,
    borderBottomWidth:1,
    borderBottomColor:'#ccc'
  }
});