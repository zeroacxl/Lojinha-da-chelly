import { memo } from 'react';
import { MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { CATEGORIES, SITE } from '../../config/site';
import { waLink } from '../../utils/format';

/**
 * Faixa institucional.
 *
 * Aqui mora o `<h1>` da página (nome da loja + o que ela vende + cidade).
 * Também mora a ação principal: quem chega pela primeira vez precisa ver,
 * sem rolar a página, como compra (catálogo) e como fala com a loja
 * (WhatsApp). Sem esses dois botões, a vitrine bonita não vira pedido.
 */

const HIGHLIGHTS = CATEGORIES.filter((c) => c.id !== 'todos').slice(0, 4);

interface HeroHeaderProps {
  productCount: number;
  whatsapp?: string;
}

export const HeroHeader = memo(function HeroHeader({ productCount, whatsapp }: HeroHeaderProps) {
  const contact = whatsapp ? waLink(whatsapp, 'Olá! Vim pelo site da Chelly Shop e quero saber mais sobre os produtos.') : null;
  return (
    <header className="relative mb-10 flex flex-col items-center justify-between gap-8 overflow-hidden rounded-[2rem] bg-slate p-8 text-white md:flex-row md:p-12">
      <div className="relative z-10 text-center md:text-left">
        <span className="mb-4 inline-block rounded-full border border-blue/20 bg-blue/20 px-4 py-1.5 text-[0.6rem] font-black tracking-[0.25em] text-blue-light uppercase italic">
          💎 Curadoria {SITE.name}
        </span>

        <h1 className="mb-4 text-3xl leading-[1.15] font-black italic sm:text-4xl md:text-5xl lg:text-6xl">
          Cosméticos e essências com{' '}
          <span className="text-blue">elegância em cada detalhe</span>
        </h1>

        <p className="mx-auto max-w-sm text-sm text-white/60 md:mx-0">
          Perfumes, skincare, maquiagem e cuidados pessoais selecionados um a um.
          {productCount > 0 ? ` ${productCount} produtos prontos para entrega.` : ''}
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:justify-start sm:justify-center">
          <a
            href="#catalogo"
            className="btn-primary flex w-full items-center justify-center gap-2 px-6 py-3.5 text-[0.7rem] sm:w-auto"
          >
            <ShoppingBag size={16} aria-hidden="true" /> Ver o catálogo
          </a>
          {contact && (
            <a
              href={contact}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-white/25 px-6 py-3.5 text-[0.7rem] font-black tracking-widest text-white uppercase transition-colors hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle size={16} aria-hidden="true" /> Pedir pelo WhatsApp
            </a>
          )}
        </div>

        <p className="mt-4 text-[0.65rem] font-bold tracking-wider text-white/50 uppercase">
          Pagamento com Pix · Pedido combinado no WhatsApp
        </p>

        <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-rose/20 bg-rose/10 px-3 py-1.5 text-[0.6rem] font-bold tracking-widest text-rose-light uppercase">
          <MapPin size={12} strokeWidth={3} aria-hidden="true" />
          Entregas exclusivas em {SITE.address.city} - {SITE.address.state}
        </div>
      </div>

      <ul className="relative z-10 grid w-full grid-cols-2 gap-3 sm:gap-4 md:w-auto">
        {HIGHLIGHTS.map((cat) => (
          <li
            key={cat.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm"
          >
            <div className="mb-1 text-2xl" aria-hidden="true">
              {cat.icon}
            </div>
            <span className="text-[0.6rem] font-bold tracking-wider text-white/70 uppercase">
              {cat.label}
            </span>
          </li>
        ))}
      </ul>

      <div
        className="pointer-events-none absolute -top-[60px] -right-[60px] h-80 w-80 rounded-full bg-blue/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-80px] left-[30%] h-60 w-60 rounded-full bg-rose/10 blur-3xl"
        aria-hidden="true"
      />
    </header>
  );
});
