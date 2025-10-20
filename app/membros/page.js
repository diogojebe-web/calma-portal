// app/membros/page.js
"use client";

import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../../firebase";
import Navbar from "../../components/Navbar";
import Link from "next/link";

export default function MembrosPage() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div className="p-6">Carregando...</div>;
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="mx-auto max-w-3xl p-6">
          <h2 className="text-2xl font-bold mb-2">Área de Membros</h2>
          <p className="mb-4">Faça login para acessar os conteúdos exclusivos.</p>
          <Link href="/login" className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white">
            Ir para o Login
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-4xl p-6">
        <h2 className="text-2xl font-bold mb-4">Bem-vinda, {user.displayName || user.email}!</h2>
        <div className="rounded-2xl border bg-white p-6">
          <p>🎥 Aqui você vai listar aulas, PDFs, links, etc.</p>
          <p className="text-sm text-slate-600 mt-2">Depois criamos coleções no Firestore para gerenciar conteúdos.</p>
        </div>
      </div>
    </>
  );
}
