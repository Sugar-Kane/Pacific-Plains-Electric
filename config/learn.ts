/**
 * Copy for the Learn page (/learn and /es/learn): how home electricity works,
 * written for homeowners in plain language. Figures are typical US values
 * (120/240 V split-phase service); every calculator tells visitors to check
 * their own appliance labels and bill. Nothing here is a how-to for electrical
 * work: the page explains what parts do and when to call an electrician.
 */
import type { Language as Lang } from "@/lib/i18n/shared";

export type ApplianceId =
  | "kettle" | "microwave" | "toaster" | "heater" | "hairdryer" | "vacuum"
  | "coffee" | "iron" | "fridge" | "windowac" | "tv" | "laptop" | "console" | "lamp";

/** Typical running watts. Real appliances vary; the label on each one is the authority. */
export const applianceWatts: Record<ApplianceId, number> = {
  kettle: 1500, microwave: 1100, toaster: 900, heater: 1500, hairdryer: 1500, vacuum: 1000,
  coffee: 1000, iron: 1200, fridge: 150, windowac: 600, tv: 100, laptop: 60, console: 150, lamp: 10,
};

export const kitchenAppliances = ["kettle", "microwave", "toaster"] as const;
export type KitchenAppliance = (typeof kitchenAppliances)[number];

export type PartId = "meter" | "panel" | "breakers" | "switch" | "gfci" | "ground";
export type GearId =
  | "meter" | "panel" | "breaker" | "gfci" | "afci" | "outlet" | "outlet240" | "surge"
  | "ev" | "smoke" | "ground" | "solar";

type Copy = {
  nav: { label: string; sections: Record<"start" | "journey" | "trip" | "ohms" | "cost" | "gear" | "safety", string> };
  hero: { eyebrow: string; title: string; lede: string };
  scene: {
    title: string;
    label: string;
    partsLabel: string;
    parts: Record<PartId, { name: string; blurb: string }>;
    controls: {
      light: string; main: string; gfciTest: string; gfciReset: string; reset: string; plugged: string;
      pause: string; play: string; kitchen: string; lighting: string; of: string;
    };
    appliance: Record<KitchenAppliance, string>;
    status: {
      ready: string; lightOn: string; lightOff: string; mainOff: string; overload: string;
      tripped: string; trippedAgain: string; gfci: string; reset: string;
    };
    summary: (s: { main: boolean; light: boolean; kitchen: boolean; amps: string }) => string;
  };
  lessonsTitle: string;
  lessons: { target: string; title: string; meta: string }[];
  journey: {
    title: string; lede: string; back: string; next: string; stepOf: (n: number, total: number) => string;
    sceneLabel: string; dragHint: string; pause: string; play: string;
    steps: { title: string; body: string }[];
  };
  trip: {
    title: string; lede: string; pick: string; breaker: string; result: string; total: string;
    breakerNote: string; empty: string; ok: string; close: string; over: string; note: string;
    qty: (name: string) => string; remove: string; add: string;
  };
  appliances: Record<ApplianceId, string>;
  ohms: {
    title: string; lede: string; watts: string; volts: string; result: string; analogyTitle: string;
    analogy: string[]; formula: string; at240: string;
  };
  cost: {
    title: string; lede: string; appliance: string; custom: string; watts: string; hours: string;
    rate: string; rateNote: string; result: string; perMonth: string; kwh: string; perYear: string; note: string;
  };
  gear: {
    title: string; lede: string; search: string; count: (n: number) => string; none: string; where: string;
    items: Record<GearId, { name: string; tag: string; body: string; where: string }>;
  };
  safety: {
    title: string; lede: string; okTitle: string; ok: string[]; callTitle: string; call: string[];
    emergencyTitle: string; emergency: string;
  };
  common: { minus: (l: string) => string; plus: (l: string) => string; amps: string };
};

