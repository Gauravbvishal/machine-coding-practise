"use client"
import { useState } from "react";

export default function Home() {
  let [count, setCount] = useState(0);
  function countvalue(val) {
    if (val == 'increase') {
      setCount(count=>count+1);
    }
    else if (val == 'decrease') {
     setCount(count=>count-1);
    }
    else {
      setCount(0);
    }
  }
  return (
    <div className="flex m-7 justify-between">
      <button onClick={() => countvalue('increase')} disabled={count==10} className="p-2 border">Increase</button>
      <br />
      <div className="flex p-2 border m-1">
        Count:<div className="text-red-500 ml-2">{count}</div>
      </div>
      <br />
      <button onClick={() => countvalue('decrease')} disabled={count==-10} className="p-2 border">Decrease</button>
      <button onClick={() => countvalue('reset')} className="p-2 border">Reset</button>
    </div>
  );
}
