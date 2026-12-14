/**
 * Estado compartido entre escenas.
 *
 * El único motivo por el que este archivo existe: MixSection tiene que
 * ARRANCAR exactamente en el frame en el que Hero TERMINA. Si los valores
 * vivieran duplicados en los dos componentes, cualquier retoque futuro del
 * Hero rompería la costura sin avisar.
 */

/**
 * Transform final de cada masa al terminar la timeline del Hero.
 *
 * Las escalas subieron de 0.84 y 0.9 a 1.02 y 1.06. Antes las masas se
 * encogían al terminar el Hero y arrastraban ese tamaño por MEZCLA y
 * TRANSFORMACIÓN, que son las dos escenas más largas del sitio: el color
 * quedaba reducido a dos manchas chicas en los bordes justo donde más rato
 * pasa el visitante. Ahora el campo se reacomoda sin achicarse.
 */
export const FIELD_DRIFT_END = {
  red: { xPercent: 9, yPercent: -7, scale: 1.02 },
  sky: { xPercent: -8, yPercent: 9, scale: 1.06 },
  deep: { yPercent: -8, opacity: 0.85 },
} as const;

/** Escala del símbolo +4 al terminar el Hero. MixSection continúa desde acá. */
export const MARK_SCALE_END = 0.66;

export type SignTone = "red" | "sky" | "yellow";

export type EquationTerm = {
  id: string;
  index: string;
  title: string;
  items: string[];
  /**
   * Color del signo + que PRECEDE a este término.
   * null = primer término de la ecuación, no lleva signo.
   * El + es el único elemento gráfico de la escena: conecta la idea de
   * sumar capacidades con el nombre +4.
   */
  sign: SignTone | null;
};

export const EQUATION_TERMS: EquationTerm[] = [
  {
    id: "estrategia",
    index: "01",
    title: "Estrategia",
    sign: null,
    items: ["Desarrollo comercial", "Planificación", "Generación de demanda"],
  },
  {
    id: "identidad",
    index: "02",
    title: "Identidad",
    sign: "red",
    items: ["Branding", "Diseño", "Fotografía"],
  },
  {
    id: "contenido",
    index: "03",
    title: "Contenido",
    sign: "sky",
    items: ["Social media", "Producción", "Influencers"],
  },
  {
    id: "crecimiento",
    index: "04",
    title: "Crecimiento",
    sign: "yellow",
    items: ["Pauta", "Mailing", "Web", "Optimización"],
  },
];

/* ---------------------------------------------------------------------------
   COSTURA MEZCLA → TRANSFORMACIÓN

   Mismo motivo que arriba, un escalón más abajo: TransformationSection tiene
   que ARRANCAR en el frame exacto en el que MixSection TERMINA, así que el
   estado final de MEZCLA no puede vivir como literales sueltos dentro de
   MixSection. Vive acá y lo leen las dos escenas.
   --------------------------------------------------------------------------- */

/** Transform de cada masa al terminar la timeline de MEZCLA. */
export const FIELD_DRIFT_MIX_END = {
  red: { xPercent: 4, yPercent: -3, scale: FIELD_DRIFT_END.red.scale },
  sky: { xPercent: -4, yPercent: 4, scale: FIELD_DRIFT_END.sky.scale },
  deep: { yPercent: -13, opacity: FIELD_DRIFT_END.deep.opacity },
} as const;

/**
 * Posición y escala del +4 al terminar MEZCLA. El símbolo llega ahí en el 20%
 * de la escena y no se vuelve a tocar: TRANSFORMACIÓN lo recibe idéntico.
 */
export const MARK_MIX_END = {
  desktop: { xPercent: -44, yPercent: -36, scale: 0.185 },
  mobile: { xPercent: -39, yPercent: -36, scale: 0.28 },
} as const;

/** "MEZCLA" convertida en encabezado. rise = fracción de window.innerHeight. */
export const MIX_WORD_END = {
  desktop: { rise: -0.23, shrink: 0.32 },
  mobile: { rise: -0.27, shrink: 0.55 },
} as const;

