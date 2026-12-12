# Dicionário de Dados — ArqueoData BR

Este documento descreve os atributos da base consolidada do projeto **ArqueoData BR**, resultante da integração dos dados arqueológicos do IPHAN com a malha municipal do IBGE por meio de cruzamento espacial.

---

## 1. Identificação e informações arqueológicas

| Campo | Descrição | Tipo de dado |
|---------|-------------|-------------|
| `id` | Identificador interno do registro na base original do IPHAN. | Texto |
| `id_bem` | Identificador numérico do bem arqueológico. | Inteiro |
| `nome` | Nome ou identificação atribuída ao sítio arqueológico. | Texto |
| `codigo_nacional` | Código nacional de identificação do bem utilizado pelo IPHAN. | Texto |
| `codigo_iphan` | Código de classificação utilizado pelo IPHAN. | Texto |
| `natureza` | Descrição da natureza do bem arqueológico. | Texto |
| `classificacao` | Classificação atribuída ao bem arqueológico. | Texto |
| `tipo_bem` | Descrição do tipo de bem registrado. | Texto |
| `descricao` | Síntese descritiva das características do bem arqueológico. | Texto |
| `data_cadastro` | Data de cadastro do bem na base do IPHAN. | Data |

---

## 2. Informações geográficas

| Campo | Descrição | Tipo de dado |
|---------|-------------|-------------|
| `geometry` | Geometria espacial que representa a localização geográfica do sítio arqueológico. | Geometria (Point) |

### Sistema de Referência Espacial

- **EPSG:4674**
- **SIRGAS 2000**

---

## 3. Informações territoriais (IBGE)

| Campo | Descrição | Tipo de dado |
|---------|-------------|-------------|
| `index_right` | Índice do polígono municipal correspondente na operação de cruzamento espacial. | Numérico |
| `CD_MUN` | Código de identificação do município conforme a malha territorial do IBGE. | Texto |
| `NM_MUN` | Nome do município onde o sítio arqueológico está localizado. | Texto |
| `CD_UF` | Código de identificação da Unidade da Federação. | Texto |
| `NM_UF` | Nome do estado onde o sítio arqueológico está localizado. | Texto |
| `SIGLA_UF` | Sigla da Unidade da Federação. | Texto |
| `AREA_KM2` | Área territorial do município em quilômetros quadrados, conforme a malha utilizada. | Decimal |

---

## 4. Observações sobre os dados

1. Os campos arqueológicos são provenientes da base original do IPHAN, após seleção e padronização.
2. Os campos territoriais foram incorporados por meio do cruzamento espacial com a malha municipal do IBGE.
3. Registros sem correspondência espacial podem apresentar valores nulos nos campos territoriais.
4. O campo `index_right` é um atributo técnico gerado durante o processamento espacial e não representa um identificador oficial do município.
5. Três registros com coordenadas inválidas foram removidos antes da realização do cruzamento espacial.

---

## Fontes de Dados

- Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN)
- Instituto Brasileiro de Geografia e Estatística (IBGE)

---

## Estrutura da Base

- Dados arqueológicos: IPHAN
- Dados territoriais: IBGE
- Tipo de integração: Cruzamento espacial (*spatial join*)
- Sistema de referência: SIRGAS 2000 (EPSG:4674)