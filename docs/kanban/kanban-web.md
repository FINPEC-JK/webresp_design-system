# KanbanBoard

Quadro de demandas por etapa, com busca, filtros, controle de colunas e uma etapa por vez no celular; padrão do FINPEC On Demand (Kanban geral e Minhas demandas).

**Reprodução estática:** não há componente de Kanban no bundle. A preview mostra o padrão com dados ilustrativos, para guiar a implementação.

## O que o consumidor fornece
- `stages`: as 8 etapas, na ordem fixa (Aguardando aprovação CEO → Aprovada / Pendente → Em andamento → Aguardando terceiros → Stand By → Concluída → Recusada → Cancelada pelo CEO), cada uma com a contagem.
- `cards`: posição na fila, farol (Verde, Amarelo, Vermelho, Vermelho escuro; ou "Demandante: …"), título, assunto, diretoria · responsável, prioridade (P0, P1…), status e aging da diretoria (pode estar pausado) e/ou do demandante. Delegadas trazem ainda a etiqueta "Delegada", a categoria e o responsável. Formato completo no `kanban-pwa.md`.
- Os filtros (busca, Status, Diretoria, Categoria, Título, Somente delegadas), a configuração de colunas (`n/8`) e as permissões do perfil (pode mover ou não).

## Regras
- Coluna `kanban-col-w` (296px), vão `sp-3` (12px), raio `r-lg`, fundo `surface-2`; o quadro rola na horizontal.
- Cabeçalho da coluna: etapa, total, ocultar, recolher e filtro de títulos. Recolhida vira faixa de `kanban-col-collapsed` (44px); vazia mostra "Sem demandas".
- Dentro da coluna, filas por prioridade e uma seção **Delegadas** com contagem própria.
- Cartão com padding 16px, raio 14px, borda e sombra leve. Topo: "Nº na fila" em mono e o **farol em pílula com texto** à direita. Depois título (600), assunto em bloco, "Diretoria · Responsável", fatos (Prioridade em chip escuro, Status em pílula) e aging em texto. Clique abre o detalhe.
- Abaixo de `kanban-bp` (768px): uma etapa por vez, seletor com contagens e botões Etapa anterior / Próxima etapa.
- Teclado: Espaço pega, setas movem, Espaço solta, Esc cancela; sem permissão, o cartão não é arrastável.

## Responsabilidades e implementação
- **Design system:** aparência, tokens e padrões de interação; os componentes recebem dados prontos e emitem eventos. Não conhecem API nem permissões.
- **Back-end do FOD:** etapas, transições permitidas por perfil (`allowedTargets[]` por cartão, revalidadas a cada movimento), filas, delegação, aging e pausa, histórico, aprovação do CEO e conflito por versão (`409`).
- **Front-end web do FOD:** quadro multicoluna, modo uma etapa por vez abaixo de 768px, arrastar/teclado só quando `allowedTargets` não estiver vazio, persistência de filtros e colunas (hoje não verificada).
- **Versão instalada:** é outra casca, descrita em `kanban-pwa.md`. Não reaproveite este layout no app.
- Detalhes, contratos e checklist de aceite: `kanban-pwa.md`.

## Não faça
- Não use cor como única indicação de prioridade ou etapa: escreva P0/P1 e o nome da etapa.
- Não esconda a contagem de uma coluna recolhida.
