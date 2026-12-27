import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-slate-400">Página não encontrada.</p>

      <Link to="/" className="text-blue-400 hover:underline">
        Voltar para o início
      </Link>
    </main>
  );
}

export default NotFound;