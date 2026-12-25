/**
 * Spanish content, one entry for every English entry in config/content.ts and
 * config/areas.ts: the same services, the same lists in the same order, the
 * same FAQs. tests/i18n-parity.test.ts fails if a list here and its English
 * counterpart drift apart.
 *
 * Prices, license numbers, the utility (Southern California Edison, Anaheim Public Utilities) and
 * code names (Title 24, GFCI, AFCI) stay exactly as in English.
 */
import { business } from "./business";
import { diagnosticEs } from "@/lib/i18n/shared";

export type ServiceEs = {
  description: string;
  metaDescription: string;
  overview: string[];
  reasons: string[];
  warningSigns?: string[];
  includes: string[];
  faqs: { q: string; a: string }[];
};

const price = `$${business.diagnosticPrice}`;

export const servicesEs: Record<string, ServiceEs> = {
  "residential-electrical": {
    description: "Pacific Plains Electric ofrece servicios eléctricos residenciales para propietarios, arrendadores y administradores de propiedades en el condado de Orange.",
    metaDescription: "Servicios eléctricos residenciales: diagnóstico, reparaciones, mejoras de panel, cargadores para vehículos eléctricos, iluminación y cableado para remodelaciones. CSLB #1162180.",
    overview: [
      "La mayoría del trabajo eléctrico en el hogar se divide en tres grupos: encontrar y reparar problemas, aumentar la capacidad e instalar algo nuevo. Pacific Plains Electric atiende los tres en casas unifamiliares, propiedades de alquiler y unidades de vivienda accesorias (ADU).",
      "Si no está seguro de lo que necesita, empiece por describir lo que sucede. Le diremos si necesita una visita de diagnóstico o un presupuesto para trabajo nuevo.",
    ],
    reasons: [
      "Un tomacorriente, interruptor o luz dejó de funcionar",
      "Los interruptores automáticos se disparan o las luces bajan cuando funcionan los electrodomésticos",
      "Agregar un cargador para vehículo eléctrico, bomba de calor, spa o ADU",
      "Remodelar una cocina, un baño o un garaje",
      "Actualizar la iluminación interior o exterior",
      "Preparar una propiedad de alquiler entre inquilinos",
    ],
    includes: [
      "Diagnóstico y reparación",
      "Instalación de tomacorrientes, interruptores y lámparas",
      "Circuitos dedicados para electrodomésticos y equipos",
      "Mejora y reemplazo de paneles",
      "Instalación de cargadores para vehículos eléctricos",
      "Cableado para remodelaciones y ampliaciones",
    ],
    faqs: [
      { q: "¿Trabajan en propiedades de alquiler y propiedades que administro?", a: "Sí. Pacific Plains Electric trabaja con propietarios, arrendadores y administradores de propiedades. Indíquenos quién dará acceso y quién aprueba el trabajo." },
      { q: "¿Qué hago si no sé cuál es el problema?", a: `Solicite una visita de diagnóstico. Cuesta ${price} e incluye la revisión en el lugar y una explicación de lo que encontremos. ${diagnosticEs}` },
    ],
  },
  troubleshooting: {
    description: `Pacific Plains Electric diagnostica problemas eléctricos en hogares y negocios del condado de Orange. La visita de diagnóstico cuesta ${price}.`,
    metaDescription: `¿Se dispara un interruptor, no funciona un tomacorriente o parpadean las luces? Una visita de diagnóstico de ${price} encuentra la causa y explica las opciones de reparación.`,
    overview: [
      "Los problemas eléctricos muchas veces no están donde aparecen. Un tomacorriente sin corriente puede deberse a un GFCI disparado dos habitaciones más allá, y un interruptor que se dispara de noche puede ser un electrodoméstico defectuoso y no el circuito. Diagnosticar significa rastrear el síntoma hasta la causa antes de reemplazar algo.",
      `La visita de diagnóstico cuesta ${price}. Incluye la revisión en el lugar y una explicación clara de lo que encontremos y de las opciones para repararlo. ${diagnosticEs}`,
    ],
    reasons: [
      "Una parte de la casa se quedó sin electricidad",
      "Un interruptor automático se dispara una y otra vez o no se restablece",
      "Los tomacorrientes o interruptores dejaron de funcionar",
      "Las luces parpadean o bajan de intensidad",
      "Un GFCI se dispara con frecuencia, sobre todo cuando llueve",
      "Huele a quemado o una placa de interruptor se siente caliente",
    ],
    warningSigns: [
      "Olor a quemado, marcas de quemadura o plástico derretido en un tomacorriente o en el panel",
      "Zumbidos o chasquidos en un interruptor, tomacorriente o panel",
      "Tomacorrientes o placas que se sienten calientes al tocarlos",
      "Descargas u hormigueo al tocar un electrodoméstico o una lámpara",
    ],
    includes: [
      "Revisión en el lugar de los circuitos afectados",
      "Pruebas de tomacorrientes, interruptores, interruptores automáticos y conexiones",
      "Una explicación clara de la causa",
      "Opciones de reparación y un presupuesto antes de empezar el trabajo",
    ],
    faqs: [
      { q: "¿Cuánto cuesta una visita de un electricista?", a: `La visita de diagnóstico cuesta ${price}. ${diagnosticEs}` },
      { q: "¿Debo seguir restableciendo un interruptor automático que se dispara?", a: "No. Un interruptor que se vuelve a disparar enseguida está haciendo su trabajo. Desconecte lo que esté en ese circuito, restablézcalo una vez y, si se vuelve a disparar, déjelo apagado y pida que lo revisen." },
    ],
  },
  "electrical-repair": {
    description: "Pacific Plains Electric repara tomacorrientes, interruptores, lámparas, interruptores automáticos y circuitos en hogares y negocios del condado de Orange.",
    metaDescription: "Reparación de tomacorrientes, interruptores, interruptores automáticos, lámparas y circuitos en hogares y negocios. Contratista con licencia, CSLB #1162180.",
    overview: [
      "La mayoría de las reparaciones eléctricas se deben a un dispositivo desgastado, una conexión floja o sobrecalentada, o una sección de cableado dañada. Una vez que se encuentra la causa, la reparación suele ser sencilla; por eso empezamos con pruebas, no con suposiciones.",
      "Si la causa ya está clara, como un tomacorriente roto o un interruptor que falló, podemos darle un presupuesto directamente. Si no, empezamos con una visita de diagnóstico.",
    ],
    reasons: [
      "Tomacorrientes agrietados, flojos o quemados",
      "Interruptores y reguladores de intensidad que dejaron de funcionar",
      "Lámparas que parpadean o no encienden",
      "Interruptores automáticos desgastados o que no se mantienen",
      "Cableado dañado después de una remodelación, plagas o una fuga de agua",
    ],
    warningSigns: [
      "Enchufes que se salen del tomacorriente",
      "Tomacorrientes e interruptores descoloridos o calientes",
      "Luces que parpadean cuando se enciende otro aparato",
    ],
    includes: [
      "Reparación y reemplazo de tomacorrientes e interruptores",
      "Reparación de circuitos y conexiones",
      "Reemplazo de interruptores automáticos",
      "Reparación de lámparas",
      "Recomendaciones de reparación antes de empezar el trabajo",
    ],
    faqs: [
      { q: "¿Pueden revisar tomacorrientes que dejaron de funcionar?", a: "Sí. Primero revise si hay un tomacorriente GFCI disparado cerca (cocina, baño, garaje o exterior) y un interruptor automático disparado. Si ninguno lo resuelve, podemos rastrear el circuito y reparar la causa." },
    ],
  },
  "panel-upgrades": {
    description: "Pacific Plains Electric evalúa, mejora y reemplaza paneles eléctricos en hogares y negocios del condado de Orange.",
    metaDescription: "Mejora y reemplazo de paneles eléctricos. Evaluaciones de carga para cargadores de vehículos eléctricos, bombas de calor y remodelaciones, por un electricista con licencia.",
    overview: [
      "El panel distribuye la electricidad de la compañía eléctrica a cada circuito del edificio. Una mejora suele significar más capacidad (por ejemplo, pasar de 100 a 200 amperios), más espacios para interruptores o reemplazar un panel antiguo que está desgastado o no es confiable.",
      "Una mejora no siempre es necesaria. Una evaluación de carga compara lo que consume la casa, y lo que usted piensa agregar, con lo que el servicio actual puede suministrar. A veces basta con un circuito nuevo o un dispositivo de control de carga.",
      "Las mejoras del servicio requieren un permiso e inspección del departamento de construcción local y coordinación con la compañía eléctrica, que es Southern California Edison en la mayor parte del condado de Orange (Anaheim Public Utilities en Anaheim). Le explicaremos los requisitos del permiso junto con el presupuesto.",
    ],
    reasons: [
      "Agregar un cargador para vehículo eléctrico, bomba de calor, spa o ADU",
      "Una remodelación que agrega circuitos",
      "No queda espacio para interruptores nuevos",
      "Reemplazar un panel antiguo o poco confiable",
      "El seguro o la venta de la casa señaló un problema con el panel",
    ],
    warningSigns: [
      "Interruptores automáticos que se disparan a menudo o se sienten calientes",
      "Un panel que zumba, huele a quemado o tiene óxido o quemaduras",
      "Fusibles en lugar de interruptores automáticos",
      "Marcas de paneles antiguos con problemas de confiabilidad documentados, como Federal Pacific Stab-Lok y Zinsco",
      "Luces que bajan de intensidad cuando arrancan los electrodomésticos grandes",
    ],
    includes: [
      "Evaluación del panel actual y de la carga",
      "Planificación de capacidad para equipos nuevos",
      "Reemplazo de panel y mejoras del servicio",
      "Subpaneles para garajes, ADU y construcciones anexas",
    ],
    faqs: [
      { q: "¿Cómo sé si necesito mejorar mi panel?", a: "Las señales comunes son interruptores que se disparan con frecuencia, no tener espacios libres para interruptores, una caja de fusibles o un panel antiguo, y planes de agregar un cargador para vehículo eléctrico, una bomba de calor o una ampliación. Una evaluación de carga lo confirma." },
      { q: "¿Mejoran paneles eléctricos?", a: "Sí. Pacific Plains Electric evalúa, mejora y reemplaza paneles en hogares y negocios del condado de Orange." },
    ],
  },
  "ev-charger-installation": {
    description: "Pacific Plains Electric instala cargadores de nivel 2 para vehículos eléctricos, incluidos los Tesla Wall Connector, en hogares y negocios del condado de Orange.",
    metaDescription: "Instalación de cargadores de nivel 2 para vehículos eléctricos y Tesla Wall Connector, con circuitos adecuados a su panel y su vehículo. Contratista eléctrico con licencia.",
    overview: [
      "Un cargador de nivel 2 funciona con un circuito dedicado de 240 voltios y es la instalación más común en el hogar. Como la carga de un vehículo eléctrico es una carga continua, el circuito se dimensiona al 125 % de la salida del cargador. Un cargador de 48 amperios necesita un circuito de 60 amperios; uno de 32 amperios necesita un circuito de 40 amperios.",
      "El tamaño adecuado del cargador depende de cuánto maneja, de lo que acepta su vehículo y de cuánta capacidad le sobra a su panel. Muchos cargadores, incluido el Tesla Wall Connector, se pueden configurar a una corriente menor para que funcionen con el panel actual.",
    ],
    reasons: [
      "Un vehículo eléctrico o híbrido enchufable nuevo",
      "Dejar de cargar en un tomacorriente común de 120 voltios",
      "Agregar un segundo cargador para un segundo vehículo",
      "Carga en el lugar de trabajo o para inquilinos",
    ],
    includes: [
      "Evaluación de la capacidad del panel y de la carga",
      "Planificación de la ubicación del cargador y del circuito",
      "Instalación del circuito dedicado",
      "Instalación de cargador cableado y de tomacorriente de 240 voltios",
      "Instalaciones residenciales y comerciales",
    ],
    faqs: [
      { q: "¿Pueden instalar un Tesla Wall Connector?", a: "Sí. El Tesla Wall Connector es un cargador de nivel 2 cableado. Se instala en un circuito dedicado y su corriente se ajusta a ese circuito y a la capacidad disponible de su panel." },
      { q: "¿Mi panel eléctrico puede soportar un cargador para vehículo eléctrico?", a: "Muchas veces sí, a veces con una corriente de carga menor. Una evaluación de carga compara el consumo actual de su casa con la carga del cargador. Si falta capacidad, las opciones incluyen un circuito más pequeño, un dispositivo de control de carga o una mejora del panel." },
      { q: "¿Cuánto cuesta instalar un cargador para vehículo eléctrico?", a: "Depende de la distancia entre el panel y el lugar de estacionamiento, del tamaño del circuito y de si el panel necesita trabajo. Damos el presupuesto cuando conocemos esos detalles." },
    ],
  },
  lighting: {
    description: "Pacific Plains Electric instala y repara iluminación interior, exterior y de jardín en hogares y negocios del condado de Orange.",
    metaDescription: "Instalación de iluminación interior, exterior y de jardín: lámparas, luces empotradas, reguladores de intensidad y controles, por un electricista con licencia.",
    overview: [
      "El trabajo de iluminación va desde cambiar una lámpara hasta agregar luces empotradas, luces debajo de los gabinetes, luces de seguridad exteriores e iluminación de caminos o jardín con temporizadores o sensores de movimiento.",
      "El código de energía Title 24 de California establece requisitos de iluminación para construcciones nuevas y muchas remodelaciones, incluidos lámparas y controles eficientes en ciertas habitaciones. Planificaremos el trabajo de acuerdo con esos requisitos.",
    ],
    reasons: [
      "Habitaciones demasiado oscuras",
      "Reemplazar lámparas anticuadas o que fallan",
      "Agregar luces empotradas o debajo de los gabinetes",
      "Iluminación exterior, de caminos y de seguridad",
      "Reguladores de intensidad, temporizadores y sensores de movimiento",
    ],
    includes: [
      "Lámparas interiores y luces empotradas",
      "Iluminación exterior y de jardín",
      "Interruptores, reguladores de intensidad y controles",
      "Mejoras de iluminación comercial",
    ],
    faqs: [
      { q: "¿Pueden instalar iluminación exterior cerca de la costa?", a: "Sí. Cerca de la costa recomendamos lámparas y cubiertas aptas para lugares húmedos y corrosivos, porque el aire salino acorta la vida útil de los accesorios exteriores comunes." },
    ],
  },
  "outlet-switch-installation": {
    description: "Pacific Plains Electric instala, reemplaza y repara tomacorrientes e interruptores, incluidos los tomacorrientes GFCI, AFCI y USB, en el condado de Orange.",
    metaDescription: "Instalación de tomacorrientes e interruptores: tomacorrientes nuevos, protección GFCI y AFCI, tomacorrientes USB, reguladores de intensidad y reemplazo de tomacorrientes de dos clavijas.",
    overview: [
      "Los tomacorrientes y los interruptores se desgastan, y muchas casas no tienen suficientes donde se necesitan. Los trabajos comunes incluyen agregar tomacorrientes, reemplazar dispositivos desgastados o dañados, agregar protección GFCI en cocinas, baños, garajes y exteriores, y actualizar tomacorrientes de dos clavijas sin conexión a tierra.",
      "Un tomacorriente de dos clavijas no se puede cambiar simplemente por uno de tres, a menos que haya conexión a tierra. Según el cableado, las opciones son instalar una conexión a tierra o agregar protección GFCI con el etiquetado correspondiente.",
    ],
    reasons: [
      "No hay suficientes tomacorrientes donde los necesita",
      "Tomacorrientes de dos clavijas en una casa antigua",
      "Falta protección GFCI cerca del agua",
      "Tomacorrientes flojos, agrietados o calientes",
      "Agregar reguladores de intensidad, interruptores inteligentes o tomacorrientes USB",
    ],
    warningSigns: [
      "Enchufes que no se quedan conectados",
      "Decoloración u olor a quemado en un tomacorriente",
      "Interruptores que se sienten calientes o zumban",
    ],
    includes: [
      "Instalación de tomacorrientes nuevos",
      "Protección GFCI y AFCI",
      "Actualización de tomacorrientes de dos clavijas",
      "Instalación de interruptores, reguladores de intensidad e interruptores inteligentes",
      "Tomacorrientes exteriores resistentes a la intemperie",
    ],
    faqs: [
      { q: "¿Cuál es la diferencia entre GFCI y AFCI?", a: "La protección GFCI evita descargas al cortar la electricidad cuando hay una fuga de corriente a tierra; por eso se exige cerca del agua. La protección AFCI reduce el riesgo de incendio al detectar arcos peligrosos en el cableado. Algunos dispositivos ofrecen ambas." },
    ],
  },
  "dedicated-circuits": {
    description: "Pacific Plains Electric instala circuitos dedicados para electrodomésticos, cargadores de vehículos eléctricos, talleres y equipos en hogares y negocios del condado de Orange.",
    metaDescription: "Circuitos dedicados para electrodomésticos de cocina, cargadores de vehículos eléctricos, spas, bombas de calor, talleres y equipos comerciales. Electricista con licencia.",
    overview: [
      "Un circuito dedicado alimenta un solo electrodoméstico o equipo, así que no comparte capacidad con nada más. Las cargas grandes o con motor necesitan uno, y el código exige muchos: estufas, secadoras, lavavajillas, microondas, cargadores de vehículos eléctricos, spas y bombas de calor, entre otros.",
      "Agregar un circuito empieza por confirmar que el panel tiene la capacidad y un espacio libre para el interruptor.",
    ],
    reasons: [
      "Una estufa, secadora u otro electrodoméstico nuevo de 240 voltios",
      "Un cargador para vehículo eléctrico, spa o bomba de calor",
      "Un taller en el garaje o una oficina en casa",
      "Congeladores y equipos que no deben compartir un circuito",
      "Equipos para cocinas comerciales o talleres",
    ],
    warningSigns: [
      "Un interruptor automático se dispara cuando funcionan dos electrodomésticos a la vez",
      "Extensiones usadas como cableado permanente",
    ],
    includes: [
      "Circuitos dedicados de 120 y 240 voltios",
      "Revisión de la capacidad del panel",
      "Subpaneles para garajes y construcciones anexas",
      "Tomacorrientes y conexiones para el equipo",
    ],
    faqs: [
      { q: "¿Mi electrodoméstico necesita su propio circuito?", a: "Revise el manual de instalación; indica el tamaño de circuito que necesita. La mayoría de los electrodomésticos de 240 voltios, y muchos de cocina, requieren un circuito dedicado." },
    ],
  },
  "remodel-electrical": {
    description: "Pacific Plains Electric planifica e instala el trabajo eléctrico para remodelaciones de cocinas, baños y casas completas en el condado de Orange.",
    metaDescription: "Trabajo eléctrico para remodelaciones de cocinas, baños y casas completas, desde circuitos nuevos e iluminación hasta capacidad del panel y actualizaciones al código.",
    overview: [
      "Una remodelación es el mejor momento para actualizar el sistema eléctrico, porque las paredes están abiertas. Las cocinas suelen necesitar varios circuitos dedicados para electrodomésticos y tomacorrientes de encimera con protección GFCI; los baños necesitan protección GFCI y sus propios circuitos; y la iluminación nueva debe cumplir los requisitos del Title 24 de California.",
      "En las casas antiguas del condado de Orange, una remodelación también puede revelar cableado original, circuitos sin conexión a tierra o un panel sin espacio para lo que se agrega. Planificar la parte eléctrica desde el principio evita sorpresas más adelante.",
    ],
    reasons: [
      "Remodelaciones de cocinas y baños",
      "Ampliaciones de habitaciones y conversiones de garaje",
      "Construcción de ADU",
      "Actualizar el cableado de una casa antigua",
    ],
    includes: [
      "Planificación eléctrica con usted y su contratista",
      "Circuitos, tomacorrientes e iluminación nuevos",
      "Evaluación y mejora de la capacidad del panel",
      "Coordinación con el resto del equipo del proyecto",
    ],
    faqs: [
      { q: "¿Las remodelaciones necesitan un permiso eléctrico?", a: "La mayoría de las remodelaciones que agregan o modifican circuitos lo necesitan. Los permisos los emite el departamento de construcción de su ciudad o, en las zonas no incorporadas, el condado de Orange. Le explicaremos los requisitos del permiso junto con el presupuesto." },
    ],
  },
  "new-construction": {
    description: "Pacific Plains Electric ofrece planificación e instalación eléctrica para casas nuevas, ampliaciones y ADU en el condado de Orange.",
    metaDescription: "Planificación e instalación eléctrica para casas nuevas, ampliaciones y ADU, coordinadas con su constructor y el equipo del proyecto.",
    overview: [
      "La parte eléctrica de una construcción nueva incluye el servicio, el panel, el cableado preliminar y el acabado de una casa nueva, una ampliación o una unidad de vivienda accesoria, además de las inspecciones intermedias.",
      "Definir el plan eléctrico desde el principio, incluida la ubicación de tomacorrientes, iluminación y carga para vehículos eléctricos, mantiene el proyecto en marcha y evita cambios después de cerrar las paredes.",
    ],
    reasons: [
      "Casas nuevas",
      "Ampliaciones de habitaciones",
      "Unidades de vivienda accesorias (ADU)",
      "Garajes independientes y construcciones anexas",
    ],
    includes: [
      "Planificación y distribución eléctrica",
      "Instalación del servicio y del panel",
      "Cableado preliminar y de acabado",
      "Coordinación con el equipo de su proyecto",
    ],
    faqs: [],
  },
  "commercial-electrical": {
    description: "Pacific Plains Electric ofrece servicios eléctricos comerciales para negocios, locales comerciales y administradores de propiedades en el condado de Orange.",
    metaDescription: "Servicios eléctricos comerciales: adecuaciones de locales, diagnóstico, mejoras de iluminación y circuitos para equipos de negocios.",
    overview: [
      "Los negocios necesitan un trabajo eléctrico confiable y programado según su horario de operación. El trabajo comercial incluye adecuaciones para locales nuevos o que cambian, diagnóstico y reparaciones, mejoras de iluminación y circuitos para equipos.",
    ],
    reasons: [
      "Mudarse a un local o reorganizarlo",
      "Iluminación débil, que falla o es ineficiente",
      "Equipos nuevos que necesitan electricidad",
      "Disparos o cortes que se repiten",
      "Carga de vehículos eléctricos en el lugar de trabajo",
    ],
    includes: [
      "Adecuaciones de locales",
      "Reparaciones y diagnóstico comerciales",
      "Mejoras de iluminación",
      "Circuitos dedicados para equipos",
    ],
    faqs: [
      { q: "¿Realizan trabajo eléctrico comercial?", a: "Sí. Pacific Plains Electric trabaja con negocios y administradores de propiedades en el condado de Orange." },
    ],
  },
  generators: {
    description: "Pacific Plains Electric planifica e instala conexiones de generadores de respaldo para hogares y negocios en el condado de Orange.",
    metaDescription: "Planificación e instalación de generadores de respaldo, incluidos interruptores de transferencia y enclavamientos para conectar el generador al panel de forma segura.",
    overview: [
      "Un generador debe conectarse al panel mediante un interruptor de transferencia o un enclavamiento aprobado. Así no envía electricidad de regreso a la línea de la compañía eléctrica, lo que puede lesionar a los trabajadores de la línea, ni choca con la red cuando vuelve la electricidad. Conectar un generador a un tomacorriente de la casa nunca es seguro.",
      "La planificación empieza por decidir qué quiere mantener funcionando durante un corte y si le conviene un generador portátil o uno fijo.",
    ],
    reasons: [
      "Mantener lo esencial funcionando durante los cortes",
      "Bombas de pozo, refrigeración y equipo médico",
      "Conectar un generador portátil de forma segura",
    ],
    includes: [
      "Planificación de energía de respaldo",
      "Instalación de interruptor de transferencia y enclavamiento",
      "Evaluación del equipo y de su ubicación",
      "Alcance y precio de la instalación",
    ],
    faqs: [],
  },
  "service-plans": {
    description: "Pacific Plains Electric ofrece servicio y mantenimiento eléctrico periódico para hogares, negocios y propiedades administradas en el condado de Orange.",
    metaDescription: "Servicio eléctrico periódico para hogares, propiedades de alquiler y propiedades administradas. El alcance y el precio se confirman individualmente con Nicholas Kane.",
    overview: [
      "Los propietarios y administradores con varias unidades, o los negocios que no pueden permitirse interrupciones, suelen preferir un acuerdo periódico en lugar de llamadas aisladas. El alcance y el precio se confirman individualmente.",
    ],
    reasons: [
      "Cambios de inquilinos",
      "Propiedades administradas",
      "Negocios que necesitan mantenimiento planificado",
    ],
    includes: [
      "Necesidades de mantenimiento eléctrico de la propiedad",
      "Planificación de servicio preventivo",
      "Recomendaciones adaptadas a su propiedad",
    ],
    faqs: [],
  },
};

