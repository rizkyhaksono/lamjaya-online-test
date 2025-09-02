<script setup lang="ts">
import NavbarLayout from './NavbarLayout.vue';
import FooterLayout from './FooterLayout.vue';
</script>

<template>
  <div class="container mx-auto">
    <NavbarLayout />
    <slot />
    <FooterLayout />
  </div>
</template>