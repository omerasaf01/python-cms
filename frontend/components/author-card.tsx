import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { UserPlus } from "lucide-react"

interface AuthorCardProps {
  author: {
    id: string
    name: string
    avatar: string
    bio: string
    followersCount: number
  }
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Card className="mb-12">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={author.avatar || "/placeholder.svg"} alt={author.name} />
            <AvatarFallback>{author.name[0]}</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xl font-bold mb-1">{author.name}</h3>
                <p className="text-sm text-muted-foreground">{author.followersCount.toLocaleString()} takipçi</p>
              </div>
              <Button size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Takip Et
              </Button>
            </div>
            <p className="text-muted-foreground leading-relaxed">{author.bio}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
