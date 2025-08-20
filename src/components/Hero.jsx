import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="home" className="bg-gradient-dark text-white pt-32 pb-20 px-6 min-h-screen flex items-center">
            <div className="container mx-auto flex flex-col lg:flex-row items-center">
                <div className="lg:w-1/2 mb-10 lg:mb-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    <div className="mb-4">
                        <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                            Marketing Intern at GMF AeroAsia
                        </span>
                    </div>
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                        Valentino Wiyoto
                    </h1>
                    <h2 className="text-2xl lg:text-3xl font-semibold mb-6 text-primary-200">
                        Human Resources & Marketing Professional
                    </h2>
                    <p className="text-lg mb-8 text-gray-300 leading-relaxed max-w-2xl">
                        Dedicated HR specialist with a Bachelor's in Economics and Business from Universitas Mercu Buana (GPA 3.78). 
                        Combining academic excellence with practical experience in talent management, marketing initiatives, and organizational development.
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link 
                            to="contact" 
                            spy={true} 
                            smooth={true} 
                            duration={500} 
                            className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 cursor-pointer text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Get In Touch
                        </Link>
                        <Link 
                            to="about" 
                            spy={true} 
                            smooth={true} 
                            duration={500} 
                            className="border-2 border-primary-500 text-primary-300 hover:bg-primary-500 hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 cursor-pointer text-center transform hover:-translate-y-1"
                        >
                            Learn More
                        </Link>
                    </div>
                    <div className="mt-12 flex items-center space-x-6 text-gray-400">
                        <div className="flex items-center space-x-2">
                            <i className="fas fa-graduation-cap text-primary-400"></i>
                            <span className="text-sm">Universitas Mercu Buana</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <i className="fas fa-map-marker-alt text-primary-400"></i>
                            <span className="text-sm">Tangerang, Banten</span>
                        </div>
                    </div>
                </div>
                <div className="lg:w-1/2 flex justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <div className="relative">
                        <div className="w-64 h-64 lg:w-96 lg:h-96 bg-primary-500 bg-opacity-20 rounded-full absolute -top-4 -left-4 animate-pulse"></div>
                        <div className="w-64 h-64 lg:w-96 lg:h-96 bg-secondary-500 bg-opacity-10 rounded-full absolute -bottom-4 -right-4 animate-pulse" style={{ animationDelay: '1s' }}></div>
                        <div className="relative w-64 h-64 lg:w-96 lg:h-96 bg-gradient-primary rounded-full border-4 border-primary-300 shadow-2xl overflow-hidden">
                            <img 
                                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                                alt="Valentino Wiyoto - Professional Portrait" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-4 rounded-full shadow-lg">
                            <i className="fas fa-briefcase text-2xl"></i>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;