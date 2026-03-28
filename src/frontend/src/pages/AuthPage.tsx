import { Button } from "@/components/ui/button";
import { Flag, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function AuthPage() {
  const { login, loginStatus } = useInternetIdentity();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      await login();
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-primary w-12 h-12 rounded flex items-center justify-center">
              <Flag className="text-primary-foreground" size={22} />
            </div>
            <div>
              <div className="font-display text-2xl font-bold uppercase tracking-widest text-foreground">
                F1 <span className="text-primary">COACH</span>
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest">
                Pro Edition
              </div>
            </div>
          </div>
          <p className="text-muted-foreground text-center text-sm mt-2">
            Master every corner. Dominate every lap.
          </p>
        </div>

        {/* Hero strip */}
        <div
          className="w-full h-40 rounded-xl mb-8 overflow-hidden relative"
          style={{
            backgroundImage: `url('/assets/generated/f1-hero.dim_800x400.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
          <div className="absolute bottom-4 left-4">
            <div className="font-display text-xl font-bold uppercase text-white italic tracking-tight">
              Your Racing
            </div>
            <div className="font-display text-3xl font-bold uppercase text-primary italic tracking-tight">
              Starts Here
            </div>
          </div>
        </div>

        {/* Auth card */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-display text-lg font-bold uppercase tracking-wide mb-1">
            Welcome Back
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Sign in with Internet Identity to access your coaching dashboard.
          </p>

          <Button
            data-ocid="auth.primary_button"
            onClick={handleLogin}
            disabled={isLoggingIn || loginStatus === "logging-in"}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-wider h-12 text-sm"
          >
            {isLoggingIn || loginStatus === "logging-in" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                Authenticating...
              </>
            ) : (
              "Sign In / Create Account"
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Powered by Internet Identity — secure, anonymous login.
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </motion.div>
    </div>
  );
}
