import React, { useState, useEffect } from 'react';
import { Plus, MapPin, IndianRupee, Users } from 'lucide-react';
import axios from 'axios';

const Venues = () => {
    const [isAddMode, setIsAddMode] = useState(false);
    const [venues, setVenues] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Venues from Backend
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

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-red-900">My Venues (मेरे बैंक्वेट)</h2>
                <button
                    onClick={() => setIsAddMode(!isAddMode)}
                    className="bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-800 transition shadow-md font-semibold"
                >
                    <Plus size={20} />
                    {isAddMode ? 'Cancel' : 'Add New Venue'}
                </button>
            </div>

            {isAddMode ? (
                <AddVenueForm onSuccess={() => { setIsAddMode(false); fetchVenues(); }} />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loading ? <p className="text-gray-500">Loading venues from database...</p> : venues.map((venue) => (
                        <VenueCard
                            key={venue._id}
                            name={venue.name}
                            location={venue.address}
                            capacity={venue.capacity}
                            price={venue.pricing?.normalDayPrice || 0}
                            image={venue.images?.[0] || "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop"}
                        />
                    ))}
                    {!loading && venues.length === 0 && (
                        <div className="col-span-3 text-center py-10 text-gray-500">
                            No venues found. Add your first venue!
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const VenueCard = ({ name, location, capacity, price, image }) => (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
        <div className="relative h-48 overflow-hidden">
            <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                Verified
            </div>
        </div>
        <div className="p-5 space-y-3">
            <div>
                <h3 className="text-xl font-bold text-gray-900">{name}</h3>
                <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                    <MapPin size={14} /> {location}
                </p>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-dashed border-gray-200">
                <div className="flex items-center gap-1 text-gray-700">
                    <Users size={16} className="text-orange-500" />
                    <span className="text-sm font-semibold">{capacity} Guests</span>
                </div>
                <div className="font-bold text-red-700 text-lg flex items-center">
                    <IndianRupee size={16} /> {price.toLocaleString()}
                </div>
            </div>
        </div>
    </div>
);

const AddVenueForm = ({ onSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        capacity: '',
        address: '',
        normalDayPrice: '',
        weekendPrice: '',
        extremeLaganPrice: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/venues', {
                name: formData.name,
                capacity: Number(formData.capacity),
                address: formData.address,
                pricing: {
                    normalDayPrice: Number(formData.normalDayPrice),
                    weekendPrice: Number(formData.weekendPrice),
                    extremeLaganPrice: Number(formData.extremeLaganPrice)
                }
            });
            alert('Venue Added Successfully! 🎉');
            onSuccess();
        } catch (err) {
            alert('Error adding venue: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border-t-4 border-red-700 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Venue Details</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Venue Name</label>
                    <input name="name" onChange={handleChange} required type="text" className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 outline-none" placeholder="e.g. Royal Palace" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Capacity</label>
                    <input name="capacity" onChange={handleChange} required type="number" className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 outline-none" placeholder="e.g. 500" />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Address</label>
                    <textarea name="address" onChange={handleChange} required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 outline-none" rows="3" placeholder="Full address..." />
                </div>

                <div className="col-span-1 md:col-span-2 mt-4">
                    <h4 className="font-bold text-lg text-gray-800 mb-4 border-b pb-2">Pricing Configuration (किराया)</h4>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Normal Day Price</label>
                    <div className="relative">
                        <span className="absolute left-3 top-2 text-gray-500">₹</span>
                        <input name="normalDayPrice" onChange={handleChange} required type="number" className="w-full pl-8 p-2 border border-gray-300 rounded outline-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Weekend Price</label>
                    <div className="relative">
                        <span className="absolute left-3 top-2 text-gray-500">₹</span>
                        <input name="weekendPrice" onChange={handleChange} required type="number" className="w-full pl-8 p-2 border border-gray-300 rounded outline-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-red-800">Extreme Lagan Price 🔥</label>
                    <div className="relative">
                        <span className="absolute left-3 top-2 text-red-500">₹</span>
                        <input name="extremeLaganPrice" onChange={handleChange} required type="number" className="w-full pl-8 p-2 border border-red-300 bg-red-50 rounded outline-none text-red-900 font-bold" />
                    </div>
                </div>

                <div className="col-span-1 md:col-span-2 mt-6 flex justify-end gap-3">
                    <button type="button" onClick={onSuccess} className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">Cancel</button>
                    <button type="submit" className="px-6 py-2 bg-red-700 text-white rounded hover:bg-red-800 font-bold shadow-lg">Save Venue</button>
                </div>
            </form>
        </div>
    );
};

export default Venues;
