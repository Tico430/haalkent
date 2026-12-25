"""Gera uma lista de reposição a partir de um CSV de estoque."""

import argparse
import csv
from html import escape
from pathlib import Path


def analisar(entrada):
    tabela = csv.DictReader(entrada, delimiter=";", strict=True)
    if tabela.fieldnames != ["Componente", "Unidades", "Mínimo"]:
        raise ValueError("Cabeçalho esperado: Componente;Unidades;Mínimo")
    faltas, invalidas = [], []
    for linha in tabela:
        nome = (linha["Componente"] or "").strip()
        try:
            atual, minimo = int(linha["Unidades"]), int(linha["Mínimo"])
            if None in linha or not nome or min(atual, minimo) < 0:
                raise ValueError()
        except (TypeError, ValueError):
            invalidas.append(tabela.line_num)
            continue
        if minimo > atual:
            faltas.append((nome, minimo-atual))
    faltas.sort(key=lambda par: (-par[1], par[0].casefold()))
    return faltas, invalidas


def relatorio(faltas, invalidas):
    itens = "".join(f"<tr><td>{escape(nome)}</td><td>{n}</td></tr>" for nome, n in faltas)
    total = sum(n for _, n in faltas)
    aviso = "Linhas ignoradas: " + ", ".join(map(str, invalidas)) if invalidas else ""
    return f"""<!doctype html>
<html lang="pt-BR"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lista de reposição</title>
<style>
body {{max-width:42rem;margin:8vh auto;padding:0 1rem;font:1rem/1.5 system-ui;color:#123253}}
table {{width:100%;text-align:left;border-collapse:collapse}}
td, th {{padding:12px;border-bottom:1px solid #ccc;overflow-wrap:anywhere}}
th {{background:#edf4ff}} td:last-child {{font-weight:bold}}
</style>
<h1>Lista de reposição</h1>
<p>{total} unidades para atingir o mínimo de {len(faltas)} componentes.</p>
<table><thead><tr><th>Componente</th><th>Faltam</th></tr></thead><tbody>{itens}</tbody></table>
<p>{aviso}</p></html>"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", type=Path)
    parser.add_argument("--saida", type=Path, default=Path("reposicao.html"))
    args = parser.parse_args()
    try:
        with args.csv.open(encoding="utf-8-sig", newline="") as entrada:
            faltas, invalidas = analisar(entrada)
        if args.saida.suffix.lower() != ".html":
            parser.error("A saída precisa ter a extensão .html")
        with args.saida.open("x", encoding="utf-8") as saida:
            saida.write(relatorio(faltas, invalidas))
    except FileExistsError:
        parser.error("O relatório já existe. Escolha outro nome com --saida.")
    except (OSError, ValueError, csv.Error) as erro:
        parser.error(str(erro))
    for nome, qtd in faltas:
        print(f"{qtd:>4} × {nome}")
    if invalidas:
        print("Linhas ignoradas:", *invalidas)
    print(f"Relatório salvo em {args.saida}")


if __name__ == "__main__":
    main()
