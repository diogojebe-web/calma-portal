// app/page.js
import Image from "next/image";
import Link from "next/link";

function Card({ href, imgSrc, title, subtitle }) {
  return (
    <Link
      href={href}
      className="block rounded-2xl bg-white shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition"
    >
      {/* IMAGEM com proporção fixa (9:14) sem corte */}
      <div className="relative w-full aspect-[3/5] bg-gray-100">

        <Image
          src={imgSrc}  // nome do arquivo direto da pasta /public
          alt={title}
          fill
          className="object-contain"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* TEXTO abaixo da imagem */}
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Cabeçalho: “Portal” + logo MAIOR ao lado */}
      <div className="flex items-center gap-0 mb-6">
        <h1 className="text-4xl font-extrabold tracking-tight">Portal</h1>
        <div className="relative w-64 h-20"> {/* aumente se quiser ainda maior */}
          <Image
            src="/logo-calma.png"  // arquivo direto em /public
            alt="Método C.A.L.M.A."
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      <p className="text-gray-600 mb-8">
        Bem-vinda! Explore os produtos e conteúdos do Método{" "}
        <span className="tracking-wider">C.A.L.M.A.</span>
      </p>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        <Card
          href="#"
          imgSrc="/consultoria.jpg"
          title="Consultoria"
          subtitle="Acompanhamento personalizado"
        />
        <Card
          href="#"
          imgSrc="/curso.jpg"
          title="Curso"
          subtitle="Método C.A.L.M.A. completo"
        />
        <Card
          href="#"
          imgSrc="/ebook.jpg"
          title="E-book"
          subtitle="Guia prático"
        />
        <Card
          href="#"
          imgSrc="/robo.jpg"
          title="Robô C.A.L.M.A."
          subtitle="Converse com a IA"
        />
      </div>
    </div>
  );
}
