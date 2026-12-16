import 'tailwindcss'
import timer from '../../assets/timer.svg'
import logout from '../../assets/logout.svg'

const Header = () =>{
    return(
        <header className="flex flex-row justify-between m-4 mx-12 pb-4 border-gray-400 border-b-1">
            <div className='flex  gap-2 p-2'>
                <img src={timer} alt=""/>
                <h1>Monitor de Atividades</h1>
            </div>
            <div>
                <button className='cursor-pointer flex gap-2 border-2 px-2 py-1 border-gray-300 rounded-xl bg-gray-200' id='encerrar'>
                    <img src={logout} alt="" />
                    <p>Encerrar Sessão</p>
                </button>
            </div>
        </header>
    )
}

export default Header