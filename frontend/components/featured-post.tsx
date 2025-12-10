import Link from "next/link"
import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Clock } from "lucide-react"

interface FeaturedPostProps {
  post: {
    id: string
    title: string
    excerpt: string
    image: string
    author: {
      name: string
      avatar: string
    }
    date: string
    readTime: string
    likes: number
    comments: number
  }
}

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <Link href={`/blog/${post.id}`}>
      <article className="group relative overflow-hidden rounded-xl bg-card border border-border transition-all hover:shadow-2xl hover:scale-[1.01]">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative h-[300px] md:h-[400px] overflow-hidden">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                Öne Çıkan
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance group-hover:text-accent transition-colors">
              {post.title}
            </h1>

            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">{post.excerpt}</p>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                  <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">{post.author.name}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span>•</span>
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="h-4 w-4" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
