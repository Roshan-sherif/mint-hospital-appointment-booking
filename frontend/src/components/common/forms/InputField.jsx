export default function InputField({
  label,
  id,
  name,
  type = 'text',
  autoComplete,
  required = false,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-mint-500 focus:border-mint-500 sm:text-sm"
      />
    </div>
  )
}