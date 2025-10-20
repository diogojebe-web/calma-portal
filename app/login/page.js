// app/login/page.js
"use client";

import Image from "next/image";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "../../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import Navbar from "../../components/Navbar";

export default function LoginPage() {
  const [user] = useAuthState(auth);

  const loginGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-md p-6">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Entrar</h2>

          {!user ? (
            <button
              onClick={loginGoogle}
              className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Entrar com Google
            </button>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {user.photoURL && (
                  <Image src={user.photoURL} width={40} height={40} alt="avatar" className="rounded-full" />
                )}
                <div>
                  <p className="font-medium">{user.displayName || user.email}</p>
                  <p className="text-xs text-slate-600">{user.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full rounded-lg border px-4 py-2 hover:bg-slate-50"
              >
                Sair
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
