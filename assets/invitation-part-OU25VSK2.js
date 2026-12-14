async function n(t,e){let s=await fetch(t,{...e,signal:e.signal??AbortSignal.timeout(3e4)});if(!s.ok)throw new Error("wish_suggestion_failed");return s}export{n as a};
