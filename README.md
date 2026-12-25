# Minha Agenda Digital

Agenda de tarefas feita com HTML, CSS, JavaScript e SQLite.

## Banco de dados

- `database.sql`: estrutura das tabelas de usuários, tarefas e sessão.
- `banco.js`: conexão SQLite e operações do banco.
- `index.html`: tela de login e agenda.

O arquivo SQLite é criado automaticamente no primeiro acesso e salvo no IndexedDB do navegador. A biblioteca sql.js executa o SQL no próprio navegador, sem precisar de servidor ou conta de banco de dados.

## Como usar

Abra o site pelo GitHub Pages, crie um perfil local e adicione suas tarefas. Ao atualizar a página, a sessão e as tarefas continuam salvas. Use o botão Sair para encerrar a sessão.

Para rodar no computador, sirva a pasta por um servidor HTTP local (por exemplo, Live Server), em vez de abrir o HTML diretamente.

O perfil não é uma conta online. Os dados não sincronizam entre dispositivos e não são criptografados; a senha fica armazenada como hash com salt. Não use senhas de outros serviços. Se os dados do site forem apagados pelo navegador, os perfis e tarefas serão removidos. As contas e tarefas do sistema anterior não são importadas automaticamente.

A biblioteca SQLite é carregada do CDN cdnjs (sql.js 1.13.0).
