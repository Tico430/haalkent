# Trilha

Mude as paredes de um mapa e acompanhe a busca pelo caminho mais curto.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/trilha/) · [Ver todos os projetos](../)

![Tela de Trilha](../capas/trilha.webp)

## Experimente

Mova A e B, desenhe uma barreira e inicie a busca. Feche uma ponta para experimentar um mapa sem solução.

## Como funciona

A busca em largura usa uma fila e registra o predecessor de cada casa. Como os passos custam o mesmo, a primeira rota reconstruída é mínima. O custo cresce linearmente com o número de casas.

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/trilha/. Os estilos e utilitários compartilhados estão na pasta superior.
