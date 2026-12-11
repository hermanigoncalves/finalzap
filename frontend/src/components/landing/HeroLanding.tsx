import { BellRing, CalendarClock, MessageSquareText, Wallet } from 'lucide-react';
import Brand from '../Brand';
import MesaVivaSimulador from './MesaVivaSimulador';
import { CinematicHero } from '../ui/cinematic-landing-hero';
import { montarLinkCheckout } from '../../lib/seo';
import { rastrearCliqueAssinatura } from '../../lib/analytics';
import { PRECO_MENSAL } from './dadosLanding';

export default function HeroLanding() {
  return (
    <CinematicHero
      id="topo"
      className="[--color-background:#07291F] [--color-foreground:#F7F9F6] [--color-muted-foreground:#D2E4DB] [--dh-accent:#187553]"
      themeVariant="forest"
      brandName="FINALZAP"
      tagline1="Controle suas finanças e sua agenda"
      tagline2="direto no WhatsApp."
      taglineClassName="text-[clamp(2rem,6vw,5.5rem)] leading-[1.04]"
      heroLead="Registre gastos por texto, áudio ou foto, acompanhe suas receitas e receba lembretes dos seus compromissos."
      showDitherWave
      ctaButtonsVariant="gold"
      scrollDistancePx={7000}
      dockCardAtEnd
      cardCoverContent={
        <div className="@container flex h-full w-full items-center justify-center bg-gradient-to-br from-[#194737] to-[#061D17] p-[5%]">
          <div className="w-full max-w-5xl min-w-0 rounded-[clamp(0.75rem,2cqw,1.5rem)] border border-brand-gold-500/30 bg-[#0B3D2E]/70 p-[clamp(0.75rem,3.5cqw,3rem)]">
            <Brand compact light />
            <p className="mt-[clamp(0.25rem,2cqw,1.5rem)] max-w-[24ch] text-[clamp(0.875rem,4.2cqw,3.5rem)] font-extrabold leading-tight text-white">
              Controle financeiro e agenda <span className="text-brand-gold-400">no WhatsApp.</span>
            </p>
            <p className="mt-[clamp(0.25rem,1.25cqw,1rem)] text-[clamp(0.75rem,1.75cqw,1.25rem)] font-semibold leading-snug text-emerald-100">
              R$ {PRECO_MENSAL}/mês · Garantia de 7 dias
            </p>
          </div>
        </div>
      }
      cardAspectRatio={1200 / 630}
      cardHeading="Seu dia em uma conversa"
      cardDescription="Registre uma despesa na hora e consulte o saldo quando precisar. O FinalZap também ajuda a organizar sua agenda."
      phoneContent={<MesaVivaSimulador compacto />}
      phoneEyebrow="Assistente financeiro"
      phoneTitle="FinalZap"
      phoneAvatar="FZ"
      metricValue={100}
      metricLabel="Exemplo de saldo"
      metricSublabel="R$"
      phoneFeatures={[
        { icon: <Wallet size={16} aria-hidden="true" />, title: 'Despesas', subtitle: 'Registre pelo chat', accent: 'emerald' },
        { icon: <CalendarClock size={16} aria-hidden="true" />, title: 'Agenda', subtitle: 'Consulte seus compromissos', accent: 'emerald' },
      ]}
      badges={[
        { icon: <MessageSquareText size={18} aria-hidden="true" />, title: 'Registro rápido', subtitle: 'Texto, áudio ou foto' },
        { icon: <BellRing size={18} aria-hidden="true" />, title: 'Lembretes', subtitle: 'Avisos pelo WhatsApp' },
      ]}
      ctaHeading="Veja o FinalZap em ação"
      ctaDescription="Experimente o simulador para ver como funciona o registro de despesas e compromissos."
      primaryCta={{
        label: 'Quero assinar',
        sublabel: 'Assinatura',
        href: montarLinkCheckout('hero_primario'),
        target: '_blank',
        onClick: () => rastrearCliqueAssinatura('hero_primario'),
      }}
      secondaryCta={{ label: 'Testar demonstração', sublabel: 'Simulador', href: '#simulador' }}
    />
  );
}
