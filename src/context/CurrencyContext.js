"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const currencies = [
    { code: 'USD', symbol: 'USD', flag: '🇺🇸', rate: 1 },
    { code: 'AFG', symbol: 'AFG', flag: '🇦🇫', rate: 70 },
    { code: 'EUR', symbol: 'EURO', flag: '🇪🇺', rate: 0.92 }
];

const CurrencyContext = createContext();

export function CurrencyProvider({ children }) {
    const [currency, setCurrency] = useState('USD');

    useEffect(() => {
        const saved = localStorage.getItem('currency');
        if (saved && currencies.find(c => c.code === saved)) {
            setCurrency(saved);
        }
    }, []);

    const changeCurrency = (code) => {
        setCurrency(code);
        localStorage.setItem('currency', code);
        // Still dispatch event for legacy compatibility if needed
        window.dispatchEvent(new CustomEvent('currencyChange', { detail: code }));
    };

    const currentCurrency = currencies.find(c => c.code === currency) || currencies[0];

    const formatPrice = (basePrice) => {
        const converted = basePrice * currentCurrency.rate;
        const isWholeNumber = converted % 1 === 0;

        const formattedValue = isWholeNumber
            ? Math.round(converted).toString()
            : converted.toFixed(2);

        return `${formattedValue} ${currentCurrency.symbol}`;
    };

    const convertPrice = (basePrice) => {
        return basePrice * currentCurrency.rate;
    };

    return (
        <CurrencyContext.Provider value={{
            currency,
            setCurrency: changeCurrency,
            currentCurrency,
            currencies,
            formatPrice,
            convertPrice
        }}>
            {children}
        </CurrencyContext.Provider>
    );
}

export const useCurrency = () => useContext(CurrencyContext);
