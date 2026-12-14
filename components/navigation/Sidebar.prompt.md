# Sidebar

Menu lateral das aplicações FINPEC: marca do sistema, destinos agrupados e expansíveis, e rodapé com tema, data, usuário e versão; a cor acompanha o tema da aplicação.

Referência visual: PMC² em produção (build 0.2.0122, dez/2026). Código neste padrão desde a v2.0.0 (14/12/2026).

```jsx
<Sidebar
  logoSrc="/assets/finpec-mark.png" brandWord="PMC²"
  brandSub="Plataforma de Monitoramento de Crédito"
  activeId={id} onNavigate={setId}
  user={{ name: "João Kraemer", role: "Master", initials: "JK" }}
  theme={theme} onToggleTheme={() => setTheme(t => t === "dark" ? "light" : "dark")}
  onLogout={logout} release="0.2.0122"
  groups={[
    { label: "Plataforma", items: [
      { id: "roadmap", label: "Roadmap Tech", icon: <TrendIcon/>, children: [
        { id: "kpis", label: "KPIs", icon: <GaugeIcon/> },
        { id: "portfolio", label: "Portfólio de Projetos", icon: <FolderIcon/> },
      ]},
      { id: "cronograma", label: "Cronograma", icon: <GanttIcon/> },
    ]},
    { label: "Administração", items: [
      { id: "cadastros", label: "Cadastros", icon: <FoldersIcon/>, children: [
        { id: "empresas", label: "Empresas", icon: <ChartIcon/> },
        { id: "usuarios", label: "Usuários e acessos", icon: <UserIcon/> },
      ]},
      { id: "config", label: "Configurações", icon: <GearIcon/> },
    ]},
    { label: "Em desenvolvimento", items: [{ id: "budget", label: "Controle de Budget", icon: <BudgetIcon/>, disabled: true }] },
  ]}
/>
```

Props novas: `brandSub` (subtítulo), `disabled` por item, `variant="auto"` (padrão: a cor segue `theme`; `"dark"` mantém o cromo antigo), `showTime` (hora opcional; a data usa `timeZone`, padrão `America/Sao_Paulo`) e `drawerOpen`/`onCloseDrawer` para a gaveta. Filhos exibem `icon`.

## Medidas
- Larguras `sidebar-w` (264px) e `sidebar-w-collapsed` (76px); gaveta de `sidebar-drawer-w` (284px, no máximo largura da tela − 32px) até 760px.
- Entradas principais com `nav-item-h` (44px); rótulos de 13px (`fs-sm`); ícones de `nav-icon` (20px), um ícone distinto por destino.
- Alinhamento a partir da borda da lateral: nível principal com ícone em 24px e texto em 60px; filhos com ícone em 56px e texto em 92px; compacto com ícone centralizado e texto oculto.
- A lista rola de forma independente do rodapé.

## Cor e estados
- Branco (`surface`) no tema claro e `side-app-dark` no escuro. Laranja só no símbolo; interação sempre `primary`.
- Ativo: barra `primary` de 3px à esquerda nos destinos principais; fundo `primary-soft` + texto `primary-ink` no claro, fundo azul escuro + texto branco no escuro.
- Grupo "Em desenvolvimento": itens esmaecidos e sem clique.

## Marca
Só o símbolo FINPEC (escala 1,3×), a sigla do sistema e o subtítulo em duas linhas (maiúsculas pequenas, `muted`). Botão de recolher à direita.

## Rodapé (todas as variantes)
De cima para baixo: botão sol/lua + data no fuso de São Paulo ("13 de dez. de 2026") → avatar com iniciais, nome, perfil e **Sair** → código do release em mono ("0.2.0122"). No compacto: tema, data curta ("13/12"), avatar, Sair e versão empilhados.

- Temas **apenas "light" e "dark"**: nunca ofereça "Sistema".
- O release mostra **só a versão**: não acrescente códigos de RE ou chamado.
- `showClock={false}` oculta a data.

## Configurações e subitens
- **Todas as configurações** (cadastros, criação de acessos, perfis/permissões, parâmetros, integrações…) ficam como **subitens de um item do menu**, nunca no rodapé.
- Item que agrupa subitens é **expansível/retrátil** (`children`): o clique alterna (chevron), sem navegar, e abre sozinho quando contém `activeId`. Filhos têm ícone próprio; pode haver mais de um nível.
- Os destinos visíveis dependem do perfil e dos módulos liberados: o consumidor monta `groups` já filtrado.

## No compacto e no celular
- Compacto: ícones centralizados com `aria-label` e dica ao passar o mouse; cada ícone com pendência ganha um ponto indicador.
- Até 760px, dentro de `.fp-app`: a lateral vira gaveta; o consumidor controla `drawerOpen` pelo botão do topo, e o clique no fundo chama `onCloseDrawer`.

**Indicadores por item:** `badge` (contador ou texto curto), `tone` (`"info"` · `"ok"` · `"hot"`), `hot` (atalho para `tone:"hot"`) e `dot` (ponto de status sem contador).
