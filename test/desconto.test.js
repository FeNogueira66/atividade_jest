const { calcularDesconto } = require('../func/descontos');
const { classificarCliente } = require('../func/descontos');

describe('calcularDesconto', () => {
    test('compras de 50 não recebe desconto', () => {
        expect(calcularDesconto(50)).toBe(50);
    });

    test('compras de 99 não recebe desconto', () => {
        expect(calcularDesconto(99)).toBe(99);
    });

    test('compras de 100 recebe desconto de 10%', () => {
        expect(calcularDesconto(100)).toBe(90);
    });

    test('compras de 101 recebe desconto de 10%', () => {
        expect(calcularDesconto(101)).toBe(90.9);
    });

    test('compras de 499 recebe desconto de 10%', () => {
        expect(calcularDesconto(499)).toBe(449.1);
    });

    test('compras de 500 recebe desconto de 20%', () => {
        expect(calcularDesconto(500)).toBe(400);
    });

    test('compras de 501 recebe desconto de 20%', () => {
        expect(calcularDesconto(501)).toBe(400.8);
    });

    test('compras de 1.000 recebe desconto de 20%', () => {
        expect(calcularDesconto(1000)).toBe(800);
    }); 

    test('compras com valor igual a 0 não devem ser aceitas', () => {
        expect(() => calcularDesconto(0)).toThrow("Valor de compra invalido");
    });

    test('compras com valor final negativo não devem ser aceitas', () => {
        expect(() => calcularDesconto(-100)).toThrow("Valor de compra invalido");
    });

});

describe('classificarCliente', () => {
    test('compras de 500 são classificadas como cliente bronze', () => { /*Compras menores que 1000 */
        expect(classificarCliente(500)).toBe("cliente bronze");
    });

    test('compras de 6000 são classificadas como cliente ouro', () => { /*Compras maiores ou iguais a 5000 */
        expect(classificarCliente(6000)).toBe("cliente ouro");
    });

    test('compras de valor 0 não devem ser aceitas', () => { /*Compras menores que 1000 */
        expect(() => classificarCliente(0)).toThrow("Valor de compra invalido");
    });
})



//11. Por que é importante testar os valores 99, 100 e 101?
/* R: É importante testar esse valores para garantir que a lógica de desconto está funcionando a partir dos limites definidos */

//12. Por que é importante testar os valores 499, 500 e 501?
/* R: É importante testar esses valores para garantir que a lógica de desconto está funcionando a partir dos limites definidos */

//13. Testar apenas uma compra de R$ 200 seria suficiente para garantir que a função está correta?xplique.
/* R: Não, seria necessário testar vários valores para garantir que a lógica de desconto está funcionando em todos os casos. */