/** Jerarquía que cede un término cuando entra el siguiente. */
export const MIX_DEMOTE = {
  head: { opacity: 0.55, scale: 0.96 },
  items: { opacity: 0.45 },
} as const;

/* ---------------------------------------------------------------------------
   ESCENA 04 — TRANSFORMACIÓN

   Cuatro piezas editoriales completas. NO son fondos ni recortes: cada archivo
   es una lámina terminada (composición + fotografía + tipografía integrada) y
   se muestra entera, con su ratio 4:5 intacto. Por eso acá no hay
   objectPosition ni crops: lo único que se decide es el orden de apilado.

   El z salía de la composición real de cada lámina, y para las seis de marca
   sigue saliendo de ahí. Las dos de caso ya no: van adelante porque son las
   únicas que llevan a algún lado. Un collage puede permitirse que se tape una
   lámina que sólo se mira; no puede permitirse que se tape la única que se
   puede abrir, y menos ahora, que cada una trae su propio botón dibujado
   adentro —"Conocé su historia"— y tapado ese botón no existe.

   1 IDENTIDAD     la más oscura. Va al fondo: se funde con el universo de
                   MEZCLA y sólo pierde su borde derecho.
   2 EQUIPO        las manos están al centro: pierde el borde inferior.
   3 ESTUDIO       el laptop con el +4 está abajo a la izquierda, así que lo
                   que cede es la esquina inferior derecha.
   4 ESTRATEGIA    tipografía sobre degradado azul: tolera perder un borde.
   5 CONTENIDO     el rostro es el sujeto fotográfico más fuerte de las seis
                   de marca. Sólo cede su margen derecho.
   6 EXPERIENCIA   el magenta es el único acento cálido del collage y es chico:
                   lo más adelante que puede ir una lámina de marca, para que
                   su tipografía se lea entera.
   7 DISTRIBUCIÓN  caso: Distribuidora Mitre. Subió desde el 2 —estaba detrás
                   de cinco láminas— al primer lugar que no tapa nadie salvo
                   el otro caso.
   8 DEMANDA       caso: El Cajón de las Medias. Adelante del todo, sin nada
                   encima.

   Las seis de marca conservaron su orden relativo entre sí: sólo bajaron un
   escalón para hacerle lugar a DISTRIBUCIÓN.
   --------------------------------------------------------------------------- */

export type TransformationTier = "dominant" | "medium" | "satellite";

export type TransformationPiece = {
  id: string;
  /**
   * Jerarquía de la pieza dentro del collage. No es decorativa: define escala,
   * orden de apilado y si lleva label. Dos dominantes, tres medianas, tres
   * satélites — una composición pensada, no ocho imágenes puestas.
   */
  tier: TransformationTier;
  /** Sólo lo llevan las CUATRO categorías del sistema. Las otras cuatro
      sostienen la composición en silencio. */
  label?: string;
  src: string;
  alt: string;
  /** Orden de apilado. 8 = adelante. */
  z: number;
  /**
   * Destino al que entra la lámina si se la toca.
   *
   * Sólo lo llevan las láminas que son un caso: una lámina de marca no lleva a
   * ningún lado y tiene que seguir sin llevar a ningún lado — si todas fueran
   * clicables, ninguna diría nada.
   *
   * Mientras está sin definir, la pieza se dibuja como siempre: un <div>
   * inerte, sin cursor, sin foco y fuera del orden de tabulación. Ponerle una
   * ruta acá es lo único que hace falta para activarla; no hay nada más que
   * tocar. Ver components/transformation/TransformationPiece.
   */
  href?: string;
  /**
   * Qué se anuncia al entrar. Obligatorio junto con href: el alt describe la
   * imagen, pero quien usa un lector de pantalla necesita saber a dónde va,
   * no qué se ve. Ej.: "Ver el caso completo: de 1 a 20 clientes por mes".
   */
  hrefLabel?: string;
  /**
   * Una invitación en texto debajo del label, del tipo "Ver el caso →".
   *
   * HOY NINGUNA PIEZA LA USA, y es a propósito: las dos láminas de caso traen
   * su propio botón dibujado adentro —"Conocé su historia"—, así que agregar
   * una invitación afuera sería decir lo mismo dos veces a diez píxeles de
   * distancia. Dos llamadas compitiendo se anulan.
   *
   * El mecanismo queda porque sirve para una lámina que NO traiga botón
   * propio: poniéndole un texto acá, aparece. Sin cta no se dibuja nada.
   */
  cta?: string;
};

