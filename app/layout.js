import './globals.css';

export const metadata = {
  title: "Portal CALMA",
  description: "Área de membros e produtos do Método C.A.L.M.A.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
