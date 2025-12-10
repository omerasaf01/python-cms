import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-0 shadow-none lg:border lg:shadow-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-3xl font-bold">Hesap Oluşturun</CardTitle>
            <CardDescription className="text-base">Ücretsiz hesap açın ve yazmaya başlayın</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Ad Soyad</Label>
                <Input id="name" type="text" placeholder="Ahmet Yılmaz" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-posta</Label>
                <Input id="email" type="email" placeholder="ornek@email.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Kullanıcı Adı</Label>
                <Input id="username" type="text" placeholder="ahmetyilmaz" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Şifre</Label>
                <Input id="password" type="password" placeholder="••••••••" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Şifre Tekrar</Label>
                <Input id="confirm-password" type="password" placeholder="••••••••" required />
              </div>

              <div className="text-xs text-muted-foreground leading-relaxed">
                Kayıt olarak{" "}
                <Link href="/terms" className="text-accent hover:underline">
                  Kullanım Şartları
                </Link>{" "}
                ve{" "}
                <Link href="/privacy" className="text-accent hover:underline">
                  Gizlilik Politikası
                </Link>
                'nı kabul etmiş olursunuz.
              </div>

              <Button type="submit" className="w-full" size="lg">
                Kayıt Ol
              </Button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">veya</span>
                </div>
              </div>

              <div className="mt-6 text-center text-sm">
                Zaten hesabınız var mı?{" "}
                <Link href="/login" className="font-medium text-accent hover:underline">
                  Giriş yapın
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Side - Hero Image */}
      <div className="hidden lg:block relative bg-muted">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
        <Image
          src="/creative-writing-desk.jpg"
          alt="Creative writing workspace"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          <div className="max-w-md space-y-4 bg-background/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-bold text-balance">Yazarlık Yolculuğunuz Başlasın</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Güçlü araçlar ve destekleyici bir topluluk ile düşüncelerinizi dünyayla paylaşın
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
