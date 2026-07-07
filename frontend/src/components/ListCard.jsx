export default function ListCard({ data, onEdit, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-white p-4 mb-2 rounded shadow">
      <div>
        <h3 className="font-bold">{data.name}</h3>
        <p className="text-sm text-gray-600">{data.email}</p>
        <p className="text-sm text-gray-500">Age: {data.age}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(data)}
          className=" text-black px-3 py-1 rounded border"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(data._id)}
          className=" text-black px-3 py-1 rounded border"
        >
          Delete
        </button>
      </div>
    </div>
  );
}