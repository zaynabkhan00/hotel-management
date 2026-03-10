import React, { useState } from 'react';
import { Minus, Plus, Users } from 'lucide-react';

const GuestCounter = ({ label = "Guests", initialValue = 1, min = 1, max = 10, onChange }) => {
    const [count, setCount] = useState(initialValue);

    const handleIncrement = (e) => {
        e.preventDefault(); // Prevent form submission if inside form
        if (count < max) {
            const newValue = count + 1;
            setCount(newValue);
            if (onChange) onChange(newValue);
        }
    };

    const handleDecrement = (e) => {
        e.preventDefault();
        if (count > min) {
            const newValue = count - 1;
            setCount(newValue);
            if (onChange) onChange(newValue);
        }
    };

    return (
        <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-2 min-w-[140px]">
            <span className="text-sm font-medium text-gray-600 flex items-center gap-2 pl-2">
                <Users className="w-4 h-4 text-[#C9A24D]" />
                {label}
            </span>
            <div className="flex items-center gap-3">
                <button
                    onClick={handleDecrement}
                    disabled={count <= min}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${count <= min ? 'text-gray-300 cursor-not-allowed' : 'text-[#0B1C2D] hover:bg-gray-100'}`}
                >
                    <Minus className="w-4 h-4" />
                </button>
                <span className="text-base font-bold text-[#0B1C2D] w-4 text-center">{count}</span>
                <button
                    onClick={handleIncrement}
                    disabled={count >= max}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${count >= max ? 'text-gray-300 cursor-not-allowed' : 'text-[#0B1C2D] hover:bg-gray-100'}`}
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default GuestCounter;
