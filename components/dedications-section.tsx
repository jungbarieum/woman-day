"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Heart, Sparkles, Copy, RefreshCw, Share2, Check } from "lucide-react"

interface Relationship {
  id: string
  label: string
  icon: string
}

const relationships: Relationship[] = [
  { id: "mother", label: "أمي", icon: "❤️" },
  { id: "sister", label: "أختي", icon: "💕" },
  { id: "friend", label: "صديقتي", icon: "💜" },
  { id: "wife", label: "زوجتي", icon: "💖" },
  { id: "daughter", label: "ابنتي", icon: "🌸" },
  { id: "grandmother", label: "جدتي", icon: "🌹" },
  { id: "aunt", label: "خالتي/عمتي", icon: "💐" },
  { id: "colleague", label: "زميلتي", icon: "⭐" },
  { id: "teacher", label: "معلمتي", icon: "📚" },
  { id: "other", label: "امرأة مميزة", icon: "✨" },
]

const messageTemplates: Record<string, string[]> = {
  mother: [
    "إلى {name}، أمي الحبيبة، أنتِ النور الذي يضيء حياتي والقلب الذي ينبض بالحب. كل يوم معك هو هدية من السماء.",
    "يا {name}، يا من علمتني معنى الحب غير المشروط، شكراً لأنك كنتِ دائماً سندي وملاذي الآمن.",
    "{name}، أنتِ البطلة الخارقة في حياتي، بدونك لما كنت أنا اليوم. أحبك أكثر مما يمكن للكلمات أن تعبر.",
    "إلى أغلى إنسانة، {name}، حبك هو الوقود الذي يدفعني للأمام. كل عام وأنتِ أجمل وأقوى وأكثر إشراقاً.",
    "يا {name}، يا صاحبة القلب الكبير، شكراً على كل تضحية وكل دمعة وكل ابتسامة. أنتِ معجزتي اليومية.",
  ],
  sister: [
    "إلى {name}، أختي وصديقتي الأبدية، شكراً لأنك تجعلين الحياة مغامرة جميلة. أحبك للقمر وما بعده!",
    "{name}، أنتِ النصف الآخر من قلبي، الضحكات معك لا تُنسى والذكريات معك كنز. أحبك كثيراً!",
    "يا {name}، يا شريكة الطفولة وأسرار القلب، شكراً لأنك دائماً بجانبي. أنتِ أفضل أخت في العالم.",
    "إلى أختي الغالية {name}، معك تعلمت أن الأخوة نعمة وأن الصداقة مع الأخت هي أجمل علاقة.",
    "{name}، أنتِ المرآة التي أرى فيها أفضل نسخة من نفسي. شكراً لدعمك الدائم وحبك اللامتناهي.",
  ],
  friend: [
    "إلى {name}، صديقتي الرائعة، شكراً لأنك تجعلين الأيام الصعبة أسهل والأيام الجميلة أجمل.",
    "{name}، أنتِ الصديقة التي يتمناها الجميع، شكراً لأنك اخترتِ أن تكوني في حياتي.",
    "يا {name}، صداقتنا كنز لا يُقدر بثمن. شكراً لكونك دائماً الأذن التي تسمع والقلب الذي يفهم.",
    "إلى صديقتي {name}، معك تعلمت أن الصداقة الحقيقية لا تعرف المسافات ولا تتأثر بالظروف.",
    "{name}، أنتِ ملاكي الحارس ورفيقة دربي. شكراً لكل لحظة ضحك وكل مشورة وكل دعم.",
  ],
  wife: [
    "إلى {name}، حبيبتي وشريكة عمري، كل يوم معك هو فصل جديد من قصة حب لا تنتهي. أحبك للأبد.",
    "{name}، أنتِ الأمان في عالم مضطرب والسكينة في قلب العاصفة. شكراً لاختيارك لي.",
    "يا {name}، يا نصفي الآخر، شكراً لأنك تجعلين منزلنا جنة وحياتنا سعادة لا تنتهي.",
    "إلى زوجتي الغالية {name}، أنتِ أجمل قرار اتخذته في حياتي. أحبك أكثر كل يوم.",
    "{name}، بوجودك اكتملت حياتي وبابتسامتك تشرق أيامي. أنتِ كل شيء جميل في عالمي.",
  ],
  daughter: [
    "إلى {name}، ابنتي الحبيبة، أنتِ أجمل هدية أعطتني إياها الحياة. فخورة بك دائماً وأبداً.",
    "{name}، يا قطعة من قلبي، شاهدتك تكبرين وفي كل يوم أقع في حبك أكثر. أنتِ نجمتي الساطعة.",
    "يا {name}، يا حبيبة قلبي، أتمنى لك كل السعادة في العالم. أنتِ تستحقين الأفضل دائماً.",
    "إلى ابنتي الرائعة {name}، أنتِ الأمل الذي يجعلني أستيقظ كل صباح بابتسامة. أحبك بلا حدود.",
    "{name}، كنتِ أجمل مفاجأة في حياتي وستظلين أغلى ما أملك. فخر لا ينتهي بك يا صغيرتي.",
  ],
  grandmother: [
    "إلى {name}، جدتي الحبيبة، أنتِ كنز من الحكمة والحب. شكراً على كل ذكرى جميلة صنعتِها معي.",
    "{name}، يا صاحبة القلب الكبير والحضن الدافئ، حبك هو أساس قوتي ومصدر سعادتي.",
    "يا {name}، يا جدتي الغالية، قصصك علمتني والدعوات منك حفظتني. أحبك أكثر مما تعلمين.",
    "إلى جدتي {name}، أنتِ الجذور التي نبتت منها شجرة عائلتنا القوية. شكراً لكل شيء.",
    "{name}، في عينيك أرى تاريخاً من الحب وفي يديك ألمس العطاء اللامتناهي. أحبك جداً.",
  ],
  aunt: [
    "إلى {name}، خالتي/عمتي الحبيبة، شكراً لأنك دائماً بجانبي بحبك ودعمك. أنتِ نعمة في حياتي.",
    "{name}، أنتِ الخالة/العمة التي يتمناها الجميع، شكراً لكل لحظة حب وكل نصيحة قيمة.",
    "يا {name}، معك تعلمت أن العائلة هي السند الحقيقي في الحياة. أحبك كثيراً.",
    "إلى {name}، شكراً لأنك تضيفين البهجة لكل مناسبة والحب لكل لقاء. أنتِ مميزة جداً.",
    "{name}، وجودك في حياتنا نعمة كبيرة. شكراً لقلبك الكبير وحضنك الدافئ.",
  ],
  colleague: [
    "إلى {name}، زميلتي الرائعة، شكراً لجعل العمل أمتع والأيام الصعبة أسهل. أنتِ كنز حقيقي.",
    "{name}، معك تعلمت أن زملاء العمل يمكن أن يصبحوا أصدقاء للعمر. شكراً لكل دعم ومساندة.",
    "يا {name}، نجاحاتك تلهمني وروحك الإيجابية تشجعني. سعيدة بالعمل معك.",
    "إلى زميلتي {name}، شكراً لكل مشروع عملنا عليه معاً وكل تحدٍ واجهناه سوية.",
    "{name}، أنتِ مثال للمرأة القوية والناجحة. فخورة بمعرفتك وبالعمل بجانبك.",
  ],
  teacher: [
    "إلى {name}، معلمتي الفاضلة، شكراً لأنك فتحتِ لي أبواب المعرفة وعلمتني أن أحلم بلا حدود.",
    "{name}، أنتِ المعلمة التي تركت بصمة في قلبي قبل عقلي. شكراً لصبرك وتفانيك.",
    "يا {name}، بفضلك اكتشفت شغفي وطموحي. شكراً لكل درس وكل نصيحة قيمة.",
    "إلى معلمتي {name}، أنتِ منارة علم وأخلاق. شكراً لتأثيرك الإيجابي على حياتي.",
    "{name}، كلماتك لا تزال ترن في أذني ودروسك لا تزال تنير طريقي. شكراً من أعماق قلبي.",
  ],
  other: [
    "إلى {name}، المرأة المميزة، شكراً لأنك تلهمين كل من حولك بقوتك وجمال روحك.",
    "{name}، أنتِ مثال للمرأة التي تصنع الفرق في هذا العالم. شكراً لوجودك.",
    "يا {name}، قوتك ملهمة وقلبك كبير. شكراً لأنك تجعلين العالم مكاناً أفضل.",
    "إلى {name}، في يوم المرأة العالمي أحتفي بك وبكل امرأة مميزة مثلك.",
    "{name}، أنتِ دليل على أن المرأة يمكنها تحقيق المستحيل. استمري في التألق!",
  ],
}

