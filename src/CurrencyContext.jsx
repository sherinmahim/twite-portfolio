
/* src/CurrencyContext.jsx */
/* Starts in INR immediately, then auto-switches after location detection */

import React, { createContext, useContext, useState, useEffect } from "react";

const CurrencyContext = createContext();

export const useCurrency = () => {
    const context = useContext(CurrencyContext);

    if (!context) {
        throw new Error("useCurrency must be used within a CurrencyProvider");
    }

    return context;
};

export const CurrencyProvider = ({ children }) => {
    /* INITIAL LOAD = INR */
    const [currency, setCurrency] = useState("INR");

    /* INR default so no blank pricing */
    const [rates, setRates] = useState({
        INR: 1,
        USD: 0.012,
        EUR: 0.011,
        GBP: 0.0095,
        AED: 0.044,
    });

    const [isLoading, setIsLoading] = useState(true);

    const supportedCurrencies = ["INR", "USD", "EUR", "GBP", "AED"];

    useEffect(() => {
        const initCurrencySystem = async () => {
            try {
                /* STEP 1: Load live rates first (pricing works immediately in INR anyway) */
                try {
                    const res = await fetch(
                        "https://api.exchangerate-api.com/v4/latest/INR"
                    );

                    if (!res.ok) {
                        throw new Error("Primary exchange failed");
                    }

                    const ratesData = await res.json();

                    if (ratesData?.rates) {
                        setRates({
                            ...ratesData.rates,
                            INR: 1,
                        });
                    }
                } catch {
                    try {
                        const fallback = await fetch(
                            "https://api.frankfurter.app/latest?from=INR"
                        );

                        if (!fallback.ok) {
                            throw new Error("Fallback failed");
                        }

                        const fallbackData = await fallback.json();

                        if (fallbackData?.rates) {
                            setRates({
                                ...fallbackData.rates,
                                INR: 1,
                            });
                        }
                    } catch {
                        console.error("Using static INR fallback rates");
                    }
                }

                /* STEP 2: Respect saved manual currency if user selected before */
                const savedCurrency = localStorage.getItem("selectedCurrency");

                if (
                    savedCurrency &&
                    supportedCurrencies.includes(savedCurrency)
                ) {
                    setCurrency(savedCurrency);
                    return;
                }

                /* STEP 3: Delay auto-location slightly so INR shows first */
                setTimeout(async () => {
                    try {
                        const geoRes = await fetch("https://ipwho.is/");

                        if (!geoRes.ok) {
                            throw new Error("Geo API failed");
                        }

                        const geoData = await geoRes.json();

                        if (
                            geoData?.currency_code &&
                            supportedCurrencies.includes(
                                geoData.currency_code
                            )
                        ) {
                            setCurrency(geoData.currency_code);
                        } else {
                            /* Browser locale fallback */
                            const lang = navigator.language;

                            if (lang.includes("en-US")) {
                                setCurrency("USD");
                            } else if (lang.includes("en-GB")) {
                                setCurrency("GBP");
                            } else if (
                                lang.includes("de") ||
                                lang.includes("fr") ||
                                lang.includes("es") ||
                                lang.includes("it")
                            ) {
                                setCurrency("EUR");
                            } else if (
                                lang.includes("ar") ||
                                lang.includes("AE")
                            ) {
                                setCurrency("AED");
                            } else {
                                setCurrency("INR");
                            }
                        }
                    } catch (geoError) {
                        console.error(
                            "Auto-location failed, staying INR:",
                            geoError
                        );
                    }
                }, 1200); /* Shows INR first, then switches */
            } catch (error) {
                console.error("Currency system failed:", error);
            } finally {
                setIsLoading(false);
            }
        };

        initCurrencySystem();
    }, []);

    /* Manual currency selector */
    const changeCurrency = (newCurrency) => {
        if (supportedCurrencies.includes(newCurrency)) {
            setCurrency(newCurrency);
            localStorage.setItem("selectedCurrency", newCurrency);
        }
    };

    /* CUSTOM INTERNATIONAL PRICING MAPPING (INR -> USD) */
    const CUSTOM_PRICING = {
        /* BRONZE */
        79: 54,
        45: 20,
        /* SILVER */
        129: 89,
        75: 35,
        /* GOLD */
        199: 104,
        95: 50,
        /* ADD-ONS (Premium Tiers) */
        15: 10,
        20: 15,
        0: 0
    };

    /* Locale map */
    const getLocale = (currencyCode) => {
        switch (currencyCode) {
            case "INR":
                return "en-IN";
            case "USD":
                return "en-US";
            case "EUR":
                return "de-DE";
            case "GBP":
                return "en-GB";
            case "AED":
                return "en-AE";
            default:
                return "en-IN";
        }
    };

    /* Price formatter */
    const formatPrice = (inrValue) => {
        if (inrValue === null || inrValue === undefined || inrValue === "") {
            return "";
        }

        const numericValue =
            typeof inrValue === "string"
                ? parseFloat(inrValue.replace(/[^\d.]/g, ""))
                : Number(inrValue);

        if (isNaN(numericValue)) {
            return inrValue;
        }

        /* 1. India (INR) Case: Keep original prices exactly as is */
        if (currency === "INR") {
            return new Intl.NumberFormat(getLocale("INR"), {
                style: "currency",
                currency: "INR",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
            }).format(numericValue);
        }

        /* 2. International Case: Use SAME fixed international numbers globally */
        /* Only change currency symbol based on country, NOT amount */
        let internationalValue = CUSTOM_PRICING[numericValue];

        /* Fallback for unmapped values (if any) */
        if (internationalValue === undefined) {
            // Default premium value if not explicitly mapped
            internationalValue = Math.ceil(numericValue * 0.5);
        }

        /* Format the SAME value for any international currency (USD, EUR, GBP, AED) */
        return new Intl.NumberFormat(getLocale(currency), {
            style: "currency",
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(internationalValue);
    };

    return (
        <CurrencyContext.Provider
            value={{
                currency,
                setCurrency,
                changeCurrency,
                rates,
                isLoading,
                formatPrice,
                supportedCurrencies,
            }}
        >
            {children}
        </CurrencyContext.Provider>
    );
};

