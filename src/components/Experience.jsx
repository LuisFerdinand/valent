const Experience = () => {
    const experiences = [
        {
            company: "PT. GMF AeroAsia Tbk",
            position: "Marketing Intern",
            period: "2023 - 2024",
            location: "Indonesia",
            description: "Collaborated on integrated marketing and HR initiatives, supporting team engagement projects and contributing to data-driven decision-making processes. Enhanced ability to manage diverse teams and develop innovative solutions.",
            achievements: [
                "Supported cross-functional marketing and HR initiatives",
                "Contributed to data-driven decision-making processes",
                "Enhanced team engagement through strategic projects",
                "Developed innovative solutions for complex organizational challenges"
            ],
            icon: "fas fa-plane",
            color: "primary"
        },
        {
            company: "Universitas Mercu Buana",
            position: "Research Student",
            period: "2020 - 2024",
            location: "Jakarta Barat, Indonesia",
            description: "Conducted comprehensive thesis research on the influence of motivation, discipline, and work environment on employee performance, offering valuable insights into optimizing HR strategies.",
            achievements: [
                "Achieved GPA of 3.78 in Economics & Business (HR Focus)",
                "Completed thesis on employee performance optimization",
                "Specialized in Human Resources Management",
                "Graduated with academic excellence recognition"
            ],
            icon: "fas fa-graduation-cap",
            color: "secondary"
        }
    ];

    const projects = [
        {
            title: "Employee Performance Research",
            description: "Comprehensive thesis research exploring the influence of motivation, discipline, and work environment on employee performance",
            technologies: ["Statistical Analysis", "HR Metrics", "Performance Management", "Research Methodology"],
            icon: "fas fa-chart-bar"
        },
        {
            title: "HR Strategy Optimization",
            description: "Developed insights and recommendations for optimizing HR strategies based on empirical research and practical experience",
            technologies: ["Strategic Planning", "Data Analysis", "Policy Development", "Change Management"],
            icon: "fas fa-lightbulb"
        },
        {
            title: "Marketing & HR Integration",
            description: "Cross-functional projects combining marketing initiatives with HR engagement strategies at GMF AeroAsia",
            technologies: ["Digital Marketing", "Google Analytics", "Team Engagement", "Cross-functional Collaboration"],
            icon: "fas fa-handshake"
        }
    ];

    return (
        <section id="experience" className="py-20 px-6 bg-black">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4 text-white">Professional Experience</h2>
                <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">
                    A journey of academic excellence and practical experience in human resources management and marketing initiatives.
                </p>

                {/* Experience Timeline */}
                <div className="mb-20">
                    <h3 className="text-2xl font-semibold mb-12 text-primary-300 text-center">Career Journey</h3>
                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div key={index} className="relative">
                                <div className="flex flex-col lg:flex-row items-start gap-8">
                                    <div className="flex-shrink-0">
                                        <div className={`w-16 h-16 bg-${exp.color}-500 rounded-full flex items-center justify-center shadow-lg`}>
                                            <i className={`${exp.icon} text-white text-2xl`}></i>
                                        </div>
                                    </div>
                                    <div className="flex-grow bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-8 border border-primary-700 hover:border-primary-500 transition-all duration-300">
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                            <div className="flex">
                                                <div>
                                                    <h4 className="text-xl font-semibold text-white mb-1">{exp.position}</h4>
                                                    <h5 className="text-primary-400 font-medium text-lg">{exp.company}</h5>
                                                </div>
                                                <div className="text-right md:text-left mt-2 md:mt-0">
                                                    <p className="text-primary-300 font-medium">{exp.period}</p>
                                                    <p className="text-gray-400 text-sm">{exp.location}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {exp.achievements.map((achievement, achIndex) => (
                                                <div key={achIndex} className="flex items-start">
                                                    <i className="fas fa-check-circle text-primary-400 mr-3 mt-1 flex-shrink-0"></i>
                                                    <span className="text-gray-300 text-sm">{achievement}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Projects Section */}
                <div>
                    <h3 className="text-2xl font-semibold mb-12 text-primary-300 text-center">Key Projects & Research</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <div key={index} className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-primary-700 hover:border-primary-500 transition-all duration-300 hover:transform hover:-translate-y-1">
                                <div className="text-primary-400 mb-4">
                                    <div className="bg-primary-500 bg-opacity-20 p-3 rounded-lg inline-block">
                                        <i className={`${project.icon} text-2xl`}></i>
                                    </div>
                                </div>
                                <h4 className="text-lg font-semibold text-white mb-3">{project.title}</h4>
                                <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech, techIndex) => (
                                        <span key={techIndex} className="bg-primary-700 text-primary-100 px-2 py-1 rounded text-xs">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certifications */}
                <div className="mt-16 bg-gradient-to-r from-primary-900 to-secondary-900 rounded-2xl p-8 border border-primary-600">
                    <h3 className="text-2xl font-bold text-center mb-8 text-primary-200">Certifications & Achievements</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center bg-primary-800 bg-opacity-30 p-4 rounded-lg">
                            <div className="bg-primary-600 p-3 rounded-full mr-4">
                                <i className="fas fa-shield-alt text-white text-xl"></i>
                            </div>
                            <div>
                                <h4 className="text-primary-200 font-semibold">Ethical Hacker Certification</h4>
                                <p className="text-gray-400 text-sm">Professional cybersecurity certification</p>
                            </div>
                        </div>
                        <div className="flex items-center bg-primary-800 bg-opacity-30 p-4 rounded-lg">
                            <div className="bg-primary-600 p-3 rounded-full mr-4">
                                <i className="fas fa-medal text-white text-xl"></i>
                            </div>
                            <div>
                                <h4 className="text-primary-200 font-semibold">Academic Excellence</h4>
                                <p className="text-gray-400 text-sm">GPA 3.78 - Economics & Business</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;