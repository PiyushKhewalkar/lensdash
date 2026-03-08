# Optical CRM — Frontend V1 Spec

## 🎯 Goal

Build a **mobile-first PWA** that helps optical stores:

1. Add an order in <15 seconds
2. View active orders
3. Mark orders as ready

This is a **counter tool**, not a dashboard.

---

## 🧭 UX Principles (Do Not Violate)

* No dashboards, no sidebars.
* One screen = one task.
* Must be usable with one hand.
* Large touch targets (min height: `48px`, ideal: `56px`).
* Avoid visual clutter (no excessive icons, shadows, gradients).
* Fast > Fancy.
* Feels like a POS machine, not SaaS software.

---

## 🖥 Screens (Only 2 Routes)

### `/orders` → Orders List (Default Screen)

### `/orders/new` → Add Order

There is **NO separate details page**.

---

## 📐 Global Layout

```
[ Sticky Header ]
Store Name
Today · {orderCount} Orders

[ Scrollable Content ]

[ Sticky Bottom Action ]
+ New Order
```

---

## 🎨 Design Tokens

Use restrained, professional palette:

```
Primary Text: slate-900
Muted Text: slate-500
Border: slate-200
Background: white
Accent: blue-600
Success: emerald-600
```

Typography:

* Titles → `font-semibold`
* Body → `text-sm`
* Use tabular numbers where possible.

No gradients. Minimal shadows (`shadow-sm` max).

---

## 🧱 Components to Build

```
components/
  OrderItem.tsx
  OrdersList.tsx
  AddOrderForm.tsx
  StickyActionBar.tsx
```

Do NOT over-componentize.

---

## 📋 Orders List Screen

### Behavior

* Fetch orders from `GET /orders`
* Show newest first
* Each order rendered as a card-like row.

### Order Item Layout

```
Customer Name
Due {Delivery Date}

[ Mark Ready ]   (if pending)

✔ Ready for pickup (if completed)
```

### Interaction

* Clicking **Mark Ready**:

  * Optimistically update UI
  * Call `PUT /orders/:id/ready`
  * Fade card slightly (opacity ~60%)

No confirmation modal.

---

## ➕ Add Order Screen

### Field Order (Important)

1. Phone Number (autofocus, numeric keyboard)
2. Customer Name (auto-filled if exists)
3. Delivery Date (default = today + 3 days)
4. Notes (optional)

### Autofill Behavior

On phone input:

```
GET /customers/by-phone?phone=XXXX
```

If found → populate name silently.

No dropdowns. No warnings.

---

### Submit Flow

```
POST /orders
```

After success:

* Navigate back to `/orders`
* Show new order at top.
* No success toast.

---

## 📌 Sticky Bottom Action

Used on both screens.

```
<Button size="lg" class="w-full h-14">
```

Always reachable by thumb.

---

## 🔌 API Contract

### Create Order

```
POST /orders
Headers: x-user-id

{
  customerName: string
  customerPhone: string
  deliveryDate: ISODate
  notes?: string
}
```

### Get Orders

```
GET /orders
Headers: x-user-id
```

### Mark Ready

```
PUT /orders/:orderId/ready
Headers: x-user-id
```

### Autofill Lookup

```
GET /customers/by-phone?phone=XXXX
Headers: x-user-id
```

---

## ⚙️ Tech Requirements

* Next.js (App Router)
* TailwindCSS
* shadcn/ui primitives only
* Use native fetch or React Query (no heavy state libs)
* Must function as a PWA.
* Avoid global state unless absolutely necessary.

---

## 🚫 Explicitly Avoid

* Tables
* Sidebars / navigation menus
* Analytics widgets
* Multi-column layouts
* Complex validation
* Loading spinners everywhere
* Toast spam
* Admin-style UI kits

---

## ✅ Success Metric (Real World)

The UI is successful if:

> A shopkeeper prefers this over writing in a notebook.

Not if it “looks impressive”.

---

## 📦 Build Order

1. Static `/orders` UI with mock data
2. Connect `GET /orders`
3. Implement `Mark Ready`
4. Build Add Order form
5. Wire create API
6. Add phone autofill

Stop there for V1.

---

This is a **tool**, not a SaaS dashboard.
Optimize for repetition, speed, and clarity.
