"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Heart, Camera, Gift } from "lucide-react"

interface HeroSectionProps {
  onNavigate: (section: string) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    onNavigate(id)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-silver rounded-full animate-pulse" />
        <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-primary/60 rounded-full animate-pulse delay-100" />
        <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-silver-shine rounded-full animate-pulse delay-200" />
        <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-silver rounded-full animate-pulse delay-300" />
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-primary/40 rounded-full animate-pulse delay-400" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-silver">VEX - WOMAN DAY</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-l from-silver via-silver-shine to-silver bg-clip-text text-transparent">
            صنعت هذا
            </span>
            <br />
            <span className="text-foreground">المكان بحب، </span>
            <br />
            <span className="bg-gradient-to-l from-primary via-primary/80 to-primary bg-clip-text text-transparent">
            لمن هم الحب كله
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          أنتِ القصةُ التي كُتبت لأجلِها هذه السطور،
            <br className="hidden md:block" />
            وجُودكِ هُنا هو ما يمنحُ المكانَ روحاً وحياة
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              size="lg"
              onClick={() => scrollToSection("quiz")}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg shadow-primary/25 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1"
            >
              <Heart className="w-5 h-5 ml-2" />
              ابدئي اختبار الشخصية
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("face")}
              className="w-full sm:w-auto border-silver/30 text-silver hover:bg-silver/10 px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Camera className="w-5 h-5 ml-2" />
              اكتشفي من تشبهين
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={Heart}
              title="اختبار الشخصية"
              description="أجيبي على أسئلة ممتعة واكتشفي أي امرأة ملهمة تشبه شخصيتك"
              onClick={() => scrollToSection("quiz")}
            />
            <FeatureCard
              icon={Camera}
              title="التعرف على الوجه"
              description="ارفعي صورتك أو التقطي سيلفي واكتشفي من تشبهين من النساء العظيمات"
              onClick={() => scrollToSection("face")}
            />
            <FeatureCard
              icon={Gift}
              title="إهداء رسالة"
              description="أرسل رسالة حب وتقدير لأي امرأة مميزة في حياتك"
              onClick={() => scrollToSection("dedications")}
            />
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}

interface FeatureCardProps {
  icon: React.ElementType
  title: string
  description: string
  onClick: () => void
}

function FeatureCard({ icon: Icon, title, description, onClick }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className="group p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:border-primary/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 text-right"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </button>
  )
}
