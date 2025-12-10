import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-md border-0 shadow-none lg:border lg:shadow-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-3xl font-bold">Hoş Geldiniz</CardTitle>
            <CardDescription className="text-base">Hesabınıza giriş yaparak devam edin</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-posta</Label>
                <Input id="email" type="email" placeholder="ornek@email.com" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Şifre</Label>
                  <Link href="/forgot-password" className="text-sm text-accent hover:underline">
                    Şifremi unuttum
                  </Link>
                </div>
                <Input id="password" type="password" placeholder="••••••••" required />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Giriş Yap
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
                Hesabınız yok mu?{" "}
                <Link href="/register" className="font-medium text-accent hover:underline">
                  Kayıt olun
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Side - Hero Image */}
      <div className="hidden lg:block relative bg-muted">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
        <Image src="/writer-laptop-coffee.jpg" alt="Blog writing inspiration" fill className="object-cover" priority />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          <div className="max-w-md space-y-4 bg-background/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-bold text-balance">Fikirlerinizi Paylaşın</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Binlerce yazar ve okuyucunun buluştuğu platformda hikayenizi anlatın
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
