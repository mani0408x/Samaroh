import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Calendar, Star, Filter } from 'lucide-react';

const CustomerDashboard = () => {
    const [venues, setVenues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchVenues();
    }, []);

    const fetchVenues = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/venues');
            setVenues(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching venues:", err);
            setLoading(false);
        }
    };

    const filteredVenues = venues.filter(v =>
        v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Hero Search Section */}
            <div className="bg-gradient-to-r from-terracotta to-red-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <h1 className="text-3xl font-bold font-serif mb-2">Find Your Perfect Venue</h1>
                    <p className="text-orange-100 mb-6">Discover trusted banquet halls, check availability, and book instantly.</p>

                    <div className="bg-white p-2 rounded-xl shadow-md flex items-center gap-2">
                        <MapPin className="text-gray-400 ml-2" size={20} />
                        <input
                            type="text"
                            placeholder="Search by location or venue name..."
                            className="flex-1 p-2 outline-none text-gray-800 placeholder-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="bg-royal-maroon text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-900 transition flex items-center gap-2">
                            <Search size={18} /> Search
                        </button>
                    </div>
                </div>

                {/* Decorative Circle */}
                <div className="absolute -right-20 -bottom-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            {/* Filters & Results */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Recommended Venues ({filteredVenues.length})</h2>
                <button className="flex items-center gap-2 text-gray-600 hover:text-terracotta transition border border-gray-200 px-4 py-2 rounded-lg bg-white shadow-sm">
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* Venues Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [1, 2, 3].map(i => <div key={i} className="h-80 bg-gray-200 rounded-xl animate-pulse"></div>)
                ) : filteredVenues.map((venue) => (
                    <VenueCard key={venue._id} venue={venue} />
                ))}
                {!loading && filteredVenues.length === 0 && (
                    <div className="col-span-3 text-center py-20 text-gray-500">
                        <p className="text-xl font-semibold">No venues found matching "{searchTerm}"</p>
                        <p>Try searching for a different location.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const VenueCard = ({ venue }) => (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
        <div className="relative h-56 overflow-hidden">
            <img
                src={venue.images?.[0] || "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop"}
                alt={venue.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-orange-600 shadow-sm">
                <Star size={12} fill="currentColor" /> 4.8
            </div>
            {venue.verified && (
                <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                    Verified
                </div>
            )}
        </div>

        <div className="p-5">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900 leading-tight">{venue.name}</h3>
            </div>
            <p className="text-gray-500 text-sm flex items-center gap-1 mb-4">
                <MapPin size={14} className="text-terracotta" /> {venue.address}
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm bg-orange-50 p-3 rounded-lg border border-orange-100">
                <div>
                    <span className="block text-gray-500 text-xs">Capacity</span>
                    <span className="font-semibold text-gray-800">{venue.capacity} Guests</span>
                </div>
                <div className="text-right">
                    <span className="block text-gray-500 text-xs">Price / Day</span>
                    <span className="font-bold text-royal-maroon">₹ {venue.pricing?.normalDayPrice?.toLocaleString() || 'N/A'}</span>
                </div>
            </div>

            <button className="w-full mt-4 bg-white border-2 border-terracotta text-terracotta font-bold py-2.5 rounded-lg hover:bg-terracotta hover:text-white transition-colors flex items-center justify-center gap-2">
                <Calendar size={18} /> Check Availability
            </button>
        </div>
    </div>
);

export default CustomerDashboard;
