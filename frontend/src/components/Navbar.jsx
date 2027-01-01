import { FaUserCircle } from 'react-icons/fa'

function Navbar({
    children,
    className = "bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-0 sm:h-20"
}) {
    return (
        <nav className={className}>

            <h1 className="text-xl sm:text-2xl font-bold">
                CampusFix AI
            </h1>

            {children ?? (
                <div className="flex flex-wrap justify-center gap-4 sm:gap-10 items-center">

                    <a href="/" className="hover:text-blue-400">
                        Home
                    </a>

                    <a href="/dashboard" className="hover:text-blue-400">
                        Dashboard
                    </a>

                    <a href="/login" className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
                        Login
                        <FaUserCircle />
                    </a>

                </div>
            )}

        </nav>
    )
}

export default Navbar