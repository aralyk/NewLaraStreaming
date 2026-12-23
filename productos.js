// productos.js
const productos = [
  {
    "id": 1,
    "nombre": "Pantalla Netflix Premium",
    "descripcion": "Pantalla privada UHD 4K. Calidad original.",
    "precio": 16000,
    "imagen": "https://img.icons8.com/?size=180&id=yPOgUFWHVx7X&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 1.5,
    "nombre": "Pantalla Disney Premium sin ESPN",
    "descripcion": "Todo el contenido de Disney, Pixar, Marvel.",
    "precio": 14000,
    "imagen": "https://img.icons8.com/?size=250&id=UgLZ7UHMfzU5&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 8.5,
    "nombre": "Pantalla Disney Premium con ESPN",
    "descripcion": "Todo el contenido de Disney, Pixar, Marvel y los deportes de ESPN.",
    "precio": 15000,
    "imagen": "https://img.icons8.com/?size=250&id=UgLZ7UHMfzU5&format=png",
    "categoria": "streaming",
    "estado": "agotado"
  },
  {
    "id": 3,
    "nombre": "Pantalla Amazon Prime Video",
    "descripcion": "Miles de películas y series populares.",
    "precio": 10000,
    "imagen": "https://img.icons8.com/?size=200&id=L1NUuohARX1j&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 4,
    "nombre": "Pantalla HBO Max",
    "descripcion": "Mejores series de HBO y Warner Bros.",
    "precio": 10000,
    "imagen": "https://img.icons8.com/?size=150&id=wivtOCLM7UBZ&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 5,
    "nombre": "Pantalla Crunchyroll Mega Fans",
    "descripcion": "Todo el anime sin anuncios.",
    "precio": 9000,
    "imagen": "https://img.icons8.com/?size=150&id=sGxCEkuQ0MGf&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 6,
    "nombre": "Pantalla Paramount+",
    "descripcion": "Cine de éxito y series exclusivas.",
    "precio": 12000,
    "imagen": "https://img.icons8.com/?size=180&id=lmfgon66JzrA&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 7,
    "nombre": "Pantalla Vix Premium",
    "descripcion": "Contenido en español y deportes en vivo.",
    "precio": 9000,
    "imagen": "https://bonnus.me/wp-content/uploads/2024/09/VixPremium.jpg",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 7.1,
    "nombre": "Pantalla Universal Plus",
    "descripcion": "Maratones de tus series favoritas y películas taquilleras en vivo y on demand te esperan para disfrutar lo bueno de ser adulto.",
    "precio": 10000,
    "imagen": "https://yt3.googleusercontent.com/x0oPb4o0u2Ilz0H_W0O4eOfLwfnyW9NVhFf8UWDwJsb-bVOVoK8XsH26ZjZjf4nSkcx002nV=s900-c-k-c0x00ffffff-no-rj",
    "categoria": "streaming",
    "estado": "agotado"
  },
  {
    "id": 8,
    "nombre": "Cuenta Apple TV",
    "descripcion": "Cuenta Completa (3 Pantallas).",
    "precio": 15000,
    "imagen": "https://img.icons8.com/?size=200&id=NNiLa5wndFCN&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 9,
    "nombre": "IPTV 1 Dispositivo",
    "descripcion": "Canales en vivo, películas y series.",
    "precio": 10000,
    "imagen": "https://archive.org/download/iptv-smarters-pro-logo/IPTV%20Smarters%20Pro%20Logo.png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 10,
    "nombre": "Plex 1 Dispositivo",
    "descripcion": "Tu propia biblioteca multimedia.",
    "precio": 10000,
    "imagen": "https://img.icons8.com/?size=200&id=bUiJaENo3bOZ&format=png",
    "categoria": "streaming",
    "estado": "disponible"
  },
  {
    "id": 11.1,
    "nombre": "Gemini Pro",
    "descripcion": "Inteligencia artificial que te ayuda a generar contenido, analizar documentos y resolver tareas de forma rápida. Se activa directamente en tu correo personal para acceso seguro y completo. No debes hacer parte de una familia al solicitar el acceso.",
    "precio": 35000,
    "imagen": "https://larastreaming.netlify.app/img/gemini_pro.png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 12,
    "nombre": "Canva Pro",
    "descripcion": "Diseño profesional ilimitado. Asociado a tu correo personal.",
    "precio": 12000,
    "imagen": "https://img.icons8.com/?size=200&id=EZQdGLNeo7JI&format=png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 13.1,
    "nombre": "Duolingo Pro",
    "descripcion": "Sin Anuncios, con vidas ilimitadas y full aprendizaje! Te brindamos los datos de acceso.",
    "precio": 15000,
    "imagen": "https://larastreaming.netlify.app/img/duolingo_pro.jpeg",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 14,
    "nombre": "Spotify Premium Individual",
    "descripcion": "Música sin anuncios y modo offline.",
    "precio": 14000,
    "imagen": "https://img.icons8.com/?size=200&id=iefkXAGbJmaP&format=png",
    "categoria": "musica",
    "estado": "agotado"
  },
  {
    "id": 16,
    "nombre": "YouTube Premium Individual",
    "descripcion": "Música y videos sin anuncios. No debes hacer parte de una familia al solicitar el acceso.",
    "precio": 15000,
    "imagen": "https://img.icons8.com/?size=200&id=qLVB1tIe9Ts9&format=png",
    "categoria": "musica",
    "estado": "agotado"
  },
  {
    "id": 18.1,
    "nombre": "Metegol TV 1 Dispositivo",
    "descripcion": "Mira tus partidos por Metegol, si quisieras probar una demo de 20 minutos avisanos!",
    "precio": 15000,
    "imagen": "https://metegol.net/img/logopeque.png",
    "categoria": "tv",
    "estado": "disponible"
  },
  {
    "id": 18.2,
    "nombre": "Movistar TV 1 Dispositivo 7 ESPN",
    "descripcion": "Acceso a 7 canales ESPN con deporte en vivo, contenido variado de peliculas y series. Nosotros te entregamos los datos de acceso.",
    "precio": 18000,
    "imagen": "https://larastreaming.netlify.app/img/movistar_tv.png",
    "categoria": "tv",
    "estado": "agotado"
  },
  {
    "id": 19,
    "nombre": "Licencia Windows 10/11 PRO de por vida",
    "descripcion": "Sistema operativo oficial.",
    "precio": 60000,
    "imagen": "https://img.icons8.com/?size=200&id=wC43noGPwg11&format=png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 20,
    "nombre": "Microsoft Office 365 x 1 año",
    "descripcion": "1 Año de todas las Aplicaciones premium de Office.",
    "precio": 60000,
    "imagen": "https://img.icons8.com/?size=150&id=O6LUvSh8if58&format=png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 21,
    "nombre": "Licencia AutoCAD x 1 año",
    "descripcion": "Diseño 2D y 3D profesional.",
    "precio": 60000,
    "imagen": "https://images.seeklogo.com/logo-png/48/1/autocad-logo-png_seeklogo-482394.png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 22,
    "nombre": "Licencia AutoDESK x 1 año",
    "descripcion": "Software de ingeniería y arquitectura.",
    "precio": 200000,
    "imagen": "https://www.kindpng.com/picc/m/553-5531368_kisspng-logo-autodesk-revit-autocad-autodesk-inventor-certificate.png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 23,
    "nombre": "Licencia Fusion 360 x 1 año",
    "descripcion": "Diseño 3D (CAD) y fabricación (CAM).",
    "precio": 60000,
    "imagen": "https://images.seeklogo.com/logo-png/48/1/autodesk-fusion-360-logo-png_seeklogo-482400.png",
    "categoria": "herramientas",
    "estado": "disponible"
  },
  {
    "id": 24,
    "nombre": "Licencia Revit x 1 año",
    "descripcion": "Mejora el diseño y construcción con Revit®, la solución BIM líder para AEC. Optimiza tus proyectos con flujos inteligentes.",
    "precio": 60000,
    "imagen": "https://images.seeklogo.com/logo-png/48/1/autodesk-revit-logo-png_seeklogo-482393.png",
    "categoria": "herramientas",
    "estado": "disponible"
  }
];






