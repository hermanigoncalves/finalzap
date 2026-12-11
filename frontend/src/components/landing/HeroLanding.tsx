import { BellRing, CalendarClock, MessageSquareText, Wallet } from 'lucide-react';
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
      showInitialCta
      showDitherWave
      ctaButtonsVariant="gold"
      ctaFootnote={`R$ ${PRECO_MENSAL}/mês · Sem fidelidade · Garantia de 7 dias`}
      scrollDistancePx={1350}
      cardCoverImage="/og-finalzap.png"
      cardCoverAlt="FinalZap, seu assistente financeiro no WhatsApp"
      cardAspectRatio={1200 / 630}
      cardHeading="Seu dia em uma conversa"
      cardDescription="Registre uma despesa na hora e consulte o saldo quando precisar. O FinalZap também ajuda a organizar sua agenda."
      phoneEyebrow="Assistente financeiro"
      phoneTitle="FinalZap"
      phoneAvatar="FZ"
      phonePreviewImage="/og-finalzap.png"
      phonePreviewAlt=""
      phonePreviewTag="WhatsApp"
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