const en: Copy = {
  nav: {
    label: "Learn topics",
    sections: {
      start: "Follow the power",
      journey: "How power reaches you",
      trip: "Will it trip?",
      ohms: "Watts, volts and amps",
      cost: "What it costs to run",
      gear: "What’s in your home",
      safety: "Check it or call",
    },
  },
  hero: {
    eyebrow: "Learn",
    title: "See how your home’s electricity works. Then flip it on.",
    lede:
      "Turn on the light, plug in the kettle and the microwave, and watch what the breaker does. Short, hands-off lessons, so you know what’s normal, what isn’t, and when to call an electrician.",
  },
  scene: {
    title: "Follow the power",
    label: "Interactive house wiring diagram",
    partsLabel: "Parts of the system",
    parts: {
      meter: {
        name: "Electric meter",
        blurb:
          "Measures the energy you use, in kilowatt-hours. It belongs to the utility (Southern California Edison in most of Orange County), and the wires feeding it stay live even with your main breaker off.",
      },
      panel: {
        name: "Main panel",
        blurb:
          "Splits the power from the meter into separate circuits. The main breaker at the top switches off the whole house; each smaller breaker protects one circuit.",
      },
      breakers: {
        name: "Circuit breakers",
        blurb:
          "Each breaker watches the current on its circuit. Too much for the wire, or a short, and it trips to off before the wire can overheat. A 20 A kitchen circuit can carry about 2,400 watts.",
      },
      switch: {
        name: "Light switch",
        blurb:
          "Opens and closes the hot wire to the light. Off means the path is broken, so no current flows and the bulb goes dark.",
      },
      gfci: {
        name: "GFCI outlet",
        blurb:
          "Compares the current going out with the current coming back. If a few thousandths of an amp go missing, possibly through a person, it cuts power in a fraction of a second. Press TEST monthly, then RESET.",
      },
      ground: {
        name: "Grounding",
        blurb:
          "A bare or green wire bonded to a rod in the earth. It gives fault current a safe path so the breaker trips, instead of leaving a metal case live.",
      },
    },
    controls: {
      light: "Flip the light switch",
      main: "Flip the main breaker",
      gfciTest: "Press TEST on the GFCI",
      gfciReset: "Press RESET on the GFCI",
      reset: "Reset kitchen breaker",
      plugged: "Plug in",
      pause: "Pause the moving current",
      play: "Show the moving current",
      kitchen: "Kitchen circuit",
      lighting: "Lighting circuit",
      of: "of",
    },
    appliance: { kettle: "Kettle", microwave: "Microwave", toaster: "Toaster" },
    status: {
      ready: "Everything is on. Try plugging in two kitchen appliances.",
      lightOn: "Light on: the switch closed the circuit.",
      lightOff: "Light off: the switch opened the circuit.",
      mainOff: "Main breaker off: every circuit in the house is dead, but the meter side is still live.",
      overload: "Overloaded: more current than the 20 A circuit is rated for. The breaker is about to trip.",
      tripped: "The kitchen breaker tripped. Unplug something, then reset it.",
      trippedAgain: "It tripped again because the circuit is still overloaded. Unplug something first.",
      gfci: "The GFCI tripped and the counter outlet is dead. Press RESET to restore it.",
      reset: "Breaker reset. The kitchen circuit is back on.",
    },
    summary: ({ main, light, kitchen, amps }) =>
      `Main breaker ${main ? "on" : "off"}. Light ${light ? "on" : "off"}. Kitchen circuit ${kitchen ? `on, carrying ${amps} amps of 20` : "off"}.`,
  },
  lessonsTitle: "Start with one of these",
  lessons: [
    { target: "trip", title: "Why breakers trip", meta: "3 steps · 2 min" },
    { target: "journey", title: "How power gets to your outlet", meta: "7 steps · 3 min" },
    { target: "gear", title: "GFCI, AFCI and the rest", meta: "12 parts · 4 min" },
    { target: "cost", title: "What an appliance costs to run", meta: "Calculator · 1 min" },
  ],
  journey: {
    title: "How power reaches your home",
    lede: "From the power plant to the outlet in your wall, in seven steps.",
    back: "Back",
    next: "Next",
    stepOf: (n, total) => `Step ${n} of ${total}`,
    sceneLabel: "3D view of the power grid, from the power plant to your outlet",
    dragHint: "Drag to look around",
    pause: "Pause the moving energy",
    play: "Show the moving energy",
    steps: [
      { title: "Generation", body: "Power plants, wind farms and solar fields make electricity. In California a large share now comes from solar during the day." },
      { title: "Transmission lines", body: "Tall steel towers carry power long distances at very high voltage, often hundreds of thousands of volts, because high voltage loses less energy along the way." },
      { title: "Substation", body: "Near town, transformers at a substation step the voltage down for the local distribution lines that run along streets." },
      { title: "Neighborhood transformer", body: "A transformer on a pole or a green pad in the yard steps it down again, to the 120/240 volts a house uses. One transformer often serves several homes." },
      { title: "Service and meter", body: "The service wires, overhead or underground, bring power to the meter on your house. The meter records how many kilowatt-hours you use." },
      { title: "Main panel", body: "Inside the panel, the main breaker feeds a row of branch breakers. Each one protects a circuit: a bedroom, the kitchen counters, the dryer." },
      { title: "Outlets and lights", body: "Wires run through the walls to outlets, switches and fixtures. Ordinary outlets are 120 V; big appliances like dryers, ranges and EV chargers use 240 V." },
    ],
  },
  trip: {
    title: "Will it trip the breaker?",
    lede: "Everything plugged into one circuit shares its capacity, and one circuit often covers more than one room. Add up what’s running at the same time.",
    pick: "What’s running at the same time?",
    breaker: "Breaker size",
    result: "Current on the circuit",
    total: "Total",
    breakerNote: "Most bedroom and living room circuits are 15 A. Kitchen counters, bathrooms and laundry usually have 20 A circuits.",
    empty: "Pick what’s plugged in to see the current.",
    ok: "Comfortably within the circuit’s rating.",
    close: "Close to the limit. Fine for a few minutes, but things that run for hours, like a space heater, should stay under 80% of the breaker.",
    over: "More than the breaker allows. Expect it to trip; move something to another circuit.",
    note: "Typical wattages; the label on each appliance has the real number. A breaker that trips with almost nothing plugged in is a different problem, and worth a call.",
    qty: (name) => `How many: ${name}`,
    remove: "Remove one",
    add: "Add one",
  },
  appliances: {
    kettle: "Electric kettle", microwave: "Microwave", toaster: "Toaster", heater: "Space heater",
    hairdryer: "Hair dryer", vacuum: "Vacuum", coffee: "Coffee maker", iron: "Clothes iron",
    fridge: "Refrigerator", windowac: "Window AC", tv: "TV", laptop: "Laptop", console: "Game console", lamp: "LED lamp",
  },
  ohms: {
    title: "Watts, volts and amps",
    lede: "Three numbers on every appliance label, and how they fit together.",
    watts: "Appliance watts",
    volts: "Voltage",
    result: "Current it draws",
    analogyTitle: "Think of a garden hose",
    analogy: [
      "Volts are the water pressure pushing through the pipe.",
      "Amps are how much water flows past each second.",
      "Watts are the work it does: pressure times flow.",
    ],
    formula: "Amps = watts ÷ volts",
    at240: "The same power at 240 V draws half the current, which is why big appliances use 240 V circuits.",
  },
  cost: {
    title: "What does it cost to run?",
    lede: "Energy is billed in kilowatt-hours: 1,000 watts running for one hour.",
    appliance: "Appliance",
    custom: "Custom",
    watts: "Watts",
    hours: "Hours a day",
    rate: "Your rate, cents per kWh",
    rateNote: "Find your rate on your electric bill. Rates change with the season and the time of day.",
    result: "Estimated cost",
    perMonth: "a month",
    kwh: "kWh a month",
    perYear: "a year",
    note: "An estimate for a 30-day month. Refrigerators and AC cycle on and off, so they use less than their full watts around the clock.",
  },
  gear: {
    title: "What’s in your home",
    lede: "The parts of a home electrical system, what each one does, and where you’ll find it.",
    search: "Find a part",
    count: (n) => `${n} ${n === 1 ? "part" : "parts"}`,
    none: "No parts match that search.",
    where: "Where you’ll find it",
    items: {
      meter: { name: "Electric meter", tag: "Utility", body: "Records the energy you use. Most are now smart meters that report readings to the utility automatically.", where: "Outside, usually on the side of the house or garage." },
      panel: { name: "Main panel", tag: "Distribution", body: "Holds the main breaker and the branch breakers. Homes commonly have 100 A to 200 A panels; EV chargers, heat pumps and solar can call for more.", where: "Garage, utility room or an outside wall near the meter." },
      breaker: { name: "Circuit breaker", tag: "Protection", body: "Trips when a circuit carries more current than its wire is rated for, or on a short circuit. Never replace one with a bigger breaker to stop trips: the size is set by the wire.", where: "In the main panel or a subpanel." },
      gfci: { name: "GFCI outlet or breaker", tag: "Protection", body: "Ground-fault protection: shuts off in a fraction of a second if current leaks to ground, such as through a person. One GFCI can protect other outlets downstream.", where: "Kitchen counters, bathrooms, garages, outdoors, laundry areas, near sinks." },
      afci: { name: "AFCI breaker", tag: "Protection", body: "Arc-fault protection: detects the crackling arcs of a damaged cord or loose connection, a common cause of electrical fires.", where: "In the panel, protecting bedrooms and most living areas in newer homes." },
      outlet: { name: "Standard outlet", tag: "120 V", body: "The everyday two-slot outlet with a round ground hole. Two-slot outlets with no ground hole usually mean older, ungrounded wiring.", where: "Every room." },
      outlet240: { name: "240 V outlet", tag: "240 V", body: "Larger outlets for dryers, ranges, welders and some EV chargers. Each shape is made for a specific current, so plugs only fit what they’re rated for.", where: "Laundry, kitchen, garage." },
      surge: { name: "Surge protector", tag: "Protection", body: "Clamps voltage spikes before they reach electronics. A whole-home unit at the panel covers everything; plug-in strips protect what’s plugged into them.", where: "At the panel, or behind the TV and computer." },
      ev: { name: "EV charger", tag: "240 V", body: "A Level 2 charger runs on a dedicated 240 V circuit and adds roughly 20 to 40 miles of range an hour, depending on the car and the circuit.", where: "Garage or driveway." },
      smoke: { name: "Smoke and CO alarms", tag: "Safety", body: "Hardwired alarms are connected together, so one sounding sets them all off. They have backup batteries and should be tested monthly.", where: "Bedrooms, hallways, every level." },
      ground: { name: "Ground rod", tag: "Grounding", body: "A copper-clad rod driven into the earth and bonded to the panel. It ties the electrical system to the earth for safety.", where: "Outside, near the meter or panel." },
      solar: { name: "Solar and battery", tag: "Generation", body: "Panels make DC power; an inverter turns it into the AC your home uses. A battery can keep chosen circuits running during an outage.", where: "Roof, with equipment near the panel." },
    },
  },
  safety: {
    title: "Check it yourself, or call an electrician?",
    lede: "Some things are safe for anyone to check. Others are warning signs.",
    okTitle: "Safe to do yourself",
    ok: [
      "Reset a tripped breaker once, after unplugging what was running.",
      "Press TEST and RESET on GFCI outlets once a month.",
      "Test smoke and CO alarms monthly and replace batteries yearly.",
      "Move high-wattage appliances to different circuits.",
      "Replace cracked plug-in cords and overloaded power strips.",
    ],
    callTitle: "Call an electrician",
    call: [
      "A burning smell, scorch marks, or an outlet or switch that feels warm.",
      "A breaker that trips again right away, or trips with nothing plugged in.",
      "Lights that flicker or dim across the whole house.",
      "Buzzing, crackling or sparks from an outlet, switch or the panel.",
      "A GFCI that won’t reset, or outlets that stopped working.",
      "Planning a new circuit, panel upgrade, EV charger or remodel.",
    ],
    emergencyTitle: "In an emergency",
    emergency: "For a downed power line, stay at least 30 feet away and call 911, then your utility. For fire or smoke, get out and call 911.",
  },
  common: { minus: (l) => `Decrease ${l}`, plus: (l) => `Increase ${l}`, amps: "amps" },
};

