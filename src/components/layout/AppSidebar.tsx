import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Handshake, Calendar, DollarSign,
  UserCog, FileText, Building2, ShoppingBag,
  Landmark, Receipt, ArrowDownUp, ChevronDown, Lock,
  MessageSquare, Boxes, ListChecks
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import logo from '@/assets/logo.png';

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  module: string; // permission key
}

interface NavSection {
  label: string;
  items: NavItem[];
}

const sections: NavSection[] = [
  {
    label: 'Administrativo',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard, module: 'dashboard' },
      { label: 'Contratos', path: '/contratos', icon: FileText, module: 'contratos' },
      { label: 'Documentos', path: '/documentos', icon: FileText, module: 'documentos' },
    ],
  },
  {
    label: 'Comercial',
    items: [
      { label: 'Meus Clientes', path: '/clientes', icon: Users, module: 'clientes' },
      { label: 'Gestão de Clientes', path: '/crm', icon: Handshake, module: 'crm' },
      { label: 'Mensagens', path: '/mensagens', icon: MessageSquare, module: 'crm' },
      { label: 'Formulário', path: '/formulario', icon: FileText, module: 'crm' },
    ],
  },
  {
    label: 'Eventos',
    items: [
      { label: 'Eventos', path: '/eventos', icon: ShoppingBag, module: 'eventos' },
      { label: 'Agenda', path: '/agenda', icon: Calendar, module: 'agenda' },
    ],
  },
  {
    label: 'Financeiro',
    items: [
      { label: 'Dashboard Financeiro', path: '/financeiro-dashboard', icon: LayoutDashboard, module: 'financeiro' },
      { label: 'Lançamentos', path: '/lancamentos', icon: ListChecks, module: 'financeiro' },
      { label: 'Calendário Financeiro', path: '/calendario-financeiro', icon: Calendar, module: 'financeiro' },
      { label: 'Fornecedores', path: '/fornecedores', icon: Building2, module: 'fornecedores' },
      { label: 'Empresas', path: '/empresas', icon: Building2, module: 'financeiro' },
      { label: 'Contas Bancárias', path: '/contas-bancarias', icon: Landmark, module: 'financeiro' },
      { label: 'Conciliação', path: '/conciliacao', icon: ArrowDownUp, module: 'financeiro' },
      { label: 'Contas a Pagar', path: '/contas-pagar', icon: Receipt, module: 'financeiro' },
      { label: 'Recebimentos', path: '/recebimentos', icon: ArrowDownUp, module: 'financeiro' },
      { label: 'Notas Fiscais', path: '/notas-fiscais', icon: FileText, module: 'financeiro' },
    ],
  },
  {
    label: 'Almoxarifado',
    items: [
      { label: 'Dashboard do Estoque', path: '/almoxarifado', icon: Boxes, module: 'almoxarifado' },
      { label: 'Alimentação', path: '/almoxarifado/alimentacao', icon: Boxes, module: 'almoxarifado' },
      { label: 'Mobiliário e Decoração', path: '/almoxarifado/mobiliario-decoracao', icon: Boxes, module: 'almoxarifado' },
      { label: 'Floral', path: '/almoxarifado/floral', icon: Boxes, module: 'almoxarifado' },
      { label: 'Seleção por Festa', path: '/almoxarifado/selecao-festa', icon: Boxes, module: 'almoxarifado' },
      { label: 'Movimentações', path: '/almoxarifado/movimentacoes', icon: Boxes, module: 'almoxarifado' },
      { label: 'Relatórios', path: '/almoxarifado/relatorios', icon: Boxes, module: 'almoxarifado' },
    ],
  },
  {
    label: 'Equipe',
    items: [
      { label: 'Equipe', path: '/equipe', icon: UserCog, module: 'equipe' },
    ],
  },
];

interface Props {
  collapsed?: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}

