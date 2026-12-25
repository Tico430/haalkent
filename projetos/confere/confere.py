"""Verifica links internos de uma pasta HTML sem fazer requisições de rede."""

import argparse
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Pagina(HTMLParser):
    def __init__(self, arquivo):
        super().__init__()
        self.ids = Counter()
        self.links = []
        self.feed(arquivo.read_text(encoding="utf-8-sig"))
        self.close()

    def handle_starttag(self, tag, attrs):
        campos = dict(attrs)
        if campos.get("id"):
            self.ids[campos["id"]] += 1
        atributo = {"a": "href", "link": "href", "script": "src", "img": "src"}.get(tag)
        if atributo in campos:
            self.links.append((self.getpos()[0], campos[atributo] or ""))


def verificar(pasta):
    raiz = pasta.resolve()
    paginas = {
        arquivo: Pagina(arquivo)
        for arquivo in sorted(raiz.rglob("*.html"))
        if arquivo.is_file() and arquivo.resolve().is_relative_to(raiz) and not arquivo.is_symlink()
    }
    problemas = []
    for origem, pagina in paginas.items():
        nome = origem.relative_to(raiz)
        for chave, n in pagina.ids.items():
            if n > 1:
                problemas.append(f"{nome} · id duplicado #{chave}")
        for linha, link in pagina.links:
            local = f"{nome}:{linha} · {link}"
            try:
                url = urlsplit(link)
                if url.scheme or url.netloc:
                    continue
                caminho = unquote(url.path)
                destino = origem
                if caminho:
                    base = raiz if caminho.startswith("/") else origem.parent
                    destino = (base / caminho.lstrip("/")).resolve()
                if not destino.is_relative_to(raiz):
                    problemas.append(f"{local} · fora da pasta")
                    continue
                if destino.is_dir():
                    destino = (destino / "index.html").resolve()
                if not destino.is_relative_to(raiz) or not destino.is_file():
                    problemas.append(f"{local} · arquivo ausente")
                elif url.fragment and destino in paginas and unquote(url.fragment) not in paginas[destino].ids:
                    problemas.append(f"{local} · âncora ausente")
            except (ValueError, OSError, RuntimeError):
                problemas.append(f"{local} · caminho inválido")
    return len(paginas), problemas


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pasta", type=Path)
    args = parser.parse_args()
    if not args.pasta.is_dir():
        parser.error("Informe uma pasta.")
    try:
        quantidade, problemas = verificar(args.pasta)
    except (OSError, UnicodeError) as erro:
        parser.error(str(erro))
    if not quantidade:
        parser.error("Nenhum HTML encontrado.")
    for problema in problemas:
        print(problema)
    print(f"{quantidade} páginas · {len(problemas)} problemas")
    return int(bool(problemas))


if __name__ == "__main__":
    raise SystemExit(main())
