<template>
  <h1>Helloooooooo</h1>
  <button @click="auth.logOut()">Close</button>
</template>
<script setup>
import {userAuth} from "../stores/userLogin.js";

const auth = userAuth();
</script>