import { Navigation } from "@/components/navigation"
import { BlogContent } from "@/components/blog-content"
import { AuthorCard } from "@/components/author-card"
import { CommentSection } from "@/components/comment-section"
import { RelatedPosts } from "@/components/related-posts"

// Mock data - will be replaced with real data later
const blogPost = {
  id: "1",
  title: "Modern Web Geliştirme: 2024 Rehberi",
  content: `
    <p>Web geliştirme dünyası sürekli olarak değişiyor ve gelişiyor. 2024 yılında başarılı bir web geliştiricisi olmak için bilmeniz gereken en önemli teknolojileri ve yaklaşımları bu yazıda bulabilirsiniz.</p>

    <h2>React ve Next.js'in Yükselişi</h2>
    <p>React, kullanıcı arayüzü geliştirmede endüstri standardı haline geldi. Next.js ile birlikte kullanıldığında, server-side rendering ve static site generation gibi güçlü özellikler sunar.</p>

    <h2>TypeScript: Tip Güvenliğinin Önemi</h2>
    <p>JavaScript'in dinamik yapısı, büyük projelerde sorunlara yol açabilir. TypeScript, bu sorunları çözmek için tip güvenliği sağlar ve kod kalitesini artırır.</p>

    <h2>Modern CSS: Tailwind CSS</h2>
    <p>Tailwind CSS, utility-first yaklaşımıyla CSS yazmayı hızlandırır ve tutarlı bir tasarım sistemi oluşturmanıza yardımcı olur.</p>

    <h2>Performans Optimizasyonu</h2>
    <p>Kullanıcı deneyimi için performans kritik öneme sahiptir. Lazy loading, code splitting ve image optimization gibi teknikler, uygulamanızın hızını artırır.</p>

    <h2>Sonuç</h2>
    <p>Modern web geliştirme, sürekli öğrenmeyi gerektirir. Bu teknolojileri öğrenerek, 2024'te başarılı bir web geliştiricisi olabilirsiniz.</p>
  `,
  image: "/modern-web-development.png",
  author: {
    id: "1",
    name: "Ayşe Demir",
    avatar: "/diverse-female-avatar.png",
    bio: "Senior Frontend Developer ve teknik yazar. 10+ yıllık web geliştirme deneyimi.",
    followersCount: 1240,
  },
  date: "15 Aralık 2024",
  readTime: "12 dk",
  likes: 234,
  comments: 45,
  isLiked: false,
  tags: ["Web Development", "React", "TypeScript", "Next.js"],
}

const relatedPosts = [
  {
    id: "2",
    title: "React Server Components ile Performans Optimizasyonu",
    image: "/react-code-editor.jpg",
    author: "Mehmet Kaya",
    readTime: "8 dk",
  },
  {
    id: "3",
    title: "TypeScript: Tip Güvenliği ve Best Practices",
    image: "/typescript-code.png",
    author: "Zeynep Arslan",
    readTime: "10 dk",
  },
  {
    id: "4",
    title: "AI ve Web Geliştirme: Geleceğin Araçları",
    image: "/ai-artificial-intelligence.jpg",
    author: "Can Öztürk",
    readTime: "15 dk",
  },
]

export default function BlogPostPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <BlogContent post={blogPost} />
          <AuthorCard author={blogPost.author} />
          <CommentSection postId={blogPost.id} comments={[]} />
        </div>

        <div className="max-w-6xl mx-auto mt-16">
          <RelatedPosts posts={relatedPosts} />
        </div>
      </main>
    </div>
  )
}
