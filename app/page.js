// app/page.js
import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    title: "Consultoria",
    desc: "Acompanhamento personalizado",
    href: "/consultoria",      // mude depois se quiser
    img: "/consultoria.jpg",
  },
  {
    title: "Curso",
    desc: "Método C.A.L.M.A. completo",
    href: "/curso",
    img: "/curso.jpg",
  },
  {
    title: "E-book",
    desc: "Guia prático",
    href: "/ebook",
    img: "/ebook.jpg",
  },
  {
    title: "Robô C.A.L.M.A.",
    desc: "Converse com a IA",
    href: "https://ia.metodocalma.net", // link do seu robô
    img: "/robo.jpg",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* topo */}
        <div className="flex items-center gap-3 mb-6">
          <Image
            src="/logo-calma.png"
            alt="Método C.A.L.M.A."
            width={56}
            height={56}
            className="rounded-lg shadow-sm"
            priority
          />
          <h1 className="text-3xl font-semibold text-gray-900">Portal C.A.L.M.A.</h1>
        </div>
        <p className="text-gray-600 mb-8">
          Bem-vinda! Explore os produtos e conteúdos do Método C.A.L.M.A.
        </p>

        {/* grid de cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow"
            >
              {/* imagem */}
              <div className="relative h-44">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              </div>

              {/* texto */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:underline">
                  {c.title}
                </h3>
                <p className="text-sm text-gray-600">{c.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
