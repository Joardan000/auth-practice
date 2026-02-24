<template>
  <form class="flex justify-center gap-10 items-center" @submit.prevent="useLogin">
    <input class="p-5 px-10 border border-blue-300 rounded-3xl" v-model="phone" type="text">
    <input class="p-5 px-10 border border-blue-300 rounded-3xl" v-model="pass" type="password">
    <button class="p-5 px-10 border border-blue-300 rounded-3xl" type="submit">submit</button>
  </form>
</template>

<script setup>
import {userAuth} from "../stores/userLogin.js";
import {ref} from "vue";
const auth = userAuth();

const phone = ref('')
const pass = ref('');
function useLogin(){
  auth.login({
    phoneNumber: phone.value,
    password: pass.value
  });
}
</script>