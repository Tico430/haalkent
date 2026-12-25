# Atlas municipal

Consulte municípios por UF, filtre pelo nome e guarde os códigos favoritos.

[Usar no navegador](https://tico430.github.io/haalkent/projetos/atlas/) · [Ver todos os projetos](../)

![Tela de Atlas municipal](../capas/atlas.webp)

## Experimente

Busque uma das cidades da amostra, favorite e copie seu código. Escolha uma UF e clique em Consultar IBGE para carregar a lista completa.

## Como funciona

Uma nova consulta cancela a anterior. O último resultado de cada UF e os favoritos ficam no navegador. A primeira tela traz só seis exemplos de Santa Catarina. A consulta completa depende do serviço externo.

[API de localidades](https://servicodados.ibge.gov.br/api/docs/localidades) · [Códigos municipais do IBGE](https://www.ibge.gov.br/explica/codigos-dos-municipios.php)

## Execução local

Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000/projetos/atlas/. Os estilos e utilitários compartilhados estão na pasta superior.
