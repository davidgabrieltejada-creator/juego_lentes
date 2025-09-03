import React, { useEffect, useMemo, useState } from 'react';
const LENTES = [135,85,50,20];

const TODAS_RONDAS = [
  {
    id: 'entrevista_bokeh',
    consigna: 'Entrevista con fondo MUY desenfocado (bokeh marcado) en un ambiente mediano.',
    correcta: 85,
    explicacion: 'Un 85mm te da un ángulo más estrecho ideal para retrato y buen desenfoque sin tener que alejarte demasiado.',
    pista: 'Retrato clásico — comprime un poco el fondo.',
    imagen: 'assets/entrevista_bokeh.jpg'
  },
  {
    id: 'detalle_lejano',
    consigna: 'Necesitas aislar un sujeto lejano (detalle en el escenario) y comprimir el fondo.',
    correcta: 135,
    explicacion: 'El 135mm acerca el sujeto y comprime el fondo, excelente para aislar detalles lejanos.',
    pista: 'Tele medio — gran compresión',
    imagen: 'assets/detalle_lejano.jpg'
  },
  {
    id: 'hab_pequena_general',
    consigna: 'Plano general en una habitación pequeña sin poder alejar la cámara.',
    correcta: 20,
    explicacion: 'El 20mm es gran angular: te permite abarcar más en espacios reducidos.',
    pista: 'Gran angular para espacios chicos',
    imagen: 'assets/hab_pequena.jpg'
  },
  {
    id: 'americano_exterior',
    consigna: 'Plano americano de una persona a ~3 m en exterior sin deformar la figura.',
    correcta: 50,
    explicacion: '50mm ofrece perspectiva natural con mínima distorsión para planos medios.',
    pista: 'Perspectiva natural',
    imagen: 'assets/americano_exterior.jpg'
  },
  {
    id: 'closeup_comprimido',
    consigna: 'Primerísimo primer plano (rostro) con fondo muy comprimido y limpio.',
    correcta: 135,
    explicacion: 'El 135mm permite acercarte cómodamente y comprime mucho el fondo, ideal para primeros planos limpios.',
    imagen: 'assets/closeup.jpg'
  },
  {
    id: 'dos_personas_medio',
    consigna: 'Plano medio de dos personas conversando en interior mediano, look cinematográfico sin alejarte mucho.',
    correcta: 85,
    explicacion: 'El 85mm mantiene proporciones agradables y separa bien del fondo sin necesitar gran distancia.',
    imagen: 'assets/dos_personas.jpg'
  }
];

function barajar(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i], a[j]]=[a[j], a[i]];
  }
  return a;
}

