import { Card } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-balance">Về Ms Linda - Đỉnh Cao Của Chatbot Học Thuật</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ms Linda được xây dựng trên nền tảng công nghệ Gemini tiên tiến, mang đến khả năng hội thoại tự nhiên, sửa
            lỗi ngữ pháp chi tiết và mô phỏng các tình huống giao tiếp chuyên nghiệp.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Card className="p-6 bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🎯</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Công Nghệ AI Tiên Tiến</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Sử dụng Gemini AI để cung cấp trải nghiệm học tập thông minh và cá nhân hóa
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📚</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Phương Pháp Hiện Đại</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Kết hợp giữa học thuật truyền thống và công nghệ hiện đại
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Kết Quả Vượt Trội</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Hàng nghìn học viên đã cải thiện trình độ tiếng Anh của mình
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
              <img src="/modern-english-learning-center-interior-with-techn.jpg" alt="Trung tâm Ms Linda" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
