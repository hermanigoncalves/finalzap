import { ArrowRight } from 'lucide-react';
import { rastrearCliqueAssinatura } from '../../lib/analytics';
import { montarLinkCheckout } from '../../lib/seo';
import MesaVivaSimulador from './MesaVivaSimulador';

export default function HeroLanding() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#07291F] lp-grid-dark text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold-500/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-22">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 space-y-6">
            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              <span className="text-brand-gold-400">FINALZAP</span> — Seu assistente pessoal inteligente
            </h1>

            <p className="max-w-xl text-xl sm:text-2xl font-semibold leading-snug">
              Sua vida financeira e seus compromissos organizados em um só lugar:{' '}
              <span className="text-brand-gold-400">no WhatsApp.</span>
            </p>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#D2E4DB]">
              Mande um texto ou áudio para registrar seus gastos e receitas, organizar sua agenda
              e receber lembretes automáticos. Tudo de forma simples, prática e inteligente,
              sem precisar baixar outro aplicativo.
            </p>

            <div className="space-y-4 pt-1">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <a
                  href={montarLinkCheckout('hero_primario')}
                  onClick={() => rastrearCliqueAssinatura('hero_primario')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-center rounded-xl bg-brand-gold-500 px-5 py-3.5 text-sm sm:text-[15px] font-extrabold text-[#062119] shadow-[0_18px_40px_-12px_rgba(212,164,23,0.55)] transition-all hover:bg-brand-gold-400 hover:-translate-y-0.5"
                >
                  <span>Quero organizar minha vida agora</span>
                  <ArrowRight className="shrink-0" size={17} aria-hidden="true" />
                </a>

                <a
                  href="#como-funciona"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-brand-gold-400/50 hover:bg-white/10"
                >
                  Ver como funciona
                </a>
              </div>

              <p className="text-sm font-medium text-[#B7D2C5]">
                Sem fidelidade • Garantia de 7 dias.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MesaVivaSimulador />
          </div>
        </div>
      </div>
    </section>
  );
}
