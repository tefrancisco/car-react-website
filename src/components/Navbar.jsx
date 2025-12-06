import carroImg from '../assets/carro.png'

export default function Navbar() {
    return (

        <nav className="bg-red-600 w-screen fixed z-40 left-0 top-0 flex items-center content-center">
            <div className="min-w-2xl px-4">
                <div className="flex items-center h-16">
                    <img src={carroImg} alt="" className="w-25"/>
                    <a href="" className="font-mono font-bold">
                        <span className="text-3xl mx-2">Car website</span>
                    </a>
                </div>
            </div>
        </nav>
    )
}