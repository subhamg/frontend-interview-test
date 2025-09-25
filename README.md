# Frontend Developer Intern Interview Task

Welcome to your 45-minute frontend interview! This Next.js application provides a foundation for implementing a user management interface.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## 📋 Your Task

Implement a **filterable and sortable user list** with the following requirements:

### Core Features

- **Search functionality**: Filter users by name or email with real-time search
- **Debounced search**: Implement search debouncing (300ms delay) to optimize performance
- **Sorting**: Add clickable column headers to sort by name or role
- **Highlight matches**: Use `<mark>` tags to highlight search matches in the results
- **Accessibility**: Add proper `aria-sort` attributes for screen readers

### Technical Requirements

- Use the provided `User` interface from `src/types/user.ts`
- Load user data from `public/data.json`
- Implement proper TypeScript types
- Use Tailwind CSS for styling (already configured)
- Follow React best practices (hooks, proper state management)

### Bonus Features (if time permits)

- **Role filter dropdown**: Add a dropdown to filter by user role
- **Pagination**: Implement pagination for large datasets
- **Loading states**: Add loading indicators during data operations
- **Error handling**: Handle edge cases and errors gracefully

## 📁 Project Structure

```
src/
├── app/
│   └── page.tsx          # Main page component
├── components/
│   ├── SearchInput.tsx   # Search input component (basic structure provided)
│   └── UserTable.tsx     # User table component (basic structure provided)
└── types/
    └── user.ts           # User interface definition
public/
└── data.json             # Sample user data
```

## 🎯 Evaluation Criteria

- **Functionality**: Does the search and sort work correctly?
- **Code Quality**: Clean, readable, and well-structured code
- **Performance**: Efficient implementation with proper debouncing
- **Accessibility**: Proper ARIA attributes and keyboard navigation
- **TypeScript**: Proper type usage and type safety
- **User Experience**: Intuitive interface and smooth interactions

## 💡 Tips

- Start with basic functionality and iterate
- Don't worry about perfect styling - focus on functionality
- Ask questions if anything is unclear
- Think out loud as you code
- You can use any additional libraries if needed

## 📝 Notes

- You'll be sharing your screen and coding live
- No need to push changes to version control
- Feel free to ask for clarification on any requirements
- The interview is 45 minutes total - manage your time accordingly

Good luck! 🍀
