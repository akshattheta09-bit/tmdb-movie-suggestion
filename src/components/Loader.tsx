interface LoaderProps {
  message?: string
}

const Loader = ({ message = "Loading..." }: LoaderProps) => {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200">
      <span className="inline-block h-3 w-3 animate-ping rounded-full bg-accent" />
      {message}
    </div>
  )
}

export default Loader
