import React from 'react';

const FeatureSection = () => {
    const features = [
        { img: "https://i.postimg.cc/PrN2Y6Cv/f1.png", title: "Free Shipping", color: "#fddde4" },
        { img: "https://i.postimg.cc/qvycxW4q/f2.png", title: "Online Order", color: "#cdebbc" },
        { img: "https://i.postimg.cc/1Rdphyz4/f3.png", title: "Save Money", color: "#d1e8f2" },
        { img: "https://i.postimg.cc/GpYc2JFZ/f4.png", title: "Promotions", color: "#cdd4f8" },
        { img: "https://i.postimg.cc/4yFCwmv6/f5.png", title: "Happy Sell", color: "#f6dbf6" },
        { img: "https://i.postimg.cc/gJN1knTC/f6.png", title: "F24/7 Support", color: "#fff2e5" },
    ];

    return (
        <section id="feature" className="section-p1">
            {features.map((feature, index) => (
                <div className="fe-box" key={index}>
                    <img src={feature.img} alt={feature.title} />
                    <h6 style={{ backgroundColor: feature.color }}>{feature.title}</h6>
                </div>
            ))}
        </section>
    );
};

export default FeatureSection;
