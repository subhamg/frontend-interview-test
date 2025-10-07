interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function SearchInput({
  placeholder = "Search by name or email...",
  value = "",
  onChange,
}: SearchInputProps) {
  // TODO: There's a bug here that prevents the search from working properly.
  // The component re-renders but the input doesn't update. Can you spot it?

  return (
    <input
      type="text"
      placeholder={placeholder}
      defaultValue={value}
      onChange={(e) => onChange?.(e.target.value)}
      className="w-full p-2 my-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  );
}
