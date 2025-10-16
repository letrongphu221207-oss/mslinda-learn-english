import { Card } from "@/components/ui/card"
import { MessageSquare, BookOpen, Award, Briefcase } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: MessageSquare,
      title: "Luyện Hội Thoại",
      description: "Đối thoại tự nhiên như người bản xứ với AI thông minh",
      image: "/students-practicing-english-conversation.jpg",
    },
    {
      icon: BookOpen,
      title: "Sửa Ngữ Pháp",
      description: "Phân tích và sửa lỗi chi tiết kèm giải thích cụ thể",
      image: "/english-grammar-correction-on-tablet.jpg",
    },
    {
      icon: Award,
      title: "Ôn Từ Vựng",
      description: "Bài tập cá nhân hóa dựa trên trình độ của bạn",
      image: "/vocabulary-learning-flashcards.jpg",
    },
    {
      icon: Briefcase,
      title: "Mô Phỏng Phỏng Vấn",
      description: "Luyện giao tiếp trong môi trường chuyên nghiệp",
      image: "/business-english-interview-practice.jpg",
    },
  ]

  return (
    <section id="features" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-balance">Tính Năng Nổi Bật</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ms Linda cung cấp đầy đủ các công cụ cần thiết để bạn thành thạo tiếng Anh
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden bg-secondary">
                <img
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-2xl font-semibold">{feature.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
