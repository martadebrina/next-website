
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Schedule from './components/Schedule';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

const App: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-yellow-200 selection:text-blue-900">
            <Navbar isScrolled={isScrolled} />

            <main className="flex-grow">
                <section id="home">
                    <Hero />
                </section>

                <section id="about" className="py-24 bg-white">
                    <Mission />
                </section>

                <section id="schedule" className="py-24 bg-blue-50/50">
                    <Schedule />
                </section>

                <section id="community" className="py-24 bg-white">
                    <Gallery />
                </section>

                <section id="contact" className="py-24 bg-blue-900 text-white">
                    <Contact />
                </section>
            </main>

            <footer className="bg-blue-950 text-slate-400 py-10 border-t border-blue-800/30 text-center">
                <div className="container mx-auto px-4">
                    <p className="font-semibold text-white mb-2">NEXT @ UBC</p>
                    <p className="text-sm">© {new Date().getFullYear()} New Experience with Christ. All rights reserved.</p>
                    <p className="mt-2 text-xs uppercase tracking-widest opacity-60 italic">Indonesian Youth Christian Community at UBC</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
