<script setup>
import { ref } from 'vue';
import Card from '@/components/Card.vue';

const categories = ref([
    { name: "Woman's Fashion", arrow: true },
    { name: "Men's Fashion", arrow: true },
    { name: 'Electronics', arrow: false },
    { name: 'Home & Lifestyle', arrow: false },
    { name: 'Medicine', arrow: false },
    { name: 'Sports & Outdoor', arrow: false },
    { name: "Baby's & Toys", arrow: false },
    { name: 'Groceries & Pets', arrow: false },
    { name: 'Health & Beauty', arrow: false },
])

const products = ref([
    { title: 'Breed Dry Dog Food', price: 100, reviews: 35, image: '/explore-products-img/dog-food.svg' },
    { title: 'CANON EOS DSLR Camera', price: 360, reviews: 95, image: '/explore-products-img/camera.svg' },
    { title: 'ASUS FHD Gaming Laptop', price: 700, reviews: 325, image: '/flash-sales-img/laptop.png' },
    { title: 'Curology Product Set', price: 500, reviews: 145, isNew: true, image: '/explore-products-img/product-set.svg' },
    { title: 'Kids Electric Car', price: 960, reviews: 65, image: '/explore-products-img/car.svg', colors: ['#FB1314', '#F55F00'] },
    { title: 'Jr. Zoom Soccer Cleats', price: 116, reviews: 35, isNew: true, image: '/explore-products-img/football-boots.svg', colors: ['#EEFF61', '#000000'] },
    { title: 'GP11 Shooter USB Gamepad', price: 660, reviews: 55, isNew: true, image: '/explore-products-img/game-pad-b.svg', colors: ['#000000', '#DB4444'] },
    { title: 'Quilted Satin Jacket', price: 660, reviews: 55, image: '/flash-sales-img/jacket.png', colors: ['#000000', '#184233'] },
])

const services = ref([
    { title: 'FREE AND FAST DELIVERY', text: 'Free delivery for all orders over $140', icon: '/icons/icon-delivery.png' },
    { title: '24/7 CUSTOMER SERVICE', text: 'Friendly 24/7 customer support', icon: 'headphones' },
    { title: 'MONEY BACK GUARANTEE', text: 'We return money within 30 days', icon: '/icons/Icon-return.png' },
])
</script>

<template>
    <main class="home-page">

        <section class="hero">
            <ul class="categories">
                <li v-for="cat in categories" :key="cat.name">
                    <a href="#">{{ cat.name }}</a>
                    <svg v-if="cat.arrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M9 6l6 6l-6 6" />
                    </svg>
                </li>
            </ul>
            <div class="hero-banner">
                <div class="hero-text">
                    <div class="hero-brand">
                        <img src="/hero-carousel-img/hero-carousel-iphone-logo.png" alt="">
                        <span>iPhone 14 Series</span>
                    </div>
                    <h2>Up to 10% off Voucher</h2>
                    <a class="shop-now" href="#">Shop Now
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M5 12l14 0" />
                            <path d="M13 18l6 -6" />
                            <path d="M13 6l6 6" />
                        </svg>
                    </a>
                </div>
                <img class="hero-phone" src="/hero-carousel-img/hero-carousel-iphone.png" alt="iPhone 14">
                <div class="hero-dots">
                    <span class="active"></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </section>

        <section class="products-section">
            <div class="section-head">
                <div class="section-label">
                    <span class="red-bar"></span>
                    <p>Our Products</p>
                </div>
                <div class="section-title-row">
                    <h2>Explore Our Products</h2>
                    <div class="section-arrows">
                        <button>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"
                                stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M15 6l-6 6l6 6" />
                            </svg>
                        </button>
                        <button>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"
                                stroke-linejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M9 6l6 6l-6 6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div class="products-grid">
                <Card v-for="(product, i) in products" :key="i" v-bind="product" />
            </div>
            <button class="view-all-btn">View All Products</button>
        </section>

        <section class="arrival-section">
            <div class="section-head">
                <div class="section-label">
                    <span class="red-bar"></span>
                    <p>Featured</p>
                </div>
                <h2>New Arrival</h2>
            </div>
            <div class="arrival-grid">
                <div class="arrival-item ps5">
                    <img src="/new-arrival-img/ps5.svg" alt="PlayStation 5">
                    <div class="arrival-info">
                        <h3>PlayStation 5</h3>
                        <p>Black and White version of the PS5 coming out on sale.</p>
                        <a href="#">Shop Now</a>
                    </div>
                </div>
                <div class="arrival-right">
                    <div class="arrival-item women">
                        <img src="/new-arrival-img/women-hat.svg" alt="Women's Collections">
                        <div class="arrival-info">
                            <h3>Women's Collections</h3>
                            <p>Featured woman collections that give you another vibe.</p>
                            <a href="#">Shop Now</a>
                        </div>
                    </div>
                    <div class="arrival-bottom">
                        <div class="arrival-item speakers">
                            <img src="/new-arrival-img/speakers.svg" alt="Speakers">
                            <div class="arrival-info">
                                <h3>Speakers</h3>
                                <p>Amazon wireless speakers</p>
                                <a href="#">Shop Now</a>
                            </div>
                        </div>
                        <div class="arrival-item perfume">
                            <img src="/new-arrival-img/perfumes.svg" alt="Perfume">
                            <div class="arrival-info">
                                <h3>Perfume</h3>
                                <p>GUCCI INTENSE OUD EDP</p>
                                <a href="#">Shop Now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="services-section">
            <div class="services-list">
                <div v-for="service in services" :key="service.title" class="service-item">
                    <div class="service-icon">
                        <img v-if="service.icon !== 'headphones'" :src="service.icon" alt="">
                        <svg v-else xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                            stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path
                                d="M4 13v-3a8 8 0 1 1 16 0v3a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
                            <path d="M4 17v2a2 2 0 0 0 2 2h1" />
                            <path d="M18 19h1a2 2 0 0 0 2 -2v-2" />
                        </svg>
                    </div>
                    <h4>{{ service.title }}</h4>
                    <p>{{ service.text }}</p>
                </div>
            </div>
        </section>

    </main>
</template>

<style scoped>
.home-page {
    padding: 0 7%;
}

.hero {
    margin-top: 45px;
    display: flex;
    gap: 45px;
    align-items: flex-start;
}

.categories {
    min-width: 217px;
    padding-right: 16px;
    border-right: 0.5px solid rgba(0, 0, 0, 0.3);
    flex-shrink: 0;
}

.categories li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 16px;
}

.categories li a:hover {
    text-decoration: underline;
}

.hero-banner {
    position: relative;
    flex: 1;
    min-height: 496px;
    background-color: #000000;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    overflow: hidden;
}

.hero-text {
    padding-left: 64px;
    z-index: 1;
}

.hero-brand {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 20px;
}

.hero-brand img {
    width: 40px;
}

.hero-text h2 {
    font-size: 48px;
    font-weight: 600;
    line-height: 60px;
    letter-spacing: 1.28px;
    margin-bottom: 20px;
}

.shop-now {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #FFFFFF;
    font-weight: 500;
    border-bottom: 1px solid #FFFFFF;
    width: fit-content;
}

.hero-phone {
    position: absolute;
    right: 80px;
    bottom: 0;
    height: 352px;
}

.hero-dots {
    position: absolute;
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 12px;
}

.hero-dots span {
    width: 12px;
    height: 12px;
    border-radius: 100%;
    background-color: rgba(255, 255, 255, 0.5);
}

.hero-dots span.active {
    background-color: #DB4444;
    border: 2px solid #FFFFFF;
}

.products-section {
    margin-top: 140px;
}

.arrival-section {
    margin-top: 140px;
}

.section-label {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
}

.red-bar {
    width: 4px;
    height: 40px;
    background-color: #DB4444;
    border-radius: 4px;
}

.section-label p {
    color: #DB4444;
    font-weight: 600;
}

.section-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 60px;
}

.section-head h2 {
    font-size: 36px;
    font-weight: 600;
    letter-spacing: 1.44px;
}

.section-arrows {
    display: flex;
    gap: 8px;
}

.section-arrows button {
    width: 46px;
    height: 46px;
    padding: 0;
    background-color: #F5F5F5;
    color: #000000;
    border: none;
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(4, 270px);
    gap: 30px;
    justify-content: center;
}

.view-all-btn {
    display: block;
    margin: 60px auto 0;
    padding: 16px 48px;
    background-color: #DB4444;
    color: #FFFFFF;
    border: none;
    border-radius: 4px;
    font-weight: 500;
}

.arrival-section .section-head h2 {
    margin-bottom: 60px;
}

.arrival-grid {
    display: flex;
    gap: 30px;
    justify-content: center;
}

.arrival-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 30px;
    min-width: 0;
}

.arrival-bottom {
    display: flex;
    gap: 30px;
    flex: 1;
}

.arrival-item {
    position: relative;
    background-color: #000000;
    color: #FFFFFF;
    border-radius: 4px;
    overflow: hidden;
}

.arrival-item img {
    position: absolute;
    right: 0;
    bottom: 0;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
}

.arrival-info {
    position: relative;
    z-index: 1;
    padding: 32px;
}

.arrival-info h3 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 16px;
}

.arrival-info p {
    font-size: 14px;
    margin-bottom: 16px;
    max-width: 200px;
}

.arrival-info a {
    color: #FFFFFF;
    font-weight: 500;
    border-bottom: 1px solid #FFFFFF;
}

.ps5 {
    width: 50%;
    min-height: 600px;
}

.ps5 img {
    height: 80%;
    right: 20px;
}

.women {
    flex: 1;
    min-height: 284px;
}

.women img {
    height: 100%;
    right: 0;
}

.arrival-bottom .arrival-item {
    flex: 1;
    min-height: 284px;
}

.speakers img,
.perfume img {
    height: 90%;
}

.services-section {
    margin: 140px 0;
}

.services-list {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: 88px;
    flex-wrap: wrap;
}

.service-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    max-width: 220px;
}

.service-icon {
    width: 80px;
    height: 80px;
    border-radius: 100%;
    border: 8px solid #C1C1C1;
    background-color: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.service-icon img {
    width: 32px;
}

.service-icon svg {
    color: #FFFFFF;
}

.service-item h4 {
    font-size: 20px;
    font-weight: 700;
}

.service-item p {
    font-size: 14px;
    color: rgba(0, 0, 0, 0.5);
}
</style>
