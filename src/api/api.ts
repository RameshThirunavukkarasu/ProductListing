 //https://dummyjson.com/docs/products#products-search
 //https://dummyjson.com/products
 //https://dummyjson.com/products/1
 //https://dummyjson.com/products/search?q=phone

 export const getProducts = async()=>{
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    return data.products;
  }

  export  const searchProducts = async (query: string) => {
    const response = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    const data = await response.json();
    return data.products;
  }

  export const getMoreProducts  = async (limit: number,skip:number) => {
    const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    const data = await response.json();
    return data.products;
  }
  
