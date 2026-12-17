import { useState, type FormEvent } from 'react';
import PageHeader from '@/react-app/components/PageHeader';
import { audiences, capabilities, company, whatsappLink } from '@/react-app/data/site';

// O formulário não envia dados para nenhum servidor: ele monta a mensagem
// e abre o WhatsApp do visitante. Assim não existe chave de API no site.
export default function Contact() {
  const [form, setForm] = useState({ nome: '', empresa: '', perfil: '', servico: '', mensagem: '' });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const buildMessage = () =>
    [
      `Olá! Meu nome é ${form.nome.trim()}${form.empresa.trim() ? `, da ${form.empresa.trim()}` : ''}.`,
      form.perfil && `Perfil: ${form.perfil}.`,
      form.servico && `Assunto: ${form.servico}.`,
      form.mensagem.trim(),
    ]
      .filter(Boolean)
      .join('\n');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(buildMessage()), '_blank', 'noopener,noreferrer');
  };

  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(
    form.servico ? `Contato pelo site: ${form.servico}` : 'Contato pelo site',
  )}&body=${encodeURIComponent(buildMessage())}`;

  const input =
    'mt-2 w-full rounded-md border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:border-petrol focus:outline-none focus:ring-2 focus:ring-gold';

  return (
    <>
      <PageHeader title="Vamos conversar sobre o seu processo">
        O caminho mais rápido é o WhatsApp. Conte em poucas linhas o que você precisa e respondemos no mesmo dia útil.
      </PageHeader>

      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="form-titulo">
          <h2 id="form-titulo" className="text-2xl font-bold text-petrol">Escreva sua mensagem</h2>
          <p className="mt-2 text-ink-muted">
            Ao enviar, o WhatsApp abre com o texto pronto. Nada fica salvo neste site.
          </p>
          <form onSubmit={submit} className="mt-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block font-medium">
                Seu nome
                <input name="nome" required autoComplete="name" value={form.nome} onChange={update} className={input} />
              </label>
              <label className="block font-medium">
                Órgão ou empresa <span className="font-normal text-ink-muted">(opcional)</span>
                <input name="empresa" autoComplete="organization" value={form.empresa} onChange={update} className={input} />
              </label>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block font-medium">
                Você representa
                <select name="perfil" value={form.perfil} onChange={update} className={input}>
                  <option value="">Selecione</option>
                  {audiences.map((a) => (
                    <option key={a.id} value={a.title}>{a.title}</option>
                  ))}
                </select>
              </label>
              <label className="block font-medium">
                Assunto
                <select name="servico" value={form.servico} onChange={update} className={input}>
                  <option value="">Ainda não sei</option>
                  {capabilities.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="block font-medium">
              O que você precisa?
              <textarea
                name="mensagem"
                required
                minLength={10}
                rows={6}
                value={form.mensagem}
                onChange={update}
                placeholder="Ex.: Os pedidos do almoxarifado chegam por e-mail e são lançados à mão em uma planilha."
                className={`${input} resize-y`}
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn-primary">Enviar pelo WhatsApp</button>
              <a href={mailto} className="btn-ghost">Enviar por e-mail</a>
            </div>
          </form>
        </section>

        <aside className="lg:col-span-5" aria-labelledby="canais">
          <div className="rounded-lg bg-petrol p-6 text-white sm:p-8">
            <h2 id="canais" className="text-lg font-semibold text-gold-light">Outros canais</h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-sm text-white/60">WhatsApp e telefone</dt>
                <dd>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold hover:text-gold-light">
                    {company.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">E-mail</dt>
                <dd>
                  <a href={`mailto:${company.email}`} className="break-all text-lg font-semibold hover:text-gold-light">
                    {company.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">Endereço</dt>
                <dd className="text-lg">
                  {company.address.street}, {company.address.city} – {company.address.state}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">Redes sociais</dt>
                <dd className="mt-1 flex gap-5">
                  <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Instagram</a>
                  <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">LinkedIn</a>
                  <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Facebook</a>
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
