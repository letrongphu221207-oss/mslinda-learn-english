import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="pt-32 pb-20 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-balance leading-tight">
              Ms Linda: Đồng Hành Tiếng Anh <span className="text-primary">Chuyên Nghiệp</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Học tiếng Anh mọi lúc, mọi nơi với trợ lý AI thông minh, lộ trình cá nhân hóa và kết quả vượt trội.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg">
                Dùng Thử Miễn Phí
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button size="lg" variant="outline" className="text-lg bg-transparent">
                Tìm Hiểu Thêm
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
              <img
                src="/professional-english-teacher-woman-with-students-i.jpg"
                alt="Ms Linda - Giáo viên tiếng Anh chuyên nghiệp"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl opacity-50" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary rounded-2xl opacity-30" />
          </div>
        </div>
      </div>
    </section>
  )
}
