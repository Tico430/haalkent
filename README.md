# Minha Agenda Digital

Agenda de tarefas feita com HTML, CSS e JavaScript. O Supabase cuida do login, cadastro e armazenamento das tarefas.

## Banco de dados

O arquivo [supabase/migrations/20261225171500_tarefas.sql](supabase/migrations/20261225171500_tarefas.sql) cria a tabela `tarefas` e configura as permissões de acesso. Ele não apaga tarefas existentes.

Para configurar o banco:

1. Abra o projeto usado no `index.html` no painel do Supabase.
2. Entre em SQL Editor, crie uma consulta, cole o conteúdo da migração e execute.
3. Confira se a tabela `tarefas` apareceu no Table Editor e se a autenticação por e-mail está habilitada.

O endereço do projeto e a chave pública já ficam no `index.html`. Não coloque chaves secretas ou senhas do banco nesse arquivo.

## Teste

Abra o site, crie uma conta e confirme o e-mail, se necessário. Adicione uma tarefa, edite, conclua e recarregue a página. Entre com outra conta para conferir se as tarefas permanecem separadas.
