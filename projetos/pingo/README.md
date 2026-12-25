# Pingo

Desenhe em uma grade de pixels, preencha áreas e exporte a arte em PNG transparente.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/pingo/) · [Ver todos os projetos](../)

![Tela de Pingo](../capas/pingo.webp)

## Experimente

Pinte o personagem, use o balde numa área vazia e desfaça uma pincelada. O PNG sai em 512 × 512, sem a grade.

## Como funciona

O traço interpola casas entre eventos de ponteiro. O balde percorre uma fila de vizinhos da mesma cor. Até 50 estados são preservados para desfazer.

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/pingo/. Os estilos e utilitários compartilhados estão na pasta superior.