/** The same steps as `process` in config/content.ts. */
export const processEs = [
  { title: "Cuéntenos qué necesita", body: "Envíe una solicitud breve o llámenos." },
  { title: "Confirmamos los detalles", body: "Hablamos de sus necesidades eléctricas y coordinamos una cita. Una solicitud no reserva un horario." },
  { title: "Realizamos el trabajo", body: "Su electricista evalúa el trabajo y le explica las opciones de reparación y el precio antes de que usted apruebe los siguientes pasos." },
];

/** The same answered questions, in the same order, as `answeredFaqs` in config/content.ts. */
export const faqsEs: { q: string; a: string }[] = [
  { q: "¿En qué zonas ofrece servicio Pacific Plains Electric?", a: "Pacific Plains Electric atiende hogares y negocios en todo el condado de Orange, California, incluidos Orange, Villa Park, Anaheim, Santa Ana, Tustin, Irvine, Fullerton, Yorba Linda, Huntington Beach y Newport Beach. Tenemos nuestra sede en Orange. Contáctenos para confirmar el servicio en su dirección." },
  { q: "¿Cuánto cuesta una visita de un electricista?", a: `La visita de diagnóstico cuesta ${price}. Incluye la revisión en el lugar y una explicación de lo que encontremos. ${diagnosticEs}` },
  { q: "¿Pacific Plains Electric es un electricista con licencia?", a: `Sí. Pacific Plains Electric es un contratista con licencia en California, ${business.license}, propiedad de ${business.owner}.` },
  { q: "¿Pacific Plains Electric instala cargadores para vehículos eléctricos?", a: "Sí, incluidos cargadores de nivel 2 para el hogar como el Tesla Wall Connector, en hogares y negocios. El circuito se dimensiona según el cargador y la capacidad disponible de su panel." },
  { q: "¿Mejoran paneles eléctricos?", a: "Sí. Evaluamos, mejoramos y reemplazamos paneles, empezando con una evaluación de carga para confirmar lo que realmente necesita." },
  { q: "¿Hacen trabajo eléctrico residencial y comercial?", a: "Ambos. Pacific Plains Electric trabaja con propietarios, arrendadores, administradores de propiedades y negocios." },
  { q: "¿Puedo programar una cita con un electricista en línea?", a: "Todavía no es posible reservar en línea. Envíe una solicitud de servicio con los días u horarios que prefiera y nos comunicaremos con usted para confirmar una cita. También puede llamar o enviar un mensaje de texto." },
  { q: "¿Ofrecen servicio de emergencia las 24 horas?", a: "Un asistente automatizado contesta la línea principal a toda hora, pero las visitas del electricista se programan con cita. Si hay fuego, humo, chispas o cualquier peligro inmediato, aléjese y llame al 911." },
  { q: "¿Quién contesta el número de teléfono principal?", a: `Un asistente automatizado contesta la línea principal, ${business.workPhone.display}. Para comunicarse directamente con ${business.owner}, escriba a ${business.email}.` },
];

