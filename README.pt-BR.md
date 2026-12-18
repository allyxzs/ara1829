<p align="center"><img src="assets/demo.gif" alt="ARA 1829 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1829 logo" width="120"></p>

# ARA 1829 — Calculadora de Passe da Cidade

**O passe da cidade se paga? Conte os canhotos antes de comprar.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1829/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1829 verifica se um passe de atrações da cidade vale a pena: soma as atrações incluídas que você realmente pretende visitar, adiciona o valor do transporte, encontra o ponto de equilíbrio (quantas atrações mais caras cobrem o passe) e sinaliza dias lotados de horas de visita.

- Interface de canhotos perfurados que você toca para montar a pilha
- Ponto de equilíbrio, economia, retorno e checagem de horas por dia
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline

## Interface

![ARA 1829](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript no Node 22+, type stripping nativo)

```bash
./bin/ara1829 demo
./bin/ara1829 calculate exemplo/pass.json
./bin/ara1829 grafico assets/grafico.svg
./bin/ara1829 serve   # http://127.0.0.1:18290
make check
```

## Demo determinística

```text
ARA 1829 — City Pass Calculator (demo, 2026-12-18)
pass 109 · 2 days · transport 9/day · 4 included attractions
included value 143 · savings 34 · return 31.19% · break-even 4 attractions
```

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1829","porta":18290}` |
| GET | `/api/demo` | Resultado da demo determinística |
| POST | `/api/calculate` | Calcular a partir de JSON |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Preços das atrações e condições do passe são os valores que você digita — passes mudam inclusões, exigem reserva ou excluem exposições especiais. Isto **não** substitui as condições oficiais da operadora do passe; confirme o que está incluído e se é preciso reservar horário antes de comprar.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
