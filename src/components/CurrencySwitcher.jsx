"use client";

import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

export default function CurrencySwitcher() {
    const { currency, setCurrency, currentCurrency, currencies } = useCurrency();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleCurrencyChange = (newCurrency) => {
        setCurrency(newCurrency);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
                aria-label="Select currency"
            >
                <span className="text-lg">{currentCurrency.flag}</span>
                <span className="text-sm font-medium">{currentCurrency.code}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                    {currencies.map((curr) => (
                        <button
                            key={curr.code}
                            onClick={() => handleCurrencyChange(curr.code)}
                            className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${currency === curr.code ? 'bg-gray-100 font-medium' : ''
                                }`}
                        >
                            <span className="text-lg">{curr.flag}</span>
                            <span>{curr.code}</span>
                            <span className="ml-auto text-gray-400">{curr.symbol}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// Keep these for backward compatibility if needed, but they should use context values
export const getCurrencyRate = (code) => {
    // This is hardcoded but should ideally come from context or a shared file
    const currencies = [
        { code: 'USD', rate: 1 },
        { code: 'AFG', rate: 70 },
        { code: 'EUR', rate: 0.92 }
    ];
    const currency = currencies.find(c => c.code === code);
    return currency ? currency.rate : 1;
};

export const getCurrencySymbol = (code) => {
    const currencies = [
        { code: 'USD', symbol: 'USD' },
        { code: 'AFG', symbol: 'AFG' },
        { code: 'EUR', symbol: 'EURO' }
    ];
    const currency = currencies.find(c => c.code === code);
    return currency ? currency.symbol : 'USD';
};
