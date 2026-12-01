<!--
<script setup>
import TheWelcome from '../components/TheWelcome.vue'
</script>

<template>
  <main>
    <TheWelcome />
  </main>
</template>

-->

<template>
  <main>
    <h2>Página inicial</h2>
    <ContadorCliques />
    <ContadorCliques />
  </main>
</template>

<script>
import ContadorCliques
  from '../components/ContadorCliques.vue'
export default {
  name: 'HomeView',
  components: { ContadorCliques }
}
</script>