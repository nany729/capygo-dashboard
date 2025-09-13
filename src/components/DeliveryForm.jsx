import React, { useEffect, useState } from 'react'
import storage from '../lib/storage'
import { formatCurrency } from '../lib/format'
import { nanoid } from 'nanoid'

export default function DeliveryForm({ onSaved }){
  const [fecha, setFecha] = useState(new Date().toISOString())
  const [grupo, setGrupo] = useState('')
  const [barrio, setBarrio] = useState('')
  const [valorStr, setValorStr] = useState('')
  const [error, setError] = useState('')

  useEffect(()=> setFecha(new Date().toISOString()), [])

  function onValorChange(e){
    const digits = e.target.value.replace(/[^0-9]/g,'')
    setValorStr(digits)
  }

  async function save(e){
    e.preventDefault()
    setError('')
    if(!grupo.trim()||!barrio.trim()||!valorStr.trim()){
      setError('Por favor completa todos los campos.'); return
    }
    const valor = parseInt(valorStr,10)
    if(Number.isNaN(valor)){ setError('Valor inválido: ingresa solo números enteros.'); return }

    const item = {
      id: nanoid(),
      fecha: new Date(fecha).toISOString(),
      grupo: grupo.trim(),
      barrio: barrio.trim(),
      valor_cop: valor,
      creado_en: Date.now()
    }

    await storage.save(item)
    setGrupo(''); setBarrio(''); setValorStr(''); setFecha(new Date().toISOString())
    if(onSaved) onSaved()
  }

  return (
    <form onSubmit={save} className="bg-white p-3 rounded-lg shadow">
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="text-sm">Fecha</label>
          <input type="datetime-local" value={fecha.slice(0,16)} onChange={e=>setFecha(new Date(e.target.value).toISOString())} className="w-full p-2 border rounded mt-1" />
        </div>
      </div>

      <div className="mt-2">
        <label className="text-sm">Grupo o comercio</label>
        <input value={grupo} onChange={e=>setGrupo(e.target.value)} className="w-full p-2 border rounded mt-1" placeholder="Nombre comercio" />
      </div>

      <div className="mt-2">
        <label className="text-sm">Barrio de entrega</label>
        <input value={barrio} onChange={e=>setBarrio(e.target.value)} className="w-full p-2 border rounded mt-1" placeholder="Barrio" />
      </div>

      <div className="mt-2">
        <label className="text-sm">Valor domicilio (COP)</label>
        <input value={valorStr} onChange={onValorChange} inputMode="numeric" pattern="[0-9]*" className="w-full p-2 border rounded mt-1 text-right" placeholder="5200" />
        <p className="text-xs text-gray-500 mt-1">Se almacenan enteros. Visualizado como {formatCurrency(valorStr?parseInt(valorStr||0,10):0)}</p>
      </div>

      {error && <p className="text-red-600 mt-2">{error}</p>}

      <div className="mt-3 flex gap-2">
        <button className="flex-1 p-2 rounded bg-capygo-500 text-white">Guardar</button>
      </div>
    </form>
  )
}
