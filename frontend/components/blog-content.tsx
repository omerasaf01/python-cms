"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Share2, BookmarkPlus, Clock } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface BlogContentProps {
  post: {
    id: string
    title: string
    content: string
    image: string
    author: {
      name: string
      avatar: string
    }
    date: string
    readTime: string
    likes: number
    comments: number
    isLiked: boolean
    tags: string[]
  }
}

export function BlogContent({ post }: BlogContentProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked)
  const [likesCount, setLikesCount] = useState(post.likes)

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1)
    } else {
      setLikesCount(likesCount + 1)
    }
    setIsLiked(!isLiked)
  }

  return (
    <article className="mb-12">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden mb-8">
        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance leading-tight">{post.title}</h1>

      {/* Meta Info */}
      <div className="flex items-center justify-between mb-8 pb-8 border-b border-border">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
            <AvatarFallback>{post.author.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{post.author.name}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{post.date}</span>
              <span>•</span>
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant={isLiked ? "default" : "outline"}
            size="sm"
            onClick={handleLike}
            className={isLiked ? "bg-accent hover:bg-accent/90" : ""}
          >
            <Heart className={`h-4 w-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
            {likesCount}
          </Button>
          <Button variant="outline" size="icon">
            <BookmarkPlus className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div
        className="prose prose-lg max-w-none prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-8 prose-h2:mb-4 prose-p:leading-relaxed prose-p:text-foreground prose-p:mb-4"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Bottom Actions */}
      <div className="mt-12 pt-8 border-t border-border flex items-center justify-between">
        <Button
          variant={isLiked ? "default" : "outline"}
          size="lg"
          onClick={handleLike}
          className={isLiked ? "bg-accent hover:bg-accent/90" : ""}
        >
          <Heart className={`h-5 w-5 mr-2 ${isLiked ? "fill-current" : ""}`} />
          {isLiked ? "Beğenildi" : "Beğen"}
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="lg">
            <MessageCircle className="h-5 w-5 mr-2" />
            {post.comments} Yorum
          </Button>
          <Button variant="outline" size="lg">
            <Share2 className="h-5 w-5 mr-2" />
            Paylaş
          </Button>
        </div>
      </div>
    </article>
  )
}
