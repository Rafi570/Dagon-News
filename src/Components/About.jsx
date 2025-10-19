import React from 'react';

const About = () => {
    return (
        <div className="w-11/12 mx-auto py-10">
            <h1 className="text-4xl font-bold mb-6 text-center">About Our News Portal</h1>
            
            <p className="text-gray-700 mb-6 text-lg">
                Welcome to Dragon News, your number one source for all latest news and updates.
                We provide accurate and timely news covering local, national, and international events.
            </p>

            <p className="text-gray-700 mb-6 text-lg">
                Our mission is to deliver reliable news with a focus on truth, transparency, and
                credibility. We cover everything from politics, technology, sports, to entertainment.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
                <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition">
                    <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
                    <p>To become the most trusted news platform in Bangladesh and beyond.</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg shadow hover:shadow-md transition">
                    <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
                    <p>To deliver timely, unbiased, and factual news to our readers.</p>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg shadow hover:shadow-md transition">
                    <h2 className="text-xl font-semibold mb-2">Our Values</h2>
                    <p>Integrity, transparency, credibility, and accountability in every report.</p>
                </div>
            </div>
        </div>
    );
};

export default About;
