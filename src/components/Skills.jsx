const Skills = () => {
    const skills = [
        {
            icon: 'fas fa-users',
            title: 'Human Resources Management',
            description: 'Comprehensive expertise in talent acquisition, employee performance management, training and development, and policy implementation. Proven track record in fostering inclusive work environments.',
            skillName: 'HR Management',
            percentage: 92
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Digital Marketing & Analytics',
            description: 'Proficient in Google Analytics, digital marketing strategies, and data-driven decision making. Experience in supporting marketing initiatives and team engagement projects.',
            skillName: 'Marketing Analytics',
            percentage: 88
        },
        {
            icon: 'fas fa-user-graduate',
            title: 'Training & Development',
            description: 'Skilled in designing and implementing employee development programs, conducting training sessions, and creating learning pathways that align with organizational objectives.',
            skillName: 'L&D Programs',
            percentage: 90
        },
        {
            icon: 'fas fa-handshake',
            title: 'Employee Relations',
            description: 'Expert in building strong employee relationships, conflict resolution, and creating positive workplace cultures. Focus on motivation, discipline, and work environment optimization.',
            skillName: 'Employee Relations',
            percentage: 89
        },
        {
            icon: 'fas fa-desktop',
            title: 'Technical Proficiency',
            description: 'Advanced skills in Microsoft Office Suite, HRIS platforms, Adobe Creative Suite, and various digital tools. Certified Ethical Hacker demonstrating technical versatility.',
            skillName: 'Technical Skills',
            percentage: 85
        },
        {
            icon: 'fas fa-comments',
            title: 'Communication & Leadership',
            description: 'Excellent communication skills in English and Indonesian. Proven leadership abilities in managing diverse teams, addressing complex challenges, and performing under pressure.',
            skillName: 'Leadership',
            percentage: 91
        }
    ];

    return (
        <section id="skills" className="py-20 px-6 bg-gradient-dark">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4 text-white">Core Competencies</h2>
                <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">
                    A comprehensive skill set combining academic excellence with practical experience in human resources, marketing, and organizational development.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <div key={index} className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl shadow-2xl border border-primary-700 hover:border-primary-500 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-primary-500/25">
                            <div className="text-primary-400 mb-6 flex justify-center">
                                <div className="bg-primary-500 bg-opacity-20 p-4 rounded-full">
                                    <i className={`${skill.icon} text-3xl`}></i>
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-white text-center">{skill.title}</h3>
                            <p className="text-gray-300 mb-6 text-center leading-relaxed">{skill.description}</p>
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-medium text-primary-300">{skill.skillName}</span>
                                    <span className="text-sm text-primary-400 font-semibold">{skill.percentage}%</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div 
                                        className="bg-gradient-to-r from-primary-500 to-primary-400 h-3 rounded-full transition-all duration-1000 ease-out shadow-lg"
                                        style={{ width: `${skill.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Additional Skills Section */}
                <div className="mt-16 bg-gradient-to-r from-primary-900 to-secondary-900 rounded-2xl p-8 border border-primary-600">
                    <h3 className="text-2xl font-bold text-center mb-8 text-primary-200">Technical Proficiencies</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center">
                            <div className="bg-primary-700 p-3 rounded-lg mb-3 inline-block">
                                <i className="fab fa-microsoft text-2xl text-white"></i>
                            </div>
                            <p className="text-primary-200 font-medium">Microsoft Office</p>
                            <p className="text-gray-400 text-sm">Advanced</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-primary-700 p-3 rounded-lg mb-3 inline-block">
                                <i className="fab fa-google text-2xl text-white"></i>
                            </div>
                            <p className="text-primary-200 font-medium">Google Analytics</p>
                            <p className="text-gray-400 text-sm">Proficient</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-primary-700 p-3 rounded-lg mb-3 inline-block">
                                <i className="fab fa-adobe text-2xl text-white"></i>
                            </div>
                            <p className="text-primary-200 font-medium">Adobe Suite</p>
                            <p className="text-gray-400 text-sm">Intermediate</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-primary-700 p-3 rounded-lg mb-3 inline-block">
                                <i className="fas fa-database text-2xl text-white"></i>
                            </div>
                            <p className="text-primary-200 font-medium">HRIS Platforms</p>
                            <p className="text-gray-400 text-sm">Proficient</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;