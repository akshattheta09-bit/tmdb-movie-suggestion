import { ReactNode } from "react"
import { ArrowRight } from "lucide-react"

interface SectionTitleProps {
  title: string
  actionSlot?: ReactNode
}

const SectionTitle = ({ title, actionSlot }: SectionTitleProps) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-lg font-semibold text-primary">
        <ArrowRight className="h-4 w-4 text-accent" />
        {title}
      </div>
      {actionSlot}
    </div>
  )
}

export default SectionTitle
