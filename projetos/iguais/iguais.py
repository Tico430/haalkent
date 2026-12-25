"""Lista arquivos repetidos. Não move, altera ou remove arquivos."""

import argparse
from collections import defaultdict
import hashlib
import os
from pathlib import Path
import sys


def resumo(arquivo):
    h = hashlib.sha256()
    with arquivo.open("rb") as entrada:
        for bloco in iter(lambda: entrada.read(1024 * 1024), b""):
            h.update(bloco)
    return h.digest()


def duplicados(raiz):
    tamanhos = defaultdict(list)
    grupos = defaultdict(list)
    vistos = set()
    erros = []
    for pasta, _, nomes in os.walk(raiz, onerror=erros.append):
        for nome in nomes:
            arquivo = Path(pasta) / nome
            try:
                if arquivo.is_symlink() or not arquivo.is_file():
                    continue
                info = arquivo.stat()
                identidade = (info.st_dev, info.st_ino)
                if identidade in vistos or info.st_size == 0:
                    continue
                vistos.add(identidade)
                tamanhos[info.st_size].append(arquivo)
            except OSError as erro:
                erros.append(erro)

    for tamanho, arquivos in tamanhos.items():
        if len(arquivos) < 2:
            continue
        for arquivo in arquivos:
            try:
                grupos[tamanho, resumo(arquivo)].append(arquivo.relative_to(raiz))
            except OSError as erro:
                erros.append(erro)
    repetidos = [(n, sorted(lista)) for (n, _), lista in grupos.items() if len(lista) > 1]
    return sorted(repetidos, reverse=True), erros


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pasta", type=Path)
    args = parser.parse_args()
    if not args.pasta.is_dir():
        parser.error("Informe uma pasta existente.")
    repetidos, erros = duplicados(args.pasta)
    excesso = 0
    for tamanho, arquivos in repetidos:
        print(f"\n{len(arquivos)} cópias de {tamanho} bytes")
        for arquivo in arquivos:
            print("  ", arquivo)
        excesso += tamanho * (len(arquivos)-1)
    for erro in erros:
        print(erro, file=sys.stderr)
    print(f"\n{len(repetidos)} grupos · {excesso} bytes repetidos")
    return int(bool(erros))


if __name__ == "__main__":
    raise SystemExit(main())
