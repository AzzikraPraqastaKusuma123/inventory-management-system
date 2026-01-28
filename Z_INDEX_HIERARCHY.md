# Z-Index Hierarchy Documentation

## Layer Stack (dari bawah ke atas):

```
┌─────────────────────────────────────┐
│  Modal Overlay (z-index: 1000)      │  ← PALING ATAS
│  - Popup forms                       │
│  - Dialog boxes                      │
│  - Confirmations                     │
├─────────────────────────────────────┤
│  Sidebar (z-index: 40)              │
│  - Navigation menu                   │
│  - Fixed position                    │
├─────────────────────────────────────┤
│  Header (z-index: 30)               │
│  - Top navigation bar                │
│  - Sticky position                   │
├─────────────────────────────────────┤
│  Page Content (z-index: 1)          │
│  - Main content area                 │
│  - Tables, cards, etc.               │
└─────────────────────────────────────┘
```

## Z-Index Values:

- **Modal/Popup**: `z-index: 1000` (Highest priority)
- **Sidebar**: `z-index: 40`
- **Header**: `z-index: 30`
- **Page Content**: `z-index: 1` (Default)

## Files Modified:

1. **src/index.css**
   - `.modal-overlay { z-index: 1000; }`

2. **src/components/Sidebar.css**
   - `.sidebar { z-index: 40; }`

3. **src/layouts/MainLayout.css**
   - `.top-header { z-index: 30; }`

## Why This Order?

1. **Modal harus selalu di atas semua elemen** untuk user interaction
2. **Sidebar di bawah modal** tapi di atas content
3. **Header di bawah sidebar** karena sticky, tapi di atas content
4. **Content paling bawah** sebagai base layer

## Testing:

✅ Modal popup tidak tertimpa sidebar
✅ Modal popup tidak tertimpa header
✅ Sidebar tetap visible saat scroll
✅ Header tetap sticky saat scroll
