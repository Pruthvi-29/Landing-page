import React, {useState, useEffect, useRef} from 'react';

const FRAME_COUNT = 12;

export default function Pseudo3D(){
  const [frame, setFrame] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  useEffect(()=>{
    const el = document.getElementById('pseudo-stage');
    function onDown(e){
      dragging.current = true;
      lastX.current = e.clientX || e.touches?.[0]?.clientX;
    }
    function onMove(e){
      if(!dragging.current) return;
      const x = e.clientX || e.touches?.[0]?.clientX;
      const dx = x - lastX.current;
      if(Math.abs(dx) > 8){
        const step = dx > 0 ? -1 : 1;
        setFrame(f => (f + step + FRAME_COUNT) % FRAME_COUNT);
        lastX.current = x;
      }
    }
    function onUp(){ dragging.current = false; }
    el.addEventListener('mousedown', onDown);
    el.addEventListener('touchstart', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    return ()=> {
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('touchstart', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    }
  },[]);

  return (
    <div id="pseudo-stage" className="w-80 h-80 flex items-center justify-center select-none touch-none">
      <img src={'/assets/frames/frame-'+(frame+1)+'.svg'} alt="frame" className="max-w-full max-h-full" />
    </div>
  )
}
