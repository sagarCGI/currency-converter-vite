import React, { useMemo, useState } from 'react';

type Props = {
  currencies: Record<string,string>;
  value: string;
  onChange: (code:string)=>void;
  label?: string;
}

export default function CurrencyDropdown({currencies, value, onChange, label}:Props){
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const list = useMemo(()=>{
    return Object.keys(currencies || {}).sort();
  },[currencies]);

  const filtered = list.filter(c=>{
    if(!query) return true;
    const name = (currencies[c]||'').toLowerCase();
    return c.toLowerCase().includes(query.toLowerCase()) || name.includes(query.toLowerCase());
  });

  const handleSelect = (code: string) => {
    onChange(code);
    setOpen(false);
    setQuery('');
  };

  const selectedFlagUrl = (() => {
    if (!value) return '';
    const cc = value.slice(0,2).toLowerCase();
    return `https://flagcdn.com/w40/${cc}.png`;
  })();

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    (e.currentTarget as HTMLImageElement).style.display = 'none';
  };
  const handleImgLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    (e.currentTarget as HTMLImageElement).style.display = '';
  };

  return (
    <div style={{flex:1}}>
      <div className="dropdown" onClick={()=>setOpen(o=>!o)} role="button" aria-haspopup="listbox" aria-expanded={open}>
        <img
          key={`selected-flag-${value}`}
          className="flag"
          src={selectedFlagUrl}
          alt=""
          onError={handleImgError}
          onLoad={handleImgLoad}
        />
        <div style={{flex:1}}>
          <div style={{fontWeight:700}}>{value}</div>
          <div className="note">{currencies[value]||'Unknown currency'}</div>
        </div>
      </div>
      {open && (
        <div className="dropdown-list" role="listbox">
          <input className="search-input" placeholder="Search currency code or name" value={query} onChange={(e)=>setQuery(e.target.value)} aria-label={`search-${label||''}`} />
          {filtered.length===0 && <div className="empty">No records found</div>}
          {filtered.map(code=>(
            <div key={code} className="option" onClick={()=>handleSelect(code)}>
              <img
                key={`list-flag-${code}`}
                className="flag"
                src={`https://flagcdn.com/w40/${code.slice(0,2).toLowerCase()}.png`}
                alt=""
                onError={handleImgError}
                onLoad={handleImgLoad}
              />
              <div style={{flex:1}}>
                <div style={{fontWeight:700}}>{code}</div>
                <div className="note">{currencies[code]}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
