import { Navigation } from "@/components/navigation"
import { SettingsForm } from "@/components/settings-form"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Ayarlar</h1>
          <SettingsForm />
        </div>
      </main>
    </div>
  )
}
