"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bold,
  Italic,
  Underline,
  Code,
  List,
  ListOrdered,
  Quote,
  ImageIcon,
  Link,
  Heading1,
  Heading2,
  Heading3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function BlockNoteEditor() {
  const editorRef = useRef<HTMLDivElement>(null)
  const [showToolbar, setShowToolbar] = useState(false)

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.focus()
    }
  }, [])

  const handleFormat = (command: string) => {
    document.execCommand(command, false)
    editorRef.current?.focus()
  }

  const handleHeading = (level: number) => {
    document.execCommand("formatBlock", false, `h${level}`)
    editorRef.current?.focus()
  }

  return (
    <div className="min-h-[500px] rounded-xl border border-border bg-card">
      {/* Floating Toolbar */}
      <div className="sticky top-20 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-3">
        <div className="flex items-center gap-1 flex-wrap">
          <Button variant="ghost" size="sm" onClick={() => handleHeading(1)} title="Başlık 1">
            <Heading1 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleHeading(2)} title="Başlık 2">
            <Heading2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleHeading(3)} title="Başlık 3">
            <Heading3 className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          <Button variant="ghost" size="sm" onClick={() => handleFormat("bold")} title="Kalın">
            <Bold className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleFormat("italic")} title="İtalik">
            <Italic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleFormat("underline")} title="Altı Çizili">
            <Underline className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleFormat("formatCode")} title="Kod">
            <Code className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          <Button variant="ghost" size="sm" onClick={() => handleFormat("insertUnorderedList")} title="Madde Listesi">
            <List className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleFormat("insertOrderedList")} title="Numaralı Liste">
            <ListOrdered className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleFormat("formatBlock")} title="Alıntı">
            <Quote className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          <Button variant="ghost" size="sm" title="Görsel Ekle">
            <ImageIcon className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleFormat("createLink")} title="Link Ekle">
            <Link className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Editor Content */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        className="prose prose-lg max-w-none p-8 focus:outline-none"
        style={{
          minHeight: "500px",
        }}
      >
        <p className="text-muted-foreground">Yazmaya başlayın veya "/" yazarak komutlara erişin...</p>
      </div>
    </div>
  )
}
