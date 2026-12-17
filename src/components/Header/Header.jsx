import timer from '../../assets/timer.svg'
import logout from '../../assets/logout.svg'

const Header = ({ sessaoAtiva, onAlternarSessao }) => {
  return (
    <header className='flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4'>
      <div className='flex items-center gap-2'>
        <img src={timer} alt='' />
        <h1 className='text-xl font-bold'>Monitor de Atividades</h1>
      </div>
      <button
        type='button'
        onClick={onAlternarSessao}
        className='flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-gray-100 px-3 py-1.5 text-sm font-medium transition hover:bg-gray-200'
      >
        <img src={logout} alt='' className='h-5 w-5' />
        {sessaoAtiva ? 'Encerrar sessão' : 'Iniciar sessão'}
      </button>
    </header>
  )
}

export default Header
