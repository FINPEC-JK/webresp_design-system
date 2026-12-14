# KanbanPWA

Versão **instalada** (PWA) do quadro de demandas do FINPEC On Demand. Não é o Kanban web espremido: tem navegação própria de app, sem colunas e sem arrastar.

**Reprodução estática, com proposta de interação.** Não existe componente no bundle nem PWA no FOD hoje: em 14/12/2026 a rota não tinha manifesto (`no-manifest`). O **formato** do cartão e do detalhe foi copiado do FOD em 14/12/2026; nomes e textos são fictícios (os cartões reais têm dados pessoais e jurídicos, que não entram no design system).

## Diferenças em relação à web responsiva

| | Web (inclusive celular no navegador) | PWA instalado |
|---|---|---|
| Navegação | Menu lateral / gaveta + topo | Barra de abas inferior: **Demandas · Avisos · Perfil** |
| Entrada | Quadro, ou uma etapa por vez com Anterior / Próxima | **Lista das 8 etapas com contagens**, agrupadas em *Precisam de você*, *Em curso* e *Encerradas*. Toque abre a etapa |
| Escopo | Filtro "Somente delegadas" | Segmento **Minhas · Todas · Delegadas** no topo |
| Filtros | Barra completa (Status, Diretoria, Categoria, Título, Colunas n/8) | Chips na etapa aberta (prioridade com contagem, Diretoria, Categoria). Busca pelo ícone do topo. **Sem "Colunas"**, que não se aplica |
| Mudar de etapa | Arrastar (desktop) ou teclado | **Folha inferior "Mover para"** com os destinos permitidos. Nada de arrastar |
| Detalhe | Página | Folha inferior: resumo, etapas (barra 8 segmentos), aging, integração. "Ver tudo" abre a página completa |
| Criar | Botão **Nova demanda** no topo | Botão flutuante **Nova demanda**, que abre o formulário em tela cheia |
| Atualizar | Recarregar | Puxar para atualizar. Avisos por push |
| Sem rede | Não se aplica | Banner "Sem conexão · dados de …". Somente leitura |

## Formato real do cartão (FOD, 14/12/2026)
Copiado do Kanban geral (62 cartões lidos, sem abrir nem alterar demandas além de um detalhe):

| Ordem | Elemento | Formato no FOD |
|---|---|---|
| 1 | Posição na fila | "1º na fila", mono 11px `muted`; `aria-label` "Posição 1 na fila P0." |
| 1 | **Farol** (à direita) | Pílula **com texto**: Verde (`ok`), Amarelo (`warn`), Vermelho (`danger`), **Vermelho escuro** (`danger` + expirado). Variante "Demandante: Amarelo/Vermelho/Vermelho escuro" para o SLA do demandante |
| 2 | Título | 600, 13,5px |
| 3 | Assunto | Bloco branco, 14px 500, raio 7px; **na web aparece inteiro** (sem limite de linhas) |
| 4 | Pessoas | "Diretoria · Responsável", 12px `muted` |
| 5 | Só em delegadas | Etiqueta "Delegada" com ícone (o nome vai no `title`), "Categoria: …" e "Responsável: …" |
| 6 | Fatos | "Prioridade:" chip P0 escuro · "Status:" pílula da etapa |
| 7 | Aging | "Aging da diretoria: N dias", "… (pausado)" e/ou "Aging do demandante: N dias" |

Cartão: padding 16px, raio 14px, borda 1px, sombra leve, 252px de largura útil na coluna. Na fila, cabeçalho "P0 · N na fila"; seção **Delegadas** separada.

Detalhe: título, "Diretoria · solicitante Nome", pílulas de etapa, prioridade e farol; **Etapas da demanda** em linha do tempo (data/hora e pessoa de cada passagem); campos Categoria, Demandante, Responsável pela execução, Prioridade, Aging da diretoria, Farol, Resolução, Criada em, Aprovada em, Concluída em, FES ("Não sincronizada com FES"); depois Descrição / motivo, Comentários complementares, Comentários, Histórico de status e Integração com FES.

### Como o PWA adapta esse cartão
- Mantém os rótulos e textos do FOD ("1º na fila", "Aging da diretoria: … (pausado)", "Demandante: Amarelo"), para o usuário reconhecer o mesmo dado nos dois lugares.
- **Assunto limitado a 3 linhas** (na web é inteiro e deixa cartões muito altos). O texto completo fica no detalhe.
- **Sem "Status:" no cartão**: a etapa já é o título da tela. Volta a aparecer em busca e em "Todas".
- Detalhe em folha com o essencial (linha do tempo compacta, responsável, aging, categoria, FES); "Ver tudo" abre a página completa com comentários e histórico.

