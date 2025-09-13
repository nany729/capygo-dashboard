import React, { useEffect, useRef } from 'react'
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js'
Chart.register(ArcElement, Tooltip, Legend)

export default function PieChart({ deliveries = [], groupBy = 'barrio' }){
  const canvasRef = useRef(null)
  useEffect(()=>{
    const map = {}
    deliveries.forEach(d=>{
      const key = (d[groupBy]||'Sin nombre')
      map[key] = (map[key]||0) + (d.valor_cop||0)
    })
    const labels = Object.keys(map).slice(0,10)
    const data = labels.map(l=>map[l])

    const ctx = canvasRef.current.getContext('2d')
    const chart = new Chart(ctx, {
      type:'pie',
      data:{ labels, datasets:[{ data }] },
      options:{ responsive:true, maintainAspectRatio:false }
    })

    return ()=> chart.destroy()
  },[deliveries, groupBy])

  return <div style={{height:220}}><canvas ref={canvasRef}></canvas></div>
}
