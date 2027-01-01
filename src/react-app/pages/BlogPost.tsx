import { Link, useParams } from 'react-router';
import CtaBand from '@/react-app/components/CtaBand';
import PostCard from '@/react-app/components/PostCard';
import PostCover from '@/react-app/components/PostCover';
import NotFound from '@/react-app/pages/NotFound';
import { bodies } from '@/react-app/blog/bodies';
import { formatDate, posts } from '@/react-app/data/blog';

export default function BlogPost() {
  const { slug = '' } = useParams();
  const post = posts.find((p) => p.slug === slug);
  const Body = post && bodies[post.slug];
  if (!post || !Body) return <NotFound />;

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-petrol-deep text-white">
          <div aria-hidden="true" className="dot-grid absolute inset-0" />
          <div className="wrap relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Link to="/blog" className="font-medium text-gold-light underline decoration-gold/50 underline-offset-4 hover:decoration-gold">
                Blog
              </Link>
              <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">{post.title}</h1>
              <p className="mt-6 text-white/75">
                Equipe PLAGE System, <time dateTime={post.date}>{formatDate(post.date)}</time>. {post.minutes} min de leitura.
              </p>
              {post.updated && (
                <p className="mt-1 text-white/75">
                  Atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time>.
                </p>
              )}
            </div>
            <figure className="lg:col-span-5">
              <PostCover cover={post.cover} priority className="rounded-xl" />
              <figcaption className="mt-3 text-sm text-white/60">
                Foto: <a href={post.cover.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">{post.cover.author}, Unsplash</a>
              </figcaption>
            </figure>
          </div>
        </header>
        <div className="bg-white py-12 md:py-16">
          <div className="wrap">
            <div className="artigo">
              <Body />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <aside className="border-t border-line py-14 md:py-20" aria-labelledby="leia-tambem">
          <div className="wrap">
            <p id="leia-tambem" className="text-3xl font-bold tracking-tight text-petrol">Leia também</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} wide={related.length === 1} />
              ))}
            </div>
          </div>
        </aside>
      )}
      <CtaBand />
    </>
  );
}
