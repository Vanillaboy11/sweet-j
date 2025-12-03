// app/page.js
"use client";

import { useState, useEffect } from "react";

export default function HomePage() {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRates() {
      try {
        // Puedes reemplazar esta URL por una API real como exchangerate.host o forexapi.com
        const res = await fetch("https://api.exchangerate.host/latest?base=USD");
        const data = await res.json();
        setRates(data.rates);
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener tasas de cambio", error);
        setLoading(false);
      }
    }

    fetchRates();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900 p-8">
      <h1 className="text-4xl font-bold mb-6">Forex App</h1>

      <p className="mb-4">Tasas de cambio basadas en USD</p>

      {loading ? (
        <p>Cargando tasas de cambio...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="py-2 px-4">Moneda</th>
                <th className="py-2 px-4">Tasa</th>
              </tr>
            </thead>
            <tbody>
              {["EUR", "MXN", "JPY", "GBP", "CAD", "BRL"].map((currency) => (
                <tr key={currency} className="border-t">
                  <td className="py-2 px-4">{currency}</td>
                  <td className="py-2 px-4">{rates[currency]?.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
