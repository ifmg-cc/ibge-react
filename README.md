# Estados e Municípios do Brasil · React

Aplicação React que consome o web service da **API de Localidades do IBGE** para listar os estados brasileiros e, ao escolher um estado, os seus municípios. Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- Hooks `useState` e `useEffect` (busca de dados como efeito colateral)
- Fetch API com `AbortController` (cancelamento na limpeza do efeito)
- CSS Modules, Flexbox e CSS Grid
- [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades)

## Web services usados

| Dado | Endpoint |
|---|---|
| Estados | `GET https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome` |
| Municípios de um estado | `GET https://servicodados.ibge.gov.br/api/v1/localidades/estados/{id}/municipios?orderBy=nome` |

## Componentes e efeitos

| Componente | Responsabilidade |
|---|---|
| `App` | busca os estados com `useEffect(..., [])` (só na montagem) e guarda o estado escolhido |
| `ListaEstados` | busca por nome/sigla e filtro por região; avisa o `App` pela prop `onSelecionar` |
| `CartaoEstado` | cartão de um estado (sigla, nome e região) |
| `PainelMunicipios` | busca os municípios com `useEffect(..., [estado])`, que roda de novo a cada estado escolhido |

Os dois efeitos retornam `() => controle.abort()`: se o componente sair da tela ou o usuário trocar de estado antes da resposta chegar, a requisição antiga é cancelada.

## Funcionalidades

- Lista os 27 estados com sigla, nome e região
- Busca (ignora maiúsculas e acentos) e filtro por região
- Municípios do estado escolhido, com total e busca por nome
- Mensagens de carregamento, de lista vazia e de erro de conexão

## Como executar

```bash
npm install
npm run dev
```

Build de produção: `npm run build` (gera a pasta `dist`). Precisa de internet para acessar a API.
