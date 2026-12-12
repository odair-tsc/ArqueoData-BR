# Dashboard ArqueoData BR

O dashboard usa o `index.html` da raiz do repositório. Os estilos, scripts e dados ficam na pasta `dashboard/`.


## Abrir localmente

Na raiz do repositório, execute:

```bash
python -m http.server 8000
```

Abra [http://localhost:8000/](http://localhost:8000/). O mapa usa Leaflet e tiles do OpenStreetMap, que precisam de conexão com a internet.

## Atualizar os dados

O arquivo `dashboard/data/sitios_ms.json` é derivado de `data/processed/cruzamento_sitios_municipios.csv` e contém somente os registros do Mato Grosso do Sul. Gere novamente com:

```bash
python dashboard/scripts/build_data.py
```
