<template>
    <div class="galeria">
        <ImagemComLegenda v-for="foto in fotos" :key="foto.src" :src="foto.src" :legenda="foto.legenda" />
    </div>
</template>

<script>
import ImagemComLegenda from './ImagemComLegenda.vue'
export default {
    name: 'GaleriaImagens',
    components: { ImagemComLegenda },

    data() {
        return {
            fotos: [
                { src: 'img/gato_filhote.webp', legenda: 'Filhote' },
                { src: 'img/gato_olhando.webp', legenda: 'Pelos longos' },
                { src: 'img/gato_sono.webp', legenda: 'Abrindo a boca' },
                { src: 'img/gato_saudacao.webp', legenda: 'Saudação' },
                { src: 'img/gato_sorrindo.webp', legenda: 'Sorrindo' }
            ]
        }
    }
}
</script>

<style scoped>
div {
    background-color: lightgray;
    padding: 10px;
}

.galeria {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
}
</style>