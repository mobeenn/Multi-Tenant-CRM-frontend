export default function Input({
   label,
   value,
   onChange,
   type = "text",
   placeholder = "",
   error = "",
}) {
   return (
      <div className="mb-4">
         {label && <label className="block mb-1 font-medium">{label}</label>}
         <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
         />
         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
   );
}