export type AreaEs = { intro: string; considerations: { title: string; body: string }[] };

/** Same areas and the same considerations, in the same order, as config/areas.ts. */
export const areasEs: Record<string, AreaEs> = {
  orange: {
    intro: "Pacific Plains Electric tiene su sede en la ciudad de Orange y ofrece aquí servicios eléctricos residenciales y comerciales, desde reparaciones en las casas antiguas de Old Towne hasta mejoras de panel, cargadores para vehículos eléctricos y cableado para remodelaciones en toda la ciudad.",
    considerations: [
      { title: "Old Towne y casas antiguas", body: "Muchas casas en Old Towne Orange y sus alrededores tienen décadas, y son comunes el cableado original, los paneles pequeños y los tomacorrientes de dos patas. Las casas del distrito histórico pueden necesitar revisión para cambios exteriores visibles, así que conviene planificar desde el principio dónde irán las lámparas y los equipos." },
      { title: "Urbanizaciones de mediados de siglo con nuevas cargas", body: "Las casas de los años 50 y 60 se cablearon para mucho menos de lo que consume un hogar moderno. Agregar un cargador para vehículo eléctrico, una bomba de calor o una ADU suele empezar con una evaluación de carga para ver si el servicio existente lo soporta." },
      { title: "Terrenos grandes en las colinas", body: "Las propiedades hacia las colinas del este suelen tener garajes separados, talleres, piscinas y circuitos largos de iluminación exterior. La electricidad para una construcción anexa se planifica según la distancia, la carga y la capacidad disponible del panel principal." },
    ],
  },
  "villa-park": {
    intro: "Pacific Plains Electric atiende a propietarios en Villa Park, una pequeña ciudad residencial de terrenos grandes y casas a la medida rodeada por la ciudad de Orange.",
    considerations: [
      { title: "Casas grandes, cargas grandes", body: "Las casas a la medida con piscina, spa, cocina exterior y varios sistemas de climatización exigen mucho del panel. Una evaluación de carga muestra si hay espacio para un cargador de vehículo eléctrico u otra ampliación antes de elegir equipos." },
      { title: "Iluminación de jardín y exterior", body: "Las entradas largas, los jardines y los patios suelen depender de iluminación de jardín de bajo voltaje y circuitos exteriores. Cuando las luces fallan por secciones, la causa suele ser un transformador, una conexión enterrada o un GFCI disparado." },
      { title: "Energía de respaldo", body: "Southern California Edison puede cortar la electricidad en áreas de alto riesgo de incendio durante condiciones climáticas peligrosas. Un generador conectado con un interruptor de transferencia o un enclavamiento aprobado mantiene lo esencial funcionando sin retroalimentar la línea de la compañía eléctrica." },
    ],
  },
  anaheim: {
    intro: "Pacific Plains Electric ofrece reparaciones, mejoras e instalaciones eléctricas para hogares y negocios en Anaheim, desde los barrios antiguos cerca del centro hasta Anaheim Hills.",
    considerations: [
      { title: "Una compañía eléctrica municipal", body: "En Anaheim la electricidad la suministra Anaheim Public Utilities, no Southern California Edison. Las mejoras del servicio y el trabajo en el medidor se coordinan con la compañía municipal, así que incluimos ese paso en el calendario." },
      { title: "Casas de urbanizaciones antiguas", body: "Muchas casas de Anaheim son de los años 50 a 70. Son comunes los paneles pequeños, los interruptores saturados y los tomacorrientes sin conexión a tierra, y una remodelación es un buen momento para actualizar los circuitos al código vigente." },
      { title: "Comercios y hostelería", body: "Las tiendas, los restaurantes y las oficinas necesitan iluminación confiable y circuitos dedicados para sus equipos, con el trabajo programado según su horario." },
    ],
  },
  "santa-ana": {
    intro: "Pacific Plains Electric atiende hogares, propiedades de alquiler y negocios en Santa Ana, la sede del condado, incluidos sus barrios históricos y sus corredores comerciales.",
    considerations: [
      { title: "Barrios históricos", body: "Las casas antiguas de barrios como Floral Park y French Park todavía pueden tener cableado original, paneles pequeños o circuitos que se han ido agregando con los años. Las reparaciones y mejoras se planifican según la casa tal como es." },
      { title: "Alquileres y edificios de varias unidades", body: "Los dúplex y apartamentos suelen necesitar reparaciones entre inquilinos, reemplazo de tomacorrientes y luces, y revisión de circuitos o medidores separados antes de la mudanza." },
      { title: "Locales comerciales", body: "Los pequeños negocios que se instalan en un local existente suelen necesitar iluminación, tomacorrientes y circuitos para sus equipos adaptados a cómo lo van a usar." },
    ],
  },
  tustin: {
    intro: "Pacific Plains Electric ofrece servicios eléctricos residenciales y comerciales en Tustin, desde casas antiguas en Old Town hasta los barrios más nuevos de Tustin Legacy.",
    considerations: [
      { title: "Old Town y casas antiguas", body: "Las casas antiguas pueden tener paneles anticuados, tomacorrientes sin conexión a tierra o cableado que se ha ido agregando con los años. Las remodelaciones de cocina y baño son un buen momento para actualizar los circuitos al código vigente." },
      { title: "Casas nuevas que agregan carga para vehículos eléctricos", body: "Muchas casas nuevas de Tustin tienen espacio en el panel para un cargador de nivel 2, pero conviene confirmarlo con una evaluación de carga antes de elegir el tamaño del cargador." },
      { title: "Comunidades con HOA", body: "Algunos barrios necesitan la aprobación de la HOA para trabajos exteriores visibles, como lámparas o equipos en las paredes exteriores. Conviene planificar las ubicaciones y obtener la aprobación antes de empezar." },
    ],
  },
  irvine: {
    intro: "Pacific Plains Electric atiende a propietarios, arrendadores y negocios en Irvine, una ciudad planificada de casas nuevas, casas adosadas, condominios y oficinas.",
    considerations: [
      { title: "Carga de vehículos eléctricos en casas y condominios", body: "En Irvine hay muchos vehículos eléctricos. En una casa unifamiliar, un cargador de nivel 2 suele depender de la capacidad del panel; en un condominio o casa adosada también puede depender de dónde están el medidor y el estacionamiento y de lo que permita la HOA." },
      { title: "Aprobaciones de la HOA", body: "Muchas comunidades necesitan la aprobación de la HOA para cambios exteriores visibles. Planificar desde el principio dónde irán las lámparas, el cargador y los equipos mantiene el proyecto en marcha." },
      { title: "Oficinas y adecuaciones de locales", body: "Las oficinas y los locales comerciales suelen necesitar mejoras de iluminación, circuitos nuevos y conexiones de equipos cuando cambian los inquilinos." },
    ],
  },
  fullerton: {
    intro: "Pacific Plains Electric ofrece reparaciones, mejoras e instalaciones eléctricas para hogares y negocios en Fullerton, desde casas antiguas cerca del centro hasta barrios en las colinas.",
    considerations: [
      { title: "Casas antiguas y cableado original", body: "Muchas casas de Fullerton tienen décadas. Los tomacorrientes de dos patas, los paneles pequeños y los circuitos que se disparan cuando funcionan varios electrodomésticos a la vez son motivos comunes para una visita de diagnóstico." },
      { title: "Alquileres cerca de las universidades", body: "Con un gran mercado de alquiler alrededor de las universidades, gran parte del trabajo eléctrico aquí son reparaciones entre inquilinos y asegurarse de que los circuitos de alarmas de humo y de cocina funcionen antes de la mudanza." },
      { title: "Agregar cargas a un panel existente", body: "Los cargadores para vehículos eléctricos, los spas y las bombas de calor son las razones más comunes por las que un panel se queda sin espacio. Una evaluación de carga muestra si necesita una mejora o solo un circuito nuevo." },
    ],
  },
  "yorba-linda": {
    intro: "Pacific Plains Electric atiende a propietarios en Yorba Linda, incluidas casas grandes, propiedades en las colinas y terrenos con piscinas y construcciones anexas.",
    considerations: [
      { title: "Cortes preventivos y energía de respaldo", body: "Southern California Edison puede cortar la electricidad en áreas de alto riesgo de incendio durante condiciones climáticas peligrosas, incluidos algunos barrios de las colinas. Un generador conectado con un interruptor de transferencia o un enclavamiento aprobado mantiene lo esencial funcionando de forma segura." },
      { title: "Piscinas, spas y construcciones anexas", body: "Los equipos de piscina, los spas, los garajes separados y los talleres necesitan circuitos del tamaño adecuado, y algunos requieren su propio subpanel. Se planifican según la distancia y la capacidad disponible del panel principal." },
      { title: "Cargadores para vehículos eléctricos en casas grandes", body: "Las casas grandes suelen tener espacio para un cargador de nivel 2, pero con piscina, varias unidades de climatización y otras cargas grandes conviene confirmarlo con una evaluación de carga." },
    ],
  },
  "huntington-beach": {
    intro: "Pacific Plains Electric atiende hogares y negocios en Huntington Beach, donde muchas casas antiguas cerca de la costa se están actualizando para la forma en que se vive hoy.",
    considerations: [
      { title: "Aire salino cerca de la playa", body: "El aire de la costa corroe las lámparas exteriores, los tomacorrientes al aire libre, las bases de medidores y las conexiones del panel más rápido que tierra adentro. Las lámparas resistentes a la corrosión y las tapas a prueba de intemperie duran más aquí." },
      { title: "Paneles pequeños en casas antiguas", body: "Las casas antiguas suelen tener servicios eléctricos más pequeños y menos circuitos de los que necesita un hogar moderno. Los disparos frecuentes de interruptores y las luces que bajan de intensidad indican que el panel o un circuito está sobrecargado." },
      { title: "Tomacorrientes de dos patas", body: "Los tomacorrientes sin conexión a tierra son comunes en las viviendas antiguas. Se pueden actualizar con una conexión a tierra adecuada o con protección GFCI, según lo que permita el cableado." },
    ],
  },
  "newport-beach": {
    intro: "Pacific Plains Electric ofrece servicios eléctricos para hogares, alquileres y negocios en Newport Beach, desde casas de playa hasta remodelaciones grandes.",
    considerations: [
      { title: "Corrosión cerca del agua", body: "Las lámparas exteriores, los tomacorrientes al aire libre y las conexiones del panel cerca del agua se corroen más rápido que tierra adentro. Los dispositivos resistentes a la intemperie y las tapas de uso continuo duran más." },
      { title: "Remodelaciones y ampliaciones", body: "Las remodelaciones de cocina y de casa completa suelen agregar circuitos, iluminación y equipos para los que el servicio original nunca se dimensionó. Planificar la parte eléctrica desde el principio mantiene el proyecto a tiempo." },
      { title: "Alquileres y segundas residencias", body: "Los alquileres vacacionales y las segundas residencias necesitan tomacorrientes, iluminación y circuitos de seguridad confiables entre huéspedes, con las reparaciones programadas según las reservas." },
    ],
  },
};

