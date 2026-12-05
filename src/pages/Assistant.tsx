import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, errorMessage } from '../lib/api';
import type { TutorReply } from '../lib/types';
import { MathText } from '../components/MathText';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  reply?: TutorReply;
  error?: boolean;
}

const QUICK_PROMPTS = [
  'Explique-moi le théorème de Pythagore simplement.',
  'Résous 2x + 3 = 11 étape par étape.',
  'Combien font 15 % de 80 ?',
  'Comment additionner 3/4 et 1/2 ?',
  'Vérifie ma réponse : x = 4 pour 2x + 3 = 11',
  'Donne-moi un autre exemple sur les fractions.',
];

const WELCOME: Message = {
  id: 0,
  role: 'assistant',
  text:
    'Bonjour, je suis **DELTA**, ton assistant IA en mathématiques. Pose-moi une question, demande une explication plus simple ou fais-moi vérifier un calcul : je t’accompagne pas à pas, sans jamais te donner la réponse sans expliquer.',
  reply: {
    kind: 'welcome',
    message: '',
    steps: [],
    suggestions: ['Explique-moi les fractions', 'Résous 3x - 5 = 10', 'Comment calculer un pourcentage ?'],
  },
};

export function Assistant() {
  const [params] = useSearchParams();
  const courseId = params.get('cours') ?? undefined;
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, busy]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    const userId = nextId.current++;
    setMessages((prev) => [...prev, { id: userId, role: 'user', text }]);
    setInput('');
    setBusy(true);
    try {
      const reply = await api<TutorReply>('/assistant', {
        method: 'POST',
        body: { message: text, courseId },
      });
      setMessages((prev) => [...prev, { id: nextId.current++, role: 'assistant', text: reply.message, reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { id: nextId.current++, role: 'assistant', text: errorMessage(err), error: true }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page assistant-page">
      <div className="page-hero assistant-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><span aria-hidden="true">/</span><span>Assistant DELTA</span>
          </nav>
          <div className="assistant-heading">
            <span className="assistant-avatar" aria-hidden="true">Δ</span>
            <div>
              <h1>DELTA, ton assistant IA</h1>
              <p className="page-lead">
                Un coup de pouce en mathématiques, à toute heure. DELTA explique la méthode, détaille les étapes et
                t’aide à comprendre tes erreurs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container assistant-body">
        <div className="chat-panel">
          <div className="chat-scroll" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={`chat-message ${message.role}`}>
                {message.role === 'assistant' && <span className="chat-avatar" aria-hidden="true">Δ</span>}
                <div className={`chat-bubble ${message.error ? 'error' : ''}`}>
                  {message.role === 'assistant' && message.reply ? (
                    <>
                      {message.text && <MathText text={message.text} />}
                      {message.reply.steps.length > 0 && (
                        <ol className="chat-steps">
                          {message.reply.steps.map((step, index) => (
                            <li key={index}><MathText text={step} /></li>
                          ))}
                        </ol>
                      )}
                      {message.reply.suggestions.length > 0 && (
                        <div className="chat-suggestions">
                          {message.reply.suggestions.map((suggestion) => (
                            <button key={suggestion} type="button" onClick={() => void send(suggestion)} disabled={busy}>
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <p>{message.text}</p>
                  )}
                </div>
              </div>
            ))}
            {busy && (
              <div className="chat-message assistant">
                <span className="chat-avatar" aria-hidden="true">Δ</span>
                <div className="chat-bubble typing" aria-label="DELTA réfléchit">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="chat-input"
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
          >
            <label htmlFor="assistant-input" className="sr-only">Ta question</label>
            <textarea
              id="assistant-input"
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault();
                  void send(input);
                }
              }}
              placeholder="Pose ta question : « Explique-moi les fonctions affines »…"
            />
            <button type="submit" className="btn btn-primary" disabled={busy || !input.trim()}>
              Envoyer
            </button>
          </form>
          <p className="chat-disclaimer">DELTA est un assistant pédagogique : vérifie toujours avec ton cours et ton professeur.</p>
        </div>

        <aside className="assistant-side">
          <div className="aside-card">
            <h3>Idées de questions</h3>
            <ul className="prompt-list">
              {QUICK_PROMPTS.map((prompt) => (
                <li key={prompt}>
                  <button type="button" onClick={() => void send(prompt)} disabled={busy}>{prompt}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="aside-card">
            <h3>Ce que DELTA sait faire</h3>
            <ul className="feature-list small">
              <li>Résoudre une équation pas à pas</li>
              <li>Vérifier un calcul ou une réponse</li>
              <li>Reformuler une notion plus simplement</li>
              <li>Donner un exemple supplémentaire</li>
              <li>Expliquer une erreur de méthode</li>
            </ul>
          </div>
          {courseId && (
            <div className="aside-card">
              <h3>Cours en contexte</h3>
              <p className="muted small">DELTA tient compte du cours depuis lequel tu as ouvert l’assistant.</p>
              <Link className="link-button" to={`/cours/${courseId}`}>← Revenir au cours</Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
