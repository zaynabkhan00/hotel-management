import React from 'react';
import { Calendar } from 'lucide-react';

const DatePicker = ({ label, value, onChange, min }) => {
    return (
        <div className="w-full">
            {label && <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{label}</label>}
            <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A24D]" />
                <input
                    type="date"
                    value={value}
                    min={min}
                    onChange={onChange}
                    className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-gray-700 outline-none focus:border-[#C9A24D] focus:ring-1 focus:ring-[#C9A24D] font-sans transition-all bg-white hover:border-gray-300"
                />
            </div>
        </div>
    );
};

export default DatePicker;
