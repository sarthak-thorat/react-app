import React from 'react';
import ProductSection from '../components/ProductSection';
import { useProducts } from '../context/ProductContext';

const Shop = () => {
    // Extended product list for the shop page
    const { products } = useProducts();

    return (
        <div>
            <section id="page-header" style={{
                backgroundImage: "url('https://i.postimg.cc/4dMDppr1/b1.jpg')",
                width: "100%",
                height: "40vh",
                backgroundSize: "cover",
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                flexDirection: "column",
                padding: "14px",
            }}>
                <h2 style={{ color: "#fff" }}>#stayhome</h2>
                <p style={{ color: "#fff" }}>Save more with coupons & up to 70% off!</p>
            </section>

            <ProductSection title="All Products" subtitle="Summer Collection New Modern Design" products={products} />

            <section id="pagination" className="section-p1" style={{ textAlign: "center" }}>
                <a href="#" style={{ textDecoration: "none", backgroundColor: "#088178", padding: "15px 20px", borderRadius: "4px", color: "#fff", fontWeight: "600" }}>1</a>
                <a href="#" style={{ textDecoration: "none", backgroundColor: "#088178", padding: "15px 20px", borderRadius: "4px", color: "#fff", fontWeight: "600", marginLeft: "5px" }}>2</a>
                <a href="#" style={{ textDecoration: "none", backgroundColor: "#088178", padding: "15px 20px", borderRadius: "4px", color: "#fff", fontWeight: "600", marginLeft: "5px" }}><i className="fal fa-long-arrow-alt-right"></i></a>
            </section>
        </div>
    );
};

export default Shop;
