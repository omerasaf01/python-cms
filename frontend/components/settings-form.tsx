"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Upload } from "lucide-react"

export function SettingsForm() {
  const [user, setUser] = useState({
    name: "Ahmet Yılmaz",
    username: "ahmetyilmaz",
    email: "ahmet@example.com",
    bio: "Frontend Developer | React & TypeScript tutkunu | Blog yazmayı seven bir geliştirici",
    avatar: "/diverse-user-avatars.png",
  })

  const handleSave = () => {
    console.log("[v0] Saving settings:", user)
    // Handle save logic
  }

  return (
    <div className="max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Profil Ayarları</CardTitle>
          <CardDescription>Profil bilgilerinizi düzenleyin</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar Upload */}
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Fotoğraf Yükle
              </Button>
              <p className="text-xs text-muted-foreground mt-2">JPG, PNG veya GIF (MAX. 2MB)</p>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Ad Soyad</Label>
            <Input id="name" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
          </div>

          {/* Username */}
          <div className="space-y-2">
            <Label htmlFor="username">Kullanıcı Adı</Label>
            <Input
              id="username"
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">E-posta</Label>
            <Input
              id="email"
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">Biyografi</Label>
            <Textarea
              id="bio"
              value={user.bio}
              onChange={(e) => setUser({ ...user, bio: e.target.value })}
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">Kısa bir özet yazın (maksimum 160 karakter)</p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline">İptal</Button>
            <Button onClick={handleSave}>Değişiklikleri Kaydet</Button>
          </div>
        </CardContent>
      </Card>

      {/* Password Section */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Şifre Değiştir</CardTitle>
          <CardDescription>Hesap güvenliğiniz için güçlü bir şifre kullanın</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Mevcut Şifre</Label>
            <Input id="current-password" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">Yeni Şifre</Label>
            <Input id="new-password" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-new-password">Yeni Şifre Tekrar</Label>
            <Input id="confirm-new-password" type="password" />
          </div>
          <div className="flex justify-end pt-4">
            <Button>Şifreyi Güncelle</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
