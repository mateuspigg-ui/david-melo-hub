import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, User, Bell } from 'lucide-react';

interface Props {
  onToggleSidebar: () => void;
  isMobile?: boolean;
}

const TopBar = ({ onToggleSidebar, isMobile = false }: Props) => {
  const { profile, signOut } = useAuth();

  return (
    <header className="h-16 border-b border-border/70 bg-white flex items-center justify-between px-4 md:px-6 z-10 transition-all">
      <div className="flex items-center gap-4 min-w-0">
        <button
          onClick={onToggleSidebar}
          className="group h-9 w-9 flex items-center justify-center rounded-lg bg-background border border-border/70 hover:bg-muted transition-colors active:scale-95"
        >
          <Menu size={17} className="text-muted-foreground group-hover:text-foreground transition-colors" />
        </button>
        <div className="flex flex-col min-w-0">
          <p className="text-sm font-semibold text-foreground leading-tight truncate">Sistema David Melo</p>
          <p className="text-[11px] text-muted-foreground leading-tight truncate hidden sm:block">Console de gestão</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2">
          <button className="relative group h-9 w-9 flex items-center justify-center rounded-lg bg-background border border-border/70 hover:bg-muted transition-all">
            <Bell size={16} className="text-muted-foreground group-hover:text-foreground transition-colors" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-rose-500 border border-white" />
          </button>

          <div className="h-4 w-px bg-border/70 mx-1" />
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-foreground leading-tight">
              {profile?.full_name?.split(' ')[0] || 'Usuário'}
            </p>
            <div className="flex items-center justify-end gap-1.5 mt-0.5">
              <span className="text-[11px] text-emerald-600">Online</span>
              <div className="w-1 h-1 rounded-full bg-emerald-500" />
            </div>
          </div>

          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <User size={16} />
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={signOut}
            className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
          >
            <LogOut size={16} />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
