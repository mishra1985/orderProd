import { useEffect, useState } from "react";
import ListCard from "../components/ListCard";
import UserForm from "../components/UserForm";
import { getUsers, deleteUser } from "../services/user.service";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  async function fetchUsers() {
    try {
      const response = await getUsers();

      console.log("FULL RESPONSE:", response.data);

      const userList = Array.isArray(response.data)
        ? response.data
        : response.data.data;

      setUsers(userList || []);
    } catch (error) {
      console.log("GET USERS ERROR:", error.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteUser(id);
      await fetchUsers();

      if (selectedUser?._id === id) {
        setSelectedUser(null);
      }
    } catch (error) {
      console.log("DELETE ERROR:", error.message);
    }
  }

  function handleEdit(user) {
    setSelectedUser(user);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 flex justify-center items-start py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900 antialiased">
      <div className="bg-white w-full max-w-3xl p-8 sm:p-10 rounded-2xl shadow-xl border border-slate-100/50">
        
        {/* Header Section */}
        <div className="mb-8 border-b border-slate-100 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            User Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create, view, and manage system users seamlessly.
          </p>
        </div>

        {/* Form Section */}
        <div className="mb-10 p-6 bg-slate-50 rounded-xl border border-slate-200/60 shadow-inner">
          <UserForm
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            fetchUsers={fetchUsers}
          />
        </div>

        {/* Users List Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-800">
              Current Users
            </h2>
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              {users.length} {users.length === 1 ? 'User' : 'Users'}
            </span>
          </div>

          <div className="space-y-4">
            {users.length === 0 ? (
              /* Premium Empty State */
              <div className="flex flex-col items-center justify-center py-16 px-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <svg 
                  className="w-12 h-12 text-slate-400 mb-4" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1.5} 
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" 
                  />
                </svg>
                <p className="text-slate-600 font-medium text-lg">No users found</p>
                <p className="text-slate-400 text-sm mt-1">Submit the form above to add your first user.</p>
              </div>
            ) : (
              /* User Cards Wrapper */
              <div className="flex flex-col gap-4">
                {users.map((user) => (
                  <ListCard
                    key={user._id}
                    data={user}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}