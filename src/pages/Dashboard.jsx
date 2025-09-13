import React, { useEffect, useState, useRef } from 'react'
import DeliveryForm from '../components/DeliveryForm'
import ExportExcel from '../components/ExportExcel'
import BarChart from '../components/Charts/BarChart'
import LineChart from '../components/Charts/LineChart'
import PieChart from '../components/Charts/PieChart'
import storage from '../lib/storage'
import { formatCurrency } from '../lib/format'

export default function Dashboard(){
  const [deliveries, setDeliveries] = useState([])
  const [tick, setTick] = useState(0)
  const simRef = useRef(null)

  useEffect(()=>{ loadAll() }, [tick])
  async function loadAll(){ const all = await storage.getAll(); setDeliveries(all.sort((a,b)=>b.creado_en - a.creado_en)) }
  function onSaved(){ setTick(t=>t+1) }

  function startSim(){ if(simRef.current) return; simRef.current = setInterval(()=>{
    const groups = ['Tienda A','Tienda B','Super X','Restaurant Y']
    const barrios = ['Centro','Las Flores','Ciudadela','El Prado']
    const item = { id: String(Date.now()), fecha: new Date().toISOString(), grupo: groups[Math.floor(Math.random()*groups.length)], barrio: barrios[Math.floor(Math.random()*barrios.length)], valor_cop: [5200,8110,10450,12500][Math.floor(Math.random()*4)], creado_en: Date.now() }
    storage.save(item).then(()=> setTick(t=>t+1))
  }, 2000) }
  function stopSim(){ if(simRef.current){ clearInterval(simRef.current); simRef.current = null } }

  const today = new Date()
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).getTime()
  const daily = deliveries.filter(d=> d.creado_en >= startOfDay)
  const monthly = deliveries.filter(d=> d.creado_en >= startOfMonth)
  const totalDaily = daily.reduce((s,d)=> s + (d.valor_cop||0), 0)
  const totalMonthly = monthly.reduce((s,d)=> s + (d.valor_cop||0), 0)

  return (
    <main className="p-4 min-h-screen bg-gray-50">
      <header className="flex items-center gap-3 mb-4">
        <img src="/img/logo.png" alt="CapyGo" className="w-12 h-12"/>
        <div>
          <h1 className="text-lg font-semibold">CapyGo — Entregas</h1>
          <p className="text-sm text-gray-500">Dashboard móvil — registros y estadísticas</p>
        </div>
      </header>

      <section className="space-y-4">
        <DeliveryForm onSaved={onSaved} />

        <div className="flex gap-2">
          <button className="p-2 rounded bg-capygo-500 text-white" onClick={startSim}>Iniciar simulación</button>
          <button className="p-2 rounded bg-gray-600 text-white" onClick={stopSim}>Detener simulación</button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="p-3 rounded-lg shadow bg-white flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Total del día</p>
              <p className="text-2xl font-bold">{formatCurrency(totalDaily)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Total mes</p>
              <p className="text-xl font-semibold">{formatCurrency(totalMonthly)}</p>
            </div>
          </div>

          <div className="p-3 rounded-lg shadow bg-white">
            <h2 className="font-semibold mb-2">Acumulado diario por comercio</h2>
            <BarChart deliveries={daily} groupBy="grupo" />
          </div>

          <div className="p-3 rounded-lg shadow bg-white">
            <h2 className="font-semibold mb-2">Acumulado mensual por comercio</h2>
            <BarChart deliveries={monthly} groupBy="grupo" />
          </div>

          <div className="p-3 rounded-lg shadow bg-white">
            <h2 className="font-semibold mb-2">Tendencia últimos 30 días</h2>
            <LineChart deliveries={deliveries} days={30} />
          </div>

          <div className="p-3 rounded-lg shadow bg-white">
            <h2 className="font-semibold mb-2">Reparto por barrio</h2>
            <PieChart deliveries={monthly} groupBy="barrio" />
          </div>

          <div className="p-3 rounded-lg shadow bg-white">
            <ExportExcel deliveries={deliveries} />
          </div>
        </div>
      </section>
    </main>
  )
}
