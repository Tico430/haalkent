# Francisco · Desenvolvimento de sistemas

[**Ver o portfólio**](https://tico430.github.io/haalkent/projetos/) · [Explorar o código](./projetos/) · [Abrir a agenda](https://tico430.github.io/haalkent/)

Esta coleção reúne 12 aplicativos de navegador e 4 projetos em Python. Cada pasta inclui um exemplo de uso e as decisões por trás da implementação.

| [Pingo](https://tico430.github.io/haalkent/projetos/pingo/) | [Bancada](https://tico430.github.io/haalkent/projetos/bancada/) | [Trilha](https://tico430.github.io/haalkent/projetos/trilha/) |
| --- | --- | --- |
| [![Pato em pixel art](./projetos/capas/pingo.webp)](https://tico430.github.io/haalkent/projetos/pingo/) | [![Chamados por etapa](./projetos/capas/bancada.webp)](https://tico430.github.io/haalkent/projetos/bancada/) | [![Rota em uma grade](./projetos/capas/trilha.webp)](https://tico430.github.io/haalkent/projetos/trilha/) |
| Pintura em Canvas e exportação PNG | Fluxo de atendimento e filtros | Busca em largura com obstáculos |

Para ver um projeto de backend, o [Acervo](./projetos/acervo/) usa uma API em Python com SQLite para controlar empréstimos. O [Giro](./projetos/giro/) e o [Repor](./projetos/repor/) mostram como o mesmo arquivo de estoque passa de um aplicativo web para um relatório em Python.

[Índice dos 16 projetos, instalação e testes](./projetos/README.md) · [Casos de uso para experimentar](./projetos/CASOS.md)

---

## Minha Agenda Digital

[Abrir a agenda](https://tico430.github.io/haalkent/)

Agenda de tarefas feita com HTML, CSS, JavaScript e SQLite.

### Banco de dados

- `database.sql`: estrutura das tabelas de usuários, tarefas e sessão.
- `banco.js`: conexão SQLite e operações do banco.
- `index.html`: tela de login e agenda.

O arquivo SQLite é criado automaticamente no primeiro acesso e salvo no IndexedDB do navegador. A biblioteca sql.js executa o SQL no próprio navegador, sem precisar de servidor ou conta de banco de dados.

### Como usar

Abra o site pelo GitHub Pages, crie um perfil local e adicione suas tarefas. Ao atualizar a página, a sessão e as tarefas continuam salvas. Use o botão Sair para encerrar a sessão.

Para rodar no computador, sirva a pasta por um servidor HTTP local (por exemplo, Live Server), em vez de abrir o HTML diretamente.

O perfil não é uma conta online. Os dados não sincronizam entre dispositivos e não são criptografados; a senha fica armazenada como hash com salt. Não use senhas de outros serviços. Se os dados do site forem apagados pelo navegador, os perfis e tarefas serão removidos. As contas e tarefas do sistema anterior não são importadas automaticamente.

A biblioteca SQLite é carregada do CDN cdnjs (sql.js 1.13.0).
