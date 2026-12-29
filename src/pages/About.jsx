import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'

const brands = [
    { id: 1, name: "Samsung", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/samsung.svg" },
    { id: 2, name: "boAt", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/boat.svg" },
    { id: 3, name: "Puma", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/puma.svg" },
    { id: 4, name: "LG", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/lg.svg" },
    { id: 5, name: "Philips", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/philips.svg" },
    { id: 6, name: "The Ordinary", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/theordinary.svg" },
    { id: 7, name: "Nivea", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/nivea.svg" },
    { id: 8, name: "Himalaya", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/himalaya.svg" },
    { id: 9, name: "Apple", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/apple.svg" },
    { id: 10, name: "Fastrack", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/fastrack.svg" },
    { id: 11, name: "Amazon", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/amazon.svg" },
    { id: 12, name: "Levi's", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/levis.svg" },
    { id: 13, name: "Nike", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/nike.svg" },
    { id: 14, name: "Adidas", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/adidas.svg" },
    { id: 15, name: "Zara", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/zara.svg" },
    { id: 16, name: "H&M", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/hm.svg" },
    { id: 17, name: "Canon", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/canon.svg" },
    { id: 18, name: "Dyson", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/dyson.svg" },
    { id: 19, name: "Intel", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/intel.svg" },
    { id: 20, name: "Ray-Ban", image: "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/rayban.svg" }
];



function About() {

    return (

        <div>

            <main className="about-page">
                <section className="about-hero">
                    <div className="about-content">

                        <div className="about-label">
                            <span></span>
                            ABOUT US
                        </div>

                        <h1>About <span>us</span></h1>

                        <h2> Making everyday shopping simpler, <br /> faster and more enjoyable. </h2>

                        <p>At ShopKart, we believe great products should be accessible
                            to everyone. We are an online shopping destination offering
                            a wide range of high-quality products at great prices,
                            delivered right to your doorstep.
                        </p>

                        <p>From fashion and electronics to home essentials and more —
                            we're here to make shopping easier, better, and more
                            delightful for you.
                        </p>

                        <div className="about-buttons">
                            <Link to="/products" className="shop-btn">
                                Shop now
                                <span>→</span>
                            </Link>

                            <a href="#brands" className="learn-btn">Learn more</a>
                        </div>

                        <div className="about-tagline">
                            Shop Smarter, Live Better
                            <span></span>
                        </div>
                    </div>
                </section>

                <section className="brands-section" id="brands">
                    <div className="brands-heading">
                        <h2>Trusted by leading brands</h2>

                        <p>
                            We're proud to partner with some of the world's most trusted
                            brands to bring you the best products and shopping experience.
                        </p>
                    </div>

                    <div className="brands-grid">
                        {brands.map((brand) => (
                            <div className="brand-item" key={brand.id}>
                                <img src={brand.image} alt={brand.name} />
                            </div>
                        ))}
                    </div>
                </section>

            </main>

        </div>
    )
}

export default About
