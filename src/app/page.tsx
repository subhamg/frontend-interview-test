"use client";
import SearchInput from "@/components/SearchInput";
import UserTable from "@/components/UserTable";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Frontend Developer Intern – Interview Task
        </h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          <SearchInput />
          <UserTable />
        </div>
      </div>
    </div>
  );
}