export default function App(){
  const [sensor, setSensor] = useState('Full Frame');
  const [modoExamen, setModoExamen] = useState(false);
  const [timerSeg, setTimerSeg] = useState(null);
  const [rondas, setRondas] = useState(()=> barajar(TODAS_RONDAS).slice(0,6));
  const [indice, setIndice] = useState(0);
  const [puntaje, setPuntaje] = useState(0);
  const [vidas, setVidas] = useState(3);
  const [mensaje, setMensaje] = useState(null);
  const [estadoSoltado, setEstadoSoltado] = useState('idle');
  const [bloqueado, setBloqueado] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState(null);

  const ronda = rondas[indice];
  const terminado = indice >= rondas.length || vidas <= 0;

  useEffect(()=>{
    if(timerSeg && !terminado) setTiempoRestante(timerSeg);
    else setTiempoRestante(null);
  },[timerSeg, indice, terminado]);

  useEffect(()=>{
    if(tiempoRestante===null) return;
    if(tiempoRestante<=0){
      setVidas(v=>v-1);
      setMensaje(modoExamen?null:'Se acabó el tiempo. -1 vida');
      setIndice(i=>i+1);
      return;
    }
    const t=setInterval(()=> setTiempoRestante(t=> t===null?null:t-1),1000);
    return ()=> clearInterval(t);
  },[tiempoRestante, modoExamen]);

  function manejarDrop(valor){
    if(bloqueado||terminado) return;
    const correcto = valor === ronda.correcta;
    if(correcto){
      setPuntaje(p=>p+100 + (timerSeg && tiempoRestante? tiempoRestante*2:0));
      setMensaje(modoExamen?null:'¡Correcto! '+ronda.explicacion);
      setEstadoSoltado('ok');
      setBloqueado(true);
      setTimeout(()=>{ setIndice(i=>i+1); setMensaje(null); setEstadoSoltado('idle'); setBloqueado(false); },900);
    } else {
      setVidas(v=>v-1);
      setMensaje(modoExamen?null:`No es el ideal. ${ronda.pista ?? ''}`);
      setEstadoSoltado('error');
      setTimeout(()=> setEstadoSoltado('idle'),500);
    }
  }

  function equivalente(valor, sensor){
    const factor = sensor==='Full Frame'?1: sensor==='APS-C'?1.5:2;
    return Math.round(valor*factor);
  }

  function reiniciarFull(){
    setRondas(barajar(TODAS_RONDAS).slice(0,6)); setIndice(0); setPuntaje(0); setVidas(3); setMensaje(null); setEstadoSoltado('idle'); setBloqueado(false);
  }

  return (
    <div style={{fontFamily:'Arial, sans-serif', background:'#0f1724', color:'#e6eef8', minHeight:'100vh', padding:20}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>Juego de Lentes 🎯</h1>
        <div>
          <label>Sensor:
            <select value={sensor} onChange={e=>setSensor(e.target.value)} style={{marginLeft:8}}>
              <option>Full Frame</option><option>APS-C</option><option>MFT</option>
            </select>
          </label>
          <label style={{marginLeft:12}}><input type="checkbox" checked={modoExamen} onChange={e=>setModoExamen(e.target.checked)} /> Modo examen</label>
        </div>
      </header>

      <main style={{display:'flex', gap:20, marginTop:20}}>
        <div style={{flex:3}}>
          <div style={{background:'#0b1220', padding:16, borderRadius:12}}>
            <h2>Consigna</h2>
            <p>{ronda.consigna}</p>
            {!modoExamen && <p style={{opacity:0.8}}>Sensor: {sensor} — equivalente: {equivalente(ronda.correcta,sensor)}mm</p>}
          </div>

          <div onDragOver={e=>e.preventDefault()} onDrop={e=>{ e.preventDefault(); const v=Number(e.dataTransfer.getData('text/plain')); if(!Number.isNaN(v)) manejarDrop(v); }} style={{marginTop:12, padding:12, borderRadius:10, border:'2px dashed #334155', background:'#071023'}}>
            <div style={{display:'flex', gap:12, alignItems:'center'}}>
              <div style={{width:220, height:140, borderRadius:10, overflow:'hidden', background:'#021022', display:'flex', alignItems:'center', justifyContent:'center'}}>
                <img src={ronda.imagen} alt="ejemplo" style={{width:'100%',height:'100%', objectFit:'cover'}} />
              </div>
              <div>
                <div style={{fontWeight:700}}>Montura de cámara</div>
                <div style={{opacity:0.8}}>Arrastra aquí el lente correcto o seleccionalo en la lista.</div>
                {tiempoRestante!==null && <div>Tiempo: {tiempoRestante}s</div>}
              </div>
            </div>
          </div>

          {mensaje && !modoExamen && <div style={{marginTop:10, padding:10, background:'#071428', borderRadius:8}}>{mensaje}</div>}
        </div>

        <aside style={{flex:2}}>
          <h3>Lentes disponibles</h3>
          <div>
            {LENTES.map(f=>(
              <div key={f} draggable onDragStart={e=> e.dataTransfer.setData('text/plain',String(f))} onClick={()=> manejarDrop(f)} style={{display:'flex', gap:10, alignItems:'center', background:'#071427', padding:10, borderRadius:8, marginBottom:8, cursor:'pointer'}}>
                <div style={{width:72, height:72, borderRadius:8, overflow:'hidden', background:'#011021', display:'flex', alignItems:'center', justifyContent:'center'}}>
                  <img src={`assets/lente_${f}.jpg`} alt={`${f}mm`} style={{width:'100%', height:'100%', objectFit:'cover'}} />
                </div>
                <div>
                  <div style={{fontWeight:700}}>{f} mm</div>
                  {!modoExamen && <div style={{opacity:0.7}}>Equiv: {equivalente(f,sensor)}mm</div>}
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop:12}}>
            <button onClick={()=> reiniciarFull()} style={{padding:'8px 12px', borderRadius:8, background:'#0b6bff', color:'white'}}>Reiniciar juego</button>
            <div style={{marginTop:8}}>Puntaje: {puntaje}</div>
            <div>Vidas: {'❤'.repeat(vidas)}{'♡'.repeat(Math.max(0,3-vidas))}</div>
            <div>Ronda: {Math.min(indice+1, rondas.length)} / {rondas.length}</div>
          </div>
        </aside>
      </main>

      <footer style={{marginTop:18, opacity:0.7}}>Consejo: piensa en ángulo de visión, distancia de cámara y compresión del fondo.</footer>
    </div>
  );
}
