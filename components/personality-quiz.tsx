"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ChevronRight, ChevronLeft, RotateCcw, Sparkles, Share2 } from "lucide-react"

interface Question {
  id: number
  question: string
  options: {
    text: string
    traits: string[]
  }[]
}

interface HistoricalWoman {
  name: string
  arabicName: string
  description: string
  traits: string[]
  quote: string
  era: string
}

const questions: Question[] = [
  {
    id: 1,
    question: "عندما تواجهين تحدياً صعباً، ما هو أول ما تفعلينه؟",
    options: [
      { text: "أفكر بهدوء وأضع خطة محكمة", traits: ["strategic", "calm"] },
      { text: "أتحدث مع الآخرين وأستمع لنصائحهم", traits: ["social", "wise"] },
      { text: "أبدأ بالعمل فوراً ولا أنتظر", traits: ["brave", "active"] },
      { text: "أبحث وأتعلم كل ما يمكنني عن الموضوع", traits: ["curious", "intellectual"] },
    ],
  },
  {
    id: 2,
    question: "ما الذي يجعلك تشعرين بالفخر أكثر؟",
    options: [
      { text: "مساعدة الآخرين وتغيير حياتهم للأفضل", traits: ["compassionate", "leader"] },
      { text: "تحقيق إنجاز علمي أو مهني", traits: ["intellectual", "ambitious"] },
      { text: "الدفاع عن قضية أؤمن بها", traits: ["brave", "passionate"] },
      { text: "إلهام الآخرين وتشجيعهم", traits: ["inspiring", "social"] },
    ],
  },
  {
    id: 3,
    question: "كيف تصفين علاقتك بالآخرين؟",
    options: [
      { text: "أحب القيادة وتوجيه الفريق", traits: ["leader", "strategic"] },
      { text: "أفضل العمل بهدوء خلف الكواليس", traits: ["calm", "intellectual"] },
      { text: "أحب التواصل والتعاون مع الجميع", traits: ["social", "compassionate"] },
      { text: "أركز على هدفي بغض النظر عن رأي الآخرين", traits: ["brave", "ambitious"] },
    ],
  },
  {
    id: 4,
    question: "لو كان بإمكانك تغيير شيء في العالم، ماذا سيكون؟",
    options: [
      { text: "القضاء على الظلم وعدم المساواة", traits: ["passionate", "brave"] },
      { text: "نشر التعليم والمعرفة للجميع", traits: ["intellectual", "compassionate"] },
      { text: "تمكين المرأة في كل مكان", traits: ["leader", "inspiring"] },
      { text: "حل المشاكل الصحية والعلمية", traits: ["curious", "ambitious"] },
    ],
  },
  {
    id: 5,
    question: "ما هي أكثر صفة تميزك؟",
    options: [
      { text: "الشجاعة وعدم الخوف من المواجهة", traits: ["brave", "passionate"] },
      { text: "الحكمة والتفكير العميق", traits: ["wise", "calm"] },
      { text: "الإبداع والتفكير خارج الصندوق", traits: ["creative", "curious"] },
      { text: "العطف والاهتمام بالآخرين", traits: ["compassionate", "social"] },
    ],
  },
  {
    id: 6,
    question: "كيف تتعاملين مع الفشل؟",
    options: [
      { text: "أتعلم منه وأحاول بطريقة مختلفة", traits: ["strategic", "wise"] },
      { text: "أستمر في المحاولة حتى أنجح", traits: ["brave", "ambitious"] },
      { text: "أطلب المساعدة من من حولي", traits: ["social", "compassionate"] },
      { text: "أحلل ما حدث وأفهم السبب", traits: ["intellectual", "curious"] },
    ],
  },
  {
    id: 7,
    question: "ما هو أكثر شيء تستمتعين به في وقت فراغك؟",
    options: [
      { text: "القراءة والتعلم عن أشياء جديدة", traits: ["intellectual", "curious"] },
      { text: "العمل التطوعي ومساعدة المجتمع", traits: ["compassionate", "leader"] },
      { text: "ممارسة هواية إبداعية", traits: ["creative", "calm"] },
      { text: "التخطيط لمشاريع ومغامرات جديدة", traits: ["ambitious", "active"] },
    ],
  },
  {
    id: 8,
    question: "كيف تصفين أسلوبك في التواصل؟",
    options: [
      { text: "مباشرة وواضحة في كلامي", traits: ["brave", "leader"] },
      { text: "دبلوماسية وأختار كلماتي بعناية", traits: ["wise", "strategic"] },
      { text: "عاطفية وأعبر عن مشاعري", traits: ["passionate", "inspiring"] },
      { text: "منطقية وأعتمد على الحقائق", traits: ["intellectual", "calm"] },
    ],
  },
]

