import { Navigation } from "@/components/navigation"
import { BlogCard } from "@/components/blog-card"
import { FeaturedPost } from "@/components/featured-post"

// Mock data - will be replaced with real data later
const featuredPost = {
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
}

const posts = [
  {
    id: "2",
    title: "React Server Components ile Performans Optimizasyonu",
    excerpt:
      "Next.js 14 ile gelen React Server Components kullanarak web uygulamalarınızın performansını nasıl artırabilirsiniz?",
    image: "/react-code-editor.jpg",
    author: {
      name: "Mehmet Kaya",
      avatar: "/male-developer-avatar.png",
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
      name: "Zeynep Arslan",
      avatar: "/female-developer-avatar.png",
    },
    date: "13 Aralık 2024",
    readTime: "10 dk",
    likes: 189,
    comments: 31,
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
  {
    id: "5",
    title: "CSS Grid ve Flexbox: Hangi Durumlarda Hangisi?",
    excerpt: "Modern CSS layout sistemleri olan Grid ve Flexbox'ı ne zaman kullanmalısınız? Pratik örneklerle öğrenin.",
    image: "/css-grid-layout.png",
    author: {
      name: "Elif Yıldız",
      avatar: "/female-avatar-2.png",
    },
    date: "11 Aralık 2024",
    readTime: "7 dk",
    likes: 128,
    comments: 19,
  },
  {
    id: "6",
    title: "Veritabanı Seçimi: SQL vs NoSQL",
    excerpt:
      "Projeniz için doğru veritabanı teknolojisini nasıl seçersiniz? PostgreSQL, MongoDB ve diğer seçeneklerin karşılaştırması.",
    image: "/database-sql.jpg",
    author: {
      name: "Burak Aydın",
      avatar: "/male-developer.png",
    },
    date: "10 Aralık 2024",
    readTime: "11 dk",
    likes: 201,
    comments: 42,
  },
  {
    id: "7",
    title: "Responsive Design: Mobile-First Yaklaşımı",
    excerpt:
      "Mobil cihazlar için optimize edilmiş web siteleri tasarlarken dikkat etmeniz gereken noktalar ve en iyi uygulamalar.",
    image: "/mobile-responsive-design.png",
    author: {
      name: "Selin Korkmaz",
      avatar: "/female-designer.png",
    },
    date: "9 Aralık 2024",
    readTime: "9 dk",
    likes: 173,
    comments: 28,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Featured Post */}
        <section className="mb-12">
          <FeaturedPost post={featuredPost} />
        </section>

        {/* Posts Grid */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Son Yazılar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
