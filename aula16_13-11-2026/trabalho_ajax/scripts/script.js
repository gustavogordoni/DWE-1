const URL_LISTAR = "https://epansani.com.br/2026/dwe1/ajax/list.php";
const URL_INSERIR = "https://epansani.com.br/2026/dwe1/ajax/ins.php";
const URL_EXCLUIR = "https://epansani.com.br/2026/dwe1/ajax/rem.php";

$(function () {

    function mostrarMensagem(texto, sucesso) {
        $("#mensagem").removeClass("d-none alert-success alert-danger")
        
        if(sucesso){
            $("#mensagem").addClass("alert-success");
        }else{
            $("#mensagem").addClass("alert-danger");
        }        

        $("#mensagem").text(texto);
    }

    function carregarTabela(avisar) {
        $.ajax({
            url: URL_LISTAR,
            method: "GET",
            dataType: "json",
            success: function (contatos) {
                $("#tabela").empty();

                // trecho de criação do tr + criação do botão foi utilizado IA !!!
                $.each(contatos, function (i, c) {
                    const $tr = $("<tr>");

                    $("<td>").text(c.nome).appendTo($tr);
                    $("<td>").text(c.email).appendTo($tr);

                    const $btn = $("<button>").addClass("btn btn-danger btn-sm btn-excluir").attr("data-id", c.id).text("Deletar");

                    $("<td>").append($btn).appendTo($tr);
                    $("#tabela").append($tr);
                });

                if (avisar) {
                    mostrarMensagem("Tabela atualizada com sucesso: " + contatos.length + " contato(s).", true);
                }
            },
            error: function () {
                mostrarMensagem("Não foi possível carregar a lista.", false);
            }
        });
    }

    $("#formContato").on("submit", function (event) {
        event.preventDefault();

        const nome = $("#nome").val();
        const email = $("#email").val();

        if (nome === "" || email === "") {
            mostrarMensagem("Preencha o nome e o e-mail.", false);
            return;
        }

        $("#btnGravar").prop("disabled", true);
        $.ajax({
            url: URL_INSERIR,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(
                {
                    nome: nome,
                    email: email
                }),
            dataType: "json",

            // trecho de validação (sucess / erro / complete) foi implementado por IA.
            // estava em uma lógica semelhante, mas não estava conseguido implementar
            success: function (resposta) {
                mostrarMensagem(resposta.mensagem, resposta.ok);
                if (resposta.ok) {
                    $("#nome, #email").val("");
                    carregarTabela();
                }
            },
            error: function () {
                mostrarMensagem("Erro de comunicação com o servidor.", false);
            },
            complete: function () {
                $("#btnGravar").prop("disabled", false);
            }
        });
    });

    $("#btnLimpar").on("click", function () {
        $("#nome, #email").val("");
    });

    $("#btnAtualizar").on("click", function () {
        carregarTabela(true);
    });

    // estava com dificuldade em como conseguir determinar em qual botão de exclusão o usuário clicou
    // tive que usar IA para saber como coletar essa informação
    $("#tabela").on("click", ".btn-excluir", function () {
        const id = $(this).data("id");

        if (!confirm("Deseja realmente excluir este registro?")) {
            return;
        }

        $.ajax({
            url: URL_EXCLUIR,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify({ id: id }),
            dataType: "json",

            // apenas copiei e colei a lógica do método de inserção 
            // e adaptei para a função de exclusão
            success: function (resposta) {
                mostrarMensagem(resposta.mensagem, resposta.ok);
                carregarTabela();
            },
            error: function () {
                mostrarMensagem("Erro de comunicação com o servidor.", false);
            }
        });
    });

    carregarTabela();
});