import { Navigation } from "@/components/navigation"
import { BlogEditor } from "@/components/blog-editor"

export default function EditorPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <BlogEditor />
    </div>
  )
}
