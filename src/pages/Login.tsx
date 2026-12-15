import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { productImageMap } from "@/assets/marbles";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useDocumentTitle } from "@/hooks/use-document-title";

const Login = () => {
  useDocumentTitle("Login | BS Marble Karachi");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const message = (location.state as any)?.message;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await login(email.trim(), password);
      if (result.success) {
        navigate("/");
      } else {
        setError(/invalid|credentials/i.test(result.message) ? "The email or password is incorrect. Please try again." : "We couldn’t log you in. Please try again in a moment.");
      }
    } catch {
      setError("Unable to connect. Please check your internet and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email first.");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin + "/login",
    });
    if (error) {
      toast.error("Could not send password reset email. Please try again.");
    } else {
      toast.success("Password reset email sent. Please check your inbox.");
    }
  };

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-cover bg-center opacity-[0.15]" style={{ backgroundImage: `url(${productImageMap["Black & Gold"]})` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" aria-hidden="true" />
      <div className="relative w-full max-w-md space-y-6 animate-fade-in rounded-2xl border border-primary/20 bg-card/95 p-6 sm:p-8 shadow-2xl">
        <Link to="/" className="block text-center text-xs uppercase tracking-[0.2em] text-primary">BS Marble Karachi</Link>

        <div className="text-center space-y-1">
          <h1 className="font-heading text-3xl font-bold gold-text">Welcome Back</h1>
          <p className="text-sm text-muted-foreground">Login to BS Marble Karachi</p>
        </div>

        {message && (
          <div className="flex items-center gap-2 text-sm text-primary bg-primary/10 border border-primary/20 rounded-lg p-3">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="text-sm text-muted-foreground">Email</label>
            <input id="email" autoComplete="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required
              className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="your@email.com" />
          </div>

          <div>
            <label htmlFor="password" className="text-sm text-muted-foreground">Password</label>
            <div className="relative mt-1">
              <input id="password" autoComplete="current-password" type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                className="w-full px-3 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 pr-10"
                placeholder="••••••••" />
              <button type="button" aria-label={showPw ? "Hide password" : "Show password"} aria-pressed={showPw} onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <button type="button" onClick={handleForgotPassword} className="text-sm text-primary hover:underline">
              Forgot password?
            </button>
          </div>

          {error && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full gold-gradient text-primary-foreground font-semibold" disabled={loading}>
            {loading ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Logging in...</> : "Login"}
          </Button>
        </form>

        <div className="border-t border-border pt-5">
          <Button asChild variant="outline" className="w-full gap-2 border-primary/30">
            <a href="https://wa.me/923405169129" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" />Order on WhatsApp without login</a>
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account? <Link to="/register" className="text-primary hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
