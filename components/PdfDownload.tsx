'use client'

import { useRef } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function PdfDownload({
  children,
  fileName = 'document.pdf',
  btnLabel = 'Download PDF',
  btnClass = '',
}: {
  children: React.ReactNode
  fileName?: string
  btnLabel?: string
  btnClass?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!ref.current) return
    try {
      const canvas = await html2canvas(ref.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfW = pdf.internal.pageSize.getWidth()
      const pdfH = (canvas.height * pdfW) / canvas.width
      let heightLeft = pdfH
      let position = 0
      const pageH = pdf.internal.pageSize.getHeight()

      pdf.addImage(imgData, 'PNG', 0, position, pdfW, pdfH)
      heightLeft -= pageH
      while (heightLeft > 0) {
        position -= pageH
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, pdfW, pdfH)
        heightLeft -= pageH
      }
      pdf.save(fileName)
    } catch (err) {
      console.error('PDF generation failed:', err)
    }
  }

  return (
    <div>
      <div ref={ref} className="bg-white">
        {children}
      </div>
      <button onClick={handleDownload} className={btnClass || 'mt-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105'}>
        ⬇ {btnLabel}
      </button>
    </div>
  )
}
