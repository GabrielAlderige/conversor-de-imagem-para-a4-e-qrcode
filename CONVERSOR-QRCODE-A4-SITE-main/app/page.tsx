"use client"

import type React from "react"

import { useState } from "react"
import { Upload, QrCode, ImageIcon, Download, Github, Phone } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { generateQRCode } from "@/app/actions/generate-qr"

export default function Home() {
  const [a4Image, setA4Image] = useState<string | null>(null)
  const [qrImage, setQrImage] = useState<string | null>(null)
  const [isProcessingA4, setIsProcessingA4] = useState(false)
  const [isProcessingQR, setIsProcessingQR] = useState(false)
  const [qrText, setQrText] = useState("")

  const handleA4Upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsProcessingA4(true)
    try {
      const img = new Image()
      const reader = new FileReader()

      reader.onload = (event) => {
        img.onload = () => {
          const a4WidthPx = 2480
          const a4HeightPx = 3508

          const imgRatio = img.width / img.height
          const targetRatio = a4WidthPx / a4HeightPx

          let newWidth: number
          let newHeight: number

          if (imgRatio > targetRatio) {
            newWidth = a4WidthPx
            newHeight = Math.round(a4WidthPx / imgRatio)
          } else {
            newHeight = a4HeightPx
            newWidth = Math.round(a4HeightPx * imgRatio)
          }

          const canvas = document.createElement("canvas")
          canvas.width = a4WidthPx
          canvas.height = a4HeightPx
          const ctx = canvas.getContext("2d")

          if (ctx) {
            ctx.fillStyle = "#ffffff"
            ctx.fillRect(0, 0, a4WidthPx, a4HeightPx)

            const xPos = Math.round((a4WidthPx - newWidth) / 2)
            const yPos = Math.round((a4HeightPx - newHeight) / 2)

            ctx.drawImage(img, xPos, yPos, newWidth, newHeight)

            const imageUrl = canvas.toDataURL("image/jpeg", 0.95)
            setA4Image(imageUrl)
          }

          setIsProcessingA4(false)
        }

        img.onerror = () => {
          console.error("Error loading image")
          setIsProcessingA4(false)
        }

        if (event.target?.result) {
          img.src = event.target.result as string
        }
      }

      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Error converting to A4:", error)
      setIsProcessingA4(false)
    }
  }

  const handleQRGenerate = async () => {
    if (!qrText.trim()) return

    setIsProcessingQR(true)
    try {
      const result = await generateQRCode(qrText)
      if (result.success && result.imageUrl) {
        setQrImage(result.imageUrl)
      }
    } catch (error) {
      console.error("[v0] Error generating QR code:", error)
    } finally {
      setIsProcessingQR(false)
    }
  }

  const downloadImage = (imageUrl: string, filename: string) => {
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = filename
    link.click()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-blue-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="relative z-10">
        <header className="border-b border-blue-900/30 backdrop-blur-sm bg-black/20">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center animate-pulse">
                  <ImageIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Image Tools</h1>
                  <p className="text-sm text-blue-400">Professional Image Processing</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <a
                  href={`https://wa.me/5535998416972`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-300 hover:text-blue-200 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">(35) 99841-6972</span>
                </a>
                <a
                  href="https://github.com/GabrielAlderige"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-300 hover:text-blue-200 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span className="hidden sm:inline">GabrielAlderige</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                Ferramentas de Processamento de Imagens
              </h2>
              <p className="text-lg text-blue-200/80 max-w-2xl mx-auto">
                Converta imagens para formato A4 de impressão ou gere QR codes personalizados com qualidade profissional
              </p>
            </div>

            <Tabs defaultValue="a4" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-slate-900/50 backdrop-blur-sm border border-blue-900/30 mb-8">
                <TabsTrigger
                  value="a4"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Converter para A4
                </TabsTrigger>
                <TabsTrigger
                  value="qr"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  Gerar QR Code
                </TabsTrigger>
              </TabsList>

              <TabsContent value="a4" className="animate-fade-in">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-slate-900/50 backdrop-blur-sm border-blue-900/30 hover:border-blue-700/50 transition-all duration-300">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Upload da Imagem</h3>
                        <p className="text-sm text-blue-300/80">
                          Faça upload de uma imagem para converter para formato A4 (300 DPI)
                        </p>
                      </div>

                      <div className="border-2 border-dashed border-blue-700/50 rounded-lg p-8 text-center hover:border-blue-500/70 transition-colors cursor-pointer bg-slate-950/50">
                        <input
                          type="file"
                          id="a4-upload"
                          accept="image/*"
                          onChange={handleA4Upload}
                          className="hidden"
                          disabled={isProcessingA4}
                        />
                        <label htmlFor="a4-upload" className="cursor-pointer">
                          <Upload className="w-12 h-12 mx-auto mb-4 text-blue-400 animate-bounce" />
                          <p className="text-blue-300 font-medium">
                            {isProcessingA4 ? "Processando..." : "Clique para fazer upload"}
                          </p>
                          <p className="text-xs text-blue-400/60 mt-2">JPG, PNG ou JPEG</p>
                        </label>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-slate-900/50 backdrop-blur-sm border-blue-900/30">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Resultado</h3>
                        <p className="text-sm text-blue-300/80">Sua imagem convertida para A4</p>
                      </div>

                      <div className="border border-blue-900/30 rounded-lg p-4 min-h-[300px] flex items-center justify-center bg-slate-950/50">
                        {a4Image ? (
                          <div className="space-y-4 w-full">
                            <img
                              src={a4Image || "/placeholder.svg"}
                              alt="A4 converted"
                              className="w-full h-auto rounded-lg border border-blue-700/30"
                            />
                            <Button
                              onClick={() => downloadImage(a4Image, "imagem-a4.jpg")}
                              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Baixar Imagem A4
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center text-blue-400/50">
                            <ImageIcon className="w-16 h-16 mx-auto mb-2 opacity-30" />
                            <p>Nenhuma imagem processada</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="qr" className="animate-fade-in">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 bg-slate-900/50 backdrop-blur-sm border-blue-900/30 hover:border-blue-700/50 transition-all duration-300">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Gerar QR Code</h3>
                        <p className="text-sm text-blue-300/80">Insira um texto, URL ou dados para gerar seu QR code</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="qr-text" className="text-blue-300">
                            Texto ou URL
                          </Label>
                          <Input
                            id="qr-text"
                            placeholder="https://exemplo.com ou texto qualquer"
                            value={qrText}
                            onChange={(e) => setQrText(e.target.value)}
                            className="bg-slate-950/50 border-blue-900/30 text-white placeholder:text-blue-400/40 focus:border-blue-500"
                          />
                        </div>

                        <Button
                          onClick={handleQRGenerate}
                          disabled={!qrText.trim() || isProcessingQR}
                          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50"
                        >
                          <QrCode className="w-4 h-4 mr-2" />
                          {isProcessingQR ? "Gerando..." : "Gerar QR Code"}
                        </Button>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 bg-slate-900/50 backdrop-blur-sm border-blue-900/30">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">QR Code Gerado</h3>
                        <p className="text-sm text-blue-300/80">Seu QR code personalizado</p>
                      </div>

                      <div className="border border-blue-900/30 rounded-lg p-4 min-h-[300px] flex items-center justify-center bg-slate-950/50">
                        {qrImage ? (
                          <div className="space-y-4 w-full">
                            <div className="bg-white p-4 rounded-lg inline-block mx-auto">
                              <img src={qrImage || "/placeholder.svg"} alt="QR Code" className="w-64 h-64 mx-auto" />
                            </div>
                            <Button
                              onClick={() => downloadImage(qrImage, "qrcode.png")}
                              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Baixar QR Code
                            </Button>
                          </div>
                        ) : (
                          <div className="text-center text-blue-400/50">
                            <QrCode className="w-16 h-16 mx-auto mb-2 opacity-30" />
                            <p>Nenhum QR code gerado</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>

        <footer className="border-t border-blue-900/30 backdrop-blur-sm bg-black/20 mt-20">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center space-y-2">
              <p className="text-blue-300 font-medium">
                Desenvolvido por <span className="text-white font-bold">Gabriel Alderige</span>
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-blue-400/80">
                <a
                  href={`https://wa.me/5535998416972`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  (35) 99841-6972
                </a>
                <span>•</span>
                <a
                  href="https://github.com/GabrielAlderige"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  <Github className="w-3 h-3" />
                  github.com/GabrielAlderige
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
