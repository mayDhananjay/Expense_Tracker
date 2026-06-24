import React from "react";

const Navbar:React.FC =()=>{
    return (
        <header className ="bg-indigo-600 text-white">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
                <a href="#" className="text-2xl sm:text-3xl font-bold">Expense Tracker</a>
                <ul className="hidden md:flex items-center gap-6 text-white font-medium text-sm">
                    <li>
                        <a href="#" className="hover:underline">Home</a>
                    </li>
                    <li>
                        <a href="#" className="hover:underline">About</a>
                    </li>
                    <li>
                        <a href="#" className="hover:underline">Contact</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
export default Navbar