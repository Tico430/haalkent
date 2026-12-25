# Repor

Transforma o arquivo CSV do [Giro](https://tico430.github.io/haalkent/projetos/giro/) em uma lista de reposição pronta para imprimir. O relatório mostra somente itens abaixo do mínimo, em ordem decrescente de quantidade faltante.

```sh
python projetos/repor/repor.py projetos/repor/exemplo.csv --saida compras.html
```

Abra `compras.html` no navegador. O exemplo precisa de 8 unidades em 3 itens. Para usar seu estoque, clique em **Baixar CSV** no Giro e substitua o caminho do exemplo pelo do arquivo baixado.

Use Python 3.10+ e um CSV UTF-8 separado por ponto e vírgula. O cabeçalho é `Componente;Unidades;Mínimo`. Linhas com quantidades inválidas aparecem no rodapé do relatório. A ferramenta preserva arquivos de saída já existentes.
