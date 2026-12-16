import 'tailwindcss'
import check from '../../assets/check.svg'

const Footer = () =>{
    return(
        <footer className='flex flex-col m-4 gap-10 mx-12 pt-4 border-gray-400 border-t-1'>
            <div className='flex flex-row justify-between'>
                <h2>Histórico de Atividades</h2>
                <button className='text-gray-600 cursor-pointer'>Limpar</button>
            </div>
            <div className='flex gap-2'>
                <img src={check} alt="" />
                <p></p>
            </div>
        </footer>
    )
}

export default Footer