# Acervo

API de empréstimos de uma biblioteca pequena. Cada registro é um exemplar físico. Se dois leitores tentarem retirar o mesmo livro, um índice único parcial do SQLite impede o segundo empréstimo enquanto o primeiro estiver aberto.

## Executar

Na raiz do repositório, use Python 3.10 ou superior.

```sh
python projetos/acervo/api.py
```

Abra http://127.0.0.1:8080/ e cadastre um livro. Empreste, devolva e consulte o histórico. Para escolher outro arquivo ou porta, use `--banco teste.db --porta 8081`. Encerre com Ctrl+C.

## Rotas

| Método | Caminho | Corpo JSON | Resultado |
|---|---|---|---|
| GET | /livros | — | Exemplares e empréstimos ativos |
| POST | /livros | `{"titulo":"O farol","autor":"Ana"}` | 201 e o identificador |
| POST | /livros/1/emprestar | `{"leitor":"Bia"}` | 201 ou 409 se indisponível |
| POST | /livros/1/devolver | `{}` | 200 ou 409 se já devolvido |
| GET | /livros/1/historico | — | Histórico com datas UTC |

As requisições POST usam `Content-Type: application/json`. Uma rota inexistente retorna 404 e campos inválidos retornam 400.

O servidor escuta apenas em loopback e não possui login. Use dados fictícios para testar. O GitHub Pages exibe a documentação, mas o servidor é executado localmente.
