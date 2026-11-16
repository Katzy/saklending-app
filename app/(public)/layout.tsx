import Header from '@/components/public/Header'
import Footer from '@/components/public/Footer'
import Analytics from '@/components/Analytics'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-[66px]">
        {children}
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}
