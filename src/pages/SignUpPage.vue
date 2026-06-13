<script setup>
import SignUp from '@/components/Auth/SignUp.vue';
</script>

<template>
    <div class="auth-page">
        <img class="background-image" src="/signup-img/singup-img(2).png" alt="">
        <div class="auth-forms">
            <SignUp />
        </div>
    </div>
</template>

<style scoped>
.auth-page{
    margin: 80px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 80px;
    padding: 0 7%;
}
.background-image{
    height: 707px;
}
.auth-forms{
    width: 384px;
}
</style>
