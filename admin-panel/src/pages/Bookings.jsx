import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock, XCircle, Search } from 'lucide-react';

const Bookings = () => {
    // Mock Data for now - will connect to API later
    const [bookings, setBookings] = useState([
        { id: 'BK-001', customer: 'Rahul Sharma', venue: 'Royal Palace Hall A', date: '2024-11-24', status: 'Confirmed', amount: 25000 },
        { id: 'BK-002', customer: 'Priya Patel', venue: 'Grand Gardens', date: '2024-12-10', status: 'Pending', amount: 15000 },
        { id: 'BK-003', customer: 'Amit Singh', venue: 'Royal Palace Hall B', date: '2024-11-28', status: 'Cancelled', amount: 0 },
    ]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-green-100 text-green-700';
            case 'Pending': return 'bg-yellow-100 text-yellow-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-royal-maroon font-serif">My Bookings</h2>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search booking..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracotta outline-none"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-orange-50 text-gray-700 uppercase text-xs font-bold">
                        <tr>
                            <th className="p-4">Booking ID</th>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Venue</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {bookings.map((booking) => (
                            <tr key={booking.id} className="hover:bg-gray-50 transition">
                                <td className="p-4 font-semibold text-gray-700">{booking.id}</td>
                                <td className="p-4">
                                    <div className="font-medium text-gray-900">{booking.customer}</div>
                                </td>
                                <td className="p-4 text-gray-600">{booking.venue}</td>
                                <td className="p-4 flex items-center gap-2 text-gray-600">
                                    <Calendar size={16} /> {booking.date}
                                </td>
                                <td className="p-4 font-bold text-gray-800">₹{booking.amount.toLocaleString()}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(booking.status)}`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold">View Details</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {bookings.length === 0 && (
                    <div className="p-8 text-center text-gray-500">No bookings found.</div>
                )}
            </div>
        </div>
    );
};

export default Bookings;
