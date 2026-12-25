# Iguais

Encontra cópias de arquivos em uma pasta, mesmo se os nomes forem diferentes. Funciona em modo de leitura.

```sh
python projetos/iguais/iguais.py projetos
```

Para testar, coloque duas cópias de um texto e um arquivo diferente de mesmo tamanho em uma pasta. Só as cópias devem formar um grupo.

A primeira passagem agrupa os tamanhos. Na segunda, os candidatos são lidos em blocos de 1 MiB e agrupados pelo SHA-256 calculado com `hashlib`. A contagem ignora arquivos vazios, links simbólicos e referências ao mesmo arquivo físico. O total representa bytes lógicos repetidos.

Arquivos inacessíveis podem tornar o relatório parcial. O programa relata erros de leitura e retorna 1 se encontrar algum. Use uma pasta que não esteja sendo alterada durante a leitura. Requer Python 3.10+.
