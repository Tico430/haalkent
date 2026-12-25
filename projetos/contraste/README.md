# Contraste

Teste a legibilidade de duas cores, ajuste o texto e copie o CSS resultante.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/contraste/) · [Ver todos os projetos](../)

![Tela de Contraste](../capas/contraste.webp)

## Experimente

Escolha cinzas próximos e clique em Ajustar para AA. Troque o fundo e copie o novo CSS.

## Como funciona

A decisão usa a razão de contraste antes do arredondamento. A sugestão mistura o texto com preto ou branco até atingir 4,5 para texto normal. O resultado avalia só o contraste das cores sólidas, sem validar a página inteira.

[Referência de cálculo da W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/contraste/. Os estilos e utilitários compartilhados estão na pasta superior.
