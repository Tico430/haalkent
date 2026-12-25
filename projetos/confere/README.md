# Confere

Verifica páginas HTML locais antes da publicação. Procura arquivos ausentes, caminhos fora da pasta, âncoras inexistentes e IDs repetidos. Foi usado para revisar a própria coleção.

```sh
python projetos/confere/confere.py projetos
```

A pasta indicada é a raiz do site. Caminhos com barra inicial partem dela. A ferramenta entende `index.html` em diretórios e ignora parâmetros de consulta. Em caso de erro, indica arquivo e linha quando disponíveis.

O código de saída é 0 para sucesso, 1 para problemas de links e 2 para erros de entrada. Usa Python 3.10+ e somente a biblioteca padrão.

O analisador lê `a`, `img`, `link` e `script` no HTML estático. Não executa JavaScript, não interpreta o CSS e não visita URLs externas.
