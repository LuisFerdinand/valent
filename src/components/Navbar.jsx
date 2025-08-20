import { useState } from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-gradient-primary text-white shadow-lg fixed w-full z-10">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <i className="fas fa-user-tie text-2xl"></i>
                    <span className="font-semibold text-xl tracking-tight">Valentino Wiyoto</span>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    <Link 
                        to="home" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="hover:text-primary-200 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                    >
                        Home
                    </Link>
                    <Link 
                        to="about" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="hover:text-primary-200 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                    >
                        About
                    </Link>
                    <Link 
                        to="skills" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="hover:text-primary-200 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                    >
                        Skills
                    </Link>
                    <Link 
                        to="experience" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="hover:text-primary-200 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                    >
                        Experience
                    </Link>
                    <Link 
                        to="contact" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="hover:text-primary-200 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                    >
                        Contact
                    </Link>
                </div>
                <div className="md:hidden">
                    <button 
                        className="p-2 focus:outline-none hover:bg-primary-600 rounded-md transition-colors duration-300" 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <i className="fas fa-bars text-xl"></i>
                    </button>
                </div>
            </div>
            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-gradient-primary pb-4">
                    <Link 
                        to="home" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="block px-6 py-3 text-white font-medium cursor-pointer hover:bg-primary-600 transition-colors duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link 
                        to="about" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="block px-6 py-3 text-white font-medium cursor-pointer hover:bg-primary-600 transition-colors duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        About
                    </Link>
                    <Link 
                        to="skills" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="block px-6 py-3 text-white font-medium cursor-pointer hover:bg-primary-600 transition-colors duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Skills
                    </Link>
                    <Link 
                        to="experience" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="block px-6 py-3 text-white font-medium cursor-pointer hover:bg-primary-600 transition-colors duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Experience
                    </Link>
                    <Link 
                        to="contact" 
                        spy={true} 
                        smooth={true} 
                        duration={500} 
                        className="block px-6 py-3 text-white font-medium cursor-pointer hover:bg-primary-600 transition-colors duration-300"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Contact
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;