import check from '../../assets/check.svg'

const Footer = ({ historico, onLimpar }) => {
  return (
    <footer className='mt-6 border-t border-gray-200 pt-4'>
      <div className='mb-3 flex items-center justify-between'>
        <h2 className='font-bold'>Histórico de atividades</h2>
        <button type='button' onClick={onLimpar} className='cursor-pointer text-sm text-gray-500 hover:text-red-600'>
          Limpar
        </button>
      </div>

      {historico.length === 0 ? (
        <p className='text-sm text-gray-500'>Nenhum evento registrado.</p>
      ) : (
        <ul className='flex max-h-64 flex-col gap-1 overflow-y-auto'>
          {historico.map((evento) => (
            <li key={evento.id} className='flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-50'>
              <img src={check} alt='' className='h-4 w-4 opacity-60' />
              <span>{evento.descricao}</span>
              <time className='ml-auto text-gray-500 tabular-nums'>{evento.horario}</time>
            </li>
          ))}
        </ul>
      )}
    </footer>
  )
}

export default Footer
