"use client";
import SearchInput from "@/components/SearchInput";
import UserTable from "@/components/UserTable";
import { User } from "@/types/user";
import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "./hooks/useDebounce";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const debouncedSearchTerm = useDebounce(searchTerm, 600);
  // const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const filteredUsers = useMemo(
    () =>
      users.filter((user) => {
        return (
          user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
        );
      }),
    [debouncedSearchTerm, users]
  );
  useEffect(() => {
    const fetchUsers = async () => {
      const response = await fetch("/api/users");
      const data = await response.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);
  // useEffect(() => {
  //   const filteredUsers = users.filter((user) => {
  //     return (
  //       user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
  //       user.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  //     );
  //   });
  //   setFilteredUsers(filteredUsers);
  // }, [debouncedSearchTerm, users]);
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Frontend Developer Intern – Interview Task
        </h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
          <UserTable users={filteredUsers} />
        </div>
      </div>
    </div>
  );
}