export const TRANSFORMATION_PIECES: TransformationPiece[] = [
  {
    id: "contenido",
    tier: "dominant",
    label: "Contenido",
    src: "/transformation/transformation-content.jpg",
    alt: "Pieza de contenido: un rostro atravesado por estelas de luz azul y naranja.",
    z: 5,
  },
  {
    id: "demanda",
    tier: "dominant",
    label: "Demanda",
    src: "/transformation/transformation-caso-medias.webp",
    alt: "Caso de éxito El Cajón de las Medias: cómo lo logramos, paso a paso.",
    z: 8,
    href: "/casos/el-cajon-de-las-medias",
    hrefLabel: "Ver el caso de El Cajón de las Medias: de estar por cerrar a su mejor mes registrado",
  },
  {
    id: "estudio",
    tier: "medium",
    src: "/transformation/transformation-studio.jpg",
    alt: "Pieza de estudio: un sillón de cuero azul y una notebook con el logo +4 en pantalla.",
    z: 3,
  },
  {
    id: "distribucion",
    tier: "medium",
    label: "Distribución",
    src: "/transformation/transformation-caso-mitre.webp",
    alt: "Caso de éxito Distribuidora Mitre: el desafío era grande, el resultado fue aún mejor.",
    z: 7,
    href: "/casos/distribuidora-mitre",
    hrefLabel: "Ver el caso de Distribuidora Mitre: de cero clientes nuevos a 20 por mes",
  },
  {
    id: "identidad",
    tier: "medium",
    label: "Identidad",
    src: "/transformation/transformation-identity.jpg",
    alt: "Pieza de identidad: una silueta desenfocada recortada contra una superficie de luz.",
    z: 1,
  },
  {
    id: "experiencia",
    tier: "satellite",
    src: "/transformation/transformation-ux.jpg",
    alt: "Pieza de experiencia: una composición tipográfica sobre un degradado magenta.",
    z: 6,
  },
  {
    id: "equipo",
    tier: "satellite",
    src: "/transformation/transformation-team.jpg",
    alt: "Pieza de equipo: manos superpuestas en naranja y azul sobre fondo negro.",
    z: 2,
  },
  {
    id: "estrategia",
    tier: "satellite",
    src: "/transformation/transformation-strategy.jpg",
    alt: "Pieza de estrategia: una composición tipográfica sobre un degradado azul.",
    z: 4,
  },
];

/* ---------------------------------------------------------------------------
   COSTURA TRANSFORMACIÓN → FOCO
   Último eslabón de la cadena: FocusSection tiene que arrancar en el frame
   exacto en el que TransformationSection termina.
   --------------------------------------------------------------------------- */

/** Transform de cada masa al terminar TRANSFORMACIÓN. */
export const FIELD_DRIFT_TF_END = {
  red: { xPercent: 0, yPercent: 2, scale: FIELD_DRIFT_MIX_END.red.scale },
  sky: { xPercent: 1, yPercent: 0, scale: FIELD_DRIFT_MIX_END.sky.scale },
  deep: { yPercent: -4, opacity: FIELD_DRIFT_MIX_END.deep.opacity },
} as const;

/**
 * ESCENA 05 — FOCO. Los cuatro resultados son CUALITATIVOS a propósito: no hay
 * métricas, porcentajes ni casos. No forman una secuencia: se revelan juntos
 * bajo el mismo barrido y se definen juntos.
 */
export const FOCUS_RESULTS = ["Atención", "Demanda", "Oportunidades", "Crecimiento"] as const;
