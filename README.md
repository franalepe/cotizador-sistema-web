# ArmaTuSistema — Cotizador Interactivo de Sistemas Web

Página estática dinámica (HTML + CSS + JS puro) lista para desplegar en **Netlify** con **Netlify Forms**.

## Qué incluye
- **Sistema Base (\$140 ref.) + 12 módulos opcionales** que suman **exactamente \$500 USD** referenciales.
- **Atajos en 1 clic** (Arranque Express, Negocio Organizado, Tipo Isabella / Danissa, Full Completo).
- **Local PC (\$0/mes) vs. Nube 24/7** con explicación clara de qué es un hosting/VPS/dominio y precios aproximados de terceros.
- **2 modalidades de pago interactivas**:
  - Clásica **30% inicial / 70% al entregar**.
  - Cuotas flexibles **estilo Cashea** (30% inicial + 4, 6, 8, 10 o 12 cuotas quincenales o mensuales).
- **Métodos de pago**: Binance (USDT/Pay), Zelle, Pago Móvil (tasa Euro BCV), Transferencia bancaria, PayPal, Efectivo (\$) y **pago con productos** (previa evaluación).
- **Formulario listo para Netlify Forms** + botón de **WhatsApp** + **Copiar resumen**.

## Configuración rápida
En `app.js`, arriba del todo (`CONFIG`), puedes colocar tu número de WhatsApp:

```js
WHATSAPP_NUMBER: "584141234567", // código de país sin "+" ni espacios
```

## Después de desplegar en Netlify
1. Ve a **Project > Forms > Enable form detection** en el panel de Netlify.
2. Haz un nuevo deploy para que Netlify detecte el formulario `cotizacion-sistema`.
3. Opcional: configura notificaciones por correo en **Forms > Submission notifications**.
