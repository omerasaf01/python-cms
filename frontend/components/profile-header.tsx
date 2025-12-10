"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings, UserPlus } from "lucide-react"
import Link from "next/link"

export function ProfileHeader() {
  // Mock user data - will be replaced with real data later
  const user = {
    name: "Ahmet Yılmaz",
    username: "ahmetyilmaz",
    avatar: "/diverse-user-avatars.png",
    bio: "Frontend Developer | React & TypeScript tutkunu | Blog yazmayı seven bir geliştirici",
    followersCount: 1542,
    followingCount: 342,
    postsCount: 24,
    isOwnProfile: true,
  }

  return (
    <div className="mb-8">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden bg-gradient-to-r from-primary/20 to-accent/20 mb-6">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Profile Info */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 -mt-20 md:-mt-16 px-4">
        <div className="flex flex-col md:flex-row md:items-end gap-6">
          <Avatar className="h-32 w-32 border-4 border-background">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
            <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
            <p className="text-muted-foreground mb-3">@{user.username}</p>
            <p className="text-foreground leading-relaxed max-w-2xl mb-4">{user.bio}</p>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm">
              <div>
                <span className="font-bold text-lg">{user.postsCount}</span>
                <span className="text-muted-foreground ml-1">Yazı</span>
              </div>
              <div>
                <span className="font-bold text-lg">{user.followersCount.toLocaleString()}</span>
                <span className="text-muted-foreground ml-1">Takipçi</span>
              </div>
              <div>
                <span className="font-bold text-lg">{user.followingCount}</span>
                <span className="text-muted-foreground ml-1">Takip</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {user.isOwnProfile ? (
            <Button asChild>
              <Link href="/settings">
                <Settings className="h-4 w-4 mr-2" />
                Profili Düzenle
              </Link>
            </Button>
          ) : (
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Takip Et
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
