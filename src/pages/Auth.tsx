import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff, Loader2, BarChart3, ShieldCheck, CheckCircle2 } from 'lucide-react';
import logo from '@/assets/logo.png';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signIn(email, password);
    } catch (error: any) {
      toast({
        title: 'Erro',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 font-body">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-[1100px] overflow-hidden rounded-2xl border border-border/70 bg-white shadow-lg animate-fade-in lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden border-r border-border/20 bg-[linear-gradient(150deg,#0f172a_0%,#1e293b_50%,#1e293b_100%)] p-10 text-white">
          <div className="relative z-10 space-y-6">
            <div className="flex justify-center">
              <img src={logo} alt="David Melo" className="h-28 w-auto" />
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold text-gold">Plataforma oficial David Melo</p>
              <h1 className="text-3xl font-display leading-tight tracking-tight">Gestão comercial inteligente para equipes de alta performance</h1>
              <p className="text-sm text-white/70 max-w-[420px]">
                Visual moderno, pipeline organizado e decisões rápidas em um hub único de operação.
              </p>
            </div>
          </div>

          <div className="relative z-10 grid gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-gold text-sm font-semibold">
                <BarChart3 className="h-4 w-4" /> Pipeline visual
              </div>
              <p className="mt-1.5 text-xs text-white/70">Leads, tarefas e progresso em tempo real para todo o time.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-gold text-sm font-semibold">
                <ShieldCheck className="h-4 w-4" /> Acesso seguro
              </div>
              <p className="mt-1.5 text-xs text-white/70">Controle por perfil de usuário e autenticação centralizada.</p>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-center p-6 md:p-10 lg:p-12">
          <div className="mx-auto w-full max-w-[420px]">
            <div className="mb-8">
              <div>
                <p className="text-xs font-semibold text-gold">David Melo Hub</p>
                <h2 className="mt-2 text-2xl font-display tracking-tight text-foreground">
                  Bem-vindo de volta
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Acesse seu CRM com segurança.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/70 bg-white p-6 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">E-mail corporativo</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 text-sm"
                placeholder="nome@davidmelo.com"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" title="passwordLabel" className="text-sm font-medium text-muted-foreground">Senha de acesso</Label>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 text-sm pr-11"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 font-semibold text-sm transition-colors"
                >
                  {loading ? (
                    <Loader2 className="animate-spin mr-2" size={17} />
                  ) : null}
                  Entrar no CRM
                </Button>
              </form>

              <div className="mt-5 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5" />
                <p className="text-xs text-emerald-800">
                  Ambiente protegido com autenticação centralizada e permissões por módulo.
                </p>
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-muted-foreground">
                  Acesso somente por convite do administrador
                </p>
              </div>
            </div>

            <div className="mt-8 text-center lg:hidden">
              <img src={logo} alt="David Melo" className="h-24 w-auto mx-auto" />
              <p className="mt-3 text-xs font-medium text-muted-foreground">Gestão comercial integrada</p>
            </div>

            <div className="mt-8 text-center">
              <p className="text-[11px] text-muted-foreground/60">&copy; 2024 David Melo Hub. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