## Regras visuais
- Usa os tokens do DS. Toques de no mínimo 44px; linhas de lista com 52px; cartão com raio `r-lg` e `shadow-sm`.
- Farol sempre como pílula com texto (Verde/Amarelo/Vermelho/Vermelho escuro), nunca só cor; prioridade escrita (P0/P1).
- Aging em chip mono; o da diretoria escreve "pausado" quando estiver parado.
- Respeitar `env(safe-area-inset-*)` no topo e na barra de abas.
- Tema claro/escuro (só esses dois) segue o app.
- Destinos que o perfil não pode usar aparecem esmaecidos com o motivo ("só CEO"), em vez de sumirem.

## Responsabilidades

**Design system (`webresp_design-system`)**
- Tokens, aparência e comportamento visual de cartão, filas, folha inferior, abas, banner offline e chips.
- Futuramente: componentes `KanbanCard`, `StageList`, `BottomSheet`, `TabBar`. Recebem dados prontos e emitem eventos (`onOpen`, `onMove(destino)`); não conhecem API, regras ou permissões.

**FOD – back-end (API)** é a fonte da verdade:
- Etapas e **transições permitidas por perfil**. A API devolve, por cartão, `allowedTargets[]` e o motivo dos bloqueados, e **revalida** toda movimentação (o front nunca decide sozinho).
- Fila por prioridade e posição na fila; delegação; aging do demandante e da diretoria (incluindo a regra de pausa).
- Histórico de status e comentários (auditoria); aprovação inicial do CEO.
- Controle de concorrência: `updatedAt`/ETag em cada cartão. Movimento com versão desatualizada recebe `409`, e o app recarrega o cartão.
- Push: guardar as inscrições (Web Push/VAPID) por usuário e disparar os avisos (nova demanda para aprovar, mudança de etapa, comentário). Definir com o negócio quais eventos notificam.

**FOD – front-end web**
- Kanban multicoluna e o modo "uma etapa por vez" abaixo de 768px (já existe).
- Persistência de filtros e colunas (URL ou `localStorage`). **Não verificada** hoje.

**FOD – app PWA** (mesmo repositório, casca própria)
- `manifest.webmanifest`, service worker, tela de entrada, abas, folhas, offline e inscrição em push.
- Reaproveita a camada de dados e os componentes do DS; **não** reaproveita o layout da web.

**FES e outras integrações**
- Donas dos próprios dados. O FOD mostra só status e link ("ver no FES"); nada de editar FES de dentro do FOD.

**Infraestrutura**
- HTTPS no domínio, `manifest` servido como `application/manifest+json`, service worker na raiz do escopo (`/app/`), cabeçalhos de cache coerentes com o SW e chaves VAPID guardadas como segredo.

## Instruções de implementação

1. **Casca separada.** Crie a entrada `/app/` com `start_url: "/app/"`, `scope: "/app/"`, `display: "standalone"`, `theme_color` e `background_color` do tema e ícones 192/512 (um `maskable`). A web continua em `/`. Não detecte "é PWA" só por largura de tela: use `display-mode: standalone` para redirecionar quem abriu o app instalado.
2. **Dados.** Um cliente único da API para web e app. A listagem por etapa deve aceitar `?stage=&scope=minhas|todas|delegadas&priority=` e devolver contagens por etapa num endpoint leve (a tela inicial do app só precisa delas).
3. **Mover.** Toque em "Mover para" chama `POST /demandas/{id}/movimentos` com `{ destino, versao }`. Só exibe sucesso depois da resposta. Em `403`, mostre o motivo da API; em `409`, recarregue o cartão e avise.
4. **Offline.** Service worker com *stale-while-revalidate* para listas e detalhes já vistos; app shell em *cache first*. **Escrita bloqueada sem rede** (mover, comentar, criar): o banner avisa e os botões ficam desabilitados. Não use fila de sincronização para mover etapas: o risco de conflito e de aprovação fora de hora é alto demais.
5. **Push.** Peça permissão só depois de uma ação do usuário (ex.: tela Avisos), nunca na abertura. No iPhone, push só funciona com o app adicionado à Tela de Início (iOS 16.4+), e não há aviso automático de instalação: mostre instruções de "Compartilhar → Adicionar à Tela de Início" quando o Safari for detectado.
6. **Acessibilidade.** Folhas inferiores com foco preso e fechamento por gesto, botão e Esc; contagens lidas pelo leitor de tela ("Em andamento, 12 demandas").
7. **Teste de aceite.** Lighthouse "Installable" verde; abrir instalado em Android e iOS; modo avião mostrando dados e bloqueando ações; mover com perfil sem permissão (403); dois aparelhos movendo o mesmo cartão (409); push recebido com o app fechado.

## Em aberto
- Destinos de "Mover para" são ilustrativos: as transições permitidas por perfil não foram exercitadas (o perfil da sessão via `draggable=false`).
- Regra exata do farol (limites de dias de Verde/Amarelo/Vermelho/Vermelho escuro por categoria) não está visível na interface; vem do back-end.
- Confirmar com o negócio o agrupamento da tela inicial (*Precisam de você* depende do perfil: para o CEO inclui "Aguardando aprovação CEO").
- Lista de eventos que geram push.
