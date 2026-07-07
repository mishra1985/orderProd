// import { useEffect, useState } from "react";
// import { createUser, updateUser } from "../services/user.service";

// const initialState = {
//   name: "",
//   email: "",
//   age: "",
// };

// export default function UserForm({
//   selectedUser,
//   setSelectedUser,
//   fetchUsers,
// }) {
//   const [formData, setFormData] = useState(initialState);

//   useEffect(() => {
//     if (selectedUser) {
//       setFormData({
//         name: selectedUser.name || "",
//         email: selectedUser.email || "",
//         age: selectedUser.age || "",
//       });
//     } else {
//       setFormData(initialState);
//     }
//   }, [selectedUser]);

//   function handleChange(e) {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();

//     try {
//       if (selectedUser) {
//         await updateUser(selectedUser._id, formData);
//       } else {
//         await createUser(formData);
//       }

//       await fetchUsers();
//       setFormData(initialState);
//       setSelectedUser(null);
//     } catch (error) {
//       console.log("SAVE USER ERROR:", error.message);
//     }
//   }

//   function handleCancel() {
//     setFormData(initialState);
//     setSelectedUser(null);
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white p-5 rounded-lg shadow mb-5"
//     >
//       <h2 className="text-xl font-bold mb-4">
//         {selectedUser ? "Update User" : "ADD USER DETAILS PLEASE!!"}
//       </h2>

//       <div className="mb-3">
//         <label className="block mb-1 font-semibold">Name</label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
        
//           className="border w-full p-2 rounded"
//           required
//         />
//       </div>

//       <div className="mb-3">
//         <label className="block mb-1 font-semibold">Email</label>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
          
//           className="border w-full p-2 rounded"
//           required
//         />
//       </div>

//       <div className="mb-4">
//         <label className="block mb-1 font-semibold">Age</label>
//         <input
//           type="number"
//           name="age"
//           value={formData.age}
//           onChange={handleChange}
          
//           className="border w-full p-2 rounded"
//           required
//         />
//       </div>

//       <div className="flex gap-3">
//         <button
//           type="submit"
//           className=" text-black px-4 py-2 rounded border "
//         >
//           {selectedUser ? "Update User" : "Create User"}
//         </button>

//         {selectedUser && (
//           <button
//             type="button"
//             onClick={handleCancel}
//             className=" text-black px-4 py-2 rounded border"
//           >
//             Cancel
//           </button>
//         )}
//       </div>
//     </form>
//   );
// }
import { useEffect, useState } from "react";
import { createUser, updateUser } from "../services/user.service";

const initialState = {
  name: "",
  email: "",
  age: "",
};

export default function UserForm({
  selectedUser,
  setSelectedUser,
  fetchUsers,
}) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        age: selectedUser.age || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [selectedUser]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (selectedUser) {
        await updateUser(selectedUser._id, formData);
      } else {
        await createUser(formData);
      }

      await fetchUsers();
      setFormData(initialState);
      setSelectedUser(null);
    } catch (error) {
      console.log("SAVE USER ERROR:", error.message);
    }
  }

  function handleCancel() {
    setFormData(initialState);
    setSelectedUser(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-5"
    >
      <h2 className="text-xl font-bold text-slate-800 mb-1 border-b border-slate-200 pb-3">
        {selectedUser ? "Update User Profile" : "Add New User"}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Jane Doe"
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jane@example.com"
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Age
          </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="e.g. 28"
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-3 mt-4">
        <button
          type="submit"
          className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-500/50 transition-all shadow-sm"
        >
          {selectedUser ? "Save Changes" : "Create User"}
        </button>

        {selectedUser && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-5 py-2.5 bg-white text-slate-700 font-medium rounded-lg border border-slate-300 hover:bg-slate-50 focus:ring-4 focus:ring-slate-200 transition-all shadow-sm"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}