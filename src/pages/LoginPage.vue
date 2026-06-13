<script setup>
import LogIn from '@/components/Auth/LogIn.vue';
</script>

<template>
    <div class="auth-page">
        <img class="background-image" src="/signup-img/singup-img(2).png" alt="">
        <div class="auth-forms">
            <LogIn />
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
    width: 370px;
}
</style>
