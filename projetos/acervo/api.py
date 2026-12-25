"""API local de circulação de livros. Execute com python api.py."""

import argparse
import json
import re
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

PASTA = Path(__file__).resolve().parent


def conectar(arquivo):
    db = sqlite3.connect(arquivo)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def campo(dados, nome):
    valor = dados.get(nome)
    if not isinstance(valor, str) or not 1 <= len(valor.strip()) <= 100:
        raise ValueError(f"Confira o campo {nome}. Use de 1 a 100 caracteres.")
    return valor.strip()


def atender(db, metodo, caminho, dados):
    if metodo == "GET" and caminho == "/livros":
        rows = db.execute("""
            SELECT l.id, l.titulo, l.autor, e.leitor, e.inicio
              FROM livros AS l
              LEFT JOIN emprestimos AS e
                ON e.livro_id = l.id AND e.devolucao IS NULL
             ORDER BY l.id DESC
        """)
        return 200, [dict(row) for row in rows]

    if metodo == "POST" and caminho == "/livros":
        titulo, autor = campo(dados, "titulo"), campo(dados, "autor")
        novo = db.execute("INSERT INTO livros(titulo,autor) VALUES (?,?)", (titulo, autor))
        return 201, {"id": novo.lastrowid, "titulo": titulo, "autor": autor}

    rota = re.fullmatch(r"/livros/([1-9][0-9]{0,17})/(emprestar|devolver|historico)", caminho)
    if not rota:
        return 404, {"erro": "Rota inexistente."}
    codigo, acao = rota.groups()
    if not db.execute("SELECT 1 FROM livros WHERE id = ?", (codigo,)).fetchone():
        return 404, {"erro": "Exemplar desconhecido."}

    if metodo == "GET" and acao == "historico":
        rows = db.execute("""
            SELECT leitor, inicio, devolucao FROM emprestimos
             WHERE livro_id = ? ORDER BY id DESC
        """, (codigo,))
        return 200, [dict(row) for row in rows]

    if metodo == "POST" and acao == "emprestar":
        leitor = campo(dados, "leitor")
        try:
            db.execute("INSERT INTO emprestimos(livro_id,leitor) VALUES (?,?)", (codigo, leitor))
        except sqlite3.IntegrityError:
            return 409, {"erro": "Este exemplar já está emprestado."}
        return 201, {"leitor": leitor}

    if metodo == "POST" and acao == "devolver":
        atualizado = db.execute("""
            UPDATE emprestimos SET devolucao = CURRENT_TIMESTAMP
            WHERE livro_id = ? AND devolucao IS NULL
        """, (codigo,))
        if not atualizado.rowcount:
            return 409, {"erro": "Este exemplar já está disponível."}
        return 200, {"disponivel": True}

    return 405, {"erro": "Método inválido para esta rota."}


class API(BaseHTTPRequestHandler):
    def responder(self, status, resultado):
        pagina = isinstance(resultado, bytes)
        corpo = resultado if pagina else json.dumps(resultado, ensure_ascii=False).encode()
        self.send_response(status)
        tipo = "text/html" if pagina else "application/json"
        self.send_header("Content-Type", tipo + "; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(corpo)

    def processar(self):
        caminho = urlsplit(self.path).path
        porta = self.server.server_port
        if self.headers.get("Host") not in (f"127.0.0.1:{porta}", f"localhost:{porta}"):
            return self.responder(403, {"erro": "Use o endereço local."})
        if self.command == "GET" and caminho == "/":
            return self.responder(200, (PASTA / "painel.html").read_bytes())
        dados = {}
        try:
            if self.command == "POST":
                if self.headers.get_content_type() != "application/json":
                    return self.responder(415, {"erro": "Envie JSON."})
                tamanho = int(self.headers.get("Content-Length", "0"))
                if not 0 < tamanho <= 8192:
                    return self.responder(400, {"erro": "Envie de 1 a 8192 bytes."})
                dados = json.loads(self.rfile.read(tamanho))
                if not isinstance(dados, dict):
                    raise ValueError("Envie um objeto JSON.")
            with closing(conectar(self.server.arquivo)) as db, db:
                resultado = atender(db, self.command, caminho, dados)
        except (json.JSONDecodeError, UnicodeDecodeError, RecursionError):
            resultado = 400, {"erro": "JSON inválido."}
        except ValueError as erro:
            resultado = 400, {"erro": str(erro)}
        except sqlite3.Error:
            resultado = 503, {"erro": "Banco indisponível."}
        self.responder(*resultado)

    do_GET = do_POST = processar


def servidor(arquivo, porta):
    with closing(conectar(arquivo)) as db:
        db.executescript((PASTA / "schema.sql").read_text(encoding="utf-8"))
    httpd = ThreadingHTTPServer(("127.0.0.1", porta), API)
    httpd.arquivo = arquivo
    return httpd


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--banco", default=PASTA / "livros.db")
    parser.add_argument("--porta", type=int, default=8080)
    args = parser.parse_args()
    with servidor(args.banco, args.porta) as httpd:
        print(f"Abra http://127.0.0.1:{httpd.server_port}/")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
