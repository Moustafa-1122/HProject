import QRCode from "qrcode";

export class QrService {
  static async generatePng(siteUrl: string) {
    return QRCode.toBuffer(siteUrl, {
      type: "png",
      width: 1024,              // دقة عالية للطباعة
      margin: 2,
      errorCorrectionLevel: "M", // بيتحمّل خدش أو اتساخ بسيط
    });
  }
}