import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { User, Shield, Phone, Mail, ArrowRight, Lock, Briefcase } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Determine Role from URL (default to agent)
    const currentRole = location.pathname.includes('admin') ? 'admin'
        : location.pathname.includes('customer') ? 'customer'
            : 'agent';

    const [step, setStep] = useState(1); // 1: Input, 2: OTP/Password
    const [identifier, setIdentifier] = useState(''); // Phone or Email
    const [authCode, setAuthCode] = useState(''); // OTP or Password

    const getRoleConfig = (role) => {
        switch (role) {
            case 'admin': return {
                title: 'Admin Access',
                color: 'bg-royal-maroon',
                icon: <Shield size={24} />,
                inputType: 'email',
                inputLabel: 'Official Email ID',
                authLabel: 'Password'
            };
            case 'customer': return {
                title: 'Plan Your Event',
                color: 'bg-terracotta',
                icon: <User size={24} />,
                inputType: 'tel',
                inputLabel: 'Mobile Number',
                authLabel: 'OTP'
            };
            default: return {
                title: 'Agent Login',
                color: 'bg-orange-600',
                icon: <Briefcase size={24} />,
                inputType: 'tel',
                inputLabel: 'Registered Mobile',
                authLabel: 'OTP'
            };
        }
    };

    const config = getRoleConfig(currentRole);

    const handleRoleSwitch = (newRole) => {
        setStep(1);
        setIdentifier('');
        setAuthCode('');
        navigate(`/${newRole}/login`);
    };

    const handleSendOtp = (e) => {
        e.preventDefault();
        // Simulate OTP Send
        if (identifier) setStep(2);
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock Login Logic
        if (authCode) {
            // Redirect based on role
            if (currentRole === 'agent') navigate('/agent/dashboard');
            if (currentRole === 'customer') navigate('/customer/dashboard');
            if (currentRole === 'admin') navigate('/admin/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-beige flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 warli-pattern opacity-10 pointer-events-none"></div>

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden z-10">

                {/* Role Tabs */}
                <div className="flex border-b border-gray-100">
                    <RoleTab
                        label="Customer"
                        active={currentRole === 'customer'}
                        onClick={() => handleRoleSwitch('customer')}
                        icon={<User size={16} />}
                        activeColor="text-terracotta border-terracotta"
                    />
                    <RoleTab
                        label="Agent"
                        active={currentRole === 'agent'}
                        onClick={() => handleRoleSwitch('agent')}
                        icon={<Briefcase size={16} />}
                        activeColor="text-orange-600 border-orange-600"
                    />
                    <RoleTab
                        label="Admin"
                        active={currentRole === 'admin'}
                        onClick={() => handleRoleSwitch('admin')}
                        icon={<Shield size={16} />}
                        activeColor="text-royal-maroon border-royal-maroon"
                    />
                </div>

                {/* Header */}
                <div className={`${config.color} p-8 text-center text-white relative transition-colors duration-300`}>
                    <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                        {config.icon}
                    </div>
                    <h2 className="text-2xl font-bold font-serif">{config.title}</h2>
                    <p className="text-white/80 text-sm mt-1">
                        {currentRole === 'admin' ? 'Secure Restricted Area' : 'Welcome back to Samaroh'}
                    </p>

                    {/* Back to Home */}
                    <Link to="/" className="absolute top-4 left-4 text-white/70 hover:text-white text-xs font-semibold flex items-center gap-1">
                        ← Home
                    </Link>
                </div>

                {/* Form */}
                <div className="p-8">
                    {step === 1 ? (
                        <form onSubmit={handleSendOtp} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">{config.inputLabel}</label>
                                <div className="relative">
                                    <div className="absolute left-3 top-3 text-gray-400">
                                        {config.inputType === 'email' ? <Mail size={20} /> : <Phone size={20} />}
                                    </div>
                                    <input
                                        type={config.inputType}
                                        required
                                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition"
                                        placeholder={config.inputType === 'email' ? 'admin@samaroh.com' : '9876543210'}
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button type="submit" className={`w-full py-3 ${config.color} text-white font-bold rounded-lg shadow-md hover:opacity-90 transition flex items-center justify-center gap-2`}>
                                Continue <ArrowRight size={18} />
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="text-center mb-6">
                                <p className="text-sm text-gray-500">We sent a verification code to</p>
                                <p className="font-bold text-gray-800">{identifier} <button type="button" onClick={() => setStep(1)} className="text-orange-600 text-xs ml-2">(Change)</button></p>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">{config.authLabel}</label>
                                <div className="relative">
                                    <div className="absolute left-3 top-3 text-gray-400">
                                        <Lock size={20} />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition"
                                        placeholder={currentRole === 'admin' ? 'Enter Password' : 'Enter 4-digit OTP'}
                                        value={authCode}
                                        onChange={(e) => setAuthCode(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button type="submit" className={`w-full py-3 ${config.color} text-white font-bold rounded-lg shadow-md hover:opacity-90 transition`}>
                                Secure Login
                            </button>
                        </form>
                    )}
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
                    <p className="text-xs text-gray-400">
                        By logging in, you agree to Samaroh's Terms & Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    );
};

const RoleTab = ({ label, active, onClick, icon, activeColor }) => (
    <button
        onClick={onClick}
        className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-all ${active ? activeColor : 'text-gray-400 border-transparent hover:text-gray-600'}`}
    >
        {icon}
        {label}
    </button>
);

export default Login;
