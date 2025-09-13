import localforage from 'localforage'

const DB = localforage.createInstance({ name: 'capygo_entregas' })

async function save(item){ await DB.setItem(item.id, item) }
async function getAll(){ const items=[]; await DB.iterate((v,k,i)=> items.push(v)); return items }
async function getById(id){ return DB.getItem(id) }
async function remove(id){ return DB.removeItem(id) }

export default { save, getAll, getById, remove }
