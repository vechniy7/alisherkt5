<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const regForm = ref({
    name: '',
    login: '',
    password: '',
});
const errorMsg = ref('');

const register = async () => {
    errorMsg.value = '';
    try {
        await authStore.registration({
            name: regForm.value.name,
            lastName: regForm.value.name,
            surname: '',
            age: 18,
            login: regForm.value.login,
            password: regForm.value.password,
        });
        router.push('/login');
    } catch (err) {
        errorMsg.value = 'Ошибка регистрации';
    }
};
</script>

<template>
    <form @submit.prevent="register">
        <h1 class="title">Create an account</h1>
        <p class="prompt">Enter your details below</p>

        <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

        <input v-model="regForm.name" placeholder="First Name" required />
        <input v-model="regForm.login" placeholder="Enter email or number" required />
        <input v-model="regForm.password" type="password" placeholder="Password" required />

        <button type="submit">Create Account</button>

        <button type="button" class="google-btn">
            <img src="/icons/Icon-Google.png" alt="">
            Sign up with Google
        </button>

        <p class="auth-navigate">
            Already have account?
            <router-link to="/login">Log in</router-link>
        </p>
    </form>
</template>

<style scoped>
.title{
    font-size: 36px;
    font-weight: 500;
}
.prompt{
    margin: 20px 0;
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
