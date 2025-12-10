"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle } from "lucide-react"

interface Comment {
  id: string
  author: {
    name: string
    avatar: string
  }
  content: string
  date: string
  likes: number
  replies?: Comment[]
}

interface CommentSectionProps {
  postId: string
  comments: Comment[]
}

export function CommentSection({ postId, comments }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("")
  const [showReplyId, setShowReplyId] = useState<string | null>(null)

  // Mock comments data
  const mockComments: Comment[] = [
    {
      id: "1",
      author: {
        name: "Mehmet Yılmaz",
        avatar: "/male-avatar.png",
      },
      content:
        "Harika bir yazı olmuş! Özellikle TypeScript kısmı çok faydalıydı. Bu konuda daha detaylı bir yazı bekliyoruz.",
      date: "2 saat önce",
      likes: 12,
      replies: [
        {
          id: "1-1",
          author: {
            name: "Ayşe Demir",
            avatar: "/diverse-female-avatar.png",
          },
          content: "Teşekkür ederim! TypeScript hakkında detaylı bir yazı hazırlıyorum, yakında yayınlayacağım.",
          date: "1 saat önce",
          likes: 5,
        },
      ],
    },
    {
      id: "2",
      author: {
        name: "Zeynep Kaya",
        avatar: "/female-avatar-2.png",
      },
      content: "Next.js 14 ile ilgili örnekler eklerseniz süper olur. Pratik uygulamalar görmek çok faydalı oluyor.",
      date: "5 saat önce",
      likes: 8,
    },
  ]

  const displayComments = comments.length > 0 ? comments : mockComments

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      // Handle comment submission
      console.log("[v0] New comment:", newComment)
      setNewComment("")
    }
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Yorumlar ({displayComments.length})</h2>

      {/* Comment Input */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/diverse-user-avatars.png" alt="You" />
              <AvatarFallback>SN</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder="Yorumunuzu yazın..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="mb-3 resize-none"
                rows={3}
              />
              <div className="flex justify-end">
                <Button onClick={handleSubmitComment} disabled={!newComment.trim()}>
                  Yorum Yap
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comments List */}
      <div className="space-y-6">
        {displayComments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} showReplyId={showReplyId} setShowReplyId={setShowReplyId} />
        ))}
      </div>
    </section>
  )
}

function CommentItem({
  comment,
  showReplyId,
  setShowReplyId,
  isReply = false,
}: {
  comment: Comment
  showReplyId: string | null
  setShowReplyId: (id: string | null) => void
  isReply?: boolean
}) {
  const [replyText, setReplyText] = useState("")

  const handleReply = () => {
    if (replyText.trim()) {
      console.log("[v0] Reply:", replyText)
      setReplyText("")
      setShowReplyId(null)
    }
  }

  return (
    <div className={isReply ? "ml-12" : ""}>
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={comment.author.avatar || "/placeholder.svg"} alt={comment.author.name} />
              <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold">{comment.author.name}</span>
                <span className="text-sm text-muted-foreground">{comment.date}</span>
              </div>

              <p className="text-foreground mb-3 leading-relaxed">{comment.content}</p>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm">
                  <Heart className="h-4 w-4 mr-1" />
                  {comment.likes}
                </Button>
                {!isReply && (
                  <Button variant="ghost" size="sm" onClick={() => setShowReplyId(comment.id)}>
                    <MessageCircle className="h-4 w-4 mr-1" />
                    Yanıtla
                  </Button>
                )}
              </div>

              {/* Reply Input */}
              {showReplyId === comment.id && (
                <div className="mt-4 flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/diverse-user-avatars.png" alt="You" />
                    <AvatarFallback>SN</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Textarea
                      placeholder="Yanıtınızı yazın..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="mb-2 resize-none"
                      rows={2}
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleReply} disabled={!replyText.trim()}>
                        Yanıtla
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => setShowReplyId(null)}>
                        İptal
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nested Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-4">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              showReplyId={showReplyId}
              setShowReplyId={setShowReplyId}
              isReply={true}
            />
          ))}
        </div>
      )}
    </div>
  )
}
