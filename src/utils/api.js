// Placeholder API calls
export const api = {
   fetchCustomers: async () => {
      return new Promise((res) =>
         setTimeout(() => res([{ id: 1, name: "Customer 1" }]), 500),
      );
   },
   fetchNotes: async (customerId) => {
      return new Promise((res) =>
         setTimeout(
            () => res([{ id: 1, content: "Note 1", createdBy: "User 1" }]),
            500,
         ),
      );
   },
   fetchActivityLogs: async () => {
      return new Promise((res) =>
         setTimeout(
            () =>
               res([
                  {
                     id: 1,
                     entityType: "Customer",
                     action: "Created",
                     performedBy: "User 1",
                     timestamp: new Date().toLocaleString(),
                  },
               ]),
            500,
         ),
      );
   },
};
