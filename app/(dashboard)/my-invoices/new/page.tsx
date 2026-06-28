'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import TemplatePreview from '@/components/TemplatePreview'

const templates = [
  { id: 'standard', name: 'Standard Invoice', style: 'Classic', color: 'from-emerald-500 to-teal-600' },
  { id: 'modern', name: 'Modern Clean', style: 'Modern', color: 'from-blue-500 to-cyan-600' },
  { id: 'minimal', name: 'Minimal Billing', style: 'Minimal', color: 'from-zinc-600 to-zinc-800' },
]

const stepLabels = ['Choose Template', 'Fill Details', 'Preview & Download']

type LineItem = { description: string; quantity: number; rate: number }

export default function NewInvoicePage() {
  const [step, setStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [form, setForm] = useState({
    invoiceNumber: `INV-${Date.now().toString(36).toUpperCase()}`,
    clientName: '',
    clientEmail: '',
    clientAddress: '',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    notes: '',
  })
  const [lineItems, setLineItems] = useState<LineItem[]>([{ description: '', quantity: 1, rate: 0 }])
  const previewRef = useRef<HTMLDivElement>(null)

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleDownload = async () => {
    const { default: jsPDF } = await import('jspdf')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pw = pdf.internal.pageSize.getWidth()
    let y = 25
    const ml = 25

    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(24)
    pdf.text('INVOICE', ml, y)
    y += 6
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.text(form.invoiceNumber, ml, y)
    y += 4
    pdf.text(`Issue Date: ${form.issueDate}`, ml, y)
    y += 4
    if (form.dueDate) { pdf.text(`Due Date: ${form.dueDate}`, ml, y); y += 4 }
    y += 4

    const rightX = pw - ml
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(10)
    pdf.text('Bill To:', ml, y)
    y += 4
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(10)
    pdf.text(form.clientName || 'Client', ml, y)
    y += 4
    if (form.clientEmail) { pdf.text(form.clientEmail, ml, y); y += 4 }
    if (form.clientAddress) { pdf.text(form.clientAddress, ml, y); y += 4 }
    y += 6

    const items = lineItems.filter(li => li.description)
    if (items.length > 0) {
      pdf.setDrawColor(200)
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(9)
      pdf.text('Description', ml, y)
      pdf.text('Qty', rightX - 35, y, { align: 'right' })
      pdf.text('Rate', rightX - 20, y, { align: 'right' })
      pdf.text('Amount', rightX, y, { align: 'right' })
      y += 3
      pdf.line(ml, y, pw - ml, y)
      y += 3

      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      items.forEach((item) => {
        pdf.text(item.description, ml, y)
        pdf.text(String(item.quantity), rightX - 35, y, { align: 'right' })
        pdf.text(`$${item.rate.toFixed(2)}`, rightX - 20, y, { align: 'right' })
        pdf.text(`$${(item.quantity * item.rate).toFixed(2)}`, rightX, y, { align: 'right' })
        y += 5
      })
      y += 3
      pdf.line(ml, y, pw - ml, y)
      y += 4

      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      pdf.text('Subtotal:', rightX - 25, y, { align: 'right' })
      pdf.text(`$${subtotal.toFixed(2)}`, rightX, y, { align: 'right' })
      y += 4
      pdf.text('Tax (10%):', rightX - 25, y, { align: 'right' })
      pdf.text(`$${tax.toFixed(2)}`, rightX, y, { align: 'right' })
      y += 4
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(11)
      pdf.text('Total:', rightX - 25, y, { align: 'right' })
      pdf.text(`$${total.toFixed(2)}`, rightX, y, { align: 'right' })
      y += 6
    }

    if (form.notes) {
      y += 3
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(9)
      pdf.text('Notes:', ml, y)
      y += 4
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      const lines = pdf.splitTextToSize(form.notes, pw - ml * 2)
      pdf.text(lines, ml, y)
    }

    pdf.save(`Invoice_${form.invoiceNumber}.pdf`)
  }

  const updateLineItem = (index: number, field: keyof LineItem, value: string | number) => {
    setLineItems((prev) => {
      const items = [...prev]
      items[index] = { ...items[index], [field]: value as never }
      return items
    })
  }

  const addLineItem = () => setLineItems((prev) => [...prev, { description: '', quantity: 1, rate: 0 }])

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.rate, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const canProceed = () => {
    if (step === 1) return !!selectedTemplate
    if (step === 2) return form.clientName.length > 0 && lineItems.some((li) => li.description)
    return true
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center gap-4">
          <Link href="/my-invoices" className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-sm transition-colors hover:bg-zinc-50">
            ←
          </Link>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 sm:text-2xl">Create New Invoice</h1>
            <p className="text-sm text-zinc-500">Create a professional invoice</p>
          </div>
        </div>

        <div className="mb-8 flex items-center gap-2">
          {stepLabels.map((label, i) => {
            const num = i + 1
            const isActive = step === num
            const isDone = step > num
            return (
              <div key={label} className="flex items-center gap-2">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all ${
                  isActive ? 'bg-emerald-600 text-white shadow-md' : isDone ? 'bg-emerald-500 text-white' : 'bg-zinc-100 text-zinc-400'
                }`}>
                  {isDone ? '✓' : num}
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-emerald-700' : isDone ? 'text-emerald-600' : 'text-zinc-400'}`}>
                  {label}
                </span>
                {i < stepLabels.length - 1 && <span className="mx-1 h-px w-8 bg-zinc-200 sm:w-16" />}
              </div>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-zinc-900">Choose a Template</h2>
                <p className="mt-1 text-sm text-zinc-500">Select an invoice style</p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {templates.map((t) => {
                  const isSelected = selectedTemplate === t.id
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTemplate(t.id)}
                      className={`group relative overflow-hidden rounded-xl border-2 bg-white p-5 text-left shadow-sm transition-all hover:shadow-md ${
                        isSelected ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-zinc-200 hover:border-zinc-300'
                      }`}
                    >
                      {isSelected && <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs text-white">✓</span>}
                      <div className="mb-4 overflow-hidden rounded-lg border border-zinc-100">
                        <TemplatePreview id={t.id} type="invoice" />
                      </div>
                      <h3 className="font-semibold text-zinc-900">{t.name}</h3>
                      <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white ${t.color}`}>{t.style}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900">Invoice Details</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700">Invoice Number</label>
                    <input type="text" value={form.invoiceNumber} onChange={(e) => update('invoiceNumber', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div />
                  <div>
                    <label className="block text-sm font-medium text-zinc-700">Client Name</label>
                    <input type="text" value={form.clientName} onChange={(e) => update('clientName', e.target.value)} placeholder="Client name" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700">Client Email</label>
                    <input type="email" value={form.clientEmail} onChange={(e) => update('clientEmail', e.target.value)} placeholder="client@example.com" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-zinc-700">Client Address</label>
                    <input type="text" value={form.clientAddress} onChange={(e) => update('clientAddress', e.target.value)} placeholder="Client address" className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700">Issue Date</label>
                    <input type="date" value={form.issueDate} onChange={(e) => update('issueDate', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700">Due Date</label>
                    <input type="date" value={form.dueDate} onChange={(e) => update('dueDate', e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-zinc-900">Line Items</h3>
                  <button onClick={addLineItem} className="text-sm font-medium text-emerald-600 hover:text-emerald-700">+ Add Item</button>
                </div>
                <div className="mt-4 space-y-3">
                  {lineItems.map((item, i) => (
                    <div key={i} className="flex flex-wrap gap-3 rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                      <input type="text" value={item.description} onChange={(e) => updateLineItem(i, 'description', e.target.value)} placeholder="Description" className="flex-1 rounded-lg border border-zinc-200 px-4 py-2 text-sm shadow-sm focus:border-emerald-400 focus:outline-none min-w-[200px]" />
                      <input type="number" value={item.quantity} onChange={(e) => updateLineItem(i, 'quantity', Number(e.target.value))} placeholder="Qty" className="w-20 rounded-lg border border-zinc-200 px-3 py-2 text-sm shadow-sm focus:border-emerald-400 focus:outline-none" />
                      <input type="number" value={item.rate} onChange={(e) => updateLineItem(i, 'rate', Number(e.target.value))} placeholder="Rate" className="w-24 rounded-lg border border-zinc-200 px-3 py-2 text-sm shadow-sm focus:border-emerald-400 focus:outline-none" />
                      <div className="flex items-center text-sm font-medium text-zinc-700 w-24 justify-end">
                        ${(item.quantity * item.rate).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-zinc-200 pt-4 text-right">
                  <div className="flex justify-end gap-8 text-sm">
                    <span className="text-zinc-500">Subtotal:</span>
                    <span className="w-24 text-right font-medium text-zinc-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-end gap-8 text-sm">
                    <span className="text-zinc-500">Tax (10%):</span>
                    <span className="w-24 text-right font-medium text-zinc-900">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-end gap-8 text-base font-bold">
                    <span className="text-zinc-900">Total:</span>
                    <span className="w-24 text-right text-emerald-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="mb-2 font-semibold text-zinc-900">Notes</h3>
                <textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} rows={3} placeholder="Payment terms, additional notes..." className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100" />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-zinc-900">Preview & Download</h2>
                <p className="text-sm text-zinc-500">Review your invoice and download as PDF</p>
              </div>

              <div ref={previewRef} className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
                <div className="border-b border-zinc-200 bg-zinc-50 px-6 py-3">
                  <span className="text-sm font-medium text-zinc-700">Invoice {form.invoiceNumber}</span>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between">
                    <div>
                      <h1 className="text-xl font-bold text-zinc-900">INVOICE</h1>
                      <p className="text-sm text-zinc-500">{form.invoiceNumber}</p>
                    </div>
                    <div className="text-right text-sm text-zinc-500">
                      <p>Issue: {form.issueDate}</p>
                      {form.dueDate && <p>Due: {form.dueDate}</p>}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-zinc-200 pt-4">
                    <h3 className="text-sm font-semibold text-zinc-500">Bill To:</h3>
                    <p className="font-medium text-zinc-900">{form.clientName || 'Client Name'}</p>
                    {form.clientEmail && <p className="text-sm text-zinc-500">{form.clientEmail}</p>}
                    {form.clientAddress && <p className="text-sm text-zinc-500">{form.clientAddress}</p>}
                  </div>

                  <table className="mt-6 w-full text-sm">
                    <thead>
                      <tr className="border-b border-zinc-200 text-left text-zinc-500">
                        <th className="pb-2 font-medium">Description</th>
                        <th className="pb-2 font-medium text-right">Qty</th>
                        <th className="pb-2 font-medium text-right">Rate</th>
                        <th className="pb-2 font-medium text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lineItems.filter(li => li.description).map((item, i) => (
                        <tr key={i} className="border-b border-zinc-100">
                          <td className="py-3 text-zinc-900">{item.description}</td>
                          <td className="py-3 text-right text-zinc-700">{item.quantity}</td>
                          <td className="py-3 text-right text-zinc-700">${item.rate.toFixed(2)}</td>
                          <td className="py-3 text-right font-medium text-zinc-900">${(item.quantity * item.rate).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="mt-4 space-y-1 text-right text-sm">
                    <div className="flex justify-end gap-8">
                      <span className="text-zinc-500">Subtotal:</span>
                      <span className="w-24 text-right">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-end gap-8">
                      <span className="text-zinc-500">Tax (10%):</span>
                      <span className="w-24 text-right">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-end gap-8 text-lg font-bold">
                      <span className="text-zinc-900">Total:</span>
                      <span className="w-24 text-right text-emerald-600">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {form.notes && (
                    <div className="mt-4 border-t border-zinc-200 pt-4 text-sm text-zinc-500">
                      <h3 className="font-semibold text-zinc-700">Notes:</h3>
                      <p>{form.notes}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-6 py-4">
                  <p className="text-xs text-zinc-400">Document will be downloaded as PDF</p>
                  <button onClick={handleDownload} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
                    ⬇ Download PDF
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1} className="rounded-xl border border-zinc-200 bg-white px-6 py-2.5 text-sm font-medium text-zinc-600 shadow-sm transition-all hover:bg-zinc-50 disabled:opacity-40">
            ← Back
          </button>
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} disabled={!canProceed()} className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 disabled:opacity-40">
              {step === 1 ? 'Select & Continue →' : 'Preview →'}
            </button>
          ) : (
            <button onClick={handleDownload} className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105">
              ⬇ Download PDF
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
