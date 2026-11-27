export const nav = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#estudio', label: 'Estudio' },
  { href: '#oficio', label: 'Oficio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#contacto', label: 'Contacto' },
] as const

export const tools = ['Next.js', 'Flutter', 'Supabase', 'NestJS', 'React', 'Markdown'] as const

export const services = [
  {
    title: 'Páginas administrativas',
    text: 'Sitios con un panel para publicar, inventariar o atender. Alguien del negocio entra y cambia lo que se ve.',
    image: '/template/sr-img-01.png',
  },
  {
    title: 'Mantenimiento de PC',
    text: 'Limpieza, actualización y puesta a punto del equipo que usa el negocio.',
    image: '/template/sr-img-02.png',
  },
  {
    title: 'Soporte técnico',
    text: 'Fallos, instalaciones, redes y recuperación de datos, en el local o a distancia.',
    image: '/template/sr-img-03.png',
  },
  {
    title: 'Respaldo y velocidad',
    text: 'Copias de la información y ajustes para que el sitio cargue sin trabarse.',
    image: '/template/sr-img-04.png',
  },
] as const

export const projects = [
  {
    id: 'apolo',
    title: 'Apolo Import',
    type: 'Catálogo comercial',
    text: 'Sitio de lubricantes Apolo, Overts y Valtrom: catálogo, líneas por vehículo y cotización por WhatsApp.',
    stack: ['Next.js', 'Vercel'],
    image: '/media/proyecto-apolo.jpg',
    alt: 'Envases de lubricantes y grasa sobre una superficie industrial oscura.',
    url: 'https://apolo-import.vercel.app/',
  },
  {
    id: 'lcda',
    title: 'La Casa del Accesorio',
    type: 'Showroom',
    text: 'Catálogo con panel de inventario. La ficha enseña la pieza montada antes de cotizar.',
    stack: ['Next.js', 'Supabase'],
    image: '/media/proyecto-lcda.jpg',
    alt: 'Collar, lentes y un estuche sobre una superficie lavanda.',
  },
  {
    id: 'merced',
    title: 'La Merced PyK',
    type: 'Tienda y panel',
    text: 'Portal, panel, API y app. Tres servicios web publicados por separado.',
    stack: ['Next.js', 'NestJS', 'Flutter'],
    image: '/media/proyecto-merced.jpg',
    alt: 'Verduras de mercado junto a una tablet con una pantalla abstracta.',
  },
  {
    id: 'crr',
    title: 'CRR Corredores',
    type: 'Landing',
    text: 'Landing de demostración para la correduría, con formulario listo para un canal real.',
    stack: ['Next.js'],
    image: '/media/proyecto-crr.jpg',
    alt: 'Carpeta cerrada, pluma y un vaso de agua sobre un escritorio claro.',
  },
  {
    id: 'ourstory',
    title: 'OurStory',
    type: 'App',
    text: 'Álbum privado para parejas. Recuerdos, notas y gastos quedan en el teléfono, sin cuenta ni servidor.',
    stack: ['Flutter'],
    image: '/media/proyecto-ourstory.jpg',
    alt: 'Teléfono sobre lino con un álbum de paisajes, sin rostros ni texto.',
  },
  {
    id: 'blog',
    title: 'Whoami Blog',
    type: 'Editorial',
    text: 'Blog en Next.js. Los artículos salen de Markdown y el tema sigue la preferencia clara, oscura o del sistema.',
    stack: ['Next.js', 'Markdown'],
    image: '/media/proyecto-blog.jpg',
    alt: 'Cuaderno abierto y un portátil con bloques de texto abstractos.',
  },
] as const

export const steps = [
  {
    title: 'Escuchamos',
    text: 'El negocio, lo que hay que publicar y quién lo va a administrar.',
  },
  {
    title: 'Proponemos',
    text: 'Alcance, pantallas y la forma de entregar el sitio o el servicio.',
  },
  {
    title: 'Construimos',
    text: 'El sitio, el panel o la reparación, con pruebas antes de soltarlo.',
  },
  {
    title: 'Acompañamos',
    text: 'El panel queda en manos del negocio. El soporte sigue si el equipo o el sitio se traba.',
  },
] as const

export const faqs = [
  {
    q: '¿El negocio puede cambiar el sitio sin el estudio?',
    a: 'Sí. El panel sirve para publicar, inventariar o atender. Alguien del equipo entra y cambia lo que se ve.',
  },
  {
    q: '¿También atienden el equipo, no solo la web?',
    a: 'Sí. Mantenimiento de PC, instalaciones, redes, fallos y recuperación de datos, en el local o a distancia.',
  },
  {
    q: '¿Cuánto tarda un sitio con panel?',
    a: 'Depende de lo que hay que publicar. En la primera conversación se fija el alcance y una fecha de entrega.',
  },
  {
    q: '¿Hay que saber programar para encargar el trabajo?',
    a: 'No. El estudio traduce lo que el negocio necesita a pantallas, panel y soporte.',
  },
] as const
