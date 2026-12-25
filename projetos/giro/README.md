# Giro

Registre entradas e saídas de peças, confira o estoque baixo e baixe o CSV.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/giro/) · [Ver todos os projetos](../)

![Tela de Giro](../capas/giro.webp)

## Experimente

Registre uma entrada, tente retirar mais do que o saldo e filtre os itens a repor. Baixe o CSV para testar o Recorte ou o Repor.

## Como funciona

O saldo segue o intervalo de 0 a 999999. A comparação com o mínimo identifica o que repor. O arquivo exportado usa ponto e vírgula e aspas escapadas. O histórico local exibe até 50 movimentos.

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/giro/. Os estilos e utilitários compartilhados estão na pasta superior.
