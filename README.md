# Certificações · Daniel Tomazi de Oliveira

Portfólio com todos os cursos e trilhas concluídos, com busca, filtros, gráficos de competências e linha do tempo.

Site 100% estático (HTML, CSS e JavaScript puro): não precisa de build nem de dependências.

## Estrutura

```
index.html            → estrutura da página
assets/css/style.css  → estilos (tema claro/escuro, responsivo)
assets/js/data.js     → DADOS: perfil, áreas, tecnologias, trilhas e cursos
assets/js/main.js     → renderização, filtros, gráficos e animações
```

## Como adicionar um curso novo

Edite só o arquivo `assets/js/data.js` e inclua um item em `COURSES`:

```js
{ title: "Nome do curso", start: "2026-01-10", end: "2026-01-15", hours: 8, area: "back-end", tech: "java", track: null },
```

- `area`: uma das chaves de `AREAS` (`back-end`, `front-end`, `fundamentos`, `devops`, `dados`, `design`, `produtividade`)
- `tech`: uma das chaves de `TECH` (para uma tecnologia nova, adicione-a em `TECH`)
- `track`: id de uma trilha em `TRACKS`, ou `null` para curso avulso

Os totais, gráficos, filtros e a linha do tempo são recalculados automaticamente.

Para mostrar GitHub, LinkedIn e e-mail, preencha `PROFILE.links` no mesmo arquivo.

## Rodar localmente

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Publicar no GitHub Pages

1. Envie o repositório para o GitHub.
2. Em **Settings → Pages**, selecione a branch `main` e a pasta `/ (root)`.
3. O site ficará disponível em `https://<seu-usuario>.github.io/<repositorio>/`.
