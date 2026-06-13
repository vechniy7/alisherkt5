<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const logout = () => {
    authStore.logout();
    router.push('/');
};
</script>

<template>
    <header>
        <div class="header-top">
            <p class="sale-info">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <a
                    class="show-sale-link" href="#">ShopNow</a></p>
            <p class="language">English ▼</p>
        </div>
        <div class="header-bottom">
            <router-link to="/" class="logo">Exclusive</router-link>
            <ul class="navigation">
                <li><router-link to="/">Home</router-link></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">About</a></li>
                <li v-if="!authStore.token"><router-link to="/signup">Sign Up</router-link></li>
                <li v-else><a href="#" @click.prevent="logout">Log Out</a></li>
            </ul>
            <div class="utility-bar">
                <div class="search">
                    <input type="text" placeholder="What are you looking for?">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-search">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                            <path d="M21 21l-6 -6" />
                        </svg>
                </div>

                <div v-if="authStore.token" class="icons">
                    <a href="#">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-heart">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                        </svg>
                    </a>
                    <a href="#">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"
                            class="icon icon-tabler icons-tabler-outline icon-tabler-shopping-cart">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                            <path d="M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                            <path d="M17 17h-11v-14h-2" />
                            <path d="M6 5l14 1l-1 7h-13" />
                        </svg>
                    </a>
                </div>

                <div v-else class="auth-btns">
                    <router-link to="/login" class="auth-btn">Вход</router-link>
                    <router-link to="/signup" class="auth-btn red">Регистрация</router-link>
                </div>
            </div>
        </div>
    </header>
</template>

<style scoped>
.navigation{
    display: flex;
    gap: 48px;
}
.navigation li:hover{
    text-decoration:underline;
}
.logo{
    font-size: 24px;
    font-weight: 700;
    color: #000;
}
.utility-bar{
    display: flex;
    align-items: center;
    gap: 24px;
}
.auth-btns{
    display: flex;
    gap: 12px;
}
.icons{
    display: flex;
    gap: 24px;
}
.auth-btn{
    padding: 6px 16px;
    font-size: 14px;
    border: 1px solid #000;
    border-radius: 4px;
}
.auth-btn.red{
    color: #fff;
    background-color: #DB4444;
    border: none;
}
.search{
    padding: 7px 20px 7px 12px;
    background-color: rgba(245, 245, 245, 1);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.search input{
    margin: 0;
    border: none;
}

.header-top {
    padding: 15px 7%;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    color: #FFFFFF;
    background-color: #000000;
}

.sale-info {
    grid-column: 2;
    text-align: center;
}

.show-sale-link {
    margin-left: 8px;
    text-decoration: underline;
    color: #FFFFFF;
    font-weight: 600;
}

.language {
    grid-column: 3;
    justify-self: end;
    cursor: pointer;
}

.header-bottom {
    padding: 40px 7% 16px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #B2B2B2;
}
</style>
