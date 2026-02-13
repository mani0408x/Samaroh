import React from 'react';
import { Users, Building, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';

const AdminDashboard = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-3xl font-bold text-royal-maroon">Admin Overview</h2>
                <p className="text-gray-600">Monitor platform activity, approve agents, and resolve disputes.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Agents" value="15" icon={<Users className="text-blue-600" size={24} />} color="bg-blue-50 border-blue-200" />
                <StatCard title="Active Venues" value="42" icon={<Building className="text-terracotta" size={24} />} color="bg-orange-50 border-orange-200" />
                <StatCard title="Pending Approvals" value="3" icon={<ShieldAlert className="text-red-600" size={24} />} color="bg-red-50 border-red-200" />
            </div>

            {/* Pending Approvals Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-800">Pending Agent Approvals (3)</h3>
                    <button className="text-sm text-terracotta font-semibold hover:underline">View All</button>
                </div>

                <div className="divide-y divide-gray-100">
                    <ApprovalRow name="Rajesh Verma" venue="Grand Plaza Hall" location="Kanpur" date="12 Feb 2024" />
                    <ApprovalRow name="Amit Singh" venue="Royal Gardens" location="Lucknow" date="11 Feb 2024" />
                    <ApprovalRow name="Suresh Gupta" venue="Gupta Banquet" location="Varanasi" date="10 Feb 2024" />
                </div>
            </div>

            {/* Recent Disputes */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Platform Alerts</h3>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3 text-sm text-yellow-800">
                    <ShieldAlert size={20} />
                    <p><strong>System Alert:</strong> High booking traffic detected on 'Extreme Lagan' dates (Nov 24-28). Ensure Redis locks are active.</p>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, color }) => (
    <div className={`p-6 rounded-xl border ${color} flex items-center justify-between`}>
        <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="p-3 bg-white rounded-full shadow-sm">{icon}</div>
    </div>
);

const ApprovalRow = ({ name, venue, location, date }) => (
    <div className="p-5 flex items-center justify-between hover:bg-gray-50 transition">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                {name[0]}
            </div>
            <div>
                <p className="font-semibold text-gray-900">{name}</p>
                <p className="text-sm text-gray-500">{venue} • {location}</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400 font-medium">{date}</span>
            <div className="flex gap-2">
                <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition" title="Approve">
                    <CheckCircle size={20} />
                </button>
                <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition" title="Reject">
                    <XCircle size={20} />
                </button>
            </div>
        </div>
    </div>
);

export default AdminDashboard;
