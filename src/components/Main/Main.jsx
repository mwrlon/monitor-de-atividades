import Select from './Select/Select'
import Cronometro from './Cronometro/Cronometro'

const Main = ({ sessaoAtiva, atividade, onAtividade, status, onStatus, tituloAba }) => {
  return (
    <main>
      <Select atividade={atividade} onAtividade={onAtividade} />

      {sessaoAtiva ? (
        <Cronometro status={status} onStatus={onStatus} />
      ) : (
        <p className='rounded-2xl border-2 border-dashed border-gray-300 p-8 text-center text-gray-500'>
          Inicie uma sessão para usar o cronômetro.
        </p>
      )}
    </main>
  )
}

export default Main
