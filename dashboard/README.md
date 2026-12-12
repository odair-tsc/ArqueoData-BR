# Dashboard ArqueoData BR

Painel estático para explorar os sítios arqueológicos associados aos municípios de Mato Grosso do Sul. O recorte estadual mantém a consulta leve para publicação no GitHub Pages.

## Abrir localmente

Na raiz do repositório, inicie um servidor HTTP:

```bash
python -m http.server 8000
```

Abra [http://localhost:8000/dashboard/](http://localhost:8000/dashboard/). O mapa utiliza Leaflet e os tiles do OpenStreetMap, que precisam de conexão com a internet.

## Atualizar os dados

O arquivo `data/sitios_ms.json` é derivado de `data/processed/cruzamento_sitios_municipios.csv` e contém somente os registros cuja UF é `MS`.

Na raiz do repositório, execute:

```bash
python dashboard/scripts/build_data.py
```

O painel é organizado em `index.html`, `styles.css` e `app.js`. A página não precisa de etapa de compilação nem de dependências JavaScript instaladas.
