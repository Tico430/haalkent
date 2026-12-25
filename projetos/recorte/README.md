# Recorte CSV

Abra uma tabela local, pesquise em todas as colunas e ordene os resultados.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/recorte/) · [Ver todos os projetos](../)

![Tela de Recorte CSV](../capas/recorte.webp)

## Experimente

Importe o CSV do Giro. Selecione uma coluna para ordenar, clique outra vez para inverter a ordem e filtre por parte do nome.

## Como funciona

O leitor reconhece campos com quebra de linha, aspas duplicadas e separadores dentro de aspas. Aceita até 2 MB, 50 mil registros e 100 colunas por arquivo UTF-8. A ordenação usa comparação textual com números naturais.

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/recorte/. Os estilos e utilitários compartilhados estão na pasta superior.
