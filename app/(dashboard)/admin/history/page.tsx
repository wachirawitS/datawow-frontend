const HISTORY_DATA = [
  { id: 1, dateTime: '12/09/2024 15:00:00', username: 'Sara John', concertName: 'The festival Int 2024', action: 'Cancel' },
  { id: 2, dateTime: '12/09/2024 10:39:20', username: 'Sara John', concertName: 'The festival Int 2024', action: 'Reserve' },
];

export default function AdminHistoryPage() {
  return (
    <div className="p-8">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left px-6 py-4 font-semibold text-gray-700">Date time</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-700">Username</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-700">Concert name</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {HISTORY_DATA.map((row) => (
              <tr key={row.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-600">{row.dateTime}</td>
                <td className="px-6 py-4 text-gray-600">{row.username}</td>
                <td className="px-6 py-4 text-gray-600">{row.concertName}</td>
                <td className="px-6 py-4 text-gray-600">{row.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
