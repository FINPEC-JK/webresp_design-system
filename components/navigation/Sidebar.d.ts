import * as React from "react";

export interface NavItem {
  /** Unique id, compared against `activeId`. */
  id: string;
  label: React.ReactNode;
  /** Inline-SVG icon (Lucide-style, 20px). Subitens também levam ícone próprio, distinto do pai. */
  icon?: React.ReactNode;
  /** Count / status badge (number or short text). */
  badge?: React.ReactNode;
  /** Tint for badge/dot. "hot" = accent attention, "ok" = green, "info" = blue. */
  tone?: "hot" | "ok" | "info";
  /** Render an attention badge in accent (shorthand for tone="hot"). */
  hot?: boolean;
  /** Show a small status dot instead of a count (when no badge). */
  dot?: boolean;
  /** Sub-items. When present the item becomes an expandable/collapsible parent (click toggles; no navigation). Auto-expands when it contains the active item. Use for ALL settings: e.g. "Configurações" → Cadastros, Criação de acessos, Perfis. */
  children?: NavItem[];
  /** Não clicável e esmaecido (ex.: itens do grupo "EM DESENVOLVIMENTO"). @default false */
  disabled?: boolean;
  /** Start expanded. @default false */
  defaultExpanded?: boolean;
}

export interface NavGroup {
  /** Uppercase group label. */
  label?: React.ReactNode;
  items: NavItem[];
}

export interface SidebarUser {
  name: React.ReactNode;
  role: React.ReactNode;
  initials: string;
}

/**
 * Application sidebar with grouped navigation and a footer holding: light/dark
 * toggle + date/time, user avatar (initials) + name + profile + logout, and the release code.
 */
export interface SidebarProps {
  /** Wordmark text. @default "FINPEC" */
  brandWord?: string;
  /** Subtítulo da marca (até duas linhas, caixa alta), ex.: "Plataforma de Monitoramento de Crédito". */
  brandSub?: string;
  /** Brand mark image URL (símbolo FINPEC, exibido a 1,3×). */
  logoSrc?: string;
  groups: NavGroup[];
  /** Currently active item id. */
  activeId?: string | null;
  onNavigate?: (id: string) => void;
  /** Footer user block. */
  user?: SidebarUser | null;
  /** Collapsed (icon-only) mode. @default false */
  collapsed?: boolean;
  /** Toggle handler for the hamburger button. When provided, the button renders. */
  onToggleCollapse?: () => void;
  /** Superfície. "auto" segue `theme` (branco no claro, side-app-dark no escuro) — padrão PMC². "dark" = cromo fixo antigo. @default "auto" */
  variant?: "auto" | "dark" | "light" | "white";
  /** Current app theme. Only two modes exist: "light" | "dark" (no "system"). Drives the toggle icon (sun = light, moon = dark). */
  theme?: "light" | "dark" | null;
  /** Theme toggle handler. When provided, the light/dark button renders in the footer. */
  onToggleTheme?: () => void;
  /** Logout handler. When provided (and `user` is set), the "Sair" button renders beside the user. */
  onLogout?: () => void;
  /** Mostra a data no rodapé ("13 de dez. de 2026"; "13/12" no modo compacto). @default true */
  showClock?: boolean;
  /** Acrescenta a hora à data. @default false */
  showTime?: boolean;
  /** Fuso da data. @default "America/Sao_Paulo" */
  timeZone?: string;
  /** Só o número da versão, em mono, ex.: "0.2.0122" — sem códigos de RE ou chamado. */
  release?: string | null;
  /** Gaveta aberta no celular (até 760px). */
  drawerOpen?: boolean;
  /** Fecha a gaveta (clique no fundo escurecido). */
  onCloseDrawer?: () => void;
  className?: string;
}

export function Sidebar(props: SidebarProps): React.ReactElement;
