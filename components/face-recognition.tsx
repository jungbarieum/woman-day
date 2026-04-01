"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Camera, Upload, X, RotateCcw, Sparkles, Share2 } from "lucide-react"

interface HistoricalWomanFace {
  name: string
  arabicName: string
  description: string
  field: string
  matchReason: string
}

const historicalWomenFaces: HistoricalWomanFace[] = [
  {
    name: "Nefertiti",
    arabicName: "نفرتيتي",
    description: "ملكة مصر القديمة وأيقونة الجمال الأبدي، عُرفت بتأثيرها الديني والسياسي",
    field: "الملوك والقيادة",
    matchReason: "ملامحك تعكس الأناقة والجاذبية الملكية",
  },
  {
    name: "Fatima al-Fihri",
    arabicName: "فاطمة الفهري",
    description: "مؤسسة جامعة القرويين، أقدم جامعة في العالم لا تزال تعمل حتى اليوم",
    field: "التعليم والعلم",
    matchReason: "وجهك يحمل ملامح الحكمة والذكاء",
  },
  {
    name: "Scheherazade",
    arabicName: "شهرزاد",
    description: "راوية الحكايات الأسطورية في ألف ليلة وليلة، رمز الذكاء والحكمة",
    field: "الأدب والفن",
    matchReason: "عيناك تحكيان قصصاً من الخيال الواسع",
  },
  {
    name: "Khadija bint Khuwaylid",
    arabicName: "خديجة بنت خويلد",
    description: "أول من آمن بالنبي محمد، سيدة أعمال ناجحة ورائدة في التجارة",
    field: "التجارة والإيمان",
    matchReason: "تعبيرات وجهك تدل على القوة والإيمان الراسخ",
  },
  {
    name: "Shajarat al-Durr",
    arabicName: "شجرة الدر",
    description: "سلطانة مصر التي حكمت وقادت الجيوش ضد الصليبيين",
    field: "الحكم والقيادة",
    matchReason: "ملامحك تعكس الشجاعة والقيادة الحكيمة",
  },
  {
    name: "Rufaida Al-Aslamia",
    arabicName: "رفيدة الأسلمية",
    description: "أول ممرضة في الإسلام، أسست أول مستشفى ميداني متنقل",
    field: "الطب والرعاية",
    matchReason: "وجهك يعكس الرحمة والعطاء",
  },
  {
    name: "Sitt al-Mulk",
    arabicName: "ست الملك",
    description: "أميرة فاطمية حكمت مصر بحكمة وأدارت شؤون الدولة ببراعة",
    field: "السياسة والدبلوماسية",
    matchReason: "ملامحك تحمل سمات الحكمة والدهاء",
  },
  {
    name: "Lubna of Cordoba",
    arabicName: "لبنى القرطبية",
    description: "عالمة رياضيات وكاتبة أندلسية، أشرفت على المكتبة الملكية",
    field: "العلوم والأدب",
    matchReason: "عيناك تنبض بالذكاء والفضول العلمي",
  },
]

