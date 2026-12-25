# Farol

Acenda todas as luzes do cais em um quebra-cabeça com três tamanhos de mapa.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/farol/) · [Ver todos os projetos](../)

![Tela de Farol](../capas/farol.webp)

## Experimente

Mude o tamanho do tabuleiro, use a dica e tente apagar um erro com Desfazer. Cada toque afeta a própria casa e seus vizinhos ortogonais.

## Como funciona

O mapa nasce a partir de todas as luzes acesas, com uma sequência de toques reversíveis. O conjunto de movimentos pendentes fornece uma solução possível, sem garantir a mais curta.

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/farol/. Os estilos e utilitários compartilhados estão na pasta superior.
