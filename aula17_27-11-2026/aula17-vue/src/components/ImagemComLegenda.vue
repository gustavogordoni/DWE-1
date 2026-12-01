<template>
    <figure class="imagem">
        <img :src="src" :alt="legenda" width="200">
        <figcaption>{{ legenda }}</figcaption>
    </figure>
</template>

<script>
export default {
    name: 'ImagemComLegenda',
    props: ['src', 'legenda']
}
</script>