const atividades = ['Estudando React', 'Desenvolvendo projeto', 'Realizando testes']

const Select = ({ atividade, onAtividade }) => {
  return (
    <div className='my-6 flex flex-col gap-2'>
      <label htmlFor='atividade' className='text-sm font-medium text-gray-600'>Atividade atual</label>
      <select
        id='atividade'
        value={atividade}
        onChange={(e) => onAtividade(e.target.value)}
        className='cursor-pointer rounded-xl border-2 border-gray-300 bg-white p-2 focus:border-indigo-500 focus:outline-none'
      >
        {atividades.map((nome) => (
          <option key={nome} value={nome}>{nome}</option>
        ))}
      </select>
    </div>
  )
}

export default Select
