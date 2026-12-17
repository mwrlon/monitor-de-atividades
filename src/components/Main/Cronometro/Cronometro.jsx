import { useEffect, useState } from 'react'
import refresh from '../../../assets/refresh.svg'
import pause from '../../../assets/pause.svg'

const doisDigitos = (numero) => String(numero).padStart(2, '0')

const formatar = (ms) => {
  const total = Math.floor(ms / 1000)
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map(doisDigitos)
    .join(':')
}

const Cronometro = ({ status, onStatus }) => {
  const [tempo, setTempo] = useState(0)
  const rodando = status === 'executando'

  useEffect(() => {
    if (!rodando) return

    let anterior = Date.now()
    const intervalo = setInterval(() => {
      const agora = Date.now()
      const decorrido = agora - anterior
      anterior = agora
      setTempo((atual) => atual + decorrido)
    }, 10)

    return () => {
      clearInterval(intervalo)
      console.log('intervalo encerrado')
    }
  }, [rodando])

  useEffect(() => {
    return () => console.log('cronômetro desmontado')
  }, [])

  const reiniciar = () => {
    setTempo(0)
    onStatus('zerado')
  }

  return (
    <section className='flex flex-col items-center gap-4 rounded-2xl border-2 border-gray-200 bg-linear-to-b from-white to-slate-50 p-6'>
      <p className='text-sm text-gray-500'>Tempo de atividade</p>
      <p className='text-5xl font-bold tabular-nums sm:text-6xl'>
        {formatar(tempo)}
        <span className='text-lg font-medium text-gray-400 sm:text-xl'>.{String(tempo % 1000).padStart(3, '0')}</span>
      </p>
      <p
        className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
          rodando ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
        }`}
      >
        {rodando ? 'Em execução' : 'Pausado'}
      </p>
      <div className='mt-2 flex gap-4'>
        <button
          type='button'
          onClick={() => onStatus(rodando ? 'pausado' : 'executando')}
          className='flex cursor-pointer items-center gap-1 rounded-full border-2 border-indigo-200 bg-indigo-100 px-4 py-1.5 font-medium transition hover:bg-indigo-200'
        >
          {rodando ? <img src={pause} alt='' className='h-5 w-5' /> : <span aria-hidden='true'>▶</span>}
          {rodando ? 'Pausar' : 'Iniciar'}
        </button>
        <button
          type='button'
          onClick={reiniciar}
          className='flex cursor-pointer items-center gap-1 rounded-full border-2 border-gray-200 px-4 py-1.5 font-medium transition hover:bg-gray-100'
        >
          <img src={refresh} alt='' className='h-5 w-5' />
          Reiniciar
        </button>
      </div>
    </section>
  )
}

export default Cronometro
