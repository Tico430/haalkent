# Casos de uso

## Do estoque ao relatório

1. Abra o [Giro](https://tico430.github.io/haalkent/projetos/giro/). O exemplo começa com três adaptadores USB-C e um mínimo de oito.
2. Registre a entrada de dois. O saldo passa para cinco. Tente dar saída em seis unidades e observe a validação.
3. Baixe o CSV e abra no [Recorte](https://tico430.github.io/haalkent/projetos/recorte/). Busque por `adaptador` para conferir a linha alterada.
4. Na raiz do repositório, com o arquivo baixado na mesma pasta, rode o comando abaixo.

```sh
python projetos/repor/repor.py estoque.csv --saida compras.html
```

O relatório deve indicar que faltam três adaptadores. O [teste de integração](./testes/web.test.js) cobre um nome com acento, aspas e ponto e vírgula. Tente repetir com outra peça.

## Dois empréstimos para o mesmo exemplar

Abra o [Acervo](./acervo/README.md), cadastre um livro e abra o painel em duas abas. Sem recarregar a segunda, registre um empréstimo na primeira. Ao tentar emprestar o mesmo exemplar na segunda, a API retorna 409.

O [índice parcial](./acervo/schema.sql) restringe apenas os registros sem devolução. Um índice único simples em `livro_id` impediria até um novo empréstimo depois da devolução. O [teste de concorrência](./testes/test_python.py) envia os dois pedidos em paralelo.

## Alterar as regras de um mapa

No [Trilha](https://tico430.github.io/haalkent/projetos/trilha/), leve o destino para perto do início e desenhe uma parede entre os dois. A rota pode ficar maior mesmo sem mudar a distância em linha reta.

A [fila de busca](./trilha/busca.js) visita as casas em ordem de distância. Um desafio para estender o projeto é criar terrenos onde entrar em uma casa de areia custa dois passos. Nesse caso, comparar só a quantidade de casas já não basta.

## Um centavo de diferença

No [Divisa](https://tico430.github.io/haalkent/projetos/divisa/), inicie um grupo com três pessoas. Registre R$ 10,00 pagos pela primeira. Cada uma das outras duas deve pagar R$ 3,33 a ela. A primeira fica com R$ 3,34 do custo.

Experimente mudar quem pagou e veja como as transferências se reorganizam. O [cálculo](./divisa/conta.js) divide o valor em centavos e distribui o resto por ordem de cadastro.
