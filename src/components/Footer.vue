<script setup>

</script>

<template>
    <footer>
        <div class="footer-top">
            <section>
                <h1 class="section-title">Exclusive</h1>
                <h2 class="nav-title">Subscribe</h2>
                <p>Get 10% off your first order</p>
                <input class="input-email" type="text" placeholder="Enter your email">
            </section>
            <section>
                <h2 class="nav-title">Support</h2>
                <ul>
                    <li><a href="#">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</a></li>
                    <li><a href="#">exclusive@gmail.com</a></li>
                    <li><a href="#">+88015-88888-9999</a></li>
                </ul>
            </section>
            <section>
                <h2 class="nav-title">Account</h2>
                <ul>
                    <li><a href="#">My Account</a></li>
                    <li><a href="#">Login / Register</a></li>
                    <li><a href="#">Cart</a></li>
                    <li><a href="#">Wishlist</a></li>
                    <li><a href="#">Shop</a></li>
                </ul>
            </section>
            <section>
                <h2 class="nav-title">Quick Link</h2>
                <ul>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms Of Use</a></li>
                    <li><a href="#">FAQ</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </section>
            <section>
                <h2 class="nav-title">Download App</h2>
                <a href="#"><img class="download-image" src="/downloadImage.png" alt=""></a>
                <div class="social-media">
                    <a href="">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-brand-facebook">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
                        </svg>
                    </a>
                    <a href="">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-brand-twitter">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path
                                d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c0 -.249 1.51 -2.772 1.818 -4.013l0 .001" />
                        </svg></a>
                    <a href="">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-brand-instagram">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4l0 -8" />
                            <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                            <path d="M16.5 7.5v.01" />
                        </svg></a>
                </div>
            </section>
        </div>
        <div class="footer-bottom">
            <p class="company-info">ⓒ Copyright Rimel 2022. All right reserved</p>
        </div>
    </footer>
</template>

<style scoped>
footer {
    color: #FFFFFF;
    background-color: #000000;
}

a {
    color: #FFFFFF;
}

.footer-top {
    padding: 80px 7% 60px 7%;
    display: flex;
    justify-content: space-between;
}

section {
    max-width: 217px;
}

.section-title {
    margin-bottom: 24px;
    font-size: 24;
    font-weight: 700;
}

.nav-title {
    margin-bottom: 24px;
    font-size: 20px;
    font-weight: 500;
}

li {
    margin-bottom: 16px;
}

li:last-child {
    margin-bottom: 0;
}

.input-email {
    margin-top: 16px;
    padding: 12px 16px;
    color: #FFFFFF;
    border: 1.5px solid #FFFFFF;
    border-radius: 4px;
}

.footer-bottom {
    padding: 25px 0px;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.download-image {
    width: 198px;
}

.social-media {
    margin-top: 24px;
    display: flex;
    gap: 24px;
}

.company-info {
    color: rgba(249, 249, 249, 0.2);
}
</style>