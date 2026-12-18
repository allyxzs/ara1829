<p align="center"><img src="assets/demo.gif" alt="ARA 1829 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1829 logo" width="120"></p>

# ARA 1829 — Calculadora de Pase de Ciudad

**¿El pase de ciudad se paga solo? Cuenta los talones antes de comprar.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1829/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1829 comprueba si un pase de atracciones de ciudad merece la pena: suma las atracciones incluidas que realmente piensas visitar, añade el valor del transporte, encuentra el punto de equilibrio (cuántas atracciones más caras cubren el pase) y marca días saturados de horas de visita.

- Interfaz de talones perforados que tocas para armar la pila
- Punto de equilibrio, ahorro, retorno y control de horas por día
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión

## Interfaz

![ARA 1829](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript en Node 22+, type stripping nativo)

```bash
./bin/ara1829 demo
./bin/ara1829 calculate exemplo/pass.json
./bin/ara1829 grafico assets/grafico.svg
./bin/ara1829 serve   # http://127.0.0.1:18290
make check
```

## Demo determinista

```text
ARA 1829 — City Pass Calculator (demo, 2026-12-18)
pass 109 · 2 days · transport 9/day · 4 included attractions
included value 143 · savings 34 · return 31.19% · break-even 4 attractions
```

## Entrada de ejemplo

Mira [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1829","porta":18290}` |
| GET | `/api/demo` | Resultado de la demo determinista |
| POST | `/api/calculate` | Calcular desde JSON |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Los precios de atracciones y condiciones del pase son los valores que introduces — los pases cambian inclusiones, exigen reserva o excluyen exposiciones especiales. Esto **no** sustituye las condiciones oficiales del operador del pase; confirma qué incluye y si requiere reserva horaria antes de comprar.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
