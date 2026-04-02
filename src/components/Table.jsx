export default function Table({ data, columns, actions = [] }) {
   if (!data.length) return <p className="text-center p-4">No records found</p>;

   return (
      <div className="overflow-x-auto bg-white shadow rounded">
         <table className="w-full table-auto">
            <thead className="bg-gray-100">
               <tr>
                  {columns.map((col) => (
                     <th
                        key={col.accessor}
                        className="px-4 py-2 text-left text-gray-600"
                     >
                        {col.header}
                     </th>
                  ))}
                  {actions.length > 0 && (
                     <th className="px-4 py-2 text-left">Actions</th>
                  )}
               </tr>
            </thead>
            <tbody>
               {data.map((row) => (
                  <tr key={row.id} className="border-b hover:bg-gray-50">
                     {columns.map((col) => (
                        <td key={col.accessor} className="px-4 py-2">
                           {row[col.accessor]}
                        </td>
                     ))}
                     {actions.length > 0 && (
                        <td className="px-4 py-2 space-x-2">
                           {actions.map((act) => (
                              <button
                                 key={act.label}
                                 onClick={() => act.onClick(row)}
                                 className={`px-2 py-1 rounded text-white bg-${act.color}-500 hover:bg-${act.color}-600`}
                              >
                                 {act.label}
                              </button>
                           ))}
                        </td>
                     )}
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   );
}
