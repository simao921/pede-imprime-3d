'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';

const TOPICS = ['Prototipagem', 'Produção em série', 'Engenharia', 'Consultoria', 'Outro'];

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <form
      className="relative overflow-hidden rounded-3xl border border-white/8 bg-ink-900/60 p-8 backdrop-blur-xl md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        setSending(true);
        setTimeout(() => {
          setSending(false);
          setSent(true);
        }, 1200);
      }}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />

      <div className="relative">
        <h2 className="font-display text-2xl font-semibold text-white">Envie o seu pedido</h2>
        <p className="mt-2 text-[15px] text-ink-200">
          Anexe ficheiros ao email de resposta. Aceitamos STL, STEP, OBJ, IGES, 3MF.
        </p>

        <div className="mt-8 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="nome" label="Nome" placeholder="O seu nome" />
            <Field id="empresa" label="Empresa" placeholder="Opcional" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="email" type="email" label="Email" placeholder="voce@empresa.pt" required />
            <Field id="telefone" label="Telefone" placeholder="+351 ..." />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
              Tópico
            </label>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`rounded-full px-4 py-2 text-sm transition focus-ring ${
                    topic === t
                      ? 'bg-brand-500 text-white shadow-glow'
                      : 'border border-white/10 bg-white/[0.03] text-ink-100 hover:border-white/25'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="mensagem" className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              rows={5}
              required
              placeholder="Fale-nos do projeto: peças, prazos, material..."
              className="field-input resize-none"
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-ink-200">
            <input
              type="checkbox"
              required
              className="mt-1 h-4 w-4 accent-brand-500"
              aria-label="Aceitar termos"
            />
            Aceito a política de privacidade e o tratamento dos meus dados para efeitos de resposta.
          </label>

          <button type="submit" disabled={sending || sent} className="btn-primary self-start">
            {sending ? (
              <>
                <Loader2 size={16} className="animate-spin" /> A enviar…
              </>
            ) : sent ? (
              <>
                <Check size={16} /> Recebido — em breve respondemos
              </>
            ) : (
              <>
                Enviar mensagem <ArrowUpRight size={16} />
              </>
            )}
          </button>

          <AnimatePresence>
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
              >
                Obrigado — o seu pedido foi encaminhado para um engenheiro. Responderemos em menos de 4 horas.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}

function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-ink-300">
        {label}
      </label>
      <input id={id} name={id} className="field-input" {...rest} />
    </div>
  );
}
