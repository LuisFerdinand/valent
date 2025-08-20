import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission here
        console.log('Form submitted:', formData);
        // Reset form
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    const contactInfo = [
        {
            icon: 'fas fa-envelope',
            title: 'Email',
            details: 'valentino.wiyoto@email.com',
            description: 'Send me an email anytime!'
        },
        {
            icon: 'fas fa-phone',
            title: 'Phone',
            details: '+62 XXX-XXXX-XXXX',
            description: 'Available for calls Mon-Fri'
        },
        {
            icon: 'fas fa-map-marker-alt',
            title: 'Location',
            details: 'Tangerang, Banten',
            description: 'Indonesia'
        },
        {
            icon: 'fab fa-linkedin',
            title: 'LinkedIn',
            details: 'linkedin.com/in/valentino-wiyoto',
            description: 'Let\'s connect professionally'
        }
    ];

    return (
        <section id="contact" className="py-20 px-6 bg-gradient-dark">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4 text-white">Get In Touch</h2>
                <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">
                    Ready to discuss HR opportunities, collaboration, or just want to connect? I'd love to hear from you.
                    Let's explore how we can work together to drive organizational excellence.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8 text-primary-300">Contact Information</h3>
                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-xl border border-primary-700 hover:border-primary-500 transition-all duration-300">
                                    <div className="flex items-start">
                                        <div className="bg-primary-500 bg-opacity-20 p-3 rounded-lg mr-4">
                                            <i className={`${info.icon} text-primary-400 text-xl`}></i>
                                        </div>
                                        <div>
                                            <h4 className="text-white font-semibold text-lg mb-1">{info.title}</h4>
                                            <p className="text-primary-300 font-medium mb-1">{info.details}</p>
                                            <p className="text-gray-400 text-sm">{info.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Professional Summary */}
                        <div className="mt-8 bg-gradient-to-r from-primary-900 to-secondary-900 p-6 rounded-xl border border-primary-600">
                            <h4 className="text-xl font-semibold text-primary-200 mb-4">Why Work With Me?</h4>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-start">
                                    <i className="fas fa-star text-primary-400 mr-3 mt-1"></i>
                                    <span className="text-sm">Academic excellence with practical HR experience</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-star text-primary-400 mr-3 mt-1"></i>
                                    <span className="text-sm">Bilingual professional (English & Indonesian)</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-star text-primary-400 mr-3 mt-1"></i>
                                    <span className="text-sm">Strong technical and analytical skills</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-star text-primary-400 mr-3 mt-1"></i>
                                    <span className="text-sm">Passionate about organizational development</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8 text-primary-300">Send me a message</h3>
                        <form onSubmit={handleSubmit} className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 rounded-xl border border-primary-700">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-primary-200 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors duration-300"
                                        placeholder="Your Name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-primary-200 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors duration-300"
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label htmlFor="subject" className="block text-sm font-medium text-primary-200 mb-2">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors duration-300"
                                    placeholder="What would you like to discuss?"
                                    required
                                />
                            </div>
                            <div className="mb-6">
                                <label htmlFor="message" className="block text-sm font-medium text-primary-200 mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows="6"
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors duration-300 resize-vertical"
                                    placeholder="Tell me about your project, opportunity, or just say hello..."
                                    required
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-800"
                            >
                                <i className="fas fa-paper-plane mr-2"></i>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="mt-16 text-center bg-gradient-to-r from-primary-900 to-secondary-900 rounded-2xl p-8 border border-primary-600">
                    <h3 className="text-2xl font-bold text-primary-200 mb-4">Ready to Make an Impact?</h3>
                    <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                        Whether you're looking for a dedicated HR professional, need consultation on organizational development, 
                        or want to explore collaboration opportunities, I'm here to help drive your organization's success.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a 
                            href="mailto:valentino.wiyoto@email.com" 
                            className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center justify-center"
                        >
                            <i className="fas fa-envelope mr-2"></i>
                            Email Me Directly
                        </a>
                        <a 
                            href="#" 
                            className="border-2 border-primary-500 text-primary-300 hover:bg-primary-500 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center justify-center"
                        >
                            <i className="fab fa-linkedin mr-2"></i>
                            Connect on LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;