// **IMPORTANTE:** Substitua '55DDNNNNNNNNN' pelo seu número de WhatsApp com DDI e DDD, sem espaços ou caracteres especiais.
const NUMERO_WHATSAPP = '5511987654321'; 

const appDelivery = {
    carrinho: [],
    elementos: {
        listaPedido: document.getElementById('lista-pedido'),
        totalPedidoElement: document.getElementById('total-pedido'),
        finalizarPedidoButton: document.getElementById('finalizar-pedido'),
        itensMenu: document.querySelectorAll('.item-pedido')
    },

    // 1. Inicializa o aplicativo
    init: function() {
        this.configurarListeners();
        this.atualizarCarrinho(); // Garante que a tela inicia correta
    },

    // 2. Configura todos os eventos
    configurarListeners: function() {
        this.elementos.itensMenu.forEach(itemDiv => {
            const nome = itemDiv.getAttribute('data-nome');
            const preco = parseFloat(itemDiv.getAttribute('data-preco'));
            
            // Adiciona o item no array de carrinho na inicialização
            this.carrinho.push({ nome, preco, quantidade: 0 });

            // Busca a referência do item no array
            const itemCarrinho = this.carrinho.find(item => item.nome === nome);
            
            // Configura os botões de adicionar e remover
            itemDiv.querySelector('.adicionar-item').addEventListener('click', () => {
                this.alterarQuantidade(itemCarrinho, 1, itemDiv);
            });

            itemDiv.querySelector('.remover-item').addEventListener('click', () => {
                this.alterarQuantidade(itemCarrinho, -1, itemDiv);
            });
        });

        // Configura o botão principal de finalizar
        this.elementos.finalizarPedidoButton.addEventListener('click', this.finalizarPedido.bind(this));
    },

    // 3. Altera a quantidade de um item
    alterarQuantidade: function(item, mudanca, itemDiv) {
        // Impede que a quantidade fique negativa
        if (item.quantidade + mudanca >= 0) {
            item.quantidade += mudanca;
            
            // Atualiza o contador visual
            itemDiv.querySelector('.quantidade').textContent = item.quantidade;
            
            this.atualizarCarrinho();
        }
    },

    // 4. Atualiza a exibição do carrinho e o total
    atualizarCarrinho: function() {
        this.elementos.listaPedido.innerHTML = '';
        let total = 0;
        let temItemNoCarrinho = false;

        this.carrinho.forEach(item => {
            if (item.quantidade > 0) {
                temItemNoCarrinho = true;
                const subtotal = item.preco * item.quantidade;
                total += subtotal;

                // Cria o elemento <li>
                const li = document.createElement('li');
                li.textContent = `${item.quantidade}x ${item.nome} (R$ ${subtotal.toFixed(2).replace('.', ',')})`;
                this.elementos.listaPedido.appendChild(li);
            }
        });

        // Atualiza o total
        this.elementos.totalPedidoElement.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;

        // Habilita/Desabilita o botão
        this.elementos.finalizarPedidoButton.disabled = !temItemNoCarrinho;
    },

    // 5. Gera a mensagem e envia para o WhatsApp
    finalizarPedido: function() {
        if (this.elementos.finalizarPedidoButton.disabled) {
            alert('Seu carrinho está vazio. Adicione um item para pedir.');
            return;
        }

        // Monta a mensagem para o WhatsApp
        let mensagem = `*PEDIDO DELIVERY - De Quintal*%0A------------------------------------%0A`;
        let total = 0;

        this.carrinho.forEach(item => {
            if (item.quantidade > 0) {
                const subtotal = item.preco * item.quantidade;
                total += subtotal;
                // Adiciona o item formatado na mensagem
                mensagem += `*${item.quantidade}x* ${item.nome} - R$ ${subtotal.toFixed(2).replace('.', ',')}%0A`;
            }
        });

        mensagem += `------------------------------------%0A*TOTAL A PAGAR: R$ ${total.toFixed(2).replace('.', ',')}*%0A%0A`;
        mensagem += `*Por favor, informe seu nome e endereço para a entrega.*`;
        
        // Cria o link do WhatsApp (usa encodeURIComponent para garantir que a URL seja válida)
        const mensagemEncoded = encodeURIComponent(mensagem);
        const urlWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${mensagemEncoded}`;
        
        // Abre o link em nova aba
        window.open(urlWhatsApp, '_blank');
    }
};

// Inicia o aplicativo quando o HTML estiver totalmente carregado
document.addEventListener('DOMContentLoaded', () => {
    appDelivery.init();
});