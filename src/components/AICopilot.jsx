import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import './AICopilot.css';

export default function AICopilot() {
  const { user, getLevel } = useApp();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "🌿 Hi! I'm your GreenSteps AI Copilot. Ask me anything about eco-friendly habits, your progress, or how to reduce your carbon footprint!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const level = user ? getLevel(user.points) : null;
    const systemPrompt = `You are GreenSteps AI Copilot, a friendly and knowledgeable eco-assistant inside the GreenSteps app — a gamified platform that helps users track eco-friendly actions, earn points, and reduce their carbon footprint.

${user ? `Current user: ${user.name}, Level: ${level?.name} ${level?.icon}, Points: ${user.points}, CO₂ Saved: ${user.co2Saved} kg, Streak: ${user.streak} days, Actions Logged: ${user.actionsLogged}` : 'User is not logged in.'}

Your role:
- Give personalized eco tips and advice
- Help users understand their environmental impact
- Suggest actions they can log in the app (Walk or Cycle, Plant a Tree, Recycle Waste, Save Water, Meatless Meal, etc.)
- Encourage and motivate users based on their progress
- Answer questions about climate change, sustainability, and green living
- Keep responses concise, warm, and actionable (2-4 sentences max unless a detailed answer is needed)
- Use occasional eco-friendly emojis to keep it fun 🌱`;

    try {
      const resp = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            ...messages.filter(m => m.role !== 'assistant' || messages.indexOf(m) > 0).map(m => ({ role: m.role, content: m.text })),
            { role: 'user', content: userMsg }
          ]
        })
      });
      const data = await resp.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't respond right now. Try again!";
      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: '🌿 Hmm, something went wrong. Please try again!' }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

  const suggestions = ['How can I reduce my carbon footprint?', 'What eco action gives the most points?', 'Tips for saving water at home', 'How does GreenSteps calculate CO₂?'];

  return (
    <>
      <button className={`copilot-fab ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
        {open ? '✕' : '🤖'}
        {!open && <span className="fab-label">AI Copilot</span>}
      </button>

      {open && (
        <div className="copilot-panel">
          <div className="copilot-header">
            <div className="copilot-avatar">🌿</div>
            <div>
              <div className="copilot-title">GreenSteps AI Copilot</div>
              <div className="copilot-subtitle">Your eco-friendly assistant</div>
            </div>
            <button className="copilot-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="copilot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>
                {m.role === 'assistant' && <div className="msg-avatar">🌿</div>}
                <div className="msg-bubble">{m.text}</div>
              </div>
            ))}
            {loading && (
              <div className="msg assistant">
                <div className="msg-avatar">🌿</div>
                <div className="msg-bubble typing"><span /><span /><span /></div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length === 1 && (
            <div className="suggestions">
              {suggestions.map((s, i) => (
                <button key={i} className="suggestion-chip" onClick={() => { setInput(s); }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="copilot-input-row">
            <textarea
              className="copilot-input"
              placeholder="Ask your eco copilot..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
            />
            <button className="copilot-send" onClick={send} disabled={loading || !input.trim()}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
