import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl font-bold text-petrol">Página não encontrada</h1>
      <p className="mt-4 max-w-prose text-lg text-ink-muted">
        O endereço que você abriu não existe ou mudou de lugar. Os antigos produtos agora estão na página de projetos.
      </p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary">Ir para o início</Link>
        <Link to="/projetos" className="btn-ghost">Ver projetos</Link>
      </div>
    </div>
  );
}
