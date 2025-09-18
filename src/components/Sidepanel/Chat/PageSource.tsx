import { useMessage } from "@/hooks/useMessage"
import { Loader2, XIcon } from "lucide-react"

export const PageSource = () => {
  const { isEmbedding, currentURL, clearChat } = useMessage()
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg text-xs flex items-center justify-between">
      <div className="flex items-center gap-2">
        {isEmbedding ? (
          <>
            <Loader2 className="animate-spin" size={16} />
            <span>Embedding...</span>
          </>
        ) : (
          <>
            <span>Source:</span>
            <a
              href={currentURL}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 hover:underline">
              {currentURL}
            </a>
          </>
        )}
      </div>
      <button
        onClick={clearChat}
        className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
        <XIcon size={16} />
      </button>
    </div>
  )
}
