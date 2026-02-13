import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Users, IndianRupee, TrendingUp, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        bookings: 12,
        revenue: 450000,
        enquiries: 34,
        upcomingEvents: 5
    });

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-red-900">Namaste, Agent! 🙏</h2>
                    <p className="text-gray-600 mt-1">Here is what's happening at your venue today.</p>
                </div>
                <div className="bg-orange-100 border border-orange-300 text-orange-800 px-4 py-2 rounded-lg flex items-center gap-2">
                    <AlertCircle size={18} />
                    <span className="font-semibold">Lagan Season Starts in 12 Days!</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Today's Bookings"
                    value={stats.bookings}
                    icon={<Calendar className="text-white" size={24} />}
                    gradient="from-orange-500 to-red-600"
                />
                <StatCard
                    title="Total Revenue"
                    value={`₹ ${(stats.revenue / 100000).toFixed(2)} Lakh`}
                    icon={<IndianRupee className="text-white" size={24} />}
                    gradient="from-green-600 to-emerald-800"
                />
                <StatCard
                    title="New Enquiries"
                    value={stats.enquiries}
                    icon={<Users className="text-white" size={24} />}
                    gradient="from-blue-600 to-indigo-800"
                />
                <StatCard
                    title="Upcoming Weddings"
                    value={stats.upcomingEvents}
                    icon={<TrendingUp className="text-white" size={24} />}
                    gradient="from-purple-600 to-pink-800"
                />
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Bookings List */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-orange-100 overflow-hidden">
                    <div className="p-5 border-b border-orange-100 flex justify-between items-center bg-orange-50">
                        <h3 className="font-bold text-lg text-red-900">Recent Bookings (हालिया बुकिंग)</h3>
                        <button className="text-sm text-red-600 hover:text-red-800 font-semibold">View All</button>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-4 flex items-center justify-between hover:bg-orange-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold">
                                        RK
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800">Rahul Kumar's Wedding</p>
                                        <p className="text-xs text-gray-500">24th Nov 2024 • Morning Slot</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                                    Confirmed
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Notifications */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-5">
                        <h3 className="font-bold text-lg text-red-900 mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="p-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition text-sm font-semibold flex flex-col items-center gap-2">
                                <Calendar size={20} />
                                Add Booking
                            </button>
                            <button className="p-3 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition text-sm font-semibold flex flex-col items-center gap-2">
                                <Users size={20} />
                                View Enquiries
                            </button>
                        </div>
                    </div>

                    <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-5">
                        <h3 className="font-bold text-lg text-yellow-800 mb-2">Did You Know?</h3>
                        <p className="text-sm text-yellow-900">
                            Updating your "Extreme Lagan" prices 2 months in advance increases revenue by 15%.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, gradient }) => (
    <div className={`rounded-xl shadow-lg p-6 bg-gradient-to-br ${gradient} text-white transform hover:scale-105 transition-transform duration-200`}>
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium opacity-90 mb-1">{title}</p>
                <h3 className="text-3xl font-bold">{value}</h3>
            </div>
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {icon}
            </div>
        </div>
    </div>
);

export default Dashboard;
