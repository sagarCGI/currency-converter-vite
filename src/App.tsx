
import React, { useEffect, useState } from 'react';
import { fetchRates, fetchCurrencies } from './api';
import CurrencyDropdown from './components/CurrencyDropdown';
import Timer from './components/Timer';
import './styles.css';

type CurrencyMap = Record<string,string>;

export default function App(){
  const [rates, setRates] = useState<Record<string,number>>({});
  const [currMap, setCurrMap] = useState<CurrencyMap>({});
  const [from, setFrom] = useState('GBP');
  const [to, setTo] = useState('USD');
  const [amount, setAmount] = useState('1');
  const [error, setError] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(()=>{
    (async ()=>{
      try{
        const r = await fetchRates();
        setRates(r.rates);
        const c = await fetchCurrencies();
        setCurrMap(c);
      }catch(e){
        console.error(e);
      }
    })();
  },[]);

  function validateNumber(val:string){
    if(!/^\d+(?:\.\d+)?$/.test(val)){
      setError(`${val} is not a valid number`);
      return false;
    }
    setError('');
    return true;
  }

  async function handleConvert(){
    if(!validateNumber(amount)) { setResult(null); return; }
    
    try {
      const r = await fetchRates();
      setRates(r.rates);
      
      const amt = parseFloat(amount);
      const baseRate = r.rates[from];
      const targetRate = r.rates[to];
      
      if(baseRate==null || targetRate==null){ setResult('N/A'); return; }
      const converted = (targetRate / baseRate) * amt;
      setResult(`${amount} ${from} = ${converted.toFixed(4)} ${to}`);
      setTimerKey(k=>k+1);
    } catch(e) {
      console.error(e);
    }
  }

  function handleSwitch(){
    setFrom(prev=>{ const next = to; setTo(prev); return next; });
    setResult(null);
  }

  return (
    <div className="container" role="application" aria-label="Currency converter app">
      <div className="header">
        <div className="brand">
          <div>
            <div className="title">Currency Converter</div>
          </div>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <div style={{display:'flex',gap:12,alignItems:'center',marginBottom:12}}>
            <input aria-label="amount" value={amount} onChange={(e)=>setAmount(e.target.value)} className="amount-input" />
            <button className="btn" onClick={handleConvert} aria-label="convert">Convert</button>
            <button className="switch-btn" onClick={handleSwitch} aria-label="switch">⇆</button>
          </div>
          {error && <div className="empty" role="alert">{error}</div>}
          <div style={{display:'flex',gap:12}}>
            <CurrencyDropdown currencies={currMap} value={from} onChange={setFrom} label="From"/>
            <CurrencyDropdown currencies={currMap} value={to} onChange={setTo} label="To"/>
          </div>
        </div>

        <div className="card right" aria-live="polite">
          <div>
            <h3 style={{margin:'0 0 8px 0'}}>Result</h3>
            {result ? (
              <>
                <div className="result" data-testid="result">{result}</div>
                <Timer key={timerKey} seconds={10} onExpire={()=>{ setResult(null); }} />
              </>
            ) : <div className="note">No result yet. Enter amount and press Convert.</div>}
          </div>

          <div style={{marginTop:8}}>
            <h4 style={{margin:'0 0 6px 0'}}>Notes</h4>
            <div className="note">Search in dropdowns, swap currencies, and use the convert button. Flags shown where available.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
