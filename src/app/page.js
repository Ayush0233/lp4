'use client'
import { useState } from 'react';

export default function Page() {
  const [hello, setHello] = useState('');
  const [echoInput, setEchoInput] = useState('{"name":"Alice","msg":"hi"}');
  const [echo, setEcho] = useState('');

  async function callHello() {
    try {
      const res = await fetch('/api/hello');
      const j = await res.json();
      setHello(JSON.stringify(j, null, 2));
    } catch (e) {
      setHello('Error: ' + String(e));
    }
  }

  async function callEcho() {
    try {
      const payload = JSON.parse(echoInput);
      const res = await fetch('/api/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const j = await res.json();
      setEcho(JSON.stringify(j, null, 2));
    } catch (e) {
      setEcho('Invalid JSON or network error: ' + String(e));
    }
  }

  return (
    <main style={{ fontFamily:'system-ui,Segoe UI,Roboto,Arial', padding:24 }}>
      <h1>Next.js app-router API demo</h1>

      <section style={{ marginTop:20 }}>
        <h2>GET /api/hello</h2>
        <button onClick={callHello} style={{ padding:'8px 12px' }}>Call /api/hello</button>
        <pre style={{ background:'#f5f5f5', padding:12, borderRadius:6 }}>{hello || 'Result will appear here'}</pre>
      </section>

      <section style={{ marginTop:20 }}>
        <h2>POST /api/echo</h2>
        <textarea rows={4} cols={60} value={echoInput} onChange={(e)=>setEchoInput(e.target.value)} />
        <br />
        <button onClick={callEcho} style={{ padding:'8px 12px', marginTop:8 }}>POST /api/echo</button>
        <pre style={{ background:'#f5f5f5', padding:12, borderRadius:6 }}>{echo || 'Result will appear here'}</pre>
      </section>
    </main>
  )
}