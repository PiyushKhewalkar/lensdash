import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, CheckCircle2, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// Mock Data
const MOCK_ORDERS = [
  {
    _id: '1',
    customerName: 'Piyush Khewalkar',
    customerPhone: '9876543210',
    deliveryDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    status: 'pending',
  },
  {
    _id: '2',
    customerName: 'Anjali Sharma',
    customerPhone: '9988776655',
    deliveryDate: new Date(Date.now() + 86400000).toISOString(),
    status: 'pending',
  },
  {
    _id: '3',
    customerName: 'Rahul Varma',
    customerPhone: '8877665544',
    deliveryDate: new Date().toISOString(),
    status: 'ready',
  },
]

export default function Orders() {
  const [orders, setOrders] = useState(MOCK_ORDERS)

  const handleMarkReady = (id: string) => {
    setOrders(prev => 
      prev.map(order => 
        order._id === id ? { ...order, status: 'ready' } : order
      )
    )
  }

  const pendingCount = orders.filter(o => o.status === 'pending').length

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      {/* Sticky Header */}
      <header className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 safe-top">
        <div className="max-w-md mx-auto flex justify-between items-end">
          <div>
            <h1 className="text-xl font-bold text-foreground">Lensdash Optical</h1>
            <p className="text-sm text-muted-foreground">
              Today · {pendingCount} Pending Orders
            </p>
          </div>
          <Badge variant="outline" className="text-muted-foreground font-normal">
            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Badge>
        </div>
      </header>

      {/* Orders List */}
      <main className="max-w-md mx-auto px-4 py-6 space-y-4">
        {orders.map((order) => (
          <Card key={order._id} className={`p-4 border-border transition-opacity ${order.status === 'ready' ? 'opacity-60' : ''}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-foreground text-base">{order.customerName}</h3>
                <p className="text-sm text-muted-foreground">{order.customerPhone}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-wider mb-1">
                  Due {new Date(order.deliveryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
                {order.status === 'ready' ? (
                  <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-50">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Ready
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-100">
                    <Clock className="w-3 h-3 mr-1" />
                    Pending
                  </Badge>
                )}
              </div>
            </div>

            {order.status === 'pending' && (
              <Button 
                onClick={() => handleMarkReady(order._id)}
                className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-medium transition-all"
              >
                Mark Ready
              </Button>
            )}
            
            {order.status === 'ready' && (
              <div className="flex items-center justify-center py-2 text-emerald-600 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Order is ready for pickup
              </div>
            )}
          </Card>
        ))}
      </main>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-linear-to-t from-background via-background to-transparent">
        <div className="max-w-md mx-auto">
          <Link to="/orders/new">
            <Button size="lg" className="w-full h-14 bg-foreground hover:bg-foreground/90 text-background rounded-2xl shadow-lg flex items-center justify-center gap-2 group transition-transform active:scale-95">
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              <span className="text-base font-semibold">New Order</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