export function FaceRecognition() {
  const [image, setImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<HistoricalWomanFace | null>(null)
  const [matchPercentage, setMatchPercentage] = useState(0)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImage(e.target?.result as string)
        setResult(null)
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    setCameraError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      })
      streamRef.current = stream
      setShowCamera(true)
      
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      }, 100)
    } catch (error) {
      console.error("[v0] Camera error:", error)
      setCameraError("لم نتمكن من الوصول للكاميرا. يرجى التحقق من الإذن أو استخدام رفع صورة.")
    }
  }

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setShowCamera(false)
  }, [])

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas")
      canvas.width = videoRef.current.videoWidth
      canvas.height = videoRef.current.videoHeight
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0)
        setImage(canvas.toDataURL("image/jpeg"))
        setResult(null)
        stopCamera()
      }
    }
  }

  const analyzeImage = async () => {
    if (!image) return

    setIsAnalyzing(true)
    
    // Simulate analysis with random selection based on image hash
    await new Promise((resolve) => setTimeout(resolve, 2500))
    
    // Create a simple hash from the image to get consistent results for same image
    let hash = 0
    for (let i = 0; i < Math.min(image.length, 1000); i++) {
      const char = image.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash
    }
    
    const index = Math.abs(hash) % historicalWomenFaces.length
    const percentage = 75 + (Math.abs(hash) % 20)
    
    setResult(historicalWomenFaces[index])
    setMatchPercentage(percentage)
    setIsAnalyzing(false)
  }

  const reset = () => {
    setImage(null)
    setResult(null)
    setMatchPercentage(0)
    stopCamera()
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const shareResult = () => {
    if (result) {
      const text = `اكتشفت أنني أشبه ${result.arabicName} بنسبة ${matchPercentage}% في يوم المرأة العالمي!`
      if (navigator.share) {
        navigator.share({
          title: "نتيجة التشابه",
          text: text,
        })
      } else {
        navigator.clipboard.writeText(text)
        alert("تم نسخ النتيجة!")
      }
    }
  }

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-4">
            <Camera className="w-4 h-4 text-primary" />
            <span className="text-sm text-silver">التعرف على الوجه</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            اكتشفي من تشبهين من النساء العظيمات
          </h2>
          <p className="text-muted-foreground">
            ارفعي صورتك أو التقطي سيلفي لمعرفة أي امرأة تاريخية تشبهين
          </p>
        </div>

        <Card className="p-8 bg-card border-border/50 backdrop-blur-sm">
          {/* Camera View */}
          {showCamera && (
            <div className="relative mb-6">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full aspect-[4/3] rounded-xl object-cover bg-secondary"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
                <Button
                  onClick={capturePhoto}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-16 h-16"
                >
                  <Camera className="w-6 h-6" />
                </Button>
                <Button
                  onClick={stopCamera}
                  variant="outline"
                  size="lg"
                  className="border-border/50 rounded-full w-16 h-16"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
            </div>
          )}

          {/* Image Preview or Upload Area */}
          {!showCamera && !image && (
            <div className="mb-6">
              <div className="border-2 border-dashed border-border/50 rounded-xl p-12 text-center hover:border-primary/50 transition-colors">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Upload className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  ارفعي صورتك
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  اسحبي الصورة هنا أو اختاري من الخيارات أدناه
                </p>
                
                {cameraError && (
                  <p className="text-destructive text-sm mb-4">{cameraError}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="outline"
                    className="border-silver/30 text-silver hover:bg-silver/10"
                  >
                    <Upload className="w-4 h-4 ml-2" />
                    اختاري صورة
                  </Button>
                  <Button
                    onClick={startCamera}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Camera className="w-4 h-4 ml-2" />
                    التقطي سيلفي
                  </Button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* Image Preview */}
          {image && !result && (
            <div className="mb-6">
              <div className="relative">
                <img
                  src={image}
                  alt="صورتك"
                  className="w-full max-h-96 object-contain rounded-xl"
                />
                <button
                  onClick={reset}
                  className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>
              
              <div className="mt-6 flex justify-center">
                <Button
                  onClick={analyzeImage}
                  disabled={isAnalyzing}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin ml-2" />
                      جارٍ التحليل...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 ml-2" />
                      اكتشفي الشبيهة
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="flex-shrink-0">
                    <img
                      src={image!}
                      alt="صورتك"
                      className="w-32 h-32 rounded-xl object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-muted-foreground">نسبة التشابه</span>
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-bold">
                        {matchPercentage}%
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                      أنتِ تشبهين
                    </h3>
                    <h4 className="text-3xl md:text-4xl font-bold bg-gradient-to-l from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                      {result.arabicName}
                    </h4>
                    <p className="text-silver text-sm mt-1">{result.field}</p>
                  </div>
                </div>

                <div className="bg-secondary/50 rounded-xl p-6 mb-6">
                  <p className="text-foreground leading-relaxed mb-4">
                    {result.description}
                  </p>
                  <p className="text-silver italic">
                    {result.matchReason}
                  </p>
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
                    onClick={reset}
                    variant="outline"
                    className="flex-1 border-silver/30 text-silver hover:bg-silver/10"
                  >
                    <RotateCcw className="w-4 h-4 ml-2" />
                    جربي صورة أخرى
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
