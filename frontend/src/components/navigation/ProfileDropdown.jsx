import { ChevronDownIcon } from '@heroicons/react/24/outline'

export default function ProfileDropdown() {
  return (
    <div className="ml-3 relative">
      <div className="flex items-center">
        <button className="max-w-xs flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mint-500">
          <img
            className="h-8 w-8 rounded-full"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt=""
          />
          <ChevronDownIcon className="ml-1 h-4 w-4 text-gray-400" />
        </button>
      </div>
    </div>
  )
}