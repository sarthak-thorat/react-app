import React, { createContext, useState, useEffect, useContext } from 'react';

const ProductContext = createContext();

export const useProducts = () => {
    return useContext(ProductContext);
};

// Initial Data derived from previous hardcoded values
const INITIAL_PRODUCTS = [
    { id: 1, img: "https://i.postimg.cc/kg9YYbTn/f1.jpg", brand: "adidas", name: "Carton Astronault Tshirts", price: "$78", category: "Featured" },
    { id: 2, img: "https://i.postimg.cc/2yhT2kvb/f2.jpg", brand: "adidas", name: "Carton Leave Tshirts", price: "$78", category: "Featured" },
    { id: 3, img: "https://i.postimg.cc/VL9DtNm2/f3.jpg", brand: "adidas", name: "Rose Multicolor Tshirts", price: "$78", category: "Featured" },
    { id: 4, img: "https://i.postimg.cc/vZ3hPS1z/f4.jpg", brand: "adidas", name: "Pink Flower Tshirts", price: "$78", category: "Featured" },
    { id: 5, img: "https://i.postimg.cc/q7FLrhx6/f5.jpg", brand: "adidas", name: "Purple Flowering Tshirts", price: "$78", category: "Featured" },
    { id: 6, img: "https://i.postimg.cc/L86BZByZ/f7.jpg", brand: "adidas", name: "Short Knicker", price: "$78", category: "Featured" },
    { id: 7, img: "https://i.postimg.cc/zDxJ2f0H/f6.jpg", brand: "adidas", name: "2 in 1 Double Routed", price: "$78", category: "Featured" },
    { id: 8, img: "https://i.postimg.cc/x8qcBrpP/n6.jpg", brand: "adidas", name: "Ash Short", price: "$78", category: "Featured" },
    { id: 9, img: "https://i.postimg.cc/hG1hqqK6/n1.jpg", brand: "adidas", name: "Carton Astronault Tshirts", price: "$78", category: "New Arrival" },
    { id: 10, img: "https://i.postimg.cc/BZkSkvxt/n2.jpg", brand: "adidas", name: "Carton Leave Tshirts", price: "$78", category: "New Arrival" },
    { id: 11, img: "https://i.postimg.cc/KYjcC3sk/n3.jpg", brand: "adidas", name: "Rose Multicolor Tshirts", price: "$78", category: "New Arrival" },
    { id: 12, img: "https://i.postimg.cc/vHvQBtJx/n4.jpg", brand: "adidas", name: "Pink Flower Tshirts", price: "$78", category: "New Arrival" },
    { id: 13, img: "https://i.postimg.cc/908J8S4q/n5.jpg", brand: "adidas", name: "Purple Flowering Tshirts", price: "$78", category: "New Arrival" },
    { id: 14, img: "https://i.postimg.cc/X7r8NsGQ/n7.jpg", brand: "adidas", name: "Short Knicker", price: "$78", category: "New Arrival" },
    { id: 15, img: "https://i.postimg.cc/JhrH0hYM/n8.jpg", brand: "adidas", name: "2 in 1 Double Routed", price: "$78", category: "New Arrival" },
    { id: 16, img: "https://i.postimg.cc/2Sq4mytJ/f8.jpg", brand: "adidas", name: "Ash Short", price: "$78", category: "New Arrival" },
];

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const storedProducts = localStorage.getItem('products');
        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            setProducts(INITIAL_PRODUCTS);
            localStorage.setItem('products', JSON.stringify(INITIAL_PRODUCTS));
        }
    }, []);

    const addProduct = (product) => {
        const newProduct = { ...product, id: Date.now() };
        const updatedProducts = [...products, newProduct];
        setProducts(updatedProducts);
        localStorage.setItem('products', JSON.stringify(updatedProducts));
    };

    const updateProduct = (id, updatedData) => {
        const updatedProducts = products.map(p => p.id === id ? { ...p, ...updatedData } : p);
        setProducts(updatedProducts);
        localStorage.setItem('products', JSON.stringify(updatedProducts));
    };

    const deleteProduct = (id) => {
        const updatedProducts = products.filter(p => p.id !== id);
        setProducts(updatedProducts);
        localStorage.setItem('products', JSON.stringify(updatedProducts));
    };

    const getFeaturedProducts = () => products.filter(p => p.category === "Featured" || p.category === "Both");
    const getNewArrivals = () => products.filter(p => p.category === "New Arrival" || p.category === "Both");

    const value = {
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getFeaturedProducts, // Helper for Home page
        getNewArrivals       // Helper for Home page
    };

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
};
