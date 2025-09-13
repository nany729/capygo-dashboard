export function formatCurrency(num){
  const n = Number(num)||0
  return '$' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}
export function parseCurrencyInput(str){
  if(!str) return 0
  const digits = String(str).replace(/[^0-9]/g,'')
  return parseInt(digits||'0',10)
}