const AppSidebar = ({ collapsed, mobile = false, onNavigate }: Props) => {
  const location = useLocation();
  const { profile, hasModuleAccess, isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    Object.fromEntries(sections.map(s => [s.label, true]))
  );

  // Total de mensagens não lidas pela equipe
  const { data: unreadChats = 0 } = useQuery({
    queryKey: ['chat_unread_total'],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from('lead_chats')
        .select('unread_company');
      if (error) return 0;
      return (data || []).reduce((acc: number, row: any) => acc + (row.unread_company || 0), 0);
    },
    refetchInterval: 15000,
  });

  useEffect(() => {
    const channel = supabase
      .channel('sidebar-chat-unread')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lead_chats' }, () => {
        queryClient.invalidateQueries({ queryKey: ['chat_unread_total'] });
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const toggleSection = (label: string) => {
    setOpenSections(prev => ({ ...prev, [label]: !prev[label] }));
  };

  const initials = profile?.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : 'DM';

  return (
    <aside className={cn(
      "shrink-0 bg-white flex flex-col border-r border-border/70 transition-all duration-300 z-20",
      mobile ? "h-full w-full" : "h-screen",
      mobile ? "w-[86vw] max-w-[340px]" : collapsed ? "w-[76px]" : "w-72"
    )}>
      <div className={cn("flex items-center border-b border-border/70", mobile ? "px-6 py-5" : collapsed ? "px-4 py-5 justify-center" : "px-6 py-5")}>
        <NavLink to="/" onClick={onNavigate} className="inline-flex items-center gap-3 min-w-0" title="Ir para a página inicial">
          <img src={logo} alt="David Melo" className={cn("transition-all", mobile ? "h-11" : collapsed ? "h-9" : "h-11")} />
          {!collapsed && (
            <span className="hidden sm:flex flex-col min-w-0">
              <span className="text-sm font-semibold text-foreground leading-tight truncate">David Melo Hub</span>
              <span className="text-[11px] text-muted-foreground leading-tight truncate">Gestão integrada</span>
            </span>
          )}
        </NavLink>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-hide">
        {sections.map((section) => (
          <div key={section.label} className="space-y-1.5">
            {!collapsed && (
              <button
                onClick={() => toggleSection(section.label)}
                className="w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold text-muted-foreground/80 hover:text-foreground transition-colors"
              >
                {section.label}
                <ChevronDown className={cn(
                  "w-3.5 h-3.5 transition-transform duration-300",
                  !openSections[section.label] && "-rotate-90"
                )} />
              </button>
            )}
            {(collapsed || openSections[section.label]) && (
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  const canAccess = isAdmin || item.path === '/' || hasModuleAccess(item.module);

                  if (!canAccess) {
                    return (
                      <div
                        key={item.path}
                        className="flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm font-medium text-muted-foreground/50 cursor-not-allowed"
                        title={collapsed ? `${item.label} (sem acesso)` : undefined}
                      >
                        <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                          <Icon size={16} />
                        </div>
                        {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                        {!collapsed && <Lock size={12} className="opacity-50" />}
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 group",
                        isActive
                          ? "bg-gold/10 text-gold-dark font-semibold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-colors",
                        isActive ? "bg-white shadow-sm text-gold-dark" : "bg-transparent group-hover:bg-white"
                      )}>
                        <Icon size={16} />
                      </div>

                      {!collapsed && <span className="flex-1 truncate">{item.label}</span>}

                      {item.path === '/mensagens' && unreadChats > 0 && (
                        <span className={cn(
                          "ml-auto text-[11px] font-semibold rounded-full px-1.5 py-0.5 min-w-[18px] text-center",
                          isActive ? "bg-gold text-white" : "bg-gold/15 text-gold-dark"
                        )}>
                          {unreadChats > 99 ? '99+' : unreadChats}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className={cn("border-t border-border/70", mobile ? "p-4" : collapsed ? "p-3 flex justify-center" : "p-4")}>
         {!collapsed ? (
           <div className="flex items-center gap-3 rounded-lg bg-muted/70 p-2.5">
             <div className="w-9 h-9 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-semibold text-xs shrink-0">{initials}</div>
             <div className="min-w-0">
               <p className="text-sm font-medium text-foreground leading-tight truncate">{profile?.full_name?.split(' ')[0] || 'Usuário'}</p>
               <div className="flex items-center gap-1.5 mt-1">
                 <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                 <p className="text-[11px] text-muted-foreground truncate">{profile?.role || 'Acesso Ativo'}</p>
               </div>
             </div>
           </div>
         ) : (
           <div className="w-9 h-9 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-semibold text-xs">{initials}</div>
         )}
      </div>
    </aside>
  );
};

export default AppSidebar;
