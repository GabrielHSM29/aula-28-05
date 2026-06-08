function processarPedido (numero) {
    if(numero % 2 === 0) {
        return "Pedido pronto para entregar!";
    } else {
        return "Pedido ainda sendo preparado...";
    }
}

// exemplos
console.log(processarPedido(2)); //Pedido pronto para entregar!
console.log(processarPedido(3)), //Pedido ainda sendo preparado...