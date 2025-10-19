import React from 'react';

const Car = () => {
    return (
        <div className="w-11/12 mx-auto py-10">
            <h1 className="text-4xl font-bold mb-6 text-center">Careers at Dragon News</h1>

            <p className="text-gray-700 mb-8 text-center text-lg">
                Join our dynamic team and help us deliver credible news to millions of readers.
                We are looking for talented individuals passionate about journalism and media.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="border rounded-lg p-6 hover:shadow-md transition">
                    <h2 className="text-2xl font-semibold mb-2">Reporter / Journalist</h2>
                    <p className="text-gray-600 mb-2">Location: Barishal / Remote</p>
                    <p className="text-gray-600 mb-4">
                        Cover local and international news, conduct interviews, and write compelling articles.
                    </p>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Apply Now
                    </button>
                </div>

                <div className="border rounded-lg p-6 hover:shadow-md transition">
                    <h2 className="text-2xl font-semibold mb-2">Editor</h2>
                    <p className="text-gray-600 mb-2">Location: Barishal / Remote</p>
                    <p className="text-gray-600 mb-4">
                        Review articles, ensure quality and accuracy, and oversee content publication.
                    </p>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Apply Now
                    </button>
                </div>

                <div className="border rounded-lg p-6 hover:shadow-md transition">
                    <h2 className="text-2xl font-semibold mb-2">Digital Content Manager</h2>
                    <p className="text-gray-600 mb-2">Location: Barishal / Remote</p>
                    <p className="text-gray-600 mb-4">
                        Manage website content, SEO optimization, and social media channels.
                    </p>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Car;
