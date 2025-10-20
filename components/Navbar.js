// components/Navbar.js
"use client";

import Link from "next/link";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";

export default function Navbar() {
  const [user] = useAuthState(auth);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-blue-700">Método C.A.L.M.A.</Link>

        <div className="flex items-center gap-3 text-sm">
          <Link href="/" className="hover:underline">Início</Link>
          <Link href="/membros" className="hover:underline">Membros</Link>
          <Link href="/login" className="rounded-full bg-blue-600 px-3 py-1 text-white hover:bg-blue-700">
            {user ? "Conta" : "Entrar"}
          </Link>
        </div>
      </div>
    </nav>
  );
}
