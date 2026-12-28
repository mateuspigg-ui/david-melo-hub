import { MapPin, Calendar, Clock, DollarSign, User } from 'lucide-react';
import { cn } from '@/lib/utils';

import { formatEventDate } from '@/lib/dateUtils';

export const EventCard = ({ event, onClick }: { event: any, onClick: (e: any) => void }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
      case 'partial': return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
      default: return 'bg-rose-500/10 text-rose-600 border-rose-500/20';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'paid': return 'Liquidado';
      case 'partial': return 'Parcial';
      default: return 'Pendente';
    }
  };

  const initials = event.clients ? 
    `${event.clients.first_name?.[0] || ''}${event.clients.last_name?.[0] || ''}`.toUpperCase() : 
    (event.leads?.title?.[0] || 'E').toUpperCase();

  return (
    <div 
      className="group relative bg-white rounded-xl p-8 border border-border/30 premium-shadow transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl cursor-pointer overflow-hidden"
      onClick={() => onClick(event)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full min-h-[360px]">
        {/* Header */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-gold-sm" />
              <span className="text-[11px] font-semibold uppercase tracking-wide text-gold/80 line-clamp-1">
                {event.event_type || 'Evento VIP'}
              </span>
            </div>
            <h3 className="text-xl font-display text-foreground leading-tight uppercase group-hover:text-gold transition-colors line-clamp-2 break-words">
              {event.title}
            </h3>
          </div>
          <div className={cn(
            "px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wide border shadow-sm shrink-0 transition-colors", 
            getStatusColor(event.payment_status)
          )}>
            {getStatusLabel(event.payment_status)}
          </div>
          </div>
        </div>
        
        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {event.event_date && (
            <div className="bg-secondary/20 p-4 rounded-2xl border border-border/5 transition-colors group-hover:bg-white group-hover:border-border/20">
              <div className="flex items-center gap-2 mb-1 opacity-40">
                <Calendar size={12} className="text-foreground" />
                <span className="text-[11px] font-semibold uppercase tracking-wide">Data</span>
              </div>
              <p className="text-sm font-bold text-foreground">
                {formatEventDate(event.event_date)}
              </p>
            </div>
          )}
          {event.event_time && (
            <div className="bg-secondary/20 p-4 rounded-2xl border border-border/5 transition-colors group-hover:bg-white group-hover:border-border/20">
              <div className="flex items-center gap-2 mb-1 opacity-40">
                <Clock size={12} className="text-foreground" />
                <span className="text-[11px] font-semibold uppercase tracking-wide">Horário</span>
              </div>
              <p className="text-sm font-bold text-foreground">
                {event.event_time.substring(0, 5)}h
              </p>
            </div>
          )}
        </div>

        {/* Location */}
        {event.location && (
          <div className="flex items-start gap-4 mb-8 group/loc">
            <div className="w-10 h-10 rounded-xl bg-secondary/30 flex items-center justify-center shrink-0 group-hover/loc:bg-gold/10 group-hover/loc:text-gold transition-colors">
              <MapPin size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/40 mb-0.5">Localização</p>
              <p className="text-xs font-bold text-foreground/80 line-clamp-1">{event.location}</p>
            </div>
          </div>
        )}

        {/* Footer - Client & Value */}
        <div className="mt-auto pt-5 border-t border-border/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/10 shadow-sm shrink-0">
              <span className="text-xs font-semibold tracking-tighter">{initials}</span>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground/40 tracking-wide mb-0.5">Contratante</p>
              <p className="text-xs font-bold text-foreground uppercase tracking-tight line-clamp-2 break-words">
                {event.clients ? `${event.clients.first_name || ''} ${event.clients.last_name || ''}`.trim() : 
                 event.leads ? event.leads.title : 'Não Identificado'}
              </p>
            </div>
          </div>
          
          <div className="text-left sm:text-right shrink-0">
            <p className="text-[11px] font-semibold text-muted-foreground/40 uppercase tracking-wide mb-1">Budget Total</p>
            <div className="flex items-center sm:justify-end gap-1.5 text-gold">
              <span className="text-xs font-semibold">R$</span>
              <span className="font-display text-xl md:text-2xl tracking-tighter leading-none">
                {new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 0 }).format(event.budget_value || 0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
