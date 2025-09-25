import { User } from "@/types/user";

interface UserTableProps {
  users?: User[];
}

export default function UserTable({ users = [] }: UserTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-50">
            <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Email
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">Role</th>
          </tr>
        </thead>
        <tbody>
          {/* Candidate will implement table rows */}
          {users.length === 0 && (
            <tr>
              <td
                colSpan={3}
                className="border border-gray-300 px-4 py-2 text-center text-gray-500"
              >
                No users to display
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
