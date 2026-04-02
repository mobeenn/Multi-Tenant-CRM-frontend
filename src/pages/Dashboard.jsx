import { useState, useEffect } from "react";
import { useUI } from "../context/UIContext";

export default function Dashboard() {
   const { setLoading } = useUI();
   const [summary, setSummary] = useState(null);

   useEffect(() => {
      setLoading(true);

      // Placeholder API call simulation
      setTimeout(() => {
         setSummary({
            totalCustomers: 120,
            totalNotes: 450,
            activeCustomers: 90,
         });
         setLoading(false);
      }, 1000);
   }, [setLoading]);

   const Card = ({ title, value, loading }) => (
      <div className="bg-white shadow rounded p-6 flex flex-col items-center justify-center">
         {loading ? (
            <div className="h-8 w-24 bg-gray-200 animate-pulse rounded"></div>
         ) : (
            <h2 className="text-3xl font-bold">{value}</h2>
         )}
         <p className="text-gray-500 mt-2">{title}</p>
      </div>
   );

   return (
      <div>
         <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
               title="Total Customers"
               value={summary?.totalCustomers}
               loading={!summary}
            />
            <Card
               title="Total Notes"
               value={summary?.totalNotes}
               loading={!summary}
            />
            <Card
               title="Active Customers"
               value={summary?.activeCustomers}
               loading={!summary}
            />
         </div>
      </div>
   );
}