export function DedicationsSection() {
  const [name, setName] = useState("")
  const [selectedRelationship, setSelectedRelationship] = useState<string | null>(null)
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const generateMessage = () => {
    if (!name.trim() || !selectedRelationship) return

    const templates = messageTemplates[selectedRelationship]
    const randomIndex = Math.floor(Math.random() * templates.length)
    const message = templates[randomIndex].replace(/{name}/g, name.trim())
    setGeneratedMessage(message)
  }

  const regenerateMessage = () => {
    generateMessage()
  }

  const copyMessage = async () => {
    if (generatedMessage) {
      await navigator.clipboard.writeText(generatedMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const shareMessage = () => {
    if (generatedMessage) {
      if (navigator.share) {
        navigator.share({
          title: "إهداء يوم المرأة العالمي",
          text: generatedMessage,
        })
      } else {
        copyMessage()
      }
    }
  }

  const reset = () => {
    setName("")
    setSelectedRelationship(null)
    setGeneratedMessage(null)
    setCopied(false)
  }

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-4">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm text-silver">الإهداءات</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            أهدي روحا لامرأة مميزة
          </h2>
          <p className="text-muted-foreground">
          إختار علاقتك بها وسنساعدك في إهداءها روحاً هي نورها
          </p>
        </div>

        <Card className="p-8 bg-card border-border/50 backdrop-blur-sm">
          {!generatedMessage ? (
            <>
              {/* Name Input */}
              <div className="mb-8">
                <label className="block text-foreground font-medium mb-3">
                  اسم الجوهرة
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="أدخلي اسمها هنا..."
                  className="bg-secondary/50 border-border/50 text-foreground placeholder:text-muted-foreground text-lg py-6"
                />
              </div>

              {/* Relationship Selection */}
              <div className="mb-8">
                <label className="block text-foreground font-medium mb-3">
                  علاقتك بها
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {relationships.map((rel) => (
                    <button
                      key={rel.id}
                      onClick={() => setSelectedRelationship(rel.id)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all duration-300 text-center",
                        selectedRelationship === rel.id
                          ? "border-primary bg-primary/10"
                          : "border-border/50 bg-secondary/30 hover:border-primary/50"
                      )}
                    >
                      <span className="text-2xl block mb-1">{rel.icon}</span>
                      <span
                        className={cn(
                          "text-sm",
                          selectedRelationship === rel.id
                            ? "text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {rel.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={generateMessage}
                disabled={!name.trim() || !selectedRelationship}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg"
              >
                <Sparkles className="w-5 h-5 ml-2" />
                توليد الرسالة
              </Button>
            </>
          ) : (
            <div className="relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30">
                    <Heart className="w-4 h-4 text-primary" />
                    <span className="text-sm text-silver">رسالتك جاهزة</span>
                  </div>
                </div>

                {/* Message Display */}
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-6 mb-6 border border-primary/20">
                  <p className="text-lg text-foreground leading-relaxed text-center">
                    {generatedMessage}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <Button
                    onClick={copyMessage}
                    variant="outline"
                    className="border-silver/30 text-silver hover:bg-silver/10"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 ml-2" />
                        تم النسخ!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 ml-2" />
                        نسخ الرسالة
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={shareMessage}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Share2 className="w-4 h-4 ml-2" />
                    مشاركة
                  </Button>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={regenerateMessage}
                    variant="outline"
                    className="flex-1 border-border/50 text-muted-foreground hover:bg-secondary"
                  >
                    <RefreshCw className="w-4 h-4 ml-2" />
                    رسالة مختلفة
                  </Button>
                  <Button
                    onClick={reset}
                    variant="outline"
                    className="flex-1 border-border/50 text-muted-foreground hover:bg-secondary"
                  >
                    إهداء جديد
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
