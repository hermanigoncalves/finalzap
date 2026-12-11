import { useEffect, useState } from 'react';
import {
  BatteryFull,
  BellRing,
  CalendarClock,
  Camera,
  Check,
  CheckCheck,
  Mic,
  Pause,
  Play,
  ReceiptText,
  Send,
  Sparkles,
  Wallet,
  Wifi,
} from 'lucide-react';
import {
  CENARIOS_SIMULADOR,
  type CenarioSimulador,
  type TipoEntradaSimulador,
} from './dadosLanding';

function formatarBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

const ICONE_CENARIO: Record<TipoEntradaSimulador, typeof Send> = {
  texto: Send,
  audio: Mic,
  foto: Camera,
  conta: BellRing,
  agenda: CalendarClock,
};

const STATUS_DIGITANDO: Record<TipoEntradaSimulador, string> = {
  texto: 'digitando...',
  audio: 'transcrevendo áudio...',
  foto: 'lendo cupom fiscal...',
  conta: 'agendando lembrete...',
  agenda: 'montando prévia...',
};

type FaseAnimacao = 'enviando' | 'digitando' | 'respondido';

const DURACAO_CICLO_MS = 7500;

export default function MesaVivaSimulador({ compacto = false }: { compacto?: boolean }) {
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const [fase, setFase] = useState<FaseAnimacao>('enviando');
  const [pausado, setPausado] = useState(false);
  const [cicloKey, setCicloKey] = useState(0);

  const cenario: CenarioSimulador = CENARIOS_SIMULADOR[indiceAtivo] ?? CENARIOS_SIMULADOR[0];
  const painelSincronizado = fase === 'respondido';

  useEffect(() => {
    const prefereReduzido =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefereReduzido) {
      const imediato = window.setTimeout(() => setFase('respondido'), 0);
      return () => window.clearTimeout(imediato);
    }

    const tDigitando = window.setTimeout(() => setFase((f) => f === 'enviando' ? 'digitando' : f), 700);
    const tRespondido = window.setTimeout(() => setFase('respondido'), 1750);

    let tProximo: number | undefined;
    if (!pausado) {
      tProximo = window.setTimeout(() => {
        setIndiceAtivo((atual) => (atual + 1) % CENARIOS_SIMULADOR.length);
        setFase('enviando');
        setCicloKey((k) => k + 1);
      }, DURACAO_CICLO_MS);
    }

    return () => {
      window.clearTimeout(tDigitando);
      window.clearTimeout(tRespondido);
      if (tProximo !== undefined) window.clearTimeout(tProximo);
    };
  }, [indiceAtivo, pausado, cicloKey]);

  const selecionarCenario = (index: number) => {
    setIndiceAtivo(index);
    setFase('enviando');
    setCicloKey((k) => k + 1);
  };

  const saldoBase = 3420;
  const saldoAtual = painelSincronizado ? saldoBase + cenario.impactoSaldo : saldoBase;

  const extratoBase = [
    {
      descricao: 'Salário',
      categoria: 'Receita',
      valor: 4800,
      tipo: 'receita' as const,
      data: '05/12',
      novo: false,
    },
    {
      descricao: 'Aluguel',
      categoria: 'Moradia',
      valor: 1380,
      tipo: 'despesa' as const,
      data: '06/12',
      novo: false,
    },
    {
      descricao: 'Farmácia',
      categoria: 'Saúde',
      valor: 64.9,
      tipo: 'despesa' as const,
      data: '08/12',
      novo: false,
    },
  ];

  const extratoItens =
    painelSincronizado && cenario.novoLancamento
      ? [{ ...cenario.novoLancamento, novo: true }, ...extratoBase].slice(0, 3)
      : extratoBase;

  const orcamentoAtual =
    painelSincronizado && cenario.orcamentoAtualizado
      ? cenario.orcamentoAtualizado
      : {
          categoria: 'Alimentação',
          usado: 600,
          limite: 1000,
        };
  const pctOrcamento = Math.min(100, Math.round((orcamentoAtual.usado / orcamentoAtual.limite) * 100));

  const destaqueExtrato = painelSincronizado && cenario.moduloImpactado === 'extrato';
  const destaqueOrcamento = painelSincronizado && cenario.moduloImpactado === 'orcamento';
  const destaqueContas = painelSincronizado && cenario.moduloImpactado === 'contas';
  const destaqueAgenda = painelSincronizado && cenario.moduloImpactado === 'agenda';

  if (compacto) {
    return (
      <div className="flex h-full min-h-0 flex-col bg-[#062119] pt-10 pb-4 text-white">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 pb-2">
          <div>
            <p className="text-sm font-bold">FinalZap</p>
            <p className="text-[10px] text-emerald-100/80">Demonstração ilustrativa</p>
          </div>
          <button
            type="button"
            aria-label={pausado ? 'Retomar demonstração' : 'Pausar demonstração'}
            onClick={() => setPausado(!pausado)}
            className="rounded-lg p-2 text-brand-gold-400 focus-visible:outline-2"
          >
            {pausado ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
        <div className="flex flex-wrap gap-1 border-b border-white/10 p-2" aria-label="Cenários de demonstração">
          {CENARIOS_SIMULADOR.map((item, index) => {
            const Icone = ICONE_CENARIO[item.id];
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={indiceAtivo === index}
                onClick={() => selecionarCenario(index)}
                className={'flex items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-semibold focus-visible:outline-2 ' + (indiceAtivo === index ? 'bg-brand-gold-500 text-[#062119]' : 'bg-white/10 text-white')}
              >
                <Icone size={12} aria-hidden="true" />
                {item.rotuloCurto}
              </button>
            );
          })}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 text-[11px] leading-relaxed" tabIndex={0} aria-label="Conversa de demonstração">
          <div className="ml-4 rounded-2xl rounded-tr-sm bg-[#10A36A] p-2.5 text-[#062119]">
            {cenario.detalheMidia && <p className="mb-1 text-[10px] font-bold">{cenario.detalheMidia}</p>}
            <p className="break-words">{cenario.mensagemUsuario}</p>
          </div>
          <div className="mt-3 mr-3 rounded-2xl rounded-tl-sm border border-white/10 bg-[#0B3D2E] p-2.5">
            {painelSincronizado
              ? cenario.respostaBot.map((linha) => <p key={linha} className="break-words">{linha}</p>)
              : <p className="text-emerald-100/80">{STATUS_DIGITANDO[cenario.id]}</p>}
          </div>
          {painelSincronizado && (
            <div className="mt-3 rounded-xl border border-brand-gold-500/30 bg-white/5 p-2.5">
              <p className="text-[10px] text-emerald-100/80">Saldo ilustrativo atualizado</p>
              <p className="text-base font-bold text-brand-gold-400">{formatarBRL(saldoAtual)}</p>
              {cenario.novaConta && <p className="mt-1">{cenario.novaConta.titulo} · {cenario.novaConta.vencimento}</p>}
              {cenario.novoCompromisso && <p className="mt-1">{cenario.novoCompromisso.titulo} · {cenario.novoCompromisso.horario}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      id="simulador"
      className="@container rounded-3xl border border-white/15 bg-[#06221A] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.65)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#051B14] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex h-2.5 w-2.5 rounded-full ${
              pausado ? 'bg-brand-gold-500' : 'bg-brand-green-500 animate-pulse'
            }`}
            aria-hidden="true"
          />
          <span className="text-sm @lg:text-base font-bold text-white">
            Veja como funciona
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPausado((p) => !p)}
          aria-label={pausado ? 'Retomar demonstração automática' : 'Pausar demonstração automática'}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold text-brand-gold-400 transition-colors hover:bg-white/10 cursor-pointer"
        >
          {pausado ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
          <span>{pausado ? 'Retomar' : 'Pausar'}</span>
        </button>
      </div>

      <div
        className="grid grid-cols-5 gap-1 @lg:gap-2 border-b border-white/10 bg-[#051B14] px-2 pb-3 @lg:px-5"
        role="tablist"
        aria-label="Etapas da demonstração no WhatsApp"
      >
        {CENARIOS_SIMULADOR.map((item, idx) => {
          const Icone = ICONE_CENARIO[item.id];
          const selecionado = idx === indiceAtivo;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-label={item.rotuloCurto}
              aria-selected={selecionado}
              aria-controls="painel-simulador-chat"
              onClick={() => selecionarCenario(idx)}
              className={`relative overflow-hidden flex flex-col @lg:flex-row justify-center items-center gap-1 @lg:gap-2 rounded-xl py-2.5 text-[11px] @lg:text-[13px] font-semibold transition-all cursor-pointer ${
                selecionado
                  ? 'bg-brand-gold-500 text-[#062119] shadow-sm'
                  : 'bg-white/6 text-[#C6DCD2] hover:bg-white/12 hover:text-white'
              }`}
            >
              <Icone size={16} aria-hidden="true" />
              <span>{item.id === 'foto' ? 'Foto' : item.id === 'conta' ? 'Conta' : item.rotuloCurto}</span>
              {selecionado && !pausado && (
                <span
                  style={{ animationDuration: `${DURACAO_CICLO_MS}ms` }}
                  key={`prog-${idx}-${cicloKey}`}
                  aria-hidden="true"
                  className="lp-cycle-bar absolute inset-x-0 bottom-0 h-[3px] bg-[#062119]/40"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 @[520px]:grid-cols-2 items-stretch">
        <div className="min-w-0 border-b border-white/10 bg-[radial-gradient(ellipse_at_center,#17644c,#06241c_80%)] p-2 @2xl:p-4 flex items-center justify-center">
          <div className="w-full max-w-[326px] rounded-[2.2rem] border-2 border-white/25 bg-[#030907] p-1.5 shadow-[0_22px_48px_-16px_rgba(0,0,0,0.85)] ring-1 ring-brand-gold-500/25">
            <div className="overflow-hidden rounded-[1.75rem] bg-[#08221A] flex flex-col min-h-[480px]">
              <div className="relative flex items-center justify-between bg-[#061C15] px-4 pt-2.5 pb-1.5 text-[10px] font-semibold text-white/85 lp-mono">
                <span>{cenario.horario}</span>
                <div
                  aria-hidden="true"
                  className="h-3.5 w-16 rounded-full bg-black border border-white/10"
                />
                <div className="flex items-center gap-1.5 text-white/80">
                  <Wifi size={11} aria-hidden="true" />
                  <BatteryFull size={12} aria-hidden="true" />
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 bg-[#0B3D2E] px-3.5 py-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-green-600 text-white font-bold text-[11px]">
                    FZ
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-white leading-tight">FINALZAP IA</p>
                    <p className="text-[10px] text-[#9EDBC1] leading-tight">
                      {fase === 'digitando' ? STATUS_DIGITANDO[cenario.id] : 'online'}
                    </p>
                  </div>
                </div>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-bold text-brand-gold-400">
                  WhatsApp
                </span>
              </div>

              <div
                id="painel-simulador-chat"
                role="tabpanel"
                key={`phone-${cenario.id}-${cicloKey}`}
                className="flex-1 space-y-2.5 bg-[#061D16] p-2.5"
                aria-live="polite"
              >
                <div className="flex justify-center">
                  <span className="rounded-md bg-black/35 px-2 py-0.5 text-[11px] font-medium text-[#A8C4B8]">
                    {cenario.tipoMidiaLabel}
                  </span>
                </div>

                <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#8DE8BD] px-3 py-2 text-[#062119] shadow-sm lp-entry">
                  {cenario.id === 'audio' && (
                    <div className="mb-1.5 flex items-center gap-1.5 text-[#062119]">
                      <Mic size={12} aria-hidden="true" />
                      <div className="flex items-center gap-[2px]" aria-hidden="true">
                        {[9, 16, 11, 19, 13, 18, 10, 15, 12, 8].map((h, i) => (
                          <span
                            key={i}
                            className="lp-wave-bar w-[2px] rounded-full bg-[#062119]/85"
                            style={{ height: `${h}px`, animationDelay: `${i * 75}ms` }}
                          />
                        ))}
                      </div>
                      <span className="lp-mono text-[9px] font-bold text-[#062119]">0:04</span>
                    </div>
                  )}

                  {cenario.id === 'foto' && (
                    <div className="mb-1.5 flex items-center gap-1.5 rounded-lg bg-[#062119]/90 px-2 py-1.5 text-[10px] font-medium text-[#F7F9F6]">
                      <ReceiptText size={13} aria-hidden="true" />
                      <span>cupom-posto-shell.jpg</span>
                    </div>
                  )}

                  <p className="text-[13px] leading-snug font-medium">{cenario.mensagemUsuario}</p>

                  <div className="mt-1 flex items-center justify-end gap-1 text-[9px] font-semibold text-[#062119]/85 lp-mono">
                    <span>{cenario.horario}</span>
                    <CheckCheck size={11} aria-hidden="true" />
                  </div>
                </div>

                {fase === 'digitando' && (
                  <div className="mr-auto inline-flex items-center gap-1 rounded-2xl rounded-tl-sm border border-white/10 bg-[#0D3C2E] px-3 py-2.5 lp-entry">
                    <span className="lp-typing-dot h-1.5 w-1.5 rounded-full bg-brand-gold-400" />
                    <span
                      className="lp-typing-dot h-1.5 w-1.5 rounded-full bg-brand-gold-400"
                      style={{ animationDelay: '160ms' }}
                    />
                    <span
                      className="lp-typing-dot h-1.5 w-1.5 rounded-full bg-brand-gold-400"
                      style={{ animationDelay: '320ms' }}
                    />
                  </div>
                )}

                {fase === 'respondido' && (
                  <div className="mr-auto max-w-[94%] rounded-2xl rounded-tl-sm border border-brand-gold-500/25 bg-[#0D3C2E] px-3 py-2 text-[#ECF5F0] shadow-sm lp-entry">
                    <div className="mb-1 flex items-center gap-1 text-[10px] font-bold text-brand-gold-400">
                      <Sparkles size={11} aria-hidden="true" />
                      <span>FINALZAP IA</span>
                    </div>
                    <div className="space-y-1 text-[13px] leading-snug">
                      {cenario.respostaBot.map((linha, i) => (
                        <p key={i} className={i === 0 ? 'font-semibold text-white' : 'text-[#CFE3D9]'}>
                          {linha}
                        </p>
                      ))}
                    </div>
                    <div className="mt-1 flex items-center justify-end text-[9px] text-[#93B3A5] lp-mono">
                      <span>{cenario.horario}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 bg-[#072119] px-3 py-2">
                <div className="flex items-center justify-between rounded-full bg-white/8 px-3 py-1.5 text-xs text-[#BED5CB]">
                  <span>Mensagem, áudio ou foto...</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-green-600 text-white">
                    <Mic size={11} aria-hidden="true" />
                  </span>
                </div>
                <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-white/25" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-3 bg-[#F3F7F5] p-3 @2xl:p-4 text-[#102E25]">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Wallet size={17} aria-hidden="true" /> Painel web
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#09664C]">
              {painelSincronizado && <Check size={14} aria-hidden="true" />}
              {painelSincronizado ? 'Atualizado' : 'Sincronizando…'}
            </span>
          </div>

          <div className={`overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 ${destaqueExtrato ? 'lp-sync-flash' : ''}`}>
            <div className="bg-gradient-to-br from-[#11674F] to-[#073C30] px-4 py-3 text-white">
              <p className="text-xs font-medium text-emerald-100">Saldo do mês</p>
              <p className="mt-1 text-2xl @2xl:text-[28px] font-bold tracking-tight tabular-nums">
                {formatarBRL(saldoAtual)}
              </p>
            </div>
            <ul aria-label="Movimentações" className="divide-y divide-[#E6EEE9]">
              {extratoItens.map((tx) => (
                <li key={tx.descricao} className={`flex items-center justify-between gap-2 px-3 py-2 ${tx.novo ? 'bg-[#FFF7DA] lp-entry' : ''}`}>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold">{tx.descricao}</p>
                    <p className="text-[11px] text-[#526D63]">{tx.categoria} · {tx.data}</p>
                  </div>
                  <span className={`shrink-0 text-xs @2xl:text-[13px] font-bold tabular-nums ${tx.tipo === 'receita' ? 'text-[#087451]' : 'text-[#B83641]'}`}>
                    {tx.tipo === 'receita' ? '+' : '−'} {formatarBRL(tx.valor)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`rounded-2xl bg-white p-3 shadow-sm ring-1 ${destaqueOrcamento ? 'ring-brand-gold-500 lp-sync-flash' : 'ring-black/5'}`}>
            <div className="flex items-center justify-between gap-1 text-xs font-bold">
              <span>Orçamento · {orcamentoAtual.categoria}</span>
              <span className="text-[#09664C]">{pctOrcamento}%</span>
            </div>
            <div className="my-2 h-2 overflow-hidden rounded-full bg-[#E1EAE4]">
              <div className="h-full rounded-full bg-brand-green-600 transition-all duration-500" style={{ width: `${pctOrcamento}%` }} />
            </div>
            <p className="text-xs text-[#476459]">{formatarBRL(orcamentoAtual.usado)} de {formatarBRL(orcamentoAtual.limite)}</p>
          </div>

          <div className={`flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm ring-1 ${destaqueContas || destaqueAgenda ? 'ring-brand-gold-500 lp-sync-flash' : 'ring-black/5'}`}>
            <span className="rounded-xl bg-[#FFF4CD] p-2 text-[#875C00]">
              {destaqueAgenda ? <CalendarClock size={17} /> : <BellRing size={17} />}
            </span>
            <div className="text-xs">
              {destaqueAgenda && cenario.novoCompromisso ? (
                <>
                  <p className="font-bold">{cenario.novoCompromisso.titulo}</p>
                  <p className="text-[#476459]">{cenario.novoCompromisso.horario} · {cenario.novoCompromisso.recorrencia}</p>
                </>
              ) : destaqueContas && cenario.novaConta ? (
                <>
                  <p className="font-bold">{cenario.novaConta.titulo} · {formatarBRL(cenario.novaConta.valor)}</p>
                  <p className="text-[#476459]">{cenario.novaConta.vencimento}</p>
                </>
              ) : (
                <>
                  <p className="font-bold">Próximo lembrete às 8h</p>
                  <p className="text-[#476459]">Cartão e contas do mês</p>
                </>
              )}
            </div>
          </div>
          <p className="text-center text-[11px] text-[#526D63]">Demonstração com dados fictícios</p>
        </div>
      </div>
    </div>
  );
}
