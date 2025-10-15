# Landing Page PyME - Angular 18

Una landing page moderna y accesible diseñada específicamente para Pequeñas y Medianas Empresas mexicanas. Enfoque en simplicidad, precios justos y resultados tangibles.

## 🚀 Características

### ✨ Diseño PyME
- Colores cálidos y amigables (naranja #ff6b35 + verde #00b894)
- Tipografía Poppins (moderna y legible)
- Lenguaje directo y sin jerga
- Enfoque en ROI y beneficios prácticos

### 📋 Componentes Incluidos

1. **Navbar** - Menú simple con CTA "Empezar gratis"
2. **Hero** - Mensaje directo con prueba gratis y beneficios claros
3. **Benefits** - 6 beneficios clave (fácil, accesible, móvil, soporte, seguro, reportes)
4. **Solutions** - 3 soluciones principales (vender, gestionar, atraer clientes)
5. **Pricing** - 3 planes claros ($299, $599, $999 MXN/mes)
6. **Testimonials** - 3 casos de éxito de PyMEs reales
7. **CTA** - Llamado a la acción final con número telefónico
8. **Footer** - Footer amigable con redes sociales

## 🎨 Diseño

- **Tema**: Cálido, accesible, amigable
- **Color primario**: Naranja (#ff6b35)
- **Color secundario**: Verde éxito (#00b894)
- **Tipografía**: Poppins
- **Estilo**: Cards redondeados, sombras suaves, animaciones alegres

## 🎯 Público Objetivo

Perfecto para:
- ✅ **PyMEs mexicanas** (restaurantes, boutiques, ferreterías, panaderías)
- ✅ **Negocios locales** que quieren digitalizarse
- ✅ **Emprendedores** con presupuesto limitado
- ✅ **Comercios tradicionales** que buscan modernizarse

## 💡 Diferencias vs Otras Landings

| Aspecto | Landing PyME |
|---------|--------------|
| **Público** | Pequeñas y medianas empresas |
| **Tono** | Cercano, directo, práctico |
| **Colores** | Naranja cálido + verde éxito |
| **Enfoque** | Precios accesibles, ROI rápido |
| **CTAs** | "Prueba gratis", "Sin contratos" |
| **Precios** | Transparentes desde $299/mes |

## 🚀 Tecnología

- **Angular 18** (última versión)
- **Standalone Components**
- **TypeScript 5.5**
- **SCSS** con variables CSS
- **100% Responsive**
- **Scroll suave**

## 📦 Requisitos

- Node.js 20.19+
- npm 10+

## 🛠️ Instalación

1. Usar Node.js 20:
```bash
nvm use
```

2. Instalar dependencias:
```bash
npm install
```

## 🚀 Desarrollo

```bash
npm start
```

Abrir: `http://localhost:4200/`

## 🏗️ Build

```bash
npm run build
```

## 🎨 Personalización

### Cambiar marca
Buscar y reemplazar "PyMEPro" en:
- `src/app/components/navbar/navbar.html`
- `src/app/components/footer/footer.html`
- `src/index.html`

### Modificar precios
Archivo: `src/app/components/pricing/pricing.ts`
```typescript
plans: Plan[] = [
  {
    name: 'Básico',
    price: '$299',
    // ...
  }
]
```

### Cambiar testimonios
Archivo: `src/app/components/testimonials/testimonials.ts`

### Actualizar contacto
- Email: `hola@pymepro.mx`
- Teléfono: `(55) 1234-5678`
- Ubicar en: `footer.html` y `cta.html`

## 📱 Responsive

- ✅ Mobile First
- ✅ Cards adaptativas
- ✅ Menú hamburguesa
- ✅ Botones full-width en móvil

## 🎯 Elementos PyME Clave

### Lenguaje Directo
- ✅ "Sin complicaciones"
- ✅ "Desde $299/mes"
- ✅ "Prueba gratis 30 días"
- ✅ "Sin contratos largos"
- ✅ "Soporte en español"

### Precios Transparentes
- ✅ 3 planes claros
- ✅ Precios en pesos mexicanos
- ✅ Sin costos ocultos
- ✅ Cancela cuando quieras

### Beneficios Tangibles
- ✅ "+40% Ventas"
- ✅ "5 horas ahorradas/semana"
- ✅ "-30% Costos"
- ✅ Casos de éxito reales

## 📋 Estructura

```
landing-pymes/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/         # Menú simple
│   │   │   ├── hero/           # Hero con cards flotantes
│   │   │   ├── benefits/       # 6 beneficios
│   │   │   ├── solutions/      # 3 soluciones
│   │   │   ├── pricing/        # 3 planes
│   │   │   ├── testimonials/   # 3 casos PyME
│   │   │   ├── cta/            # CTA final
│   │   │   └── footer/         # Footer amigable
│   │   ├── app.ts
│   │   └── app.html
│   ├── styles.scss             # Tema PyME
│   └── index.html
├── .nvmrc                      # Node.js 20
└── README.md
```

## 💰 Paleta de Colores

```
Naranja Principal:  #ff6b35
Naranja Claro:      #ff8c5a
Naranja Oscuro:     #e55a28
Verde Éxito:        #00b894
Azul Info:          #74b9ff
Amarillo Acento:    #ffeaa7
```

## 📧 Soporte

Para preguntas, contacta al equipo de desarrollo.

## 📄 Licencia

MIT License

---

**Desarrollado con ❤️ para PyMEs mexicanas**
*Landing PyME - Soluciones Accesibles*

