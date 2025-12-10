"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, Eye, Upload, X } from "lucide-react"
import { BlockNoteEditor } from "@/components/blocknote-editor"

export function BlogEditor() {
  const [title, setTitle] = useState("")
  const [coverImage, setCoverImage] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setCoverImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setCoverImage(null)
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Yeni Blog Yazısı</h1>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Taslak Kaydet
          </Button>
          <Button variant="default" size="sm">
            Yayınla
          </Button>
        </div>
      </div>

      {/* Cover Image Upload */}
      <div className="mb-6">
        <Label htmlFor="cover-image" className="mb-2 block">
          Kapak Görseli
        </Label>
        {coverImage ? (
          <div className="relative rounded-xl overflow-hidden border border-border">
            <img src={coverImage || "/placeholder.svg"} alt="Cover" className="w-full h-64 object-cover" />
            <Button size="icon" variant="destructive" className="absolute top-4 right-4" onClick={handleRemoveImage}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <label
            htmlFor="cover-image"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-xl cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <Upload className="h-12 w-12 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground mb-1">Kapak görseli yüklemek için tıklayın</p>
            <p className="text-xs text-muted-foreground">PNG, JPG veya WEBP (MAX. 5MB)</p>
            <input id="cover-image" type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
          </label>
        )}
      </div>

      {/* Title Input */}
      <div className="mb-6">
        <Input
          placeholder="Yazınızın başlığını girin..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-3xl font-bold border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/50"
        />
      </div>

      {/* BlockNote Editor */}
      <div className="mb-8">
        <BlockNoteEditor />
      </div>

      {/* Tags & Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <Label htmlFor="tags" className="mb-2 block">
            Etiketler
          </Label>
          <Input id="tags" placeholder="react, javascript, web-development" />
          <p className="text-xs text-muted-foreground mt-1">Virgülle ayırarak etiket ekleyin</p>
        </div>
        <div>
          <Label htmlFor="category" className="mb-2 block">
            Kategori
          </Label>
          <Input id="category" placeholder="Teknoloji, Tasarım, vb." />
        </div>
      </div>

      {/* Excerpt */}
      <div className="mb-8">
        <Label htmlFor="excerpt" className="mb-2 block">
          Özet (Opsiyonel)
        </Label>
        <Textarea
          id="excerpt"
          placeholder="Yazınızın kısa bir özetini girin (görünürlüğü artırır)"
          rows={3}
          className="resize-none"
        />
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button variant="ghost" size="sm">
          <Eye className="h-4 w-4 mr-2" />
          Önizleme
        </Button>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            Taslak Kaydet
          </Button>
          <Button variant="default" size="sm">
            Yayınla
          </Button>
        </div>
      </div>
    </div>
  )
}
