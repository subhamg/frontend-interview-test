import { User } from "@/types/user";

interface UserTableProps {
  users?: User[];
  // TODO: Add props for sorting functionality
  // Hint: You'll need to pass down sort state and handlers
}

export default function UserTable({ users = [] }: UserTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-50">
            {/* TODO: Make these headers clickable for sorting */}
            {/* TODO: Add visual indicators (arrows) for sort direction */}
            {/* TODO: Add aria-sort attributes for accessibility */}
            <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Email
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">Role</th>
          </tr>
        </thead>
        <tbody>
          {/* TODO: Map through users array and render rows */}
          {/* TODO: Each row should display: name, email, and role */}
          {/* TODO: Add a unique key prop to each row (use user.id) */}
          {/* TODO: Highlight search matches using <mark> tags */}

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
