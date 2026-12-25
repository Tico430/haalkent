# Turno

Reserve salas e veja onde dois horários entram em conflito no mesmo dia.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/turno/) · [Ver todos os projetos](../)

![Tela de Turno](../capas/turno.webp)

## Experimente

Procure uma janela livre entre 8h e 20h. Tente sobrepor uma reserva na mesma sala e depois em outra.

## Como funciona

O sistema compara os intervalos em minutos. Uma reserva que começa no instante em que outra termina é permitida. A agenda é uma demonstração local com dados de exemplo no primeiro acesso.

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/turno/. Os estilos e utilitários compartilhados estão na pasta superior.
