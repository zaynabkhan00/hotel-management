import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Card = ({ children, className = '', hover = false, ...props }) => {
    const reduceMotion = useReducedMotion();
    const hoverAnim = hover && !reduceMotion ? { whileHover: { y: -5, boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.1)" } } : {};

    return (
        <motion.div
            {...hoverAnim}
            className={`bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export const CardHeader = ({ children, className = '' }) => (
    <div className={`px-6 py-4 border-b border-gray-50 ${className}`}>
        {children}
    </div>
);

export const CardBody = ({ children, className = '' }) => (
    <div className={`p-6 ${className}`}>
        {children}
    </div>
);

export const CardFooter = ({ children, className = '' }) => (
    <div className={`px-6 py-4 bg-gray-50 border-t border-gray-100 ${className}`}>
        {children}
    </div>
);

export default Card;
