import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const API = import.meta.env.VITE_API_URL || '';

function money(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
}

function App() {
  const [portfolio, setPortfolio] = React.useState(null);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    fetch(`${API}/api/portfolio`)
      .then((response) => {
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        return response.json();
      })
      .then(setPortfolio)
      .catch((cause) => setError(cause.message));
  }, []);

  return (
    <main className="shell">
      <header className="topbar"><div className="brand"><span className="brand-mark">F</span><span>folio<span className="muted">/demo</span></span></div><span className="badge">SYNTHETIC DATA · NOT FINANCIAL ADVICE</span></header>
      <section className="welcome"><p className="eyebrow">OVERVIEW · MOCK PORTFOLIO</p><h1>Your finances, <span>at a glance.</span></h1><p className="muted">A portfolio dashboard concept powered by fictional data.</p></section>
      {error && <div className="error" role="alert">Could not load portfolio: {error}</div>}
      {!portfolio && !error && <p className="muted">Loading sample portfolio…</p>}
      {portfolio && <>
        <section className="summary-grid">
          <article className="card total"><p className="label">TOTAL PORTFOLIO VALUE</p><h2>{money(portfolio.total_value, portfolio.currency)}</h2><p className="positive">{money(portfolio.daily_change, portfolio.currency)} ({portfolio.daily_change_pct}%) today</p></article>
          <article className="card"><p className="label">ASSET CLASSES</p><h2>{portfolio.holdings.length}</h2><p className="muted">Fictional demo holdings</p></article>
          <article className="card"><p className="label">ACCOUNT STATUS</p><h2 className="status"><i /> Demo only</h2><p className="muted">No real account connected</p></article>
        </section>
        <section className="card holdings"><div className="section-heading"><div><p className="label">YOUR PORTFOLIO</p><h2>Holdings</h2></div><span className="muted">Sample values</span></div>
          {portfolio.holdings.map((holding) => <div className="holding" key={holding.symbol}><div className="holding-icon">{holding.symbol.slice(0, 1)}</div><div className="holding-name"><strong>{holding.name}</strong><small>{holding.symbol}</small></div><div className="bar-wrap"><div className="bar" style={{ width: `${holding.allocation_pct}%` }} /></div><div className="holding-allocation">{holding.allocation_pct}%</div><div className="holding-value">{money(holding.value, portfolio.currency)}</div></div>)}
        </section>
      </>}
      <footer>Portfolio UI demo · AI-assisted · Fictional data · Not financial, investment, tax, or legal advice.</footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