const historicalWomen: HistoricalWoman[] = [
  {
    name: "Cleopatra",
    arabicName: "كليوباترا",
    description: "ملكة مصر القديمة، عُرفت بذكائها السياسي وقدرتها على القيادة وحماية مملكتها",
    traits: ["leader", "strategic", "wise", "ambitious"],
    quote: "أنا لن أُرى منتصرة في موكب النصر",
    era: "69-30 ق.م",
  },
  {
    name: "Marie Curie",
    arabicName: "ماري كوري",
    description: "عالمة فيزياء وكيمياء، أول امرأة تفوز بجائزة نوبل والوحيدة التي فازت في مجالين مختلفين",
    traits: ["intellectual", "curious", "ambitious", "brave"],
    quote: "لا شيء في الحياة يجب أن يُخشى، بل يجب أن يُفهم فقط",
    era: "1867-1934",
  },
  {
    name: "Malala Yousafzai",
    arabicName: "ملالا يوسفزاي",
    description: "ناشطة باكستانية في مجال تعليم الإناث وأصغر حائزة على جائزة نوبل للسلام",
    traits: ["brave", "passionate", "inspiring", "leader"],
    quote: "قلم واحد، كتاب واحد، طفل واحد، ومعلم واحد يمكنهم تغيير العالم",
    era: "1997-الآن",
  },
  {
    name: "Mother Teresa",
    arabicName: "الأم تيريزا",
    description: "راهبة ومبشرة كاثوليكية، كرست حياتها لخدمة الفقراء والمرضى في الهند",
    traits: ["compassionate", "social", "calm", "wise"],
    quote: "إذا حكمت على الناس، فلن يكون لديك وقت لتحبهم",
    era: "1910-1997",
  },
  {
    name: "Frida Kahlo",
    arabicName: "فريدا كاهلو",
    description: "رسامة مكسيكية، تحدت الألم والمعاناة وحولتها إلى فن خالد يلهم الملايين",
    traits: ["creative", "passionate", "brave", "inspiring"],
    quote: "الأقدام لماذا أحتاجها إن كان لدي أجنحة لأطير",
    era: "1907-1954",
  },
  {
    name: "Rosa Parks",
    arabicName: "روزا باركس",
    description: "ناشطة حقوق مدنية أمريكية، رفضت التنازل عن مقعدها في الحافلة وأشعلت ثورة",
    traits: ["brave", "calm", "passionate", "leader"],
    quote: "كلما امتثلت أكثر، كلما طُلب مني المزيد من الامتثال",
    era: "1913-2005",
  },
  {
    name: "Hatshepsut",
    arabicName: "حتشبسوت",
    description: "فرعونة مصرية حكمت مصر وقادتها لعصر من الازدهار والبناء",
    traits: ["leader", "strategic", "ambitious", "wise"],
    quote: "أنا أمرت ببناء هذا المعبد ليخلد ذكرى والدي آمون",
    era: "1507-1458 ق.م",
  },
  {
    name: "Jane Austen",
    arabicName: "جين أوستن",
    description: "كاتبة إنجليزية، غيرت أدب الرواية وناقشت قضايا المرأة في عصرها",
    traits: ["intellectual", "creative", "wise", "social"],
    quote: "لا توجد متعة في الحياة تعادل متعة القراءة",
    era: "1775-1817",
  },
]

