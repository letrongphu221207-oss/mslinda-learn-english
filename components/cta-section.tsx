import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="bg-primary rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground text-balance">
              Sẵn Sàng Bắt Đầu Hành Trình Tiếng Anh?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Đăng ký ngay hôm nay để nhận ưu đãi đặc biệt và trải nghiệm học tập cùng Ms Linda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg">
                Đăng Ký Miễn Phí
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg border-0"
              >
                Liên Hệ Tư Vấn
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
