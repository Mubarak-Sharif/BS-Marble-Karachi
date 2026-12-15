import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { productImageMap } from "@/assets/marbles";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useDocumentTitle } from "@/hooks/use-document-title";

const Register = () => {
  useDocumentTitle("Register | BS Marble Karachi");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      const result = await register(name.trim(), email.trim(), phone.trim(), password);
      if (result.success) navigate("/");
      else setError(/already|registered/i.test(result.message) ? "An account with this email already exists. Please log in." : "We couldn’t create your account. Please check your details and try again.");
    } catch {
      setError("Unable to connect. Please check your internet and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-cover bg-center opacity-[0.15]" style={{ backgroundImage: `url(${productImageMap["Black & Gold"]})` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" aria-hidden="true" />
      <div className="relative w-full max-w-md space-y-6 animate-fade-in rounded-2xl border border-primary/20 bg-card/95 p-6 sm:p-8 shadow-2xl">
        <Link to="/" className="block text-center text-xs uppercase tracking-[0.2em] text-primary">BS Marble Karachi</Link>
        <div className="text-center space-y-1">
          <h1 className="font-heading text-3xl font-bold gold-text">Create Account</h1>
          <p className="text-sm text-muted-foreground">Join BS Marble Karachi</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="full-name" className="text-sm text-muted-foreground">Full Name</label>
            <input id="full-name" autoComplete="name" type="text" value={name} onChange={e => setName(e.target.value)} required
              className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div>
            <label htmlFor="email" className="text-sm text-muted-foreground">Email</label>
            <input id="email" autoComplete="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required
              className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div>
            <label htmlFor="phone" className="text-sm text-muted-foreground">Phone</label>
            <input id="phone" autoComplete="tel" type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder="03XX-XXXXXXX"
              className="w-full mt-1 px-3 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div>
            <label htmlFor="password" className="text-sm text-muted-foreground">Password</label>
            <div className="relative mt-1">
              <input id="password" autoComplete="new-password" type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                className="w-full px-3 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 pr-10" />
              <button type="button" aria-label={showPw ? "Hide password" : "Show password"} aria-pressed={showPw} onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full gold-gradient text-primary-foreground font-semibold" disabled={loading}>
            {loading ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Creating Account...</> : "Sign Up"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
