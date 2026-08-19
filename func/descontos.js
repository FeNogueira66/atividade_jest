function calcularDesconto(valor){
    if(valor <= 0){
        throw new Error("Valor de compra invalido");
    }

    if(valor >= 100 && valor <= 499.99){
        return valor * 0.9; //Desconto de 10%
    }

    if(valor >= 500){
        return valor * 0.8; //Desconto de 20%
    }

    return valor;
}

function classificarCliente(totalCompra){
    if(totalCompra <= 0){
        throw new Error("Valor de compra invalido");
    }

    if(totalCompra < 1000){
        return "cliente bronze";
    }

    if(totalCompra >= 1000 && totalCompra < 5000){
        return "cliente prata";
    }

    if(totalCompra >= 5000){
        return "cliente ouro";
    }


}

module.exports ={
    calcularDesconto,
    classificarCliente
}