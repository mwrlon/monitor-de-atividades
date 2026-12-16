import 'tailwindcss'

const Select = () =>{
    return(
        <>
        <div className='flex flex-col m-12'>
            <label>Atividade atual</label>
            <select name="" id="" className='m-6 border-2 p-1 focus:border-gray-500 border-gray-300 rounded-lg'>
                <option value="react">Estudando React</option>
                <option value="projeto">Desenvolvendo projeto</option>
                <option value="teste">Realizando testes</option>
            </select>
        </div>
        
        </>
    )
}

export default Select