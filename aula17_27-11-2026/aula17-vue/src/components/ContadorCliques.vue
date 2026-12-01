<template>
    <div class="contador">
        <p>Contador de cliques: <b>{{ count }}</b></p>
        <button class="btn btn-primary" @click="somar">Somar</button>
        <button class="btn btn-primary" @click="subtrair">Subtrair</button>
    </div>
</template>

<script>
export default {
    name: 'ContadorCliques',
    data() {
        return { count: 0 }
    }, methods: {
        somar() { this.count++ },
        subtrair() { this.count-- }
    }
}
</script>

<style scoped>
.contador {
    margin: 10px 0;
    padding: 10px;
    border: 1px solid #42b883;
    border-radius: 8px;
    background-color: #e8f5ee;
}
</style>