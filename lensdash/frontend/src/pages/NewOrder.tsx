import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save, Loader2, User, Phone, Calendar, PenLine } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import api from '@/lib/axios'

export default function NewOrder() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [lookupLoading, setLookupLoading] = useState(false)
  
  const [formData, setFormData] = useState({
    customerPhone: '',
    customerName: '',
    deliveryDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    notes: ''
  })

  // Basic phone lookup logic
  useEffect(() => {
    if (formData.customerPhone.length === 10) {
      handlePhoneLookup(formData.customerPhone)
    }
  }, [formData.customerPhone])

  const handlePhoneLookup = async (phone: string) => {
    try {
      setLookupLoading(true)
      const { data } = await api.get(`/customers/by-phone?phone=${phone}`)
      if (data && data.name) {
        setFormData(prev => ({ ...prev, customerName: data.name }))
      }
    } catch (err) {
      console.log("Customer not found, will create new")
    } finally {
      setLookupLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.customerName || !formData.customerPhone) return

    try {
      setLoading(true)
      await api.post('/orders', {
        ...formData,
        deliveryDate: new Date(formData.deliveryDate).toISOString()
      })
      navigate('/orders')
    } catch (err) {
      console.error("Failed to create order", err)
      alert("Failed to create order. Please check your connection.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate(-1)}
          className="rounded-full hover:bg-slate-100"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Button>
        <h1 className="text-xl font-bold text-foreground">New Order</h1>
      </header>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-6 max-w-md mx-auto">
        {/* Phone Input */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-muted-foreground flex items-center gap-2">
            <Phone className="w-4 h-4" /> Phone Number
          </Label>
          <div className="relative">
            <Input 
              id="phone"
              type="tel"
              placeholder="e.g. 9876543210"
              value={formData.customerPhone}
              onChange={(e) => setFormData(prev => ({ ...prev, customerPhone: e.target.value }))}
              className="h-14 text-lg bg-muted/20 border-border rounded-xl pl-4"
              required
              autoFocus
            />
            {lookupLoading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
              </div>
            )}
          </div>
        </div>

        {/* Name Input */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-muted-foreground flex items-center gap-2">
            <User className="w-4 h-4" /> Customer Name
          </Label>
          <Input 
            id="name"
            placeholder="Search or enter name"
            value={formData.customerName}
            onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
            className="h-14 text-lg bg-muted/20 border-border rounded-xl pl-4"
            required
          />
        </div>

        {/* Delivery Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="text-slate-600 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Delivery Date
          </Label>
          <Input 
            id="date"
            type="date"
            value={formData.deliveryDate}
            onChange={(e) => setFormData(prev => ({ ...prev, deliveryDate: e.target.value }))}
            className="h-14 text-lg bg-muted/20 border-border rounded-xl pl-4"
            required
          />
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="text-slate-600 flex items-center gap-2">
            <PenLine className="w-4 h-4" /> Notes (Optional)
          </Label>
          <Input 
            id="notes"
            placeholder="Lens power, frame details..."
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            className="h-14 text-lg bg-muted/20 border-border rounded-xl pl-4"
          />
        </div>

        {/* Action Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border md:relative md:border-none md:p-0">
          <Button 
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl shadow-lg flex items-center justify-center gap-2 text-lg font-bold"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                Submit Order
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
