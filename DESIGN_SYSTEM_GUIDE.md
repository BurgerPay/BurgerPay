# BurgerPay Design System - Tech/Clean

## Color Palette Padrão

### Backgrounds (Cards/Containers)
```css
/* Primary Card Background */
bg-gradient-to-br from-black/95 via-zinc-950/90 to-black/95

/* Secondary Elements */
bg-black/60

/* Hover States */
hover:from-zinc-900/95 hover:to-black/95
```

### Borders
```css
/* Normal State */
border-zinc-800/60

/* Hover State */
border-zinc-800/70
hover:border-zinc-700/80

/* Focus/Active State */
border-orange-500/50
```

### Icon Containers
```css
/* Standard Icon Background */
bg-black/60 border border-zinc-800/70

/* Orange Accent Icons */
bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30
```

### Text Colors
```css
/* Primary Text */
text-white

/* Secondary Text */
text-zinc-400

/* Tertiary Text */
text-zinc-500

/* Orange Accents */
text-orange-400
text-orange-300 (hover)
```

### Button States
```css
/* Primary Action (Orange) */
bg-gradient-to-br from-orange-500/90 to-orange-600/90
hover:from-orange-500 hover:to-orange-600

/* Secondary Action */
bg-gradient-to-br from-black/95 via-zinc-950/90 to-black/95
border border-zinc-800/60
hover:border-zinc-700/80

/* Hover Effects */
hover:bg-black/60 hover:border hover:border-zinc-800/70
```

### Effects
```css
/* Shadows */
shadow-xl
hover:shadow-2xl hover:shadow-orange-500/5

/* Transitions */
transition-all duration-300

/* Hover Transforms */
hover:scale-[1.02]
group-hover:translate-x-1
```

## Aplicação por Componente

### Cards/Containers
- Background: `from-black/95 via-zinc-950/90 to-black/95`
- Border: `border-zinc-800/60`
- Hover Border: `hover:border-zinc-700/80`

### Headers/Navigation
- Background: `bg-black/98`
- Border: `border-zinc-800/60`
- Button Hover: `hover:bg-black/60 hover:border-zinc-800/70`

### Buttons
- Primary: Orange gradient com borders orange/30
- Secondary: Black/zinc gradient com borders zinc/60
- Icon containers: `bg-black/60 border-zinc-800/70`

### Status Elements
- Green: Para estados positivos
- Orange: Para estados neutros/warning
- Red: Para estados críticos
- Sempre com opacidade /15 para backgrounds e /25 para borders

## Padrões de Implementação

1. **Sempre usar gradientes** para depth
2. **Borders consistentes** com opacidades definidas
3. **Hover states** com subtle animations
4. **Orange como accent color** principal
5. **Black/zinc como base** com variações de opacidade
6. **Transitions suaves** de 300ms
7. **Drop shadows** para elementos importantes

Este sistema deve ser aplicado em:
- ✅ PIX Page (implementado)
- ⭕ Card Settings Page
- ⭕ Dashboard
- ⭕ Crypto Pages
- ⭕ Transaction History
- ⭕ Settings Pages