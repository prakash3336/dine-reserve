import { useEffect, useState } from 'react'
import * as restaurantService from '../services/restaurantService'

export default function ManageTables() {
  const [restaurantId, setRestaurantId] = useState('')
  const [tables, setTables] = useState([])
  const [form, setForm] = useState({ capacity: 2, table_number: 1 })

  const load = async () => {
    if (!restaurantId) return
    const rows = await restaurantService.getTables(restaurantId)
    setTables(rows)
  }
  useEffect(() => { load() }, [restaurantId])

  const add = async (e) => {
    e.preventDefault()
    await restaurantService.createTable(restaurantId, form)
    setForm({ capacity: 2, table_number: 1 })
    await load()
  }

  const update = async (id, payload) => {
    await restaurantService.updateTable(restaurantId, id, payload)
    await load()
  }

  const remove = async (id) => {
    await restaurantService.deleteTable(restaurantId, id)
    await load()
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Manage Tables</h2>
      <input className="rounded-xl border px-3 py-2" placeholder="Your Restaurant ID"
        value={restaurantId} onChange={(e)=>setRestaurantId(e.target.value)} />
      <form onSubmit={add} className="grid max-w-md gap-3 md:grid-cols-3">
        <input type="number" className="rounded-xl border px-3 py-2" placeholder="Capacity"
          value={form.capacity} onChange={(e)=>setForm(f=>({...f, capacity: Number(e.target.value)}))}/>
        <input type="number" className="rounded-xl border px-3 py-2" placeholder="Table #"
          value={form.table_number} onChange={(e)=>setForm(f=>({...f, table_number: Number(e.target.value)}))}/>
        <button className="rounded-xl bg-gray-900 px-4 py-2 text-white">Add</button>
      </form>

      <div className="grid gap-2">
        {tables.map(t => (
          <div key={t.id} className="flex items-center justify-between rounded-xl border bg-white p-3">
            <div>Table {t.table_number} • Capacity {t.capacity}</div>
            <div className="flex gap-2">
              <button onClick={()=>update(t.id, { capacity: t.capacity + 1 })} className="rounded-lg border px-3 py-1">+ Cap</button>
              <button onClick={()=>remove(t.id)} className="rounded-lg bg-red-600 px-3 py-1 text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
