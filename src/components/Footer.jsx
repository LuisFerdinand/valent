const Footer = () => {
    return (
        <footer className="bg-gradient-primary text-white py-12 px-6">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Valentino Wiyoto</h3>
                        <p className="text-primary-200 mb-4">
                            Human Resources & Marketing Professional dedicated to driving organizational growth through strategic HR initiatives and data-driven decision making.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-primary-600 hover:bg-primary-700 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1">
                                <i className="fab fa-linkedin text-xl"></i>
                            </a>
                            <a href="#" className="bg-primary-600 hover:bg-primary-700 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1">
                                <i className="fab fa-instagram text-xl"></i>
                            </a>
                            <a href="#" className="bg-primary-600 hover:bg-primary-700 p-3 rounded-full transition-all duration-300 hover:transform hover:-translate-y-1">
                                <i className="fab fa-twitter text-xl"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-primary-200">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#about" className="text-primary-300 hover:text-white transition-colors duration-300">About</a></li>
                            <li><a href="#skills" className="text-primary-300 hover:text-white transition-colors duration-300">Skills</a></li>
                            <li><a href="#experience" className="text-primary-300 hover:text-white transition-colors duration-300">Experience</a></li>
                            <li><a href="#contact" className="text-primary-300 hover:text-white transition-colors duration-300">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-primary-200">Contact Info</h4>
                        <div className="space-y-3">
                            <div className="flex items-center">
                                <i className="fas fa-map-marker-alt text-primary-400 mr-3"></i>
                                <span className="text-primary-300">Tangerang, Banten, Indonesia</span>
                            </div>
                            <div className="flex items-center">
                                <i className="fas fa-university text-primary-400 mr-3"></i>
                                <span className="text-primary-300">Universitas Mercu Buana</span>
                            </div>
                            <div className="flex items-center">
                                <i className="fas fa-briefcase text-primary-400 mr-3"></i>
                                <span className="text-primary-300">GMF AeroAsia Intern</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="border-t border-primary-600 pt-8 text-center">
                    <p className="text-primary-300">© {new Date().getFullYear()} Valentino Wiyoto. All rights reserved.</p>
                    <p className="text-primary-400 text-sm mt-2">Built with passion for excellence in Human Resources & Marketing</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;