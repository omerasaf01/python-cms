"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BlogCard } from "@/components/blog-card"
import { SettingsForm } from "@/components/settings-form"
import { FileText, Heart, Settings } from "lucide-react"

export function ProfileTabs() {
  const [activeTab, setActiveTab] = useState("posts")

  // Mock posts data
  const myPosts = [
    {
      id: "2",
      title: "React Server Components ile Performans Optimizasyonu",
      excerpt:
        "Next.js 14 ile gelen React Server Components kullanarak web uygulamalarınızın performansını nasıl artırabilirsiniz?",
      image: "/react-code-editor.jpg",
      author: {
        name: "Ahmet Yılmaz",
        avatar: "/diverse-user-avatars.png",
      },
      date: "14 Aralık 2024",
      readTime: "8 dk",
      likes: 156,
      comments: 23,
    },
    {
      id: "3",
      title: "TypeScript: Tip Güvenliği ve Best Practices",
      excerpt:
        "TypeScript kullanarak daha güvenli ve sürdürülebilir kod yazmak için bilmeniz gereken ipuçları ve teknikler.",
      image: "/typescript-code.png",
      author: {
        name: "Ahmet Yılmaz",
        avatar: "/diverse-user-avatars.png",
      },
      date: "13 Aralık 2024",
      readTime: "10 dk",
      likes: 189,
      comments: 31,
    },
  ]

  const likedPosts = [
    {
      id: "1",
      title: "Modern Web Geliştirme: 2024 Rehberi",
      excerpt:
        "Web geliştirme dünyasında 2024 yılında bilmeniz gereken en önemli teknolojiler, araçlar ve best practice'ler hakkında kapsamlı bir rehber.",
      image: "/modern-web-development.png",
      author: {
        name: "Ayşe Demir",
        avatar: "/diverse-female-avatar.png",
      },
      date: "15 Aralık 2024",
      readTime: "12 dk",
      likes: 234,
      comments: 45,
    },
    {
      id: "4",
      title: "AI ve Web Geliştirme: Geleceğin Araçları",
      excerpt:
        "Yapay zeka destekli araçlar web geliştirme süreçlerini nasıl değiştiriyor? ChatGPT, GitHub Copilot ve daha fazlası.",
      image: "/ai-artificial-intelligence.jpg",
      author: {
        name: "Can Öztürk",
        avatar: "/male-avatar.png",
      },
      date: "12 Aralık 2024",
      readTime: "15 dk",
      likes: 302,
      comments: 67,
    },
  ]

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
        <TabsTrigger value="posts" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span className="hidden sm:inline">Yazılarım</span>
        </TabsTrigger>
        <TabsTrigger value="liked" className="flex items-center gap-2">
          <Heart className="h-4 w-4" />
          <span className="hidden sm:inline">Beğendiklerim</span>
        </TabsTrigger>
        <TabsTrigger value="settings" className="flex items-center gap-2">
          <Settings className="h-4 w-4" />
          <span className="hidden sm:inline">Ayarlar</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="posts">
        {myPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Henüz yazı yok</h3>
            <p className="text-muted-foreground mb-6">İlk blog yazınızı oluşturmaya başlayın</p>
          </div>
        )}
      </TabsContent>

      <TabsContent value="liked">
        {likedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {likedPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Beğenilen yazı yok</h3>
            <p className="text-muted-foreground mb-6">İlginizi çeken yazıları beğenmeye başlayın</p>
          </div>
        )}
      </TabsContent>

      <TabsContent value="settings">
        <SettingsForm />
      </TabsContent>
    </Tabs>
  )
}
