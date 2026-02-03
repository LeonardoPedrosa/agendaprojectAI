// src/components/InfoList.tsx
type Info = {
  id: number
  date: string
  description: string
  hour: string
}

const mockData: Info[] = [
  {
    id: 1,
    date: "2026-02-01",
    description: "Team meeting",
    hour: "09:00",
  },
  {
    id: 2,
    date: "2026-02-01",
    description: "Code review",
    hour: "11:00",
  },
  {
    id: 3,
    date: "2026-02-02",
    description: "Client call",
    hour: "14:30",
  },
  {
    id: 4,
    date: "2026-02-03",
    description: "Deploy to production",
    hour: "17:00",
  },
]

export function AgendaList() {
  function handleEdit(id: number) {
    console.log("Edit item:", id)
  }

  function handleDelete(id: number) {
    console.log("Delete item:", id)
  }

  return (
    <div className="w-full max-w-4xl overflow-x-auto">
      <table className="w-full border-collapse rounded-lg overflow-hidden">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="px-4 py-3 text-center">Date</th>
            <th className="px-4 py-3 text-center">Description</th>
            <th className="px-4 py-3 text-center">Hour</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="bg-slate-900 text-slate-100">
          {mockData.map((item) => (
            <tr
              key={item.id}
              className="border-t border-slate-700 hover:bg-slate-800 transition"
            >
              <td className="px-4 py-3">{item.date}</td>
              <td className="px-4 py-3">{item.description}</td>
              <td className="px-4 py-3">{item.hour}</td>
              <td className="px-4 py-3">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(item.id)}
                    className="
                      px-3 py-1
                      rounded-md
                      bg-blue-600
                      text-white
                      text-sm
                      hover:bg-blue-700
                      transition
                    "
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="
                      px-3 py-1
                      rounded-md
                      bg-red-600
                      text-white
                      text-sm
                      hover:bg-red-700
                      transition
                    "
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
