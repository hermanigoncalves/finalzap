import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  BookOpen,
  CalendarClock,
  Camera,
  Check,
  ChevronDown,
  Clock,
  LayoutDashboard,
  Lightbulb,
  Lock,
  MessageSquareText,
  Mic,
  RefreshCw,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';
import LayoutPublico from '../components/landing/LayoutPublico';
import HeroLanding from '../components/landing/HeroLanding';
import MesaVivaSimulador from '../components/landing/MesaVivaSimulador';
import CardsProblemasSolucoes from '../components/landing/CardsProblemasSolucoes';
import { ITENS_INCLUSOS_PLANO, PASSOS_ATIVACAO, PERGUNTAS_FAQ, PRECO_DIARIO, PRECO_MENSAL } from '../components/landing/dadosLanding';
import { GUIAS_SEO } from '../content/guiasSeo';
import { montarLinkCheckout, useSeoMeta } from '../lib/seo';
import { SEO_LANDING } from '../lib/seoRotas';
import { rastrearCliqueAssinatura } from '../lib/analytics';

const COMPARATIVO_LINHAS = [
  {
    criterio: 'Tempo para registrar um gasto',
    planilha: '2 a 4 minutos abrindo células',
    appTradicional: '1 a 2 minutos em formulários',
    finalzap: '4 segundos por texto, áudio ou foto',
  },
  {
    criterio: 'Precisa baixar outro aplicativo?',
    planilha: 'Sim (Excel ou Sheets)',
    appTradicional: 'Sim, mais um app no celular',
    finalzap: 'Não — direto no seu WhatsApp',
  },
  {
    criterio: 'Lembretes de contas a pagar',
    planilha: 'Nenhum aviso automático',
    appTradicional: 'Notificação comum silenciosa',
    finalzap: 'Aviso diário às 8h no WhatsApp',
  },
  {
    criterio: 'Agenda com confirmação de recorrências',
    planilha: 'Não integrada',
    appTradicional: 'Exige outro aplicativo',
    finalzap: 'Integrada no mesmo chat e painel',
  },
  {
    criterio: 'Pede senha bancária?',
    planilha: 'Não',
    appTradicional: 'Muitos pedem Open Finance',
    finalzap: 'Nunca pede senha do banco',
  },
  {
    criterio: 'Painel web e dicas em tempo real',
    planilha: 'Fórmulas manuais',
    appTradicional: 'Limitado por planos extras',
    finalzap: 'Completo no plano único R$ 24,90/mês',
  },
];

export default function LandingPage() {
  useSeoMeta(SEO_LANDING);
  const [faqAberto, setFaqAberto] = useState<number | null>(0);

  return (
    <LayoutPublico isHome origemMobileCta="barra_mobile">
      <HeroLanding />

      <section aria-label="Demonstração do FinalZap" className="bg-[#07291F] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <MesaVivaSimulador />
        </div>
      </section>

      <section className="border-y border-[#D4E0D8] bg-[#ECF3EE]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Mic,
                titulo: 'Texto, áudio ou foto',
                detalhe: 'Fale natural ou fotografe o recibo no caixa',
              },
              {
                icon: BellRing,
                titulo: 'Lembrete diário às 8h',
                detalhe: 'Aviso de contas a pagar direto no WhatsApp',
              },
              {
                icon: CalendarClock,
                titulo: 'Agenda inteligente',
                detalhe: 'Compromissos avulsos e recorrências com prévia',
              },
              {
                icon: LayoutDashboard,
                titulo: 'Painel em tempo real',
                detalhe: 'Saldo, gráficos, orçamentos e dicas de economia',
              },
            ].map((item) => (
              <div key={item.titulo} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-900 text-brand-gold-400">
                  <item.icon size={19} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-green-900">{item.titulo}</p>
                  <p className="text-xs leading-relaxed text-[#3E594E]">{item.detalhe}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CardsProblemasSolucoes />

      <section id="comparativo" className="bg-white py-16 sm:py-20 border-t border-[#DFE8E2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-brand-green-900">
              Por que o FINALZAP supera planilhas e aplicativos tradicionais
            </h2>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#3B564B]">
              Compare o esforço diário necessário para manter suas contas, despesas e agenda em dia.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#D4E1D9] shadow-[0_14px_34px_-24px_rgba(11,61,46,0.22)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#0B3D2E] text-white">
                  <th scope="col" className="px-5 py-4 font-bold">
                    Critério no dia a dia
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold text-[#CFE2D8]">
                    Planilha manual
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold text-[#CFE2D8]">
                    App tradicional
                  </th>
                  <th scope="col" className="px-5 py-4 font-extrabold text-brand-gold-400 bg-[#07291F]">
                    FINALZAP no WhatsApp
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE8E2] bg-white">
                {COMPARATIVO_LINHAS.map((linha) => (
                  <tr key={linha.criterio} className="hover:bg-[#F5F8F4]">
                    <th scope="row" className="px-5 py-4 font-bold text-[#0F1B17]">
                      {linha.criterio}
                    </th>
                    <td className="px-5 py-4 text-[#425E53]">{linha.planilha}</td>
                    <td className="px-5 py-4 text-[#425E53]">{linha.appTradicional}</td>
                    <td className="px-5 py-4 font-bold text-brand-green-900 bg-[#F5F8F4]">
                      {linha.finalzap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="recursos" className="bg-[#F5F8F4] lp-grid-light py-20 sm:py-24 border-t border-[#DFE8E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-brand-green-900">
                Um ecossistema completo por trás de uma conversa simples
              </h2>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#3B564B]">
                Cada recurso abaixo já vem liberado na sua assinatura de R$ {PRECO_MENSAL}/mês —
                sem módulos pagos à parte.
              </p>
            </div>
            <a
              href={montarLinkCheckout('recursos')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => rastrearCliqueAssinatura('recursos')}
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl bg-brand-green-900 px-5 py-3 text-sm font-bold text-brand-gold-400 transition-colors hover:bg-[#082F24]"
            >
              <span>Liberar todos os recursos</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <article className="lg:col-span-8 rounded-2xl border border-[#D4E1D9] bg-[#F6FAF7] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="text-2xl font-extrabold text-brand-green-900">
                  Envie do jeito mais rápido na hora: texto, voz ou foto do cupom
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#3E594E]">
                  Saiu do mercado ou do posto? Fale um áudio rápido ou fotografe o comprovante. A IA
                  entende valor, descrição, tipo (entrada ou saída) e categoria — e ainda deixa você
                  corrigir ou excluir qualquer lançamento pela própria conversa.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-[#D7E4DC] bg-white p-4">
                  <div className="flex items-center gap-2 text-brand-green-900 font-bold text-sm">
                    <MessageSquareText size={17} className="text-brand-green-600" aria-hidden="true" />
                    <span>Texto livre</span>
                  </div>
                  <p className="mt-2 lp-mono text-xs text-[#244538] bg-[#F2F7F4] rounded-lg px-2.5 py-2">
                    “Recebi 650 de projeto hoje”
                  </p>
                </div>
                <div className="rounded-xl border border-[#D7E4DC] bg-white p-4">
                  <div className="flex items-center gap-2 text-brand-green-900 font-bold text-sm">
                    <Mic size={17} className="text-brand-green-600" aria-hidden="true" />
                    <span>Áudio transcrito</span>
                  </div>
                  <p className="mt-2 lp-mono text-xs text-[#244538] bg-[#F2F7F4] rounded-lg px-2.5 py-2">
                    “Almoço de 42 reais no débito”
                  </p>
                </div>
                <div className="rounded-xl border border-[#D7E4DC] bg-white p-4">
                  <div className="flex items-center gap-2 text-brand-green-900 font-bold text-sm">
                    <Camera size={17} className="text-brand-green-600" aria-hidden="true" />
                    <span>Foto do recibo</span>
                  </div>
                  <p className="mt-2 lp-mono text-xs text-[#244538] bg-[#F2F7F4] rounded-lg px-2.5 py-2">
                    Nota lida · R$ 150,00 · Posto
                  </p>
                </div>
              </div>
            </article>

            <article className="lg:col-span-4 rounded-2xl border border-brand-gold-500/40 bg-[#0B3D2E] p-6 sm:p-8 text-white flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold-500 text-[#062119]">
                  <BellRing size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-white">
                  Lembrete diário às 8h para zerar multas e atrasos
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFE3D9]">
                  Cadastre contas a pagar e lançamentos fixos. O FINALZAP te avisa no WhatsApp antes
                  de vencer e você marca como paga com uma resposta curta.
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-[#07291F] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-gold-400">Aviso automático · 08:00</span>
                  <span className="lp-mono text-[#CFE3D9]">Hoje</span>
                </div>
                <p className="text-xs leading-relaxed text-[#E3EFE9]">
                  Você tem 2 contas previstas: Internet (R$ 119,90) e Condomínio (R$ 420,00). Deseja
                  marcar alguma como paga?
                </p>
              </div>
            </article>

            <article className="lg:col-span-5 rounded-2xl border border-[#D4E1D9] bg-[#07291F] p-6 sm:p-8 text-white flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-brand-gold-400">
                  <CalendarClock size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-white">
                  Agenda de compromissos integrada ao mesmo chat
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFE3D9]">
                  Agende compromissos avulsos ou recorrências semanais pelo WhatsApp, consulte sua
                  semana, remarque ou cancele. Em séries recorrentes, o sistema mostra a prévia exata
                  das datas e pede sua confirmação antes de gravar.
                </p>
              </div>

              <div className="rounded-xl border border-brand-gold-500/30 bg-[#0B3D2E] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-brand-gold-400">
                  <span>Próximos compromissos no painel</span>
                  <RefreshCw size={13} aria-hidden="true" />
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-[#07291F] px-3 py-2">
                    <span className="font-medium text-white">Reunião cliente</span>
                    <span className="lp-mono text-[#A6D9C0]">Seg · 10:00</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#07291F] px-3 py-2">
                    <span className="font-medium text-white">Fisioterapia (recorrente)</span>
                    <span className="lp-mono text-brand-gold-400">Ter · 15:00</span>
                  </div>
                </div>
              </div>
            </article>

            <article className="lg:col-span-7 rounded-2xl border border-[#D4E1D9] bg-[#F6FAF7] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-2xl font-extrabold text-brand-green-900">
                  Painel web em tempo real com orçamentos e dicas de economia
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#3E594E]">
                  Tudo o que você manda no WhatsApp organiza automaticamente sua Visão Geral,
                  Transações, Contas a Pagar, Agenda, Orçamentos por categoria e Dicas de Economia
                  calculadas sobre seus gastos reais do mês.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#D5E2DA] bg-white p-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-brand-green-900">
                    <Target size={16} className="text-brand-green-600" aria-hidden="true" />
                    <span>Limites por categoria</span>
                  </div>
                  {[
                    { nome: 'Alimentação', pct: 68, cor: 'bg-brand-green-600', valor: 'R$ 680 / R$ 1.000' },
                    { nome: 'Transporte', pct: 72, cor: 'bg-brand-gold-500', valor: 'R$ 470 / R$ 650' },
                    { nome: 'Lazer', pct: 40, cor: 'bg-brand-green-600', valor: 'R$ 160 / R$ 400' },
                  ].map((cat) => (
                    <div key={cat.nome} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-[#17352A]">{cat.nome}</span>
                        <span className="lp-mono text-[#4B665B]">{cat.valor}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#E5EEE8] overflow-hidden">
                        <div className={`h-full rounded-full ${cat.cor}`} style={{ width: `${cat.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#D5E2DA] bg-white p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-brand-green-900">
                    <Lightbulb size={16} className="text-brand-gold-600" aria-hidden="true" />
                    <span>Dicas sobre seus gastos reais</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#3F5A4F]">
                    O painel cruza seus lançamentos do mês com os limites definidos e destaca em
                    prioridade onde vale ajustar antes da fatura fechar.
                  </p>
                  <div className="rounded-lg bg-[#FFF8DF] border border-brand-gold-500/35 px-3 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#5C4504]">
                    <TrendingUp size={15} className="shrink-0 text-brand-gold-600" aria-hidden="true" />
                    <span>Resumo mensal e saldo total atualizados ao vivo</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="bg-white py-20 sm:py-24 border-t border-[#DFE8E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-brand-green-900">
              Do checkout ao primeiro lançamento em menos de 3 minutos
            </h2>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#3B564B]">
              Sem planilhas para configurar, sem cadastro burocrático e sem curva de aprendizado.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PASSOS_ATIVACAO.map((passo) => (
              <li
                key={passo.etapa}
                className="rounded-2xl border border-[#D0DDD5] bg-white p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-[0_14px_34px_-24px_rgba(11,61,46,0.22)]"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#0B3D2E] px-2.5 py-1 lp-mono text-xs font-semibold text-brand-gold-400">
                    {passo.etapa}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-brand-green-900">
                    {passo.titulo}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#425D52]">
                    {passo.descricao}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="oferta"
        className="relative bg-[#07291F] lp-grid-dark py-20 sm:py-24 text-white border-t border-brand-gold-500/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                Um único boleto atrasado já custa mais do que{' '}
                <span className="text-brand-gold-400">um mês inteiro de FINALZAP.</span>
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-[#D0E3DA]">
                Em vez de pagar caro por vários aplicativos que você acaba esquecendo de abrir, você
                tem assistente financeiro com IA, leitura de recibos e áudios, lembretes diários,
                agenda inteligente e painel web completo em uma única assinatura.
              </p>

              <div className="rounded-2xl border border-brand-gold-500/35 bg-[#0B3D2E] p-5 sm:p-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold-500 text-[#062119]">
                  <ShieldCheck size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    Teste sem risco por 7 dias na Hotmart
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CFE3D9]">
                    Use o FINALZAP na sua rotina real durante uma semana inteira. Se não sentir
                    clareza imediata no seu dinheiro e nos seus compromissos, peça o reembolso
                    integral dentro de 7 dias direto pela Hotmart — sem burocracia.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border-2 border-brand-gold-500 bg-[#0B3D2E] p-6 sm:p-8 lg:p-10 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white">Plano Único Completo</h3>
                    <p className="mt-1 text-sm text-[#BBD6C9]">
                      Tudo liberado · WhatsApp IA + Painel Web + Agenda
                    </p>
                  </div>
                  <span className="rounded-lg bg-brand-gold-500/20 border border-brand-gold-500/45 px-3 py-1 text-xs font-bold text-brand-gold-400">
                    Sem fidelidade
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-baseline gap-2">
                  <span className="text-lg font-bold text-[#CFE3D9]">R$</span>
                  <span className="lp-display lp-tabular text-5xl sm:text-6xl font-extrabold tracking-tight text-brand-gold-400">
                    {PRECO_MENSAL}
                  </span>
                  <span className="text-base font-medium text-[#CFE3D9]">/mês</span>
                </div>
                <p className="mt-2 text-sm font-medium text-[#A9E8CA]">
                  Equivale a menos de R$ {PRECO_DIARIO} por dia para manter suas finanças e sua
                  agenda sempre em ordem.
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/12 pt-6">
                  {ITENS_INCLUSOS_PLANO.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E7F2EC]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green-600/25 text-brand-green-500">
                        <Check size={13} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-3">
                  <a
                    href={montarLinkCheckout('oferta_card')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => rastrearCliqueAssinatura('oferta_card')}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-gold-500 px-6 py-4 text-base sm:text-lg font-extrabold text-[#062119] shadow-[0_18px_40px_-10px_rgba(212,164,23,0.6)] transition-all hover:bg-brand-gold-400 hover:-translate-y-0.5"
                  >
                    <span>Quero organizar minha vida agora</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </a>

                  <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs text-[#CFE2D8]">
                    <span className="inline-flex items-center gap-1">
                      <Lock size={13} className="text-brand-gold-400" aria-hidden="true" />
                      Pagamento 100% seguro via Hotmart
                    </span>
                    <span>·</span>
                    <span>Sem fidelidade · Garantia de 7 dias</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="guias" className="bg-white py-16 sm:py-20 border-t border-[#DFE8E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-brand-green-900">
                Guias práticos para dominar suas finanças e sua agenda
              </h2>
              <p className="mt-2.5 text-base text-[#3B564B]">
                Tutoriais passo a passo com exemplos reais para aproveitar ao máximo o controle
                financeiro e os lembretes pelo WhatsApp.
              </p>
            </div>
            <Link
              to="/guias"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-[#D0DDD5] bg-[#F5F8F4] px-4 py-2.5 text-sm font-bold text-brand-green-900 hover:border-brand-gold-500 transition-colors"
            >
              <BookOpen size={16} className="text-brand-gold-600" aria-hidden="true" />
              <span>Ver todos os guias</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GUIAS_SEO.map((guia) => (
              <article
                key={guia.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#D4E1D9] bg-[#F5F8F4] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-brand-gold-600">{guia.categoria}</span>
                    <span className="inline-flex items-center gap-1 text-[#425E53]">
                      <Clock size={12} aria-hidden="true" />
                      {guia.tempoLeitura}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-brand-green-900">
                    <Link to={`/guias/${guia.slug}`} className="hover:text-brand-gold-600 transition-colors">
                      {guia.titulo}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E594E]">
                    {guia.metaDescription}
                  </p>
                </div>
                <Link
                  to={`/guias/${guia.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green-900 hover:text-brand-gold-600 transition-colors"
                >
                  <span>Ler guia completo</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="duvidas" className="bg-[#F5F8F4] py-20 sm:py-24 border-t border-[#DFE8E2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-brand-green-900">
              Dúvidas frequentes antes de começar
            </h2>
            <p className="mt-3 text-base text-[#3D584D]">
              Respostas diretas sobre como o FINALZAP funciona no dia a dia, garantia e
              cancelamento.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#D5E1D9] rounded-2xl border border-[#D0DDD5] bg-white overflow-hidden">
            {PERGUNTAS_FAQ.map((item, idx) => {
              const aberto = faqAberto === idx;
              const painelId = `faq-painel-${idx}`;
              return (
                <div key={item.pergunta}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={aberto}
                      aria-controls={painelId}
                      onClick={() => setFaqAberto(aberto ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-6 text-left text-base font-bold text-brand-green-900 transition-colors hover:bg-[#F7FBF8] cursor-pointer"
                    >
                      <span>{item.pergunta}</span>
                      <ChevronDown
                        size={19}
                        aria-hidden="true"
                        className={`shrink-0 text-brand-gold-600 transition-transform duration-200 ${
                          aberto ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {aberto && (
                    <div
                      id={painelId}
                      className="px-5 pb-5 sm:px-6 text-sm sm:text-[15px] leading-relaxed text-[#3E584D]"
                    >
                      {item.resposta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0B3D2E] py-16 sm:py-20 text-white border-t border-brand-gold-500/25">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white">
            Comece hoje a organizar seu mês em segundos pelo WhatsApp
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#CFE3D9]">
            Organize. Controle. Planeje. Evolua. Tudo liberado por R$ {PRECO_MENSAL}/mês com
            checkout imediato, sem fidelidade e com garantia de 7 dias na Hotmart.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={montarLinkCheckout('fechamento')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => rastrearCliqueAssinatura('fechamento')}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-brand-gold-500 px-8 py-4 text-base font-extrabold text-[#062119] shadow-[0_18px_40px_-10px_rgba(212,164,23,0.55)] transition-all hover:bg-brand-gold-400"
            >
              <span>Quero organizar minha vida agora</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link
              to="/login"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-white/25 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-brand-gold-400 hover:text-brand-gold-400"
            >
              Já sou assinante · Entrar
            </Link>
          </div>
        </div>
      </section>
    </LayoutPublico>
  );
}
