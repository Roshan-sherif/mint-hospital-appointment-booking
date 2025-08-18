export default function PrimaryButton({
  children,
  type = 'button',
  disabled = false,
  fullWidth = false,
  onClick,
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${fullWidth ? 'w-full' : ''} ${
        disabled
          ? 'bg-mint-300 cursor-not-allowed'
          : 'bg-mint-600 hover:bg-mint-700'
      } flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mint-500`}
    >
      {children}
    </button>
  )
}