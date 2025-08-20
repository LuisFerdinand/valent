const About = () => {
    return (
        <section id="about" className="py-20 px-6 bg-black">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-16 text-white">About Me</h2>
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/3 flex justify-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary-500 rounded-lg transform rotate-6"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                                alt="Professional workspace" 
                                className="relative rounded-lg shadow-xl w-full max-w-md object-cover h-80"
                            />
                        </div>
                    </div>
                    <div className="lg:w-2/3">
                        <h3 className="text-3xl font-semibold mb-6 text-primary-300">Dedicated HR & Marketing Professional</h3>
                        <p className="text-lg mb-6 text-gray-300 leading-relaxed">
                            I am a dedicated and highly skilled professional specializing in human resources management with a Bachelor's Degree in Economics and Business from Universitas Mercu Buana, achieving a commendable GPA of 3.78. I combine academic excellence with practical experience to deliver impactful results across various HR functions.
                        </p>
                        <p className="text-lg mb-6 text-gray-300 leading-relaxed">
                            My expertise spans recruitment, employee performance management, training and development, and policy implementation. During my internship at PT. GMF AeroAsia Tbk, I collaborated on marketing and HR initiatives, supported team engagement projects, and contributed to data-driven decision-making processes.
                        </p>
                        <p className="text-lg mb-8 text-gray-300 leading-relaxed">
                            My thesis research explored the influence of motivation, discipline, and work environment on employee performance, offering valuable insights into optimizing HR strategies. I excel in leadership, problem-solving, and fostering teamwork, consistently driving organizational growth.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 rounded-lg border border-primary-700">
                                <div className="flex items-center mb-2">
                                    <i className="fas fa-graduation-cap text-primary-400 mr-3 text-xl"></i>
                                    <h4 className="font-semibold text-white">Education</h4>
                                </div>
                                <p className="text-gray-300 text-sm">B.S. Economics & Business (HR Focus)</p>
                                <p className="text-primary-300 text-sm">GPA: 3.78</p>
                            </div>
                            
                            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 rounded-lg border border-primary-700">
                                <div className="flex items-center mb-2">
                                    <i className="fas fa-building text-primary-400 mr-3 text-xl"></i>
                                    <h4 className="font-semibold text-white">Experience</h4>
                                </div>
                                <p className="text-gray-300 text-sm">Marketing Intern</p>
                                <p className="text-primary-300 text-sm">PT. GMF AeroAsia Tbk</p>
                            </div>
                            
                            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 rounded-lg border border-primary-700">
                                <div className="flex items-center mb-2">
                                    <i className="fas fa-globe text-primary-400 mr-3 text-xl"></i>
                                    <h4 className="font-semibold text-white">Languages</h4>
                                </div>
                                <p className="text-gray-300 text-sm">English (Fluent)</p>
                                <p className="text-primary-300 text-sm">Indonesian (Native)</p>
                            </div>
                            
                            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 rounded-lg border border-primary-700">
                                <div className="flex items-center mb-2">
                                    <i className="fas fa-shield-alt text-primary-400 mr-3 text-xl"></i>
                                    <h4 className="font-semibold text-white">Certifications</h4>
                                </div>
                                <p className="text-gray-300 text-sm">Ethical Hacker</p>
                                <p className="text-primary-300 text-sm">Certified Professional</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-primary-900 to-secondary-900 p-6 rounded-lg border border-primary-600">
                            <h4 className="text-xl font-semibold text-primary-200 mb-3">Core Competencies</h4>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    'Human Resources Management', 'Digital Marketing', 'Employee Performance Management',
                                    'Training & Development', 'Microsoft Office', 'Google Analytics', 
                                    'Adobe Creative Suite', 'HRIS Platforms', 'Data Analysis', 'Leadership'
                                ].map((skill, index) => (
                                    <span key={index} className="bg-primary-700 text-primary-100 px-3 py-1 rounded-full text-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;