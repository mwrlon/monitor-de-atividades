import 'tailwindcss'
import refresh from '../../../assets/refresh.svg'
import pause from '../../../assets/pause.svg'

const Cronometro = () =>{
    return(
        <>
        <main className='flex flex-col justify-center mx-12 rounded-2xl border-2 border-gray-300'>
            <div className='flex flex-col m-4'>
                <p className='flex justify-center m-4'>Tempo de atividade</p>
                <p className='flex justify-center text-4xl m-4'>00:00:00</p>
                <p className='flex justify-center m-4 p-1 rounded-2xl border-2 border-green-500 bg-green-300'>Em execução</p>
            </div>
            <div className='flex flex-row justify-center gap-12 m-6'>
                <button className='cursor-pointer flex justify-center py-1 px-2 rounded-2xl border-2 gap-1 border-gray-200 bg-gray-200'>
                    <img src={pause} alt=""/>
                    <p>Pausar</p>
                </button>
                <button className='cursor-pointer flex justify-center py-1 px-2 rounded-2xl border-2 border-gray-200 gap-1'>
                    <img src={refresh} alt="" />
                    <p>Reiniciar</p>
                </button>
            </div>
        </main>
        </>
    )
}

export default Cronometro