import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'

function App() {
  const [sessaoAtiva, setSessaoAtiva] = useState(false)
  const [atividade, setAtividade] = useState('Estudando React')
  const [status, setStatus] = useState('zerado')
  const [historico, setHistorico] = useState([])

  const inicializado = useRef(false)
  const atividadeAnterior = useRef(atividade)
  const statusAnterior = useRef(status)
  const proximoId = useRef(0)

  const registrar = useCallback((descricao) => {
    const evento = {
      id: proximoId.current++,
      descricao,
      horario: new Date().toLocaleTimeString('pt-BR'),
    }
    setHistorico((atual) => [evento, ...atual])
  }, [])

  useEffect(() => {
    if (inicializado.current) return
    inicializado.current = true
    registrar('Aplicação inicializada')
  }, [registrar])

  useEffect(() => {
    if (atividadeAnterior.current === atividade) return
    atividadeAnterior.current = atividade
    registrar(`Atividade selecionada: ${atividade}`)
  }, [atividade, registrar])

  useEffect(() => {
    if (statusAnterior.current === status) return
    statusAnterior.current = status
    if (!sessaoAtiva) return

    const mensagens = {
      executando: 'Cronômetro iniciado',
      pausado: 'Cronômetro pausado',
      zerado: 'Cronômetro reiniciado',
    }
    registrar(mensagens[status])
  }, [status, sessaoAtiva, registrar])
  
  const rotuloStatus = status === 'executando' ? 'Em execução' : 'Pausado'
  const tituloAba = `${rotuloStatus} | ${atividade}`

  useEffect(() => {
    document.title = tituloAba
    console.log(`Título atualizado: ${tituloAba}`)
  }, [tituloAba])

  const alternarSessao = () => {
    registrar(sessaoAtiva ? 'Sessão encerrada' : 'Sessão iniciada')
    setSessaoAtiva(!sessaoAtiva)
    setStatus('zerado')
  }

  return (
    <div className='min-h-screen bg-slate-100 px-4 py-8 text-gray-800'>
      <div className='mx-auto max-w-2xl rounded-3xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8'>
        <Header sessaoAtiva={sessaoAtiva} onAlternarSessao={alternarSessao} />
        <Main
          sessaoAtiva={sessaoAtiva}
          atividade={atividade}
          onAtividade={setAtividade}
          status={status}
          onStatus={setStatus}
          tituloAba={tituloAba}
        />
        <Footer historico={historico} onLimpar={() => setHistorico([])} />
      </div>
    </div>
  )
}

export default App
