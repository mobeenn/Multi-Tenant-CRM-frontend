import { useState, useEffect } from "react";
import { useUI } from "../context/UIContext";
import Input from "../components/Input";
import Button from "../components/Button";
import Table from "../components/Table";

// Placeholder activity logs
const dummyLogs = Array.from({ length: 25 }).map((_, i) => ({
   id: i + 1,
   entityType: ["Customer", "Note", "User"][i % 3],
   action: ["Created", "Updated", "Deleted"][i % 3],
   performedBy: `User ${(i % 5) + 1}`,
   timestamp: new Date(Date.now() - i * 3600 * 1000).toLocaleString(),
}));

export default function ActivityLogs() {
   const { loading, setLoading } = useUI();
   const [logs, setLogs] = useState([]);
   const [entityFilter, setEntityFilter] = useState("");
   const [actionFilter, setActionFilter] = useState("");
   const [currentPage, setCurrentPage] = useState(1);

   const itemsPerPage = 5;

   useEffect(() => {
      setLoading(true);
      setTimeout(() => {
         setLogs(dummyLogs);
         setLoading(false);
      }, 500);
   }, [setLoading]);

   // Filtered and paginated data
   const filteredLogs = logs.filter((log) => {
      return (
         (!entityFilter ||
            log.entityType
               .toLowerCase()
               .includes(entityFilter.toLowerCase())) &&
         (!actionFilter ||
            log.action.toLowerCase().includes(actionFilter.toLowerCase()))
      );
   });

   const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
   const displayedLogs = filteredLogs.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage,
   );

   return (
      <div>
         <h1 className="text-2xl font-bold mb-4">Activity Logs</h1>

         <div className="flex flex-col md:flex-row md:space-x-4 mb-4">
            <Input
               placeholder="Filter by entity type"
               value={entityFilter}
               onChange={(e) => setEntityFilter(e.target.value)}
            />
            <Input
               placeholder="Filter by action"
               value={actionFilter}
               onChange={(e) => setActionFilter(e.target.value)}
            />
            <Button
               onClick={() => {
                  setEntityFilter("");
                  setActionFilter("");
               }}
               className="mt-2 md:mt-0"
            >
               Clear Filters
            </Button>
         </div>

         <Table
            data={displayedLogs}
            columns={[
               { header: "Entity Type", accessor: "entityType" },
               { header: "Action", accessor: "action" },
               { header: "Performed By", accessor: "performedBy" },
               { header: "Timestamp", accessor: "timestamp" },
            ]}
         />

         {/* Pagination */}
         <div className="flex justify-center mt-4 space-x-2">
            <Button
               onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
               disabled={currentPage === 1}
            >
               Prev
            </Button>
            <span className="px-2 py-1 bg-gray-200 rounded">{currentPage}</span>
            <Button
               onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
               }
               disabled={currentPage === totalPages}
            >
               Next
            </Button>
         </div>
      </div>
   );
}
