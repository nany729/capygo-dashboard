import React, { useEffect, useRef } from 'react'
import { Chart, LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip } from 'chart.js'
Chart.register(LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip)

function getLastDays(days){
  const arr=[]
  for(let i=days-1;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i); arr.push(d)
  }
  return arr
}

export default function LineChart({ deliveries = [], days = 30 }){
  const canvasRef = useRef(null)

  useEffect(()=>{
    const daysArr = getLastDays(days)
    const labels = daysArr.map(d=>d.toLocaleDateString())
    const sums = daysArr.map(d=>0)

    deliveries.forEach(item=>{
      const itemDate = new Date(item.creado_en)
      const idx = daysArr.findIndex(d=>d.toDateString()===itemDate.toDateString())
      if(idx>=0) sums[idx] += (item.valor_cop||0)
    })

    const ctx = canvasRef.current.getContext('2d')
    const chart = new Chart(ctx, {
      type: 'line',
      data:{ labels, datasets:[{ label:'Ingresos COP', data: sums, fill:false }] },
      options:{ responsive:true, maintainAspectRatio:false }
    })

    return ()=> chart.destroy()
  },[deliveries, days])

  return <div style={{height:220}}><canvas ref={canvasRef}></canvas></div>
}
