"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">ML</span>
            </div>
            <span className="text-2xl font-bold text-primary">Ms Linda</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Trang Chủ
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              Giới Thiệu
            </a>
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Tính Năng
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
              Học Viên
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên Hệ
            </a>
          </nav>

          <div className="hidden md:block">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Đăng Ký Ngay</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Trang Chủ
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              Giới Thiệu
            </a>
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Tính Năng
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
              Học Viên
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên Hệ
            </a>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 w-full">Đăng Ký Ngay</Button>
          </nav>
        )}
      </div>
    </header>
  )
}
