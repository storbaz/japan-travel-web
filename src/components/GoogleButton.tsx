"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { API_URL } from "@/lib/api";

declare global {
  interface Window {
    google?: any;
  }
}

interface GoogleButtonProps {
  onError: (message: string) => void;
  /** Replaces the login, e.g. to confirm the identity before deleting the account. */
  onCredential?: (credential: string) => Promise<void>;
}

export default function GoogleButton({ onError, onCredential }: GoogleButtonProps) {
  const { loginWithGoogle } = useAuth();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [connecting, setConnecting] = useState(false);
  const handleCredential = useRef<(credential: string) => void>(() => {});

  useEffect(() => {
    handleCredential.current = async (credential) => {
      onError("");
      setConnecting(true);
      try {
        if (onCredential) {
          await onCredential(credential);
        } else {
          await loginWithGoogle(credential);
          router.push("/");
        }
      } catch (err) {
        onError(err instanceof Error ? err.message : "Error con Google");
      } finally {
        setConnecting(false);
      }
    };
  });

  useEffect(() => {
    fetch(`${API_URL}/`).catch(() => {});

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) return;

    const render = () => {
      const container = containerRef.current;
      if (!window.google?.accounts?.id || !container) return false;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response: { credential: string }) => handleCredential.current(response.credential),
      });
      window.google.accounts.id.renderButton(container, {
        theme: "outline",
        size: "large",
        width: Math.min(container.parentElement?.clientWidth || 300, 400),
        text: "continue_with",
      });
      return true;
    };

    if (render()) return;
    const timer = setInterval(() => {
      if (render()) clearInterval(timer);
    }, 200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center">
      {connecting && (
        <p role="status" className="py-2 text-sm text-gray-600">
          Conectando con Google... Puede tardar hasta 30 segundos.
        </p>
      )}
      <div ref={containerRef} hidden={connecting} />
    </div>
  );
}
