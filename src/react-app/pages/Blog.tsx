import PageHeader from '@/react-app/components/PageHeader';
import CtaBand from '@/react-app/components/CtaBand';
import PostCard from '@/react-app/components/PostCard';
import { posts } from '@/react-app/data/blog';

export default function Blog() {
  return (
    <>
      <PageHeader title="Blog da PLAGE System">
        Respostas diretas para quem precisa organizar processos, contratar um sistema ou tirar a gestão do papel, na
        empresa ou no órgão público.
      </PageHeader>
      <section className="py-14 md:py-20" aria-label="Artigos">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} wide={posts.length === 1} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
