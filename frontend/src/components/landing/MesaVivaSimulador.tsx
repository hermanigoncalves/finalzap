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

const DURACAO_CICLO_MS = 4800;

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

    const tDigitando = window.setTimeout(() => setFase('digitando'), 700);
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
      descricao: 'Salário / Recebimento',
      categoria: 'Receita',
      valor: 4800,
      tipo: 'receita' as const,
      data: '05/12',
      novo: false,
    },
    {
      descricao: 'Aluguel mensal',
      categoria: 'Moradia',
      valor: 1380,
      tipo: 'despesa' as const,
      data: '06/12',
      novo: false,
    },
    {
      descricao: 'Farmácia central',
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
      className="rounded-2xl border border-brand-gold-500/35 bg-[#06221A] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.65)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#051B14] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex h-2.5 w-2.5 rounded-full ${
              pausado ? 'bg-brand-gold-500' : 'bg-brand-green-500 animate-pulse'
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tracking-wide text-white/90">
            Demonstração automática · WhatsApp conectado ao Painel
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPausado((p) => !p)}
          aria-label={pausado ? 'Retomar demonstração automática' : 'Pausar demonstração automática'}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-brand-gold-400 transition-colors hover:bg-white/10 cursor-pointer"
        >
          {pausado ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
          <span>{pausado ? 'Retomar' : 'Ao vivo'}</span>
        </button>
      </div>

      <div
        className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#082C21] px-4 py-3 sm:px-5"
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
              aria-selected={selecionado}
              aria-controls="painel-simulador-chat"
              onClick={() => selecionarCenario(idx)}
              className={`relative overflow-hidden inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selecionado
                  ? 'bg-brand-gold-500 text-[#062119] shadow-sm'
                  : 'bg-white/6 text-[#C6DCD2] hover:bg-white/12 hover:text-white'
              }`}
            >
              <Icone size={13} aria-hidden="true" />
              <span>{item.rotuloCurto}</span>
              {selecionado && !pausado && (
                <span
                  key={`prog-${idx}-${cicloKey}`}
                  aria-hidden="true"
                  className="lp-cycle-bar absolute inset-x-0 bottom-0 h-[3px] bg-[#062119]/40"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-white/10 bg-[#07261D] p-4 flex items-center justify-center">
          <div className="w-full max-w-[304px] rounded-[2.2rem] border-[4px] border-[#1A3F32] bg-[#04140F] p-2 shadow-[0_22px_48px_-16px_rgba(0,0,0,0.85)] ring-1 ring-brand-gold-500/25">
            <div className="overflow-hidden rounded-[1.75rem] bg-[#08221A] flex flex-col min-h-[432px]">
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
                    <p className="text-[11px] font-bold text-white leading-tight">FINALZAP IA</p>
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
                className="flex-1 space-y-2 bg-[#061D16] p-3"
                aria-live="polite"
              >
                <div className="flex justify-center">
                  <span className="rounded-md bg-black/35 px-2 py-0.5 text-[9px] font-medium text-[#A8C4B8]">
                    {cenario.tipoMidiaLabel}
                  </span>
                </div>

                <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#10A36A] px-3 py-2 text-[#062119] shadow-sm lp-entry">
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

                  <p className="text-[11px] leading-snug font-semibold">{cenario.mensagemUsuario}</p>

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
                    <div className="space-y-0.5 text-[11px] leading-snug">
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
                <div className="flex items-center justify-between rounded-full bg-white/8 px-3 py-1.5 text-[10px] text-[#9EB9AD]">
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

        <div className="md:col-span-6 bg-[#F5F8F4] p-4 sm:p-5 text-[#0F1B17] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between border-b border-[#D7E1DB] pb-2.5">
            <div className="flex items-center gap-2">
              <Wallet size={15} className="text-brand-green-900" aria-hidden="true" />
              <span className="text-xs font-bold text-brand-green-900">Painel Web · Ao Vivo</span>
            </div>
            <span
              className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold transition-colors ${
                painelSincronizado
                  ? 'bg-green-100 text-brand-green-900'
                  : 'bg-[#FFF3CC] text-[#7A5905]'
              }`}
            >
              <Check size={11} aria-hidden="true" />
              {painelSincronizado ? 'Atualizado agora' : 'Recebendo...'}
            </span>
          </div>

          <div
            key={`extrato-${cenario.id}-${fase}`}
            className={`rounded-xl border p-3 transition-all ${
              destaqueExtrato
                ? 'border-brand-gold-500 bg-white shadow-sm lp-sync-flash'
                : 'border-[#DCE6DF] bg-white/85'
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#476459]">Saldo atual do mês</span>
              <span className="lp-mono text-base font-bold text-brand-green-900">
                {formatarBRL(saldoAtual)}
              </span>
            </div>

            <ul className="mt-2.5 space-y-1.5">
              {extratoItens.map((tx, idx) => (
                <li
                  key={`${tx.descricao}-${idx}`}
                  className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs ${
                    tx.novo
                      ? 'bg-[#FFF8DF] ring-1 ring-brand-gold-500/50 font-semibold lp-entry'
                      : 'bg-[#F5F8F4]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[#0F1B17]">{tx.descricao}</p>
                    <p className="text-[10px] text-[#537065]">
                      {tx.categoria} · {tx.data}
                    </p>
                  </div>
                  <span
                    className={`lp-mono shrink-0 text-xs font-bold ${
                      tx.tipo === 'receita' ? 'text-brand-green-600' : 'text-brand-danger'
                    }`}
                  >
                    {tx.tipo === 'receita' ? '+' : '-'} {formatarBRL(tx.valor)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div
              key={`orc-${cenario.id}-${fase}`}
              className={`rounded-xl border p-2.5 transition-all ${
                destaqueOrcamento
                  ? 'border-brand-gold-500 bg-white shadow-sm lp-sync-flash'
                  : 'border-[#DCE6DF] bg-white/85'
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-brand-green-900">Orçamento · {orcamentoAtual.categoria}</span>
                <span className="lp-mono font-bold text-brand-green-600">{pctOrcamento}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E1EAE4]">
                <div
                  className="h-full rounded-full bg-brand-green-600 transition-all duration-500"
                  style={{ width: `${pctOrcamento}%` }}
                />
              </div>
              <p className="mt-1.5 lp-mono text-[10px] text-[#4C685D]">
                {formatarBRL(orcamentoAtual.usado)} de {formatarBRL(orcamentoAtual.limite)}
              </p>
            </div>

            {destaqueAgenda ? (
              <div className="rounded-xl border border-brand-gold-500 bg-white p-2.5 shadow-sm lp-sync-flash lp-entry">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-brand-green-900">Agenda · Prévia</span>
                  <CalendarClock size={13} className="text-brand-gold-600" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs font-bold text-[#0F1B17]">
                  {cenario.novoCompromisso?.titulo}
                </p>
                <p className="mt-0.5 text-[10px] text-[#4C685D]">
                  {cenario.novoCompromisso?.horario} · {cenario.novoCompromisso?.recorrencia}
                </p>
              </div>
            ) : (
              <div
                key={`cta-${cenario.id}-${fase}`}
                className={`rounded-xl border p-2.5 transition-all ${
                  destaqueContas
                    ? 'border-brand-gold-500 bg-white shadow-sm lp-sync-flash'
                    : 'border-[#DCE6DF] bg-white/85'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-brand-green-900">Próximo alerta 08h</span>
                  <BellRing size={13} className="text-brand-gold-600" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs font-bold text-[#0F1B17]">
                  {destaqueContas && cenario.novaConta
                    ? cenario.novaConta.titulo
                    : 'Cartão e contas do mês'}
                </p>
                <p className="mt-0.5 lp-mono text-[10px] text-[#4C685D]">
                  {destaqueContas && cenario.novaConta
                    ? `${formatarBRL(cenario.novaConta.valor)} · dia 18`
                    : 'Aviso automático no WhatsApp'}
                </p>
              </div>
            )}
          </div>

          <p className="text-[10px] text-[#557065]">
            Simulação ilustrativa em ciclo automático — clique nas abas acima para testar qualquer comando.
          </p>
        </div>
      </div>
    </div>
  );
}
