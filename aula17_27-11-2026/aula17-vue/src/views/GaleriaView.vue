<template>
    <main>
        <h2>Galeria</h2>
        <GaleriaImagens />
    </main>
</template>

<script>
import GaleriaImagens
    from '../components/GaleriaImagens.vue'
export default {
    name: 'GaleriaView',
    components: { GaleriaImagens }
}
</script>