import { Link } from 'react-router';
import PostCover from './PostCover';
import { formatDate, postPath, type Post } from '@/react-app/data/blog';

export default function PostCard({ post: p }: { post: Post }) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors focus-within:border-teal hover:border-teal">
      <PostCover cover={p.cover} />
      <div className="flex flex-1 flex-col p-7">
        <p className="text-sm font-semibold text-teal-ink">{p.topic}</p>
        <h2 className="mt-2 text-xl font-bold leading-snug text-petrol">
          <Link to={postPath(p.slug)} className="after:absolute after:inset-0">
            {p.title}
          </Link>
        </h2>
        <p className="mt-3 leading-relaxed text-ink-muted">{p.description}</p>
        <p className="mt-auto pt-5 text-sm text-ink-muted">
          <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} min de leitura
        </p>
      </div>
    </article>
  );
}
