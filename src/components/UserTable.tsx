import { User } from "@/types/user";
import {
  FaSort,
  FaSortAlphaDown,
  FaSortAlphaUp,
  FaSortDown,
  FaSortUp,
} from "react-icons/fa";
import { useMemo, useState } from "react";

interface UserTableProps {
  users?: User[];
}

enum SortOrder {
  ASC = "asc",
  DESC = "desc",
  DEFAULT = "default",
}

type SortField = "name" | "role";

export default function UserTable({ users = [] }: UserTableProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DEFAULT);
  const [sortField, setSortField] = useState<SortField>("name");
  const sortedList: User[] = useMemo(() => {
    const sortedUsers = [...users];
    switch (sortOrder) {
      case SortOrder.DEFAULT:
        return users;
      case SortOrder.ASC:
        return sortedUsers.sort((a, b) =>
          a[sortField].localeCompare(b[sortField])
        );
      case SortOrder.DESC:
        return sortedUsers.sort((a, b) =>
          b[sortField].localeCompare(a[sortField])
        );
      default:
        return users;
    }
  }, [sortOrder, sortField, users]);
  const handleToggleSort = (field: SortField) => {
    if (field === sortField) {
      setSortOrder(
        sortOrder === SortOrder.ASC
          ? SortOrder.DESC
          : sortOrder === SortOrder.DESC
          ? SortOrder.DEFAULT
          : SortOrder.ASC
      );
    } else {
      setSortField(field);
      setSortOrder(SortOrder.ASC);
    }
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-50">
            <th
              className="border border-gray-300 px-4 py-2 text-left flex items-center gap-2"
              onClick={() => handleToggleSort("name")}
            >
              Name{" "}
              {sortField !== "name" || sortOrder === SortOrder.DEFAULT ? (
                <FaSort />
              ) : sortOrder === SortOrder.ASC ? (
                <FaSortUp />
              ) : (
                <FaSortDown />
              )}
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Email
            </th>
            <th
              className="border border-gray-300 px-4 py-2 text-left flex items-center gap-2"
              onClick={() => handleToggleSort("role")}
            >
              Role{" "}
              {sortField !== "role" || sortOrder === SortOrder.DEFAULT ? (
                <FaSort />
              ) : sortOrder === SortOrder.ASC ? (
                <FaSortUp />
              ) : (
                <FaSortDown />
              )}
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Candidate will implement table rows */}
          {sortedList.map(({ id, name, email, role }) => {
            return (
              <tr key={id}>
                <td>{name}</td>
                <td>{email}</td>
                <td>{role}</td>
              </tr>
            );
          })}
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
