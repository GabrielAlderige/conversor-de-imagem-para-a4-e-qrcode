"use server"

import QRCode from "qrcode"

export async function generateQRCode(text: string) {
  try {
    if (!text || text.trim().length === 0) {
      return { success: false, error: "No text provided" }
    }

    // Generate QR code as data URL
    const qrCodeDataUrl = await QRCode.toDataURL(text, {
      errorCorrectionLevel: "L",
      type: "image/png",
      width: 512,
      margin: 4,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })

    return { success: true, imageUrl: qrCodeDataUrl }
  } catch (error) {
    console.error("Error generating QR code:", error)
    return { success: false, error: "Failed to generate QR code" }
  }
}
