# ArqueoData BR

**Base de dados geoespaciais de sítios arqueológicos brasileiros**

O **ArqueoData BR** é um projeto de organização, preparação e integração de dados de sítios arqueológicos registrados pelo Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN) com informações territoriais da malha municipal do Instituto Brasileiro de Geografia e Estatística (IBGE).

O objetivo é disponibilizar uma base tratada e documentada que possa ser reutilizada em projetos de análise de dados, geoprocessamento, pesquisa e visualização. A base também pode apoiar estudos sobre patrimônio arqueológico, distribuição territorial e possíveis relações com variáveis ambientais e climáticas.

> **Escopo:** este repositório reúne os dados tratados e os notebooks utilizados no processamento. Um dashboard para consulta e visualização é uma iniciativa complementar.

## Dashboard

- [ArqueoData-BR](https://odair-tsc.github.io/ArqueoData-BR/)


## Objetivos

- Organizar os registros de sítios arqueológicos disponibilizados pelo IPHAN.
- Selecionar e padronizar campos relevantes para análises futuras.
- Verificar a consistência das coordenadas geográficas.
- Relacionar espacialmente os sítios aos municípios e estados brasileiros usando a malha territorial do IBGE.
- Disponibilizar os dados tratados para reutilização em outros projetos.

## Fontes de dados

- **IPHAN:** dados cadastrais, classificatórios e espaciais dos bens arqueológicos.
- **IBGE:** malha territorial municipal utilizada para identificar o município e a unidade da federação associados a cada sítio.

Consulte as fontes oficiais para obter os dados originais, verificar suas versões e conferir as condições de uso e redistribuição. A versão e a data de referência exatas dos arquivos utilizados devem ser informadas na documentação da versão publicada.

## Fluxo de processamento

O processamento foi organizado em quatro notebooks, seguindo a sequência abaixo.

| Notebook | Etapa | Descrição |
|---|---|---|
| `01_exploracao_sitios.ipynb` | Exploração dos dados do IPHAN | Análise inicial para conhecer a estrutura, os campos e as características da base de sítios arqueológicos. |
| `02_preparacao_sitios_.ipynb` | Preparação dos dados do IPHAN | Seleção dos campos considerados úteis, padronização dos nomes e remoção de registros com coordenadas inválidas. |
| `03_analise_e_limpeza.ipybn`| Preparação da malha do IBGE | Exploração e preparação da malha municipal, mantendo os campos territoriais relevantes para as análises e para o relacionamento espacial. |
| `04_analise_sitios_por_municipios.ipynb` | Cruzamento espacial | Integração das coordenadas dos sítios arqueológicos com os polígonos municipais do IBGE, associando os registros aos municípios e estados correspondentes. |


## Preparação dos dados do IPHAN

A base original contém informações cadastrais, classificatórias e espaciais dos bens arqueológicos.

### Campos mantidos

Na etapa de preparação, foram selecionados os seguintes campos:

| Campo original | Campo após padronização | Descrição |
|---|---|---|
| `id` | `id` | Identificador interno do registro na base de origem. |
| `id_bem` | `id_bem` | Identificador numérico do bem arqueológico. |
| `identificacao_bem` | `nome` | Nome ou identificação atribuída ao bem arqueológico. |
| `co_iphan` | `codigo_nacional` | Código de identificação do bem utilizado pelo IPHAN. |
| `codigo_iphan` | `codigo_iphan` | Código de classificação utilizado pelo IPHAN. |
| `ds_natureza` | `natureza` | Descrição da natureza do bem. |
| `ds_classificacao` | `classificacao` | Descrição da classificação do bem. |
| `ds_tipo_bem` | `tipo_bem` | Descrição do tipo de bem. |
| `sintese_bem` | `descricao` | Resumo descritivo das características do bem. |
| `dt_cadastro` | `data_cadastro` | Data de cadastro do bem na base. |
| `geometry` | `geometry` | Geometria que representa a localização do bem. |

Os demais campos da base original não foram selecionados nesta etapa por não terem sido considerados necessários para as análises previstas.

### Sistema de referência de coordenadas

O sistema de referência informado para as geometrias de entrada é:

- **EPSG:** `4674`
- **Nome:** SIRGAS 2000
- **Tipo:** Geographic 2D CRS
- **Unidade das coordenadas:** graus
- **Datum:** Sistema de Referência Geocêntrico para as Américas 2000
- **Elipsoide:** GRS 1980
- **Meridiano principal:** Greenwich

As coordenadas geográficas foram utilizadas na etapa de relacionamento espacial com os polígonos municipais. É importante conferir o CRS de todas as camadas antes de realizar operações geográficas.

### Registros removidos

Durante a verificação das coordenadas, três registros foram removidos por apresentarem valores incompatíveis com o sistema de referência geográfico informado.

| Identificador informado | Identificação na origem | Nome do sítio | Geometria informada |
|---:|---|---|---|
| 1220 | `sitios.fid--74d06450_19fb95f2ac8_-2ef5` | Sítio Arqueológico Rio Araguari 01 | `POINT (-47839085635092 -19.08232)` |
| 12656 | `sitios.fid--74d06450_19fb95f2ac8_-249` | Orla de Parintis - Companhia Têxtil de Castanhal | `POINT (530046 9710233)` |
| 28605 | `sitios.fid--74d06450_19fb95f2ac8_3c04` | Calungá | `POINT (-69673793 2803669)` |

Esses registros não foram utilizados no cruzamento espacial. A remoção foi feita para evitar que coordenadas inválidas comprometessem a associação dos sítios aos municípios.

## Preparação da malha municipal do IBGE

O terceiro notebook foi dedicado à exploração e à preparação da malha territorial do IBGE.

A malha contém polígonos que representam os limites dos municípios. Para a integração, foram mantidos os campos considerados relevantes para as análises territoriais, evitando carregar atributos que não seriam utilizados nesta etapa.

A relação entre os pontos dos sítios e os polígonos municipais permite acrescentar informações de localização administrativa aos registros do IPHAN.

## Cruzamento espacial

No quarto notebook, as coordenadas dos sítios arqueológicos foram cruzadas com os polígonos da malha municipal do IBGE.

A operação teve como finalidade identificar em qual município cada ponto está localizado e acrescentar informações como:

| Campo | Descrição |
|---|---|
| `CD_MUN` | Código do município na malha do IBGE. |
| `NM_MUN` | Nome do município. |
| `CD_UF` | Código da unidade da federação. |
| `NM_UF` | Nome do estado. |
| `SIGLA_UF` | Sigla da unidade da federação. |
| `AREA_KM2` | Área do município, em quilômetros quadrados, conforme o atributo da malha utilizada. |
| `index_right` | Índice do polígono correspondente na operação de junção espacial. Campo técnico do processamento. |

O resultado reúne os atributos selecionados do IPHAN e os dados territoriais obtidos a partir da malha municipal.

## Registros fora da malha municipal

Durante o cruzamento espacial, foram identificados **270 sítios que não foram associados a nenhum polígono da malha utilizada**.

A inspeção desses casos indicou situações que podem estar relacionadas a:

- localização em ilhas ou áreas costeiras;
- proximidade ou inconsistências em limites territoriais;
- áreas não cobertas pela malha utilizada;
- possíveis erros nas coordenadas.

Essas possibilidades são observações levantadas durante a análise, e não uma classificação definitiva para cada registro. Portanto, os 270 casos devem ser considerados como registros sem correspondência espacial na malha utilizada, até que sejam avaliados individualmente.

A ausência de correspondência não significa, por si só, que o sítio arqueológico não exista ou que seu registro esteja necessariamente incorreto. Também pode refletir diferenças de cobertura, escala, versão ou limites entre as bases geográficas.

## Estrutura sugerida do repositório

```text
arqueodata-br/
│
├── dashboard
│ 
│ 
├── data/
│   └── processed/
│       └── arquivos-dos-dados-tratados
│
├── notebooks/
│   ├── 01_exploracao_sitios.ipynb
│   ├── 02_preparacao_sitios_.ipynb
│   ├── 03_preparacao_malha_ibge.ipynb
│   └── 04_cruzamento_sitios_municipios.ipynb
│
├── docs/
│   └── dicionario_dados.md
│
├── README.md
└── LICENSE
```

## Possibilidades de utilização

Os dados tratados poderão ser utilizados em ferramentas e linguagens que suportem os formatos disponibilizados. Entre as possibilidades estão:

- análises estatísticas e exploratórias;
- estudos de distribuição de sítios por município e estado;
- visualizações cartográficas e dashboards;
- integração com dados ambientais e climáticos;
- projetos de geoprocessamento e ciência de dados.

Antes de utilizar os dados, recomenda-se consultar o dicionário de dados, verificar o sistema de referência de coordenadas e considerar as limitações de cobertura identificadas no cruzamento espacial.

## Limitações e cuidados

- A associação territorial depende da cobertura e da qualidade da malha municipal utilizada.
- Foram identificados 270 pontos sem correspondência com os polígonos da malha.
- Três registros com coordenadas inválidas foram removidos na preparação.
- Os dados representam as informações presentes nas fontes e versões utilizadas no processamento; não substituem a consulta aos registros oficiais.
- Os resultados de análises dependem da qualidade, atualização e consistência das bases de origem.

## Créditos e referências

- **IPHAN — Instituto do Patrimônio Histórico e Artístico Nacional:** [GeoServer](https://geoserver.iphan.gov.br/geoserver/web/)
- **IBGE — Instituto Brasileiro de Geografia e Estatística:** [Malha Municipal | IBGE](https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/15774-malhas.html)


---

**Projeto:** ArqueoData BR  
**Tema:** dados arqueológicos e geoespaciais  
**Finalidade:** disponibilização de dados tratados para reutilização em análises e projetos.
