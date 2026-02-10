let totalGeral;
limpar();

// Função que adiciona o produto ao carrinho
function adicionar() {
    // Recupera o valor selecionado do produto
    let produto = document.getElementById('produto').value;

    // Recupera a quantidade informada pelo usuário
    let quantidade = document.getElementById('quantidade').value;

    // Verifica se o produto selecionado é válido
    if (!produto || produto.trim() === "") {
        // !produto verifica se a variável é um valor falsy
        // produto.trim() === "" verifica se a string está vazia
        alert("Selecione um produto válido");
        return;
    }

    // Verifica se a quantidade inserida é válida
    if (isNaN(quantidade) || quantidade <= 0) {
        // isNaN verifica se o valor não é um número
        // quantidade <= 0 verifica se o valor é menor ou igual a zero
        alert("Insira uma quantidade válida.");
        return;
    }

    // Usa split para separar o nome do produto e o valor unitário
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = Number(produto.split('R$')[1]);

    // Calcula o valor total do produto com base na quantidade
    let preco = quantidade * valorUnitario;

    // Adiciona o produto à lista do carrinho
    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;

    // Soma o preço do produto ao valor total do carrinho
    totalGeral = totalGeral + preco;

    // Atualiza o valor total exibido na tela
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalGeral}`;

    // Reseta o campo de quantidade para zero
    document.getElementById('quantidade').value = 0;
}

// Função para limpar o total geral, a lista de produtos e o valor total exibido
function limpar() {
    totalGeral = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').innerHTML = 'R$ 0';
}

// // ===============================================================================================
// // Crie um formulário simples com campos de entrada e utilize JavaScript para recuperar os valores
// // digitados nos campos usando a propriedade value.Exiba os valores no console e na tela.
// // ===============================================================================================

// function capturarValores() {
//     let nome = document.getElementById('campoNome').value;
//     let idade = document.getElementById('campoIdade').value;

//     document.getElementById('mostraNome').textContent = `Nome: ${nome}, Idade: ${idade}`;
//     console.log(`Nome: ${nome}, Idade: ${idade}`);
// }

// // ================================================================================
// // Tenha um elemento HTML na página(por exemplo, um parágrafo) e utilize JavaScript
// // para modificar seu conteúdo usando a propriedade textContent.
// // ================================================================================

// function modificarConteudo() {
//     const paragrafo = document.getElementById('meuParagrafo');
//     paragrafo.textContent = 'Novo texto modificado dinamicamente!';
// }

// // ============================================================================================================
// // Faça a soma de duas variáveis numéricas e apresente no console com uma mensagem amigável em Template String.
// // ============================================================================================================

// const numero1 = 10;
// const numero2 = 20;

// const soma = numero1 + numero1;
// const mensagem = `A soma de ${numero1} e ${numero2} é ${soma}.`;

// console.log(mensagem);

// // ==================================================================================
// // Receba, no mínimo, duas sentenças como uma string e utilize split() para quebrá-la 
// // em frases menores com base em um ponto e vírgula como delimitador.
// // ==================================================================================

// const duasSentencas = "Criar o que não existe ainda deve ser a pretensão de todo sujeito que está vivo; A tarefa mais importante de uma pessoa que vem ao mundo é criar algo"
// const frasesSeparadas = duasSentencas.split(';');

// console.log(frasesSeparadas);

// // ==========================================================================
// // Receba uma string contendo números separados por vírgulas. Utilize split() 
// // para separar os números e exibi-los no console.
// // ==========================================================================

// const numerosSeparados = "10,20,30,40,50";
// const arrayNumeros = numerosSeparados.split(',');
// console.log(arrayNumeros);