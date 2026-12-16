import 'tailwindcss'

const Select = () =>{
    return(
        <>
        <div className='flex flex-col m-12 gap-2'>
            <label>Atividade atual</label>
            <select name="" id="" className=' border-2 p-1 focus:border-gray-500 border-gray-300 rounded-lg'>
                <option value="react">Estudando React</option>
                <option value="projeto">Desenvolvendo projeto</option>
                <option value="teste">Realizando testes</option>
            </select>
        </div>
        
        </>
    )
}

export default Select