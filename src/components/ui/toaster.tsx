import * as React from "react"
import { useToast } from "../../hooks/use-toast"
import { cn } from "../../lib/utils"

export const Toaster = () => {
  const { toasts } = useToast()

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} className={cn("p-4 rounded-md shadow-lg border w-80", t.variant === 'destructive' ? 'bg-red-500 border-red-600 text-white' : 'bg-white border-green-200 text-gray-900')}>
          <h4 className="font-semibold">{t.title}</h4>
          {t.description && <p className={cn("text-sm mt-1", t.variant === 'destructive' ? 'text-red-100' : 'text-gray-600')}>{t.description}</p>}
        </div>
      ))}
    </div>
  )
}