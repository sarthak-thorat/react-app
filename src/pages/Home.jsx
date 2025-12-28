import React from 'react';
import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';
import ProductSection from '../components/ProductSection';
import Banner from '../components/Banner';
import SmallBannerSection from '../components/SmallBannerSection';
import ExtraBannerSection from '../components/ExtraBannerSection';
import Newsletter from '../components/Newsletter';
import { useProducts } from '../context/ProductContext';

const Home = () => {
    const { getFeaturedProducts, getNewArrivals } = useProducts();
    const featuredProducts = getFeaturedProducts().slice(0, 8);
    const newArrivals = getNewArrivals().slice(0, 8);

    return (
        <>
            <Hero />
            <FeatureSection />
            <ProductSection title="Featured Products" subtitle="Summer Collection New Modern Design" products={featuredProducts} />
            <Banner />
            <ProductSection title="New Arrivals" subtitle="Summer Collection New Modern Design" products={newArrivals} />
            <SmallBannerSection />
            <ExtraBannerSection />
            <Newsletter />
        </>
    );
};

export default Home;
