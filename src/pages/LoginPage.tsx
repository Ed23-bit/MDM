import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

export default function LoginPage() {
  const { signIn, signUp } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    if (isSignUp) {
      const { error } = await signUp(email, password, name);
      if (error) setError(error);
      else toast.success("Cuenta creada. Revisa tu correo para confirmar.");
    } else {
      const { error } = await signIn(email, password);
      if (error) setError("Credenciales inválidas o usuario inactivo");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm animate-fade-in">
         <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-2xl bg-primary/10 p-3 ring-4 ring-primary/20 shadow-xl mb-5">
            <img src={logo} alt="Health Tools logo" className="w-full h-full object-contain drop-shadow-lg" />
          </div>
          <h1 className="text-2xl font-bold font-display text-foreground tracking-tight">Health Tools</h1>
          <p className="text-sm text-muted-foreground mt-1">Sistema de Gestión Clínica</p>
        </div>

        <div className="bg-card rounded-xl border p-6 shadow-sm">
          <h2 className="text-lg font-semibold font-display mb-4">
            {isSignUp ? "Crear Cuenta" : "Iniciar Sesión"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Nombre completo</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="Dr. Juan Pérez" />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="correo@healthtools.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Contraseña</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full gap-2" disabled={loading}>
              {isSignUp ? <><UserPlus className="w-4 h-4" /> Registrarse</> : <><LogIn className="w-4 h-4" /> Ingresar</>}
            </Button>
          </form>
          <button
            onClick={() => { setIsSignUp(!isSignUp); setError(""); }}
            className="text-xs text-primary mt-4 block text-center w-full hover:underline"
          >
            {isSignUp ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
          </button>
        </div>
      </div>
    </div>
  );
}
