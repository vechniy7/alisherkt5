<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const loginForm = ref({ login: '', password: '' });
const errorMsg = ref('');

const login = async () => {
    errorMsg.value = '';
    try {
        await authStore.login(loginForm.value);
        router.push('/');
    } catch (err) {
        errorMsg.value = 'Неверный логин или пароль';
    }
};
</script>

<template>
    <form @submit.prevent="login">
        <h1 class="title">Log in to Exclusive</h1>
        <p class="prompt">Enter your details below</p>

        <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

        <input v-model="loginForm.login" placeholder="Enter email or Phone number" required />
        <input v-model="loginForm.password" type="password" placeholder="Password" required />

        <button type="submit">Log In</button>

        <button type="button" class="google-btn">
            <img src="/icons/Icon-Google.png" alt="">
            Log in with Google
        </button>

        <a href="#" class="forgot">Forgot Password?</a>

        <p class="auth-navigate">
            Don't have an account?
            <router-link to="/signup">Sign Up</router-link>
        </p>
    </form>
</template>

<style scoped>
.title{
    font-size: 36px;
    font-weight: 500;
    margin-bottom: 24px;
}
.prompt{
    margin-bottom: 24px;
}
.error{
    color: red;
}
.google-btn{
    width: 100%;
    margin-top: 40px;
    padding: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    background-color: #fff;
    color: #000;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 4px;
    font-weight: 400;
}
.google-btn img{
    width: 20px;
}
.forgot{
    display: block;
    margin-top: 16px;
    color: #DB4444;
}
.auth-navigate{
    margin-top: 20px;
    text-align: center;
    color: rgba(0, 0, 0, 75%);
}
.auth-navigate a{
    margin-left: 8px;
    text-decoration: underline;
    font-weight: 500;
}
</style>
