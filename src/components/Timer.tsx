
import React, { useEffect, useState } from 'react';

type Props = {
  seconds: number;
  onExpire?: ()=>void;
}

export default function Timer({seconds=10,onExpire}:Props){
  const [t, setT] = useState(seconds);

  useEffect(()=>{
    setT(seconds);
    const id = setInterval(()=>{
      setT(prev=>{
        if(prev<=1){
          clearInterval(id);
          onExpire && onExpire();
          return 0;
        }
        return prev-1;
      })
    },1000);
    return ()=>clearInterval(id);
  },[seconds]);

  return <div className="timer" role="timer">Disappears in 00:{t.toString().padStart(2,'0')}</div>
}
