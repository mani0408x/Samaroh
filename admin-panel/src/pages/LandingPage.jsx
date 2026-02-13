import React from 'react';
import { Link } from 'react-router-dom';
import { User, Briefcase, ShieldCheck, MapPin, Calendar, Heart } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">

            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 warli-pattern opacity-10"></div>
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-terracotta rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute top-40 -left-20 w-72 h-72 bg-gold rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>

            {/* Navbar */}
            <nav className="relative z-10 flex justify-between items-center p-6 md:px-12">
                <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-bold tracking-wider text-royal-maroon">समारोह</h1>
                    <span className="text-xs uppercase tracking-[0.2em] text-terracotta mt-2 hidden sm:block">Samaroh</span>
                </div>
                <div className="flex gap-6 items-center">
                    <Link to="/login" className="px-6 py-2 bg-royal-maroon text-white rounded-full text-sm font-bold hover:bg-red-900 transition shadow-md">
                        Login
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 mt-8 md:mt-16 mb-20">
                <div className="max-w-4xl mx-auto space-y-6">
                    <div className="inline-block px-4 py-1 rounded-full bg-orange-100 text-terracotta font-semibold text-sm border border-orange-200 shadow-sm mb-4">
                        ✨ India's First Date-First Booking Platform
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                        Secure Your <span className="text-terracotta">Celebration.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover verified banquet halls, check real-time availability including <span className="font-semibold text-royal-maroon">Extreme Lagan</span> dates, and book with trust.
                    </p>

                    {/* Role Cards Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto w-full">

                        {/* Customer Card */}
                        <RoleCard
                            to="/customer/login"
                            title="Plan a Wedding"
                            description="Find the perfect venue, check availability, and book slots instantly."
                            icon={<Heart size={32} className="text-white" />}
                            color="bg-gradient-to-br from-terracotta to-red-600"
                            cta="Start Planning"
                            features={['Discover Halls', 'Book Slots', 'Pay Token']}
                        />

                        {/* Agent Card */}
                        <RoleCard
                            to="/agent/login"
                            title="Manage Venue"
                            description="For Hall Owners: Manage bookings, set pricing, and track revenue."
                            icon={<Briefcase size={32} className="text-white" />}
                            color="bg-gradient-to-br from-royal-maroon to-purple-900"
                            cta="Agent Login"
                            features={['Manage Halls', 'Lagan Pricing', 'Track Bookings']}
                        />
                    </div>
                </div>
            </main>

            {/* What is Samaroh Section */}
            <section className="bg-white/60 backdrop-blur-sm py-16 px-4 border-t border-orange-100">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-12">Why Choose Samaroh?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Feature
                            icon={<MapPin className="text-terracotta" size={40} />}
                            title="Verified Venues"
                            desc="Every venue is physically verified to ensure what you see is what you get."
                        />
                        <Feature
                            icon={<Calendar className="text-terracotta" size={40} />}
                            title="Real-Time Availability"
                            desc="No more calling 10 agents. Check slot availability instantly online."
                        />
                        <Feature
                            icon={<ShieldCheck className="text-terracotta" size={40} />}
                            title="Secure Token"
                            desc="Your booking is secured with a token payment held in trust."
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-royal-maroon text-orange-100 py-8 text-center">
                <p>&copy; 2024 Samaroh Technologies. Made with ❤️ in India.</p>
            </footer>

        </div>
    );
};

const RoleCard = ({ to, title, description, icon, color, cta, features }) => (
    <Link to={to} className={`relative overflow-hidden rounded-2xl p-8 text-left text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 ${color} group`}>
        <div className="relative z-10 flex flex-col h-full justify-between gap-6">
            <div>
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-4 backdrop-blur-sm">
                    {icon}
                </div>
                <h3 className="text-2xl font-bold font-sans">{title}</h3>
                <p className="mt-2 text-white/90 text-sm leading-relaxed">{description}</p>
            </div>

            <ul className="space-y-2">
                {features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs font-medium text-white/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-300"></div> {f}
                    </li>
                ))}
            </ul>

            <button className="w-full py-3 bg-white text-gray-900 rounded-lg font-bold shadow-lg group-hover:bg-orange-50 transition-colors flex items-center justify-center gap-2">
                {cta} →
            </button>
        </div>

        {/* Decorative Circle */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
    </Link>
);

const Feature = ({ icon, title, desc }) => (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-orange-50 hover:border-orange-200 transition">
        <div className="flex justify-center mb-4">{icon}</div>
        <h4 className="text-xl font-bold text-gray-800 mb-2 font-sans">{title}</h4>
        <p className="text-gray-600 text-sm">{desc}</p>
    </div>
);

export default LandingPage;