export function PersonalityQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[][]>([])
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [result, setResult] = useState<HistoricalWoman | null>(null)

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex)
  }

  const handleNext = () => {
    if (selectedOption === null) return

    const newAnswers = [...answers, questions[currentQuestion].options[selectedOption].traits]
    setAnswers(newAnswers)
    setSelectedOption(null)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateResult(newAnswers)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setAnswers(answers.slice(0, -1))
      setSelectedOption(null)
    }
  }

  const calculateResult = (allAnswers: string[][]) => {
    const traitCounts: Record<string, number> = {}
    
    allAnswers.flat().forEach((trait) => {
      traitCounts[trait] = (traitCounts[trait] || 0) + 1
    })

    let bestMatch = historicalWomen[0]
    let highestScore = 0

    historicalWomen.forEach((woman) => {
      let score = 0
      woman.traits.forEach((trait) => {
        score += traitCounts[trait] || 0
      })
      if (score > highestScore) {
        highestScore = score
        bestMatch = woman
      }
    })

    setResult(bestMatch)
    setShowResult(true)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setSelectedOption(null)
    setShowResult(false)
    setResult(null)
  }

  const shareResult = () => {
    if (result) {
      const text = `اكتشفت أنني أشبه ${result.arabicName} في يوم المرأة العالمي! جربي الاختبار أنتِ أيضاً`
      if (navigator.share) {
        navigator.share({
          title: "نتيجة اختبار يوم المرأة العالمي",
          text: text,
        })
      } else {
        navigator.clipboard.writeText(text)
        alert("تم نسخ النتيجة!")
      }
    }
  }

  if (showResult && result) {
    return (
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-card border-border/50 backdrop-blur-sm overflow-hidden relative">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-silver/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-4">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm text-silver">نتيجتك</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  <span className="text-foreground">أنتِ تشبهين</span>
                </h2>
                <h3 className="text-4xl md:text-5xl font-bold bg-gradient-to-l from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                  {result.arabicName}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">{result.era}</p>
              </div>

              <div className="bg-secondary/50 rounded-xl p-6 mb-6">
                <p className="text-foreground leading-relaxed text-lg">
                  {result.description}
                </p>
              </div>

              <div className="border-r-4 border-primary pr-4 mb-8">
                <p className="text-silver italic text-lg">{`"${result.quote}"`}</p>
                <p className="text-muted-foreground text-sm mt-2">- {result.arabicName}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={shareResult}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Share2 className="w-4 h-4 ml-2" />
                  شاركي النتيجة
                </Button>
                <Button
                  onClick={resetQuiz}
                  variant="outline"
                  className="flex-1 border-silver/30 text-silver hover:bg-silver/10"
                >
                  <RotateCcw className="w-4 h-4 ml-2" />
                  أعيدي الاختبار
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-silver">اختبار الشخصية</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            اكتشفي أي امرأة تاريخية تشبهين
          </h2>
          <p className="text-muted-foreground">
            أجيبي على الأسئلة التالية لمعرفة أي امرأة ملهمة تشبه شخصيتك
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>السؤال {currentQuestion + 1} من {questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-l from-primary to-primary/60 transition-all duration-500 ease-out"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-8 bg-card border-border/50 backdrop-blur-sm">
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8">
            {questions[currentQuestion].question}
          </h3>

          <div className="space-y-4 mb-8">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                className={cn(
                  "w-full p-4 rounded-xl text-right transition-all duration-300",
                  "border-2",
                  selectedOption === index
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border/50 bg-secondary/30 text-muted-foreground hover:border-primary/50 hover:bg-secondary/50"
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                      selectedOption === index
                        ? "border-primary bg-primary"
                        : "border-muted-foreground"
                    )}
                  >
                    {selectedOption === index && (
                      <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                    )}
                  </div>
                  <span className="flex-1">{option.text}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4">
            <Button
              onClick={handlePrevious}
              variant="outline"
              disabled={currentQuestion === 0}
              className="border-border/50 text-muted-foreground hover:bg-secondary"
            >
              <ChevronRight className="w-4 h-4 ml-2" />
              السابق
            </Button>
            <Button
              onClick={handleNext}
              disabled={selectedOption === null}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {currentQuestion === questions.length - 1 ? "اكتشفي النتيجة" : "التالي"}
              <ChevronLeft className="w-4 h-4 mr-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
