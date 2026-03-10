import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    type = 'button',
    disabled = false,
    ...props
}) => {
    const reduceMotion = useReducedMotion();

    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-sm focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-[#C9A24D] text-white hover:bg-[#a1813d]",
        secondary: "bg-[#0B1C2D] text-white hover:bg-[#162a3d]",
        outline: "border-2 border-[#C9A24D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-white",
        ghost: "text-[#0B1C2D] hover:bg-gray-100",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };

    const sizes = {
        sm: "text-xs px-3 py-1.5",
        md: "text-sm px-5 py-2.5",
        lg: "text-base px-8 py-3",
    };

    return (
        <motion.button
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            type={type}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
