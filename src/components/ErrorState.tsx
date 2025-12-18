interface ErrorStateProps {
  message?: string
}

const ErrorState = ({ message = "Something went wrong." }: ErrorStateProps) => {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
      {message}
    </div>
  )
}

export default ErrorState
