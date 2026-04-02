import { useState, useEffect } from "react";
import { useUI } from "../context/UIContext";
import Input from "../components/Input";
import Button from "../components/Button";
import Modal from "../components/Modal";
import Table from "../components/Table";

// Placeholder data
const dummyCustomers = Array.from({ length: 25 }).map((_, i) => ({
   id: i + 1,
   name: `Customer ${i + 1}`,
   email: `customer${i + 1}@example.com`,
   phone: `+1234567890${i}`,
   assignedTo: `User ${(i % 5) + 1}`,
   createdAt: new Date().toLocaleDateString(),
}));

export default function Customers() {
   const { loading, setLoading, openModal, closeModal } = useUI();
   const [customers, setCustomers] = useState([]);
   const [search, setSearch] = useState("");
   const [currentPage, setCurrentPage] = useState(1);
   const [modalType, setModalType] = useState(null);
   const [selectedCustomer, setSelectedCustomer] = useState(null);

   const itemsPerPage = 5;

   useEffect(() => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
         setCustomers(dummyCustomers);
         setLoading(false);
      }, 500);
   }, [setLoading]);

   // Filtered and paginated data
   const filteredCustomers = customers.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()),
   );
   const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
   const displayedCustomers = filteredCustomers.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage,
   );

   const openCreateModal = () => {
      setModalType("create");
      setSelectedCustomer(null);
      openModal();
   };

   const openEditModal = (customer) => {
      setModalType("edit");
      setSelectedCustomer(customer);
      openModal();
   };

   const openAssignModal = (customer) => {
      setModalType("assign");
      setSelectedCustomer(customer);
      openModal();
   };

   return (
      <div>
         <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Customers</h1>
            <Button onClick={openCreateModal}>Add Customer</Button>
         </div>

         <Input
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
         />

         <Table
            data={displayedCustomers}
            columns={[
               { header: "Name", accessor: "name" },
               { header: "Email", accessor: "email" },
               { header: "Phone", accessor: "phone" },
               { header: "Assigned To", accessor: "assignedTo" },
               { header: "Created At", accessor: "createdAt" },
            ]}
            actions={[
               {
                  label: "Edit",
                  onClick: (row) => openEditModal(row),
                  color: "blue",
               },
               {
                  label: "Assign",
                  onClick: (row) => openAssignModal(row),
                  color: "green",
               },
               {
                  label: "Delete",
                  onClick: (row) => alert(`Delete ${row.name}`),
                  color: "red",
               },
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

         {/* Modals */}
         <Modal
            title={
               modalType === "create"
                  ? "Add Customer"
                  : modalType === "edit"
                    ? "Edit Customer"
                    : "Assign Customer"
            }
         >
            {modalType === "create" && <CustomerForm closeModal={closeModal} />}
            {modalType === "edit" && (
               <CustomerForm
                  customer={selectedCustomer}
                  closeModal={closeModal}
               />
            )}
            {modalType === "assign" && (
               <AssignCustomerForm
                  customer={selectedCustomer}
                  closeModal={closeModal}
               />
            )}
         </Modal>
      </div>
   );
}

// ----- Forms -----

function CustomerForm({ customer, closeModal }) {
   const [name, setName] = useState(customer?.name || "");
   const [email, setEmail] = useState(customer?.email || "");
   const [phone, setPhone] = useState(customer?.phone || "");

   const handleSubmit = (e) => {
      e.preventDefault();
      alert(`${customer ? "Edited" : "Created"} customer: ${name}`);
      closeModal();
   };

   return (
      <form onSubmit={handleSubmit} className="space-y-4">
         <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
         />
         <Input
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
         />
         <Input
            label="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
         />
         <div className="flex justify-end space-x-2">
            <Button
               type="button"
               onClick={closeModal}
               className="bg-gray-300 text-gray-800 hover:bg-gray-400"
            >
               Cancel
            </Button>
            <Button type="submit">{customer ? "Save" : "Create"}</Button>
         </div>
      </form>
   );
}

function AssignCustomerForm({ customer, closeModal }) {
   const [assignedTo, setAssignedTo] = useState(customer?.assignedTo || "");
   const users = ["User 1", "User 2", "User 3", "User 4", "User 5"]; // Placeholder

   const handleSubmit = (e) => {
      e.preventDefault();
      alert(`Assigned ${customer.name} to ${assignedTo}`);
      closeModal();
   };

   return (
      <form onSubmit={handleSubmit} className="space-y-4">
         <Input
            label="Assign To"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            placeholder="Select user"
         />
         <div className="flex justify-end space-x-2">
            <Button
               type="button"
               onClick={closeModal}
               className="bg-gray-300 text-gray-800 hover:bg-gray-400"
            >
               Cancel
            </Button>
            <Button type="submit">Assign</Button>
         </div>
      </form>
   );
}
