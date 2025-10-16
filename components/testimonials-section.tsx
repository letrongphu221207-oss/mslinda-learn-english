import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Nguyễn Minh Anh",
      role: "Sinh viên Đại học",
      image: "/vietnamese-female-student-portrait.jpg",
      content:
        "Ms Linda đã giúp tôi cải thiện khả năng giao tiếp tiếng Anh rất nhiều. Chatbot rất thông minh và phản hồi nhanh chóng.",
      rating: 5,
    },
    {
      name: "Trần Văn Hùng",
      role: "Nhân viên văn phòng",
      image: "/vietnamese-male-professional-portrait.jpg",
      content: "Tôi đã sử dụng Ms Linda để chuẩn bị cho các cuộc phỏng vấn bằng tiếng Anh. Kết quả thật tuyệt vời!",
      rating: 5,
    },
    {
      name: "Lê Thị Hương",
      role: "Giáo viên",
      image: "/vietnamese-female-teacher-portrait.jpg",
      content: "Phương pháp học của Ms Linda rất hiệu quả. Tôi đã giới thiệu cho nhiều học sinh của mình.",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-balance">Học Viên Nói Gì Về Ms Linda</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Hàng nghìn học viên đã tin tưởng và đạt được kết quả xuất sắc
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 bg-card">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-accent text-accent" size={20} />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
