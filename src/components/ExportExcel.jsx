import React from 'react'
import * as XLSX from 'xlsx'

export default function ExportExcel({ deliveries }){
  function exportFile(){
    const wb = XLSX.utils.book_new()
    const data = deliveries.map(d=>({Fecha: new Date(d.fecha).toLocaleString(), Grupo: d.grupo, Barrio: d.barrio, Valor: d.valor_cop}))
    const ws = XLSX.utils.json_to_sheet(data)
    XLSX.utils.book_append_sheet(wb, ws, 'Entradas')

    const hoy = new Date()
    const startOfDay = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime()
    const totalDia = deliveries.filter(d=>d.creado_en>=startOfDay).reduce((s,d)=>s+(d.valor_cop||0),0)
    const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1).getTime()
    const totalMes = deliveries.filter(d=>d.creado_en>=inicioMes).reduce((s,d)=>s+(d.valor_cop||0),0)
    const resumen = [{Clave: 'Total día', Valor: totalDia},{Clave: 'Total mes', Valor: totalMes}]
    const ws2 = XLSX.utils.json_to_sheet(resumen)
    XLSX.utils.book_append_sheet(wb, ws2, 'Resumen')

    const now = new Date()
    const filename = `capygo_entregas_${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}_${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}.xlsx`
    XLSX.writeFile(wb, filename)
  }

  return (
    <div>
      <p className="text-sm mb-2">Exportar</p>
      <button onClick={exportFile} className="p-2 rounded bg-gray-800 text-white">Descargar Excel</button>
    </div>
  )
}
