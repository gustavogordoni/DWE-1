<template>
  <div class="container">
    <h1 class="my-4">Cadastro</h1>

    <form class="row g-3" @submit.prevent>
      <div class="col-md-6">
        <label for="nome" class="form-label">Nome</label>
        <input type="text" class="form-control" id="nome" v-model="nome" ref="nome">
      </div>

      <div class="col-md-6">
        <label for="email" class="form-label">E-mail</label>
        <input type="email" class="form-control" id="email" v-model="email">
      </div>

      <div class="col-md-4">
        <label for="cep" class="form-label">CEP</label>
        <input
          type="text"
          class="form-control"
          id="cep"
          placeholder="00000-000"
          v-model="cep"
          :class="{ 'is-valid': status === 'sucesso', 'is-invalid': status === 'erro' }"
          @change="buscarCep"
          @keydown.enter.prevent="buscarCep"
        >        
        <div class="form-text" :class="status === 'erro' ? 'text-danger' : 'text-success'">
          {{ mensagem }}
        </div>
      </div>

      <div class="col-md-8">
        <label for="rua" class="form-label">Rua</label>
        <input type="text" class="form-control" id="rua" v-model="rua" :disabled="!liberado">
      </div>

      <div class="col-md-2">
        <label for="numero" class="form-label">Número</label>
        <input type="text" class="form-control" id="numero" v-model="numero" ref="numero">
      </div>

      <div class="col-md-4">
        <label for="bairro" class="form-label">Bairro</label>
        <input type="text" class="form-control" id="bairro" v-model="bairro" :disabled="!liberado">
      </div>

      <div class="col-md-4">
        <label for="cidade" class="form-label">Cidade</label>
        <input type="text" class="form-control" id="cidade" v-model="cidade" :disabled="!liberado">
      </div>

      <div class="col-md-2">
        <label for="uf" class="form-label">UF</label>
        <input type="text" class="form-control" id="uf" v-model="uf" :disabled="!liberado">
      </div>

      <div class="col-12">
        <button type="submit" class="btn btn-success">Cadastrar</button>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: 'CadastroCep',

  data() {
    return {
      nome: '',
      email: '',
      cep: '',
      rua: '',
      numero: '',
      bairro: '',
      cidade: '',
      uf: '',

      liberado: false,
      mensagem: '',
      status: '',
      ultimoCep: ''
    }
  },

  methods: {
    tratarErro(texto) {
      this.rua = '';
      this.bairro = '';
      this.cidade = '';
      this.uf = '';
      this.liberado = false;
      this.status = 'erro';
      this.mensagem = texto;
    },

    async buscarCep() {
      const cep = this.cep.replace(/\D/g, '');

      if (cep.length !== 8) {
        this.ultimoCep = '';
        this.tratarErro('O CEP precisa ter 8 dígitos.');
        return;
      }

      if (cep === this.ultimoCep){
        return;
      } 

      this.ultimoCep = cep;
      
      this.mensagem = '';
      this.status = '';

      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!response.ok) {
          throw new Error('CEP inválido.');
        }

        const dados = await response.json()
        if (dados.erro) {
          throw new Error('CEP não encontrado.');
        }

        this.rua = dados.logradouro;
        this.bairro = dados.bairro;
        this.cidade = dados.localidade;
        this.uf = dados.uf;

        this.liberado = true;
        this.status = 'sucesso';
        this.mensagem = 'Endereço encontrado!';

        this.$refs.numero.focus();
        
      } catch (erro) {
        this.ultimoCep = '';
        const semConexao = erro instanceof TypeError;

        this.tratarErro(
          semConexao ? 'Sem conexão. Verifique sua internet.' : erro.message
        );
      }
    }
  },

  mounted() {    
    this.$refs.nome.focus()
  }
}
</script>