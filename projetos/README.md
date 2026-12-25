# Projetos de desenvolvimento de sistemas

[**Abrir a vitrine**](https://tico430.github.io/haalkent/projetos/) · [Casos de uso](./CASOS.md) · [Testes](./testes/)

| Projeto | O que faz | Tecnologias | Executar |
| --- | --- | --- | --- |
| [Pingo](./pingo/) | Desenhe em uma grade de pixels, preencha áreas e exporte a arte em PNG transparente. | Canvas / JavaScript | [Abrir demo](https://tico430.github.io/haalkent/projetos/pingo/) |
| [Bancada](./bancada/) | Organize chamados de suporte por setor, prioridade e etapa de atendimento. | JavaScript / LocalStorage | [Abrir demo](https://tico430.github.io/haalkent/projetos/bancada/) |
| [Oficina de cartaz](./cartaz/) | Monte um cartaz com formas geométricas, tipografia e cores à sua escolha. | Canvas / JavaScript | [Abrir demo](https://tico430.github.io/haalkent/projetos/cartaz/) |
| [Trilha](./trilha/) | Mude as paredes de um mapa e acompanhe a busca pelo caminho mais curto. | Algoritmos / JavaScript | [Abrir demo](https://tico430.github.io/haalkent/projetos/trilha/) |
| [Acervo](./acervo/) | Cadastre exemplares, empreste livros e consulte devoluções em uma API local. | Python / SQLite · HTTP | [Rodar localmente](./acervo/README.md) |
| [Giro](./giro/) | Registre entradas e saídas de peças, confira o estoque baixo e baixe o CSV. | JavaScript / CSV | [Abrir demo](https://tico430.github.io/haalkent/projetos/giro/) |
| [Recorte CSV](./recorte/) | Abra uma tabela local, pesquise em todas as colunas e ordene os resultados. | File API / JavaScript | [Abrir demo](https://tico430.github.io/haalkent/projetos/recorte/) |
| [Farol](./farol/) | Acenda todas as luzes do cais em um quebra-cabeça com três tamanhos de mapa. | JavaScript / Matrizes | [Abrir demo](https://tico430.github.io/haalkent/projetos/farol/) |
| [Repor](./repor/) | Transforme o CSV do estoque em um relatório de reposição pronto para imprimir. | Python / CSV · HTML | [Rodar localmente](./repor/README.md) |
| [Contraste](./contraste/) | Teste a legibilidade de duas cores, ajuste o texto e copie o CSS resultante. | JavaScript / WCAG | [Abrir demo](https://tico430.github.io/haalkent/projetos/contraste/) |
| [Turno](./turno/) | Reserve salas e veja onde dois horários entram em conflito no mesmo dia. | JavaScript / Datas | [Abrir demo](https://tico430.github.io/haalkent/projetos/turno/) |
| [Iguais](./iguais/) | Encontre cópias de arquivos pelo conteúdo, mesmo quando os nomes mudam. | Python / Arquivos | [Rodar localmente](./iguais/README.md) |
| [Atlas municipal](./atlas/) | Consulte municípios por UF, filtre pelo nome e guarde os códigos favoritos. | Fetch API / IBGE | [Abrir demo](https://tico430.github.io/haalkent/projetos/atlas/) |
| [Divisa](./divisa/) | Some as despesas de um grupo e calcule os acertos sem perder centavos. | JavaScript / Aritmética | [Abrir demo](https://tico430.github.io/haalkent/projetos/divisa/) |
| [Confere](./confere/) | Revise links, imagens e âncoras de um site estático antes de publicar. | Python / HTMLParser | [Rodar localmente](./confere/README.md) |
| [Relembra](./relembra/) | Crie cartões de estudo e reveja as perguntas que precisarem de outra rodada. | JavaScript / Filas | [Abrir demo](https://tico430.github.io/haalkent/projetos/relembra/) |

## Como executar

Para rodar os exemplos web, abra um terminal na raiz do repositório e execute o servidor estático. Os arquivos são módulos JavaScript sem etapa de compilação.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra http://127.0.0.1:8000/projetos/. As demos com persistência usam o armazenamento do navegador. Não há sincronização de contas. O Atlas consulta o IBGE quando o botão de consulta é acionado. As demais demos dispensam serviços externos.

Os quatro projetos em Python usam só a biblioteca padrão do Python 3.10 ou superior. Cada pasta inclui comandos de execução. No Windows, se o comando `python` não estiver disponível, tente `py`.

## Como testar

Na raiz do repositório, com Python 3.10+ e Node.js 20+ instalados, execute os comandos abaixo. Nenhum deles precisa instalar pacotes.

```sh
node --test projetos/testes/web.test.js
python -m unittest discover -s projetos/testes
python projetos/confere/confere.py projetos
```

O primeiro comando testa as regras de cálculo e os algoritmos. O segundo usa arquivos temporários e sobe a API de testes em uma porta local livre. O terceiro verifica os caminhos de fotos, scripts, estilos e links internos no HTML.

## Organização

Os projetos web compartilham [estilos básicos](./base.css) e [funções de interface](./base.js). Cada pasta mantém sua própria lógica. Módulos como [busca.js](./trilha/busca.js) e [conta.js](./divisa/conta.js) não dependem do navegador e podem ser testados com o Node.

## Referências de estudo

- [JavaScript30, de Wes Bos](https://github.com/wesbos/JavaScript30) inspirou o uso de eventos e do Canvas com JavaScript puro.
- [Vanilla Web Projects, de Brad Traversy](https://github.com/bradtraversy/vanillawebprojects) foi referência para organizar pequenas aplicações em pastas e publicar demos.
- [sqlite-utils, de Simon Willison](https://github.com/simonw/sqlite-utils) foi referência para trabalhar com ferramentas de terminal e dados locais.

As interfaces, exemplos e implementações desta coleção foram criados para os casos de uso descritos acima.
