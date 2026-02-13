import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, Settings, Menu, X, Hotel, Users, LogOut, ShieldCheck } from 'lucide-react';

// Pages
import Dashboard from './pages/Dashboard';
import Venues from './pages/Venues';
import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Bookings from './pages/Bookings';

// --- Components ---

// Sidebar Component (Agent/Admin/Customer)
const Sidebar = ({ isOpen, toggleSidebar, role = 'agent' }) => {
    const location = useLocation();
    const theme = role === 'admin' ? 'bg-royal-maroon' : role === 'customer' ? 'bg-terracotta' : 'bg-terracotta-dark';

    return (
        <div className={`fixed inset-y-0 left-0 z-50 w-64 ${theme} text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 shadow-2xl flex flex-col`}>
            <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div>
                    <h1 className="text-2xl font-bold font-serif text-gold">SAMAROH</h1>
                    <p className="text-xs text-white/70 tracking-wider uppercase">{role} PORTAL</p>
                </div>
                <button onClick={toggleSidebar} className="md:hidden text-white hover:text-gold">
                    <X size={24} />
                </button>
            </div>

            <nav className="p-4 space-y-2 flex-1 mt-4">
                {role === 'agent' && (
                    <>
                        <NavItem to="/agent/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" active={location.pathname.includes('dashboard')} />
                        <NavItem to="/agent/venues" icon={<Hotel size={20} />} label="My Venues" active={location.pathname.includes('venues')} />
                        <NavItem to="/agent/bookings" icon={<Calendar size={20} />} label="Bookings" active={location.pathname.includes('bookings')} />
                    </>
                )}
                {role === 'admin' && (
                    <>
                        <NavItem to="/admin/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" active={location.pathname.includes('dashboard')} />
                        <NavItem to="/admin/approvals" icon={<ShieldCheck size={20} />} label="Approvals" active={location.pathname.includes('approvals')} />
                    </>
                )}
                {role === 'customer' && (
                    <>
                        <NavItem to="/customer/dashboard" icon={<LayoutDashboard size={20} />} label="Find Venues" active={location.pathname.includes('dashboard')} />
                        <NavItem to="/customer/bookings" icon={<Calendar size={20} />} label="My Bookings" active={location.pathname.includes('bookings')} />
                    </>
                )}
            </nav>

            <div className="p-4 border-t border-white/10 bg-black/20">
                <Link to="/" className="flex items-center gap-3 text-red-100 hover:text-white transition">
                    <LogOut size={18} />
                    <span className="text-sm font-semibold">Logout</span>
                </Link>
            </div>
        </div>
    );
};

const NavItem = ({ to, icon, label, active }) => (
    <Link to={to} className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${active ? 'bg-white/20 text-white font-bold shadow-md' : 'hover:bg-white/10 text-white/80'}`}>
        {icon}
        <span>{label}</span>
    </Link>
);

// Layout Wrapper
const DashboardLayout = ({ role }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <div className="flex h-screen bg-beige font-sans">
            <Sidebar role={role} isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm p-4 flex items-center justify-between md:hidden z-10">
                    <h1 className="text-xl font-bold text-royal-maroon font-serif">SAMAROH</h1>
                    <button onClick={() => setSidebarOpen(true)}>
                        <Menu size={24} className="text-royal-maroon" />
                    </button>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8 relative">
                    <div className="absolute inset-0 warli-pattern opacity-5 pointer-events-none"></div>
                    <div className="relative z-10">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/agent/login" element={<Login />} />
                <Route path="/customer/login" element={<Login />} />
                <Route path="/admin/login" element={<Login />} />

                {/* Protected Agent Routes */}
                <Route path="/agent" element={<DashboardLayout role="agent" />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="venues" element={<Venues />} />
                    <Route path="bookings" element={<Bookings />} />
                    <Route index element={<Navigate to="dashboard" />} />
                </Route>

                {/* Protected Customer Routes */}
                <Route path="/customer" element={<DashboardLayout role="customer" />}>
                    <Route path="dashboard" element={<CustomerDashboard />} />
                    <Route path="bookings" element={<div className="p-10">My Bookings (Coming Soon)</div>} />
                </Route>

                {/* Protected Admin Routes */}
                <Route path="/admin" element={<DashboardLayout role="admin" />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="approvals" element={<div className="p-10">Approvals Page (Admin Dashboard handles this)</div>} />
                </Route>

                {/* Catch All */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;