const es: Copy = {
  nav: {
    label: "Temas para aprender",
    sections: {
      start: "Siga la electricidad",
      journey: "Cómo llega la electricidad",
      trip: "¿Se va a disparar?",
      ohms: "Vatios, voltios y amperios",
      cost: "Cuánto cuesta usarlo",
      gear: "Qué hay en su casa",
      safety: "Revisarlo o llamar",
    },
  },
  hero: {
    eyebrow: "Aprenda",
    title: "Vea cómo funciona la electricidad de su casa. Luego enciéndala.",
    lede:
      "Encienda la luz, conecte el hervidor y el microondas, y vea qué hace el breaker. Lecciones cortas, sin tocar nada, para saber qué es normal, qué no lo es y cuándo llamar a un electricista.",
  },
  scene: {
    title: "Siga la electricidad",
    label: "Diagrama interactivo del cableado de una casa",
    partsLabel: "Partes del sistema",
    parts: {
      meter: {
        name: "Medidor eléctrico",
        blurb:
          "Mide la energía que usa, en kilovatios-hora. Pertenece a la compañía eléctrica (Southern California Edison en la mayor parte del condado de Orange), y los cables que lo alimentan siguen con corriente aunque apague el breaker principal.",
      },
      panel: {
        name: "Panel principal",
        blurb:
          "Divide la electricidad del medidor en circuitos separados. El breaker principal, arriba, apaga toda la casa; cada breaker pequeño protege un circuito.",
      },
      breakers: {
        name: "Breakers",
        blurb:
          "Cada breaker vigila la corriente de su circuito. Si hay demasiada para el cable, o un cortocircuito, se dispara antes de que el cable se sobrecaliente. Un circuito de cocina de 20 A soporta unos 2,400 vatios.",
      },
      switch: {
        name: "Interruptor de luz",
        blurb:
          "Abre y cierra el cable vivo que va a la luz. Apagado significa que el camino está cortado: no pasa corriente y el foco se apaga.",
      },
      gfci: {
        name: "Tomacorriente GFCI",
        blurb:
          "Compara la corriente que sale con la que regresa. Si faltan unas milésimas de amperio, quizá a través de una persona, corta la electricidad en una fracción de segundo. Presione TEST cada mes y luego RESET.",
      },
      ground: {
        name: "Conexión a tierra",
        blurb:
          "Un cable desnudo o verde unido a una varilla enterrada. Da a la corriente de falla un camino seguro para que el breaker se dispare, en lugar de dejar una carcasa metálica con corriente.",
      },
    },
    controls: {
      light: "Accionar el interruptor de luz",
      main: "Accionar el breaker principal",
      gfciTest: "Presionar TEST en el GFCI",
      gfciReset: "Presionar RESET en el GFCI",
      reset: "Restablecer el breaker de la cocina",
      plugged: "Conectar",
      pause: "Pausar la corriente en movimiento",
      play: "Mostrar la corriente en movimiento",
      kitchen: "Circuito de cocina",
      lighting: "Circuito de luces",
      of: "de",
    },
    appliance: { kettle: "Hervidor", microwave: "Microondas", toaster: "Tostador" },
    status: {
      ready: "Todo está encendido. Pruebe conectar dos aparatos de cocina.",
      lightOn: "Luz encendida: el interruptor cerró el circuito.",
      lightOff: "Luz apagada: el interruptor abrió el circuito.",
      mainOff: "Breaker principal apagado: todos los circuitos de la casa están sin corriente, pero el lado del medidor sigue con corriente.",
      overload: "Sobrecarga: más corriente de la que soporta el circuito de 20 A. El breaker está por dispararse.",
      tripped: "Se disparó el breaker de la cocina. Desconecte algo y luego restablézcalo.",
      trippedAgain: "Se volvió a disparar porque el circuito sigue sobrecargado. Primero desconecte algo.",
      gfci: "El GFCI se disparó y el tomacorriente del mostrador no tiene corriente. Presione RESET para restaurarlo.",
      reset: "Breaker restablecido. El circuito de la cocina volvió a funcionar.",
    },
    summary: ({ main, light, kitchen, amps }) =>
      `Breaker principal ${main ? "encendido" : "apagado"}. Luz ${light ? "encendida" : "apagada"}. Circuito de cocina ${kitchen ? `encendido, con ${amps} amperios de 20` : "apagado"}.`,
  },
  lessonsTitle: "Empiece con una de estas",
  lessons: [
    { target: "trip", title: "Por qué se disparan los breakers", meta: "3 pasos · 2 min" },
    { target: "journey", title: "Cómo llega la electricidad al enchufe", meta: "7 pasos · 3 min" },
    { target: "gear", title: "GFCI, AFCI y lo demás", meta: "12 partes · 4 min" },
    { target: "cost", title: "Cuánto cuesta usar un aparato", meta: "Calculadora · 1 min" },
  ],
  journey: {
    title: "Cómo llega la electricidad a su casa",
    lede: "De la planta eléctrica al tomacorriente de su pared, en siete pasos.",
    back: "Atrás",
    next: "Siguiente",
    stepOf: (n, total) => `Paso ${n} de ${total}`,
    sceneLabel: "Vista 3D de la red eléctrica, de la planta eléctrica a su tomacorriente",
    dragHint: "Arrastre para mirar alrededor",
    pause: "Pausar la energía en movimiento",
    play: "Mostrar la energía en movimiento",
    steps: [
      { title: "Generación", body: "Plantas eléctricas, parques eólicos y campos solares producen electricidad. En California, durante el día, una gran parte viene del sol." },
      { title: "Líneas de transmisión", body: "Torres de acero llevan la electricidad a grandes distancias con un voltaje muy alto, a menudo de cientos de miles de voltios, porque así se pierde menos energía en el camino." },
      { title: "Subestación", body: "Cerca de la ciudad, los transformadores de una subestación bajan el voltaje para las líneas de distribución que recorren las calles." },
      { title: "Transformador del vecindario", body: "Un transformador en un poste o en una caja verde en el jardín lo baja otra vez, a los 120/240 voltios que usa una casa. Un transformador suele dar servicio a varias casas." },
      { title: "Acometida y medidor", body: "Los cables de acometida, aéreos o subterráneos, llevan la electricidad al medidor de su casa. El medidor registra cuántos kilovatios-hora usa." },
      { title: "Panel principal", body: "Dentro del panel, el breaker principal alimenta una fila de breakers de circuito. Cada uno protege un circuito: una recámara, los mostradores de la cocina, la secadora." },
      { title: "Tomacorrientes y luces", body: "Los cables pasan por las paredes hasta tomacorrientes, interruptores y lámparas. Los tomacorrientes comunes son de 120 V; los aparatos grandes como secadoras, estufas y cargadores de autos eléctricos usan 240 V." },
    ],
  },
  trip: {
    title: "¿Se va a disparar el breaker?",
    lede: "Todo lo conectado a un circuito comparte su capacidad, y un circuito a menudo cubre más de un cuarto. Sume lo que funciona al mismo tiempo.",
    pick: "¿Qué está funcionando al mismo tiempo?",
    breaker: "Tamaño del breaker",
    result: "Corriente en el circuito",
    total: "Total",
    breakerNote: "La mayoría de los circuitos de recámaras y salas son de 15 A. Los mostradores de cocina, los baños y la lavandería suelen tener circuitos de 20 A.",
    empty: "Elija lo que está conectado para ver la corriente.",
    ok: "Dentro de la capacidad del circuito, con margen.",
    close: "Cerca del límite. Está bien por unos minutos, pero lo que funciona por horas, como un calentador, debe quedarse por debajo del 80% del breaker.",
    over: "Más de lo que permite el breaker. Lo normal es que se dispare; pase algo a otro circuito.",
    note: "Vatajes típicos; la etiqueta de cada aparato tiene el número real. Un breaker que se dispara casi sin nada conectado es otro problema, y vale la pena llamar.",
    qty: (name) => `Cuántos: ${name}`,
    remove: "Quitar uno",
    add: "Agregar uno",
  },
  appliances: {
    kettle: "Hervidor eléctrico", microwave: "Microondas", toaster: "Tostador", heater: "Calentador portátil",
    hairdryer: "Secadora de pelo", vacuum: "Aspiradora", coffee: "Cafetera", iron: "Plancha",
    fridge: "Refrigerador", windowac: "Aire de ventana", tv: "Televisión", laptop: "Laptop", console: "Consola de videojuegos", lamp: "Lámpara LED",
  },
  ohms: {
    title: "Vatios, voltios y amperios",
    lede: "Tres números en la etiqueta de cada aparato, y cómo se relacionan.",
    watts: "Vatios del aparato",
    volts: "Voltaje",
    result: "Corriente que consume",
    analogyTitle: "Piense en una manguera",
    analogy: [
      "Los voltios son la presión que empuja el agua por el tubo.",
      "Los amperios son cuánta agua pasa cada segundo.",
      "Los vatios son el trabajo que hace: presión por caudal.",
    ],
    formula: "Amperios = vatios ÷ voltios",
    at240: "La misma potencia a 240 V consume la mitad de corriente; por eso los aparatos grandes usan circuitos de 240 V.",
  },
  cost: {
    title: "¿Cuánto cuesta usarlo?",
    lede: "La energía se cobra en kilovatios-hora: 1,000 vatios funcionando durante una hora.",
    appliance: "Aparato",
    custom: "Otro",
    watts: "Vatios",
    hours: "Horas al día",
    rate: "Su tarifa, centavos por kWh",
    rateNote: "Su tarifa aparece en su recibo de luz. Cambia según la temporada y la hora del día.",
    result: "Costo estimado",
    perMonth: "al mes",
    kwh: "kWh al mes",
    perYear: "al año",
    note: "Un cálculo aproximado para un mes de 30 días. Los refrigeradores y el aire acondicionado se encienden y apagan, así que usan menos que sus vatios completos todo el día.",
  },
  gear: {
    title: "Qué hay en su casa",
    lede: "Las partes del sistema eléctrico de una casa, qué hace cada una y dónde encontrarla.",
    search: "Buscar una parte",
    count: (n) => `${n} ${n === 1 ? "parte" : "partes"}`,
    none: "Ninguna parte coincide con esa búsqueda.",
    where: "Dónde encontrarlo",
    items: {
      meter: { name: "Medidor eléctrico", tag: "Compañía eléctrica", body: "Registra la energía que usa. La mayoría ahora son medidores inteligentes que envían las lecturas automáticamente.", where: "Afuera, normalmente en un costado de la casa o del garaje." },
      panel: { name: "Panel principal", tag: "Distribución", body: "Contiene el breaker principal y los breakers de cada circuito. Las casas suelen tener paneles de 100 A a 200 A; los cargadores de autos eléctricos, las bombas de calor y los paneles solares pueden requerir más.", where: "Garaje, cuarto de servicio o una pared exterior cerca del medidor." },
      breaker: { name: "Breaker", tag: "Protección", body: "Se dispara cuando un circuito lleva más corriente de la que soporta su cable, o ante un cortocircuito. Nunca lo cambie por uno más grande para que deje de dispararse: el tamaño depende del cable.", where: "En el panel principal o en un subpanel." },
      gfci: { name: "Tomacorriente o breaker GFCI", tag: "Protección", body: "Protección contra fallas a tierra: corta en una fracción de segundo si la corriente se escapa a tierra, por ejemplo a través de una persona. Un GFCI puede proteger otros tomacorrientes conectados después de él.", where: "Mostradores de cocina, baños, garajes, exteriores, lavandería, cerca de fregaderos." },
      afci: { name: "Breaker AFCI", tag: "Protección", body: "Protección contra arcos eléctricos: detecta los chispazos de un cable dañado o una conexión floja, una causa común de incendios eléctricos.", where: "En el panel, protegiendo recámaras y la mayoría de las áreas habitables en casas más nuevas." },
      outlet: { name: "Tomacorriente común", tag: "120 V", body: "El tomacorriente de todos los días, con dos ranuras y un orificio redondo de tierra. Los de dos ranuras sin orificio de tierra suelen indicar cableado antiguo sin tierra.", where: "En todos los cuartos." },
      outlet240: { name: "Tomacorriente de 240 V", tag: "240 V", body: "Tomacorrientes más grandes para secadoras, estufas, soldadoras y algunos cargadores de autos eléctricos. Cada forma corresponde a una corriente específica, así que cada clavija solo entra donde corresponde.", where: "Lavandería, cocina, garaje." },
      surge: { name: "Protector contra sobretensiones", tag: "Protección", body: "Limita los picos de voltaje antes de que lleguen a los aparatos electrónicos. Un equipo para toda la casa en el panel protege todo; las regletas protegen solo lo que tienen conectado.", where: "En el panel, o detrás de la televisión y la computadora." },
      ev: { name: "Cargador de auto eléctrico", tag: "240 V", body: "Un cargador de nivel 2 funciona en un circuito dedicado de 240 V y agrega aproximadamente de 20 a 40 millas de autonomía por hora, según el auto y el circuito.", where: "Garaje o entrada de autos." },
      smoke: { name: "Alarmas de humo y CO", tag: "Seguridad", body: "Las alarmas cableadas están interconectadas: si suena una, suenan todas. Tienen baterías de respaldo y deben probarse cada mes.", where: "Recámaras, pasillos, cada piso." },
      ground: { name: "Varilla de tierra", tag: "Conexión a tierra", body: "Una varilla recubierta de cobre enterrada y conectada al panel. Une el sistema eléctrico con la tierra por seguridad.", where: "Afuera, cerca del medidor o del panel." },
      solar: { name: "Paneles solares y batería", tag: "Generación", body: "Los paneles producen corriente directa; un inversor la convierte en la corriente alterna que usa su casa. Una batería puede mantener funcionando ciertos circuitos durante un apagón.", where: "En el techo, con equipo cerca del panel." },
    },
  },
  safety: {
    title: "¿Revisarlo usted mismo o llamar a un electricista?",
    lede: "Algunas cosas cualquiera puede revisarlas con seguridad. Otras son señales de alerta.",
    okTitle: "Puede hacerlo usted",
    ok: [
      "Restablecer una vez un breaker disparado, después de desconectar lo que estaba funcionando.",
      "Presionar TEST y RESET en los tomacorrientes GFCI una vez al mes.",
      "Probar las alarmas de humo y CO cada mes y cambiar las baterías cada año.",
      "Pasar los aparatos de alto consumo a circuitos distintos.",
      "Cambiar extensiones agrietadas y regletas sobrecargadas.",
    ],
    callTitle: "Llame a un electricista",
    call: [
      "Olor a quemado, marcas de quemadura, o un tomacorriente o interruptor tibio.",
      "Un breaker que se vuelve a disparar enseguida, o que se dispara sin nada conectado.",
      "Luces que parpadean o bajan de intensidad en toda la casa.",
      "Zumbidos, chasquidos o chispas en un tomacorriente, un interruptor o el panel.",
      "Un GFCI que no se restablece, o tomacorrientes que dejaron de funcionar.",
      "Si planea un circuito nuevo, un cambio de panel, un cargador de auto eléctrico o una remodelación.",
    ],
    emergencyTitle: "En una emergencia",
    emergency: "Si ve un cable eléctrico caído, aléjese al menos 30 pies y llame al 911 y luego a su compañía eléctrica. Si hay fuego o humo, salga y llame al 911.",
  },
  common: { minus: (l) => `Disminuir ${l}`, plus: (l) => `Aumentar ${l}`, amps: "amperios" },
};

export const learnCopy: Record<Lang, Copy> = { en, es };
