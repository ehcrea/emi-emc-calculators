/* Español interface strings. Keys are TK.key(English); the English is in the comment.
 * List the strings with: node tools/i18n-strings.js es */
window.TK_I18N = window.TK_I18N || {};
TK_I18N.es = {
  "1jsxhz2": "Ajuste predefinido", // Preset
  "ndei90": "Elija un ajuste predefinido…", // Choose a preset…
  "kqoxa5": "Restablecer valores por defecto", // Reset to defaults
  "51i0on": "Descargar las entradas de todos los módulos como un único archivo JSON", // Download the inputs of every module as one JSON file
  "1k42zny": "Guardar diseño", // Save design
  "101b115": "Cargar un archivo de diseño guardado antes", // Load a design file saved earlier
  "2xofo9": "Abrir diseño", // Open design
  "thnxru": "Vista general", // Overview
  "cms19o": "Sección", // Section
  "9zccf0": "Copiar enlace", // Copy link
  "uwo24i": "Imprimir informe", // Print report
  "p4774m": "Copie este enlace:", // Copy this link:
  "foo2qb": "Enlace copiado", // Link copied
  "jka5fv": "Informe", // Report
  "17s6ks8": "Entradas", // Inputs
  "1s3nrrb": "Abrir de nuevo estas entradas:", // Open these inputs again:
  "1l0xxoj": "Cerrar", // Close
  "16us7mj": "Idioma", // Language
  "1n8cxuc": "Comparar", // Compare
  "clqlz2": "Añadir el diseño actual como referencia", // Add the current design as a reference
  "mh796d": "Añadir una referencia desde un archivo de diseño…", // Add a reference from a design file…
  "w4nn9": "Quitar las referencias", // Clear the references
  "1ndknwo": "Hasta tres referencias. Una cuarta sustituye a la más antigua.", // Up to three references. Adding a fourth replaces the oldest.
  "1c7vrcq": "Referencia", // Reference
  "eumzzr": "Referencia #", // Reference #
  "6cub1w": "Guardar estas entradas como referencia: los gráficos y resultados la mostrarán junto a tus cambios", // Keep these inputs as a reference: plots and results then show it next to your changes
  "7vkoqj": "Este no es un archivo de las Calculadoras de diseño EMI/EMC.", // This is not an EMI/EMC Design Calculators file.
  "10yndjw": "Este archivo no tiene entradas para este módulo.", // This file has no inputs for this module.
  "1524bs3": "No se pudo abrir el archivo.", // Could not open this file.
  "iswzke": "Elige al menos un módulo.", // Choose at least one module.
  "14f44q1": "Las curvas punteadas y las líneas «Referencia» muestran el diseño de referencia.", // Dotted curves and the “Reference” lines show the reference design.
  "gykjr6": "Descargar los datos del gráfico como CSV", // Download the plotted data as CSV
  "bk85tv": "Reproducir", // Play
  "j4z771": "Pausa", // Pause
  "6k4ohi": "Tiempo de la animación", // Animation time
  "gbxw42": "Velocidad de la animación", // Animation speed
  "17305b4": "Qué muestra la animación", // What the animation shows
  "qctlas": "Presupuesto de diseño: área de bucle y pista de masa", // Layout budget: loop area and ground track
  "1yox5n4": "Presupuesto de diseño", // Layout budget
  "1i3048b": "El mayor bucle de señal y la pista de masa más larga que puede tener una familia lógica a un reloj dado antes de superar el límite. Reproduce las tablas 12.1 y 12.2 del libro con los límites actuales.", // The largest signal loop and the longest ground track a logic family can have at a given clock before it exceeds the limit. Reproduces the book's Tables 12.1 and 12.2 with today's limits.
  "5jl211": "La estimación de emisiones al revés: para una familia lógica y una frecuencia de reloj, ¿qué tamaño puede tener un bucle y qué longitud el camino de masa hasta un cable?", // Run the emission estimate backwards: for a logic family and a clock frequency, how big may a loop be, and how long may the ground path to a cable be?
  "5o0ey8": "Diseño de PCB", // PCB layout
  "13nnq0z": "Familia lógica", // Logic family
  "drn7as": "Circuito", // Circuit
  "pg31b3": "Flanco y corriente propios", // Custom edge and current
  "86amvy": "Propio: tiempo de subida y bajada", // Custom: rise and fall time
  "1r71328": "Propia: corriente de conmutación ΔI", // Custom: switching current ΔI
  "9jq44f": "Frecuencia de reloj", // Clock frequency
  "1o3fems": "Límite", // Limit
  "dbbxmt": "Ensayo", // Test
  "cfqnda": "CISPR 32 / EN 55032 Clase B", // CISPR 32 / EN 55032 Class B
  "c5r1ob": "CISPR 32 / EN 55032 Clase A", // CISPR 32 / EN 55032 Class A
  "i7yjzw": "FCC Part 15 Clase B", // FCC Part 15 Class B
  "j1xd2t": "FCC Part 15 Clase A", // FCC Part 15 Class A
  "fuwmj7": "Distancia de medida", // Measuring distance
  "df9j0m": "Longitud del cable", // Cable length
  "17sgoop": "Modelo de modo común", // Common-mode model
  "1x8zkl3": "Inductancia de la pista de masa", // Ground track inductance
  "cskbzw": "Pérdida de acoplamiento al cable", // Coupling loss to the cable
  "37l3lv": "Impedancia de modo común del cable", // Common-mode impedance of the cable
  "lyhuag": "Cable más largo que λ/4", // Cable longer than λ/4
  "1m66rnn": "Contarlo como λ/4 (cable resonante)", // Count it as λ/4 (resonant cable)
  "13zje28": "Mantener la fórmula de cable corto (libro, tabla 12.2)", // Keep the short-cable formula (book Table 12.2)
  "1sbhbf0": "Libro, tablas 12.1 y 12.2 (fórmula de cable corto)", // Book Tables 12.1 and 12.2 (short-cable formula)
  "6p9nrb": "74HC a 10 MHz (ejemplo de la tabla 12.2)", // 74HC at 10 MHz (Table 12.2 working)
  "9runyu": "E/S rápida de MCU: 1 ns, 40 mA a 50 MHz", // Fast MCU I/O: 1 ns, 40 mA at 50 MHz
  "103t6kt": "Producto industrial, Clase A a 10 m", // Industrial product, Class A at 10 m
  "ia6c6h": "Cómo se obtiene el presupuesto", // How the budget is found
  "1chg272": "Para cada armónico del reloj entre 30 MHz y 1 GHz, las fórmulas de emisión se resuelven para el área de bucle, o para la inductancia de masa, que alcanza justo el límite. La menor respuesta sobre todos los armónicos es el presupuesto, y se muestra el armónico que lo fija. El reloj es un trapecio con un ciclo de trabajo del 50 %, el tiempo de flanco de la familia y su corriente de conmutación dinámica ΔI (la corriente que carga la capacidad de carga, no la corriente de salida estática).", // For each harmonic of the clock between 30 MHz and 1 GHz, the emission formulas are solved for the loop area, or for the ground inductance, that would just reach the limit. The smallest answer over all harmonics is the budget, and the harmonic that sets it is shown. The clock is a trapezoid with 50 % duty cycle, the family's edge time and its dynamic switching current ΔI (the current that charges the load capacitance, not the static output current).
  "x6kcw1": "L′ es la inductancia por unidad de longitud de la pista de masa: 2,8 nH/cm para una pista de 0,5 mm a 0,5 mm de su pista de señal, como en el libro. Un plano de masa da mucho menos (véase el módulo de PCB).", // L′ is the inductance per length of the ground track: 2.8 nH/cm for a 0.5 mm track 0.5 mm from its signal track, as in the book. A ground plane gives far less (see the PCB module).
  "1uj7brq": "Las tablas del libro usan la fórmula de cable corto a todas las frecuencias. Por encima de la frecuencia de cuarto de onda del cable (75 MHz para 1 m), esa fórmula sigue subiendo y un cable real no; aquí la opción por defecto es «Contarlo como λ/4». La tabla de modo diferencial vale para un bucle; n bucles similares se suman como √n.", // The book's tables use the short-cable formula at every frequency. Above the cable's quarter-wave frequency (75 MHz for 1 m), that formula keeps rising while a real cable does not; "Count it as λ/4" is the default here. The differential-mode table holds for one loop; n similar loops add as √n.
  "1pwew6x": "Cómo leer el resultado", // Reading the result
  "1912ez6": "Si su diseño no puede cumplir el área de bucle, hace falta un plano de masa. Con lógica rápida por encima de unos 30 MHz incluso el bucle del propio encapsulado es demasiado grande, y el blindaje se vuelve inevitable.", // If your layout cannot meet the loop area, a ground plane is needed. With fast logic above about 30 MHz even the package's own loop is too large, and shielding becomes unavoidable.
  "1xoj4p7": "La longitud de pista suele ser el presupuesto más difícil: la emisión de modo común de los cables, no la de los bucles, es normalmente la dominante. Mantenga las corrientes de retorno de la lógica fuera de la masa entre el circuito y los conectores de los cables, o filtre los cables en el conector contra una masa limpia.", // The track length is usually the harder budget: common-mode emission from cables, not the loops, normally dominates. Keep logic return currents out of the ground between the circuit and the cable connectors, or filter the cables to a clean ground at the connector.
  "z1y3k7": "Cumplir estos presupuestos es necesario, no suficiente: otros caminos pueden radiar igualmente.", // Passing these budgets is necessary, not sufficient: other paths can still radiate.
  "1t8lu4w": "Libro: 12.1.2.1 (radiación en modo diferencial, tabla 12.1), 12.1.2.2 (radiación en modo común, tabla 12.2), 11.2 (diseño de PCB).", // Book: 12.1.2.1 (differential mode radiation, Table 12.1), 12.1.2.2 (common mode radiation, Table 12.2), 11.2 (PCB layout).
  "1jnf5xb": "Modo diferencial", // Differential mode
  "xkwz0j": "Frecuencia de reloj [Hz]", // Clock frequency [Hz]
  "1m4zwgg": "Área de bucle permitida [cm²]", // Allowed loop area [cm²]
  "xzrkfz": "Modo común", // Common mode
  "1qyi39b": "Pista de masa permitida [cm]", // Allowed ground track [cm]
  "9r0das": "Área de bucle [cm²] al reloj", // Loop area [cm²] at the clock
  "768bdh": "Pista de masa [cm] al reloj", // Ground track [cm] at the clock
  "1wqx223": "Con el límite, la distancia y el modelo de cable elegidos a la izquierda. «—»: los flancos no caben en el periodo del reloj.", // With the limit, distance and cable model chosen on the left. "—": the edges do not fit in the clock period.
  "10szlmc": "Área de bucle permitida", // Allowed loop area
  "7ll8se": "fijada por el armónico # a #", // set by harmonic # at #
  "vr9xn1": "Pista de masa permitida", // Allowed ground track
  "s2xuh0": "En ese armónico", // At that harmonic
  "3m6yaa": "Longitud crítica de línea", // Critical line length
  "zi1brb": "a #/cm (stripline en FR#, tabla #)", // at #/cm (FR# stripline, Table #)
  "15dsham": "Propio", // Custom
  "1eyqfee": "Condensadores de desacoplo", // Decoupling capacitors
  "16nc89": "Desacoplo", // Decoupling
  "1l07kdh": "Capacidad mínima para una caída de alimentación, la impedancia de los condensadores locales y de reserva con su ESR, ESL e inductancia de montaje frente a la impedancia objetivo, y las resonancias entre ellos.", // Minimum capacitance for a supply droop, the impedance of local and bulk capacitors with their ESR, ESL and mounting inductance against the target impedance, and the resonances between them.
  "9tahwk": "Un condensador de desacoplo solo funciona hasta la frecuencia en que domina su propia inductancia y la de sus conexiones. Dimensione la capacidad y luego compruebe la impedancia que realmente ve el CI.", // A decoupling capacitor only works up to the frequency where its own inductance and that of its connections takes over. Size the capacitance, then check the impedance the IC really sees.
  "sluomj": "Escalón de corriente ΔI", // Current step ΔI
  "t1oh6x": "Carga", // Load
  "1fuba8n": "Duración del escalón Δt", // Duration of the step Δt
  "192voks": "Caída de alimentación permitida ΔV", // Allowed supply droop ΔV
  "1qp16l": "Capacidad", // Capacitance
  "1vyh53x": "Condensadores locales", // Local capacitors
  "oouyc8": "ESL del componente", // ESL of the part
  "1d55pkb": "Inductancia de montaje (pistas y vías)", // Mounting inductance (tracks and vias)
  "18usssq": "Número en paralelo", // Number in parallel
  "ph6iky": "Condensadores de reserva", // Bulk capacitors
  "1x2c132": "Driver de bus serie 74: 1 A en 3 ns, caída de 0,25 V", // 74-series bus driver: 1 A in 3 ns, 0.25 V droop
  "x7qx07": "Microcontrolador en una placa de 4 capas", // Microcontroller on a 4-layer board
  "tc1p9s": "Núcleo de FPGA: muchos condensadores pequeños bajo el encapsulado", // FPGA core: many small capacitors under the package
  "1ylm044": "Dos preguntas", // Two questions
  "15kdyb3": "<b>¿Cuánta capacidad?</b> Durante un escalón de corriente ΔI que dura Δt, los condensadores deben aportar la carga mientras la tensión baja no más de ΔV:", // <b>How much capacitance?</b> During a current step ΔI lasting Δt, the capacitors must supply the charge while the voltage drops by no more than ΔV:
  "hzxhig": "<b>¿Hasta qué frecuencia funciona?</b> Un condensador real es un R-L-C en serie. Su impedancia baja como 1/(ωC) hasta su autorresonancia y luego sube como ωL. La L es la ESL propia del componente más la inductancia de las pistas y vías que lo conectan, que suele ser mayor:", // <b>Up to what frequency does it work?</b> A real capacitor is a series R-L-C. Its impedance falls as 1/(ωC) down to its self-resonance, then rises as ωL. The L is the part's own ESL plus the inductance of the tracks and vias that connect it, which is usually larger:
  "omppty": "Dos condensadores distintos en paralelo forman entre sí una resonancia paralelo, donde la inductancia del de reserva se encuentra con la capacidad del local: ahí la impedancia tiene un pico. Una ESR baja hace el pico más agudo.", // Two different capacitors in parallel form a parallel resonance between them, where the inductance of the bulk part meets the capacitance of the local part: the impedance has a peak there. Low ESR makes the peak sharper.
  "qidsmh": "Consejos de diseño", // Design hints
  "18tnohy": "Coloque cada condensador junto a los pines de alimentación del CI, con las conexiones más cortas y anchas a los planos. Reducir a la mitad la inductancia de montaje vale más que duplicar la capacidad.", // Place each capacitor right at the IC's supply pins, with the shortest and widest connections to the planes. Halving the mounting inductance is worth more than doubling the capacitance.
  "uyj5tu": "Varios condensadores iguales en paralelo reducen tanto la impedancia de la capacidad como la de la inductancia, sin añadir una resonancia paralelo.", // Several equal capacitors in parallel lower both the capacitance's and the inductance's impedance, without adding a parallel resonance.
  "8z9jjp": "Con los planos de alimentación y masa juntos, el propio par de planos es un condensador de baja inductancia a las frecuencias más altas.", // With power and ground planes close together, the plane pair itself is a low-inductance capacitor at the highest frequencies.
  "1o46wpk": "Una ferrita en serie con la alimentación de un CI ruidoso, después de su condensador local, mantiene su corriente de conmutación fuera de la alimentación de la placa.", // A ferrite bead in series with the supply of a noisy IC, after its local capacitor, keeps its switching current off the board's supply.
  "ni18ra": "Libro: 12.1.3 (desacoplo de circuitos digitales, ec. 12.3; colocación de condensadores, resonancia, ferritas), 11.2.2 (planos de alimentación y masa).", // Book: 12.1.3 (digital circuit decoupling, eq. 12.3; capacitor placement, resonance, ferrites), 11.2.2 (power and ground planes).
  "iscrvd": "Frecuencia [Hz]", // Frequency [Hz]
  "eumt0n": "Impedancia vista por el CI [Ω]", // Impedance seen by the IC [Ω]
  "1rkmtmp": "Todos los condensadores", // All capacitors
  "c17rbw": "Locales: # × # nF", // Local: # × # nF
  "wdrc6i": "De reserva: # × # µF", // Bulk: # × # µF
  "3zy9s1": "objetivo #", // target #
  "3ralu5": "Capacidad mínima", // Minimum capacitance
  "7islrm": "montada: # µF", // fitted: # µF
  "tthrrc": "Impedancia objetivo", // Target impedance
  "1o8n0sq": "Por debajo del objetivo", // Below the target
  "13h4wfb": "el escalón la necesita hasta aproximadamente #/πΔt = #", // the step needs it up to about #/πΔt = #
  "abah2t": "Autorresonancia, local", // Self-resonance, local
  "1t0s3fb": "L = # nH por condensador", // L = # nH per capacitor
  "eyxxct": "Pico de la resonancia paralelo", // Parallel resonance peak
  "t38uo1": "a #", // at #
  "126sq6p": "L = # pH por condensador", // L = # pH per capacitor
  "1uqtn6c": "Estimación de la emisión radiada", // Radiated emission estimate
  "15l08us": "Estimación de emisiones", // Emission estimate
  "onpo8z": "Una corriente de reloj o de conmutación por un bucle de la PCB (modo diferencial) y a través del ruido de masa hacia un cable (modo común): el campo a 3 o 10 m frente al límite, armónico a armónico, y las soluciones.", // A clock or switching current through a PCB loop (differential mode) and through ground noise onto a cable (common mode): the field at 3 or 10 m against the limit, harmonic by harmonic, and the fixes.
  "tjwymq": "Siga un reloj desde sus flancos hasta el campo en la antena de ensayo. Cambie el área de bucle, la pista de masa o el cable, añada un blindaje o un choque de modo común y observe el margen hasta el límite.", // Follow a clock from its edges to the field at the test antenna. Change the loop area, the ground track or the cable, add a shield or a common-mode choke, and watch the margin to the limit.
  "1ji98iv": "Emisiones", // Emissions
  "r5qyuw": "Fuente", // Source
  "eh3rt7": "Ciclo de trabajo", // Duty cycle
  "d6dj4p": "Tiempo de subida", // Rise time
  "1iyq93t": "Tiempo de bajada", // Fall time
  "1aikpbr": "Corriente de conmutación ΔI (pico a pico)", // Switching current ΔI (peak-to-peak)
  "16lwlnc": "Área de bucle de señal y retorno", // Loop area of signal and return
  "wa8q71": "Modo diferencial (bucle de la PCB)", // Differential mode (PCB loop)
  "1xtnwyo": "Bucles similares a esta frecuencia", // Similar loops at this frequency
  "1ra8zm6": "Pista de masa entre el circuito y el cable", // Ground track between the circuit and the cable
  "k0b1wf": "Modo común (cable)", // Common mode (cable)
  "r8nzd1": "Inductancia de ese camino de masa", // Inductance of that ground path
  "7gqn73": "Blindaje de la caja (modo diferencial)", // Enclosure shielding (differential mode)
  "uagl7g": "Soluciones", // Fixes
  "14g8oi1": "Filtro de cable o ferrita (modo común)", // Cable filter or ferrite (common mode)
  "1ly7msp": "Placa con microcontrolador: 25 MHz, 2 ns, cable de 1 m", // Microcontroller board: 25 MHz, 2 ns, 1 m cable
  "1qpzgz": "Ejemplo de la tabla 12.1: 74ALS a 30 MHz, bucle en el límite", // Table 12.1 working: 74ALS at 30 MHz, loop at the limit
  "vwtgx3": "Ejemplo de la tabla 12.2: 74HC a 10 MHz, pista de masa en el límite", // Table 12.2 working: 74HC at 10 MHz, ground track at the limit
  "1lcf08m": "Lógica rápida: 100 MHz, 1 ns, 50 mA", // Fast logic: 100 MHz, 1 ns, 50 mA
  "r6gg13": "Misma placa, corregida: plano, masa corta, ferrita", // Same board, fixed: plane, short ground, ferrite
  "1q5jl6a": "Dos formas en que radia un circuito", // Two ways a circuit radiates
  "u11932": "<b>Modo diferencial.</b> La corriente de señal y su retorno forman un bucle en la PCB. Un bucle mucho menor que un cuarto de longitud de onda radia un campo proporcional a su área, a la corriente y al cuadrado de la frecuencia. A 10 m, con reflexión en el suelo y la peor orientación:", // <b>Differential mode.</b> The signal current and its return form a loop on the PCB. A loop much smaller than a quarter wavelength radiates a field proportional to its area, the current and the square of the frequency. At 10 m, with ground reflection and the worst orientation:
  "16bklev": "<b>Modo común.</b> La corriente de retorno también crea una pequeña tensión V<sub>N</sub> en la inductancia de la pista de masa entre la referencia del circuito y el punto donde se conecta el cable. Esa tensión impulsa una corriente de modo común por el cable, que radia como una antena monopolo:", // <b>Common mode.</b> The return current also develops a small voltage V<sub>N</sub> across the inductance of the ground track between the circuit's reference and the point where the cable connects. That voltage drives a common-mode current along the cable, which radiates like a monopole antenna:
  "p0ul7m": "Aquí f está en MHz, la longitud del cable L en m e I<sub>CM</sub> en mA, a 10 m. La pérdida de acoplamiento k (20 dB en el libro) representa el camino incierto a través de la capacidad parásita hasta la masa de referencia. Z<sub>CM</sub> es una impedancia media del cable de unos 150 Ω. Ambos campos caen como 1/d. Cada armónico I<sub>n</sub> procede del espectro trapezoidal, y los dos campos se suman en potencia.", // Here f is in MHz, the cable length L in m and I<sub>CM</sub> in mA, at 10 m. The coupling loss k (20 dB in the book) stands for the uncertain path through stray capacitance to the ground reference. Z<sub>CM</sub> is an average cable impedance of about 150 Ω. Both fields fall as 1/d. Each harmonic I<sub>n</sub> comes from the trapezoid spectrum, and the two fields are added as a power sum.
  "1ddo9mv": "Son estimaciones del peor caso para una placa desnuda en una caja de plástico, con las incertidumbres del modelo del libro: las resonancias del cable, el camino de acoplamiento parásito y la impedancia real del cable pueden desplazar el resultado ±10 dB o más. Úselas para encontrar qué armónicos y qué mecanismo necesitan atención y para comparar soluciones. No las use para predecir el resultado de un ensayo.", // These are worst-case estimates for a bare board in a plastic enclosure, with the uncertainties of the book's model: cable resonances, the stray coupling path and the real cable impedance can move the result by ±10 dB or more. Use them to find which harmonics and which mechanism will need attention, and to compare fixes. Do not use them to predict a test result.
  "1vxcfux": "bucle de señal", // signal loop
  "1wtmsre": "cable, I_CM", // cable, I_CM
  "cdgu4s": "antena, 3 o 10 m", // antenna, 3 or 10 m
  "1lpx9qq": "PCB", // PCB
  "7258v0": "Qué hacen las soluciones", // What the fixes do
  "13prbnv": "<b>Bucles más pequeños</b> (un plano de masa bajo cada pista rápida) reducen directamente el modo diferencial: la mitad del área son 6 dB.", // <b>Smaller loops</b> (a ground plane under every fast track) lower the differential mode directly: half the area is 6 dB.
  "vyz06r": "<b>Menos inductancia de masa</b> entre el circuito y el conector del cable, o una masa limpia en el conector, elimina la tensión que excita el cable.", // <b>Less ground inductance</b> between the circuit and the cable connector, or a clean ground at the connector, removes the voltage that drives the cable.
  "ftwka7": "<b>Un blindaje</b> solo ayuda contra el modo diferencial. Un cable que sale del blindaje sigue radiando si no se filtra o su pantalla no se conecta en la entrada.", // <b>A shield</b> helps against the differential mode only. A cable that leaves the shield still radiates unless it is filtered or its screen is bonded at the entry.
  "1j5qf2e": "<b>Una ferrita o un filtro</b> en el cable reduce la corriente de modo común. Su atenuación real depende de las impedancias que lo rodean.", // <b>A ferrite or a filter</b> on the cable lowers the common-mode current. Its real attenuation depends on the impedances around it.
  "1vujnvr": "<b>Un flanco más lento</b> reduce los armónicos altos de ambos.", // <b>A slower edge</b> lowers the high harmonics of both.
  "15cjegp": "Libro: 10.2.1 (emisiones radiadas, ec. 10.12, 10.13), 12.1.2 (radiación de circuitos lógicos, ec. 12.1, tablas 12.1 y 12.2), apéndice D.3.5–D.3.6 (bucle pequeño, monopolo, cable resonante).", // Book: 10.2.1 (radiated emissions, eqs. 10.12, 10.13), 12.1.2 (radiation from logic circuits, eq. 12.1, Tables 12.1 and 12.2), App. D.3.5–D.3.6 (small loop, monopole, resonant cable).
  "28l6wz": "E a # [dBµV/m]", // E at # [dBµV/m]
  "1l5nk": "Límite CISPR # B", // CISPR # B limit
  "9a0rvx": "peor #", // worst #
  "1y2esly": "Armónico", // Harmonic
  "13a3v6p": "Frecuencia", // Frequency
  "t57sb": "Margen [dB]", // Margin [dB]
  "vjj11f": "Los ocho armónicos más cercanos al límite (o que más lo superan), #–#. Margen = límite − campo total; negativo significa por encima del límite.", // The eight harmonics closest to (or furthest over) the limit, #–#. Margin = limit − total field; negative means over the limit.
  "1kzunqb": "Peor margen hasta el límite", // Worst margin to the limit
  "1bsfcrc": "a # (armónico #) · # armónicos por encima del límite", // at # (harmonic #) · # harmonics over the limit
  "1iq067n": "Margen en modo diferencial", // Differential mode margin
  "5yowjm": "a # (armónico #); el bucle cuenta como pequeño hasta #", // at # (harmonic #); the loop counts as small up to #
  "ra6ewj": "Margen en modo común", // Common mode margin
  "b6zaax": "a # (armónico #), I_CM = #; cable λ/# a #", // at # (harmonic #), I_CM = #; cable λ/# at #
  "bqiojx": "Blindaje necesario", // Shielding needed
  "122p02y": "para el modo diferencial, antes de cualquier margen de seguridad", // for the differential mode, before any safety margin
  "11nv0fz": "Atenuación de cable necesaria", // Cable attenuation needed
  "1vgi7mq": "para el modo común, antes de cualquier margen de seguridad", // for the common mode, before any safety margin
  "tw8e1l": "sin pista de masa entre el circuito y el cable", // no ground track between circuit and cable
  "au9kfa": "Límite CISPR #", // CISPR # limit
  "95w9y2": "Límite FCC B", // FCC B limit
  "lyg6f": "Límite FCC A", // FCC A limit
  "1x6iw2y": "Diseño de filtros y pérdida de inserción", // Filter design and insertion loss
  "345x4c": "Filtros", // Filters
  "rifmtj": "Un filtro paso bajo LC de segundo orden a partir de la atenuación que necesita, con su respuesta entre la fuente y la carga reales; y lo que da en su circuito un filtro de catálogo especificado entre 50 Ω.", // A second-order LC low-pass filter from the attenuation you need, with its response between the real source and load; and what a catalogue filter rated between 50 Ω gives in your circuit.
  "1798zd1": "Un filtro atenúa solo lo que le permiten las impedancias que lo rodean. Diseñe un filtro LC para una atenuación requerida, compruebe su amortiguamiento en el circuito real y traslade un valor de catálogo de 50 Ω a sus impedancias.", // A filter attenuates only as much as the impedances around it let it. Design an LC filter for a required attenuation, check its damping in the real circuit, and translate a catalogue 50 Ω figure to your impedances.
  "107mwgx": "Filtrado", // Filtering
  "ke41ag": "Atenuación requerida", // Required attenuation
  "qbodcu": "Diseño del paso bajo LC", // LC low-pass design
  "mjofd2": "A la frecuencia", // At frequency
  "zvb91u": "Resistencia de carga de diseño", // Design load resistance
  "1vt4zb6": "Factor de amortiguamiento ζ", // Damping factor ζ
  "1pcs6ao": "Redondear a", // Round to
  "dbgqde": "Valores exactos", // Exact values
  "1a5fiyn": "Serie E6", // E6 series
  "uea7j8": "Serie E12", // E12 series
  "1g44iuj": "Serie E24", // E24 series
  "zycqa5": "Resistencia de fuente", // Source resistance
  "8dilqu": "Circuito real", // Real circuit
  "h8lswa": "Resistencia de carga", // Load resistance
  "hz3agw": "Pérdida de inserción del catálogo (50 Ω / 50 Ω)", // Catalogue insertion loss (50 Ω / 50 Ω)
  "u207vg": "Filtro de catálogo", // Catalogue filter
  "1d0qj93": "Su impedancia de fuente", // Your source impedance
  "17xd6by": "Su impedancia de carga", // Your load impedance
  "1hlo86h": "Entrada de CC de una fuente conmutada: 40 dB a 150 kHz", // DC input of a switching supply: 40 dB at 150 kHz
  "ffsmm2": "Línea de señal: 30 dB a 100 MHz sobre 1 kΩ", // Signal line: 30 dB at 100 MHz into 1 kΩ
  "g5w1vx": "Amortiguamiento bajo: ganancia de inserción cerca del corte", // Light damping: insertion gain near the corner
  "1y85g38": "Filtro de red: especificación en 50 Ω frente a 1 Ω de impedancia de red", // Mains filter: 50 Ω rating against 1 Ω supply impedance
  "1ixida9": "Diseño del paso bajo LC", // Designing the LC low-pass
  "1wyxrll": "Un filtro de segundo orden cae 40 dB por década por encima de su corte, así que una atenuación A a la frecuencia F sitúa el corte en", // A second-order filter falls at 40 dB per decade above its corner, so an attenuation A at frequency F puts the corner at
  "7bwi2i": "ζ entre 0,7 y 1 es una buena elección cuando se conoce la carga. Mucho menos de 0,7 hace oscilar al filtro y da <i>ganancia</i> de inserción alrededor de la frecuencia de corte; mucho más de 1 cuesta atenuación por debajo del corte. La curva «circuito real» usa los valores de componentes redondeados con las resistencias de fuente y carga que introduzca:", // ζ between 0.7 and 1 is a good choice when the load is known. Much less than 0.7 makes the filter ring and gives insertion <i>gain</i> around the corner frequency; much more than 1 costs attenuation below the corner. The curve "real circuit" uses the rounded component values with the source and load resistances you enter:
  "1pcrn9b": "El mismo procedimiento diseña las partes de modo diferencial y de modo común de un filtro de red; el circuito de modo común es simétrico respecto a tierra y puede tratarse como dos mitades separadas.", // The same procedure designs the differential-mode and the common-mode parts of a mains filter; the common-mode circuit is symmetrical about earth and can be treated as two separate halves.
  "16dlurw": "Filtros de catálogo en su circuito", // Catalogue filters in your circuit
  "u9ok02": "Los filtros se especifican entre fuente y carga de 50 Ω. Si sus impedancias son resistivas pero distintas, la impedancia de transferencia Z<sub>T</sub> del filtro se deduce del valor en 50 Ω, y de ella la pérdida de inserción entre Z<sub>S</sub> y Z<sub>L</sub>:", // Filters are rated between 50 Ω source and load. If your impedances are resistive but different, the filter's transfer impedance Z<sub>T</sub> follows from the 50 Ω figure, and from it the insertion loss between Z<sub>S</sub> and Z<sub>L</sub>:
  "vcxmzj": "Una fuente o carga de baja impedancia (una red eléctrica suele estar por debajo de 1 Ω a las frecuencias bajas) puede restar decenas de dB al valor del catálogo. Las impedancias reactivas lo cambian de nuevo, en cualquier sentido; entonces solo una medida en el circuito real lo aclara.", // A low-impedance source or load (a mains supply is often below 1 Ω at the lower frequencies) can take tens of dB off the catalogue figure. Reactive impedances change it again, in either direction; then only a measurement in the real circuit tells.
  "1qmp3mb": "Libro: apéndice D.6.1 (filtro paso bajo de segundo orden), D.6.2 (pérdida de inserción frente a impedancia), 13.2.1 (configuración de filtros), 13.2.3 (filtros de red).", // Book: App. D.6.1 (second-order low-pass filter), D.6.2 (insertion loss against impedance), 13.2.1 (filter configuration), 13.2.3 (mains filters).
  "ffxcc2": "Transferencia respecto a sin filtro [dB]", // Transfer relative to no filter [dB]
  "2rua5t": "Diseño, ζ = #", // Design, ζ = #
  "1n4zpl5": "Circuito real: # µH, # nF", // Real circuit: # µH, # nF
  "15v2d9": "# dB requeridos", // # dB required
  "1tq2yzn": "Filtro de catálogo de # dB en #", // Catalogue filter rated # dB in #
  "19f25av": "Impedancia de fuente Z_S [Ω]", // Source impedance Z_S [Ω]
  "w4lfip": "Pérdida de inserción [dB]", // Insertion loss [dB]
  "1e2cy6f": "especificación en #", // # rating
  "nddc4b": "el suyo", // yours
  "9uhohz": "Bobina L", // Inductor L
  "nlqlvp": "valor E#; exacto # µH", // E# value; exact # µH
  "1yxf7qa": "Condensador C", // Capacitor C
  "neufs4": "valor E#; exacto # nF", // E# value; exact # nF
  "aiha5q": "Frecuencia de corte", // Corner frequency
  "i53yi3": "diseñada #", // designed #
  "11dskhq": "Amortiguamiento en el circuito real", // Damping in the real circuit
  "uktxvq": "con R_S = #, R_L = #", // with R_S = #, R_L = #
  "3os2ws": "Atenuación en el requisito", // Attenuation at the requirement
  "1x6buu1": "a #; ganancia de pico # dB", // at #; peak gain # dB
  "1704sj1": "Filtro de catálogo en su circuito", // Catalogue filter in your circuit
  "1mp47oo": "especificado # dB; Z_T = #", // rated # dB; Z_T = #
  "1d5qvie": "Circuito real: # µH, # µF", // Real circuit: # µH, # µF
  "o5pt9n": "valor E#; exacto # µF", // E# value; exact # µF
  "1intiaf": "Circuito real: # µH, # pF", // Real circuit: # µH, # pF
  "19m4y9u": "valor E#; exacto # pF", // E# value; exact # pF
  "156et9g": "exacto", // exact
  "14tj4yr": "subamortiguado: ganancia de inserción y oscilación", // underdamped: insertion gain and ringing
  "9e6ce6": "Límites de emisión", // Emission limits
  "1765wbp": "Límites", // Limits
  "1t3ub16": "Límites de emisión radiada de CISPR 32 / EN 55032 y FCC Part 15, Clase A y B, a cualquier distancia de medida, y los límites conducidos en el puerto de red.", // Radiated limits of CISPR 32 / EN 55032 and FCC Part 15, Class A and B, at any measuring distance, and the conducted limits on the mains port.
  "1udvs5b": "Las líneas de límite con las que se mide cada producto. Los límites radiados se muestran para su distancia de medida: a 3 m y 10 m, los valores de las normas; a otras distancias, convertidos.", // The limit lines every product is measured against. Radiated limits are shown for your measuring distance: the values in 
  "he556p": "Normas", // Standards
  "1sbajif": "Radiada", // Radiated
  "gmo3ls": "Representar hasta", // Plot up to
  "1649hbs": "Frecuencia de interés", // Frequency of interest
  "17b2vz": "Consultar", // Look up
  "15vepc6": "Por encima de 1 GHz", // Above 1 GHz
  "1xgy8ob": "Límite de promedio", // Average limit
  "1pqo2lx": "Límite de pico", // Peak limit
  "mkdb5h": "Qué significan los límites", // What the limits mean
  "4fw0i2": "Las emisiones radiadas se miden con una antena a una distancia fija del producto (3 m o 10 m), en un emplazamiento con un plano de suelo reflectante, variando la altura de la antena y girando el producto para encontrar el máximo. Por debajo de 1 GHz se usa el detector de cuasi-pico; por encima de 1 GHz, los detectores de promedio y de pico.", // Radiated emissions are measured with an antenna at a set distance from the product (3 m or 10 m), on a site with a reflecting ground plane, scanning the antenna height and turning the product to find the maximum. Below 1 GHz the quasi-peak detector is used; above 1 GHz the average and peak detectors.
  "qm6veq": "Las emisiones conducidas en el puerto de red se miden como una tensión sobre una red de estabilización de impedancia de línea (LISN) de 50 Ω / 50 µH entre 150 kHz y 30 MHz, con un límite de cuasi-pico y uno de promedio. El límite de Clase B entre 150 y 500 kHz cae linealmente con el logaritmo de la frecuencia.", // Conducted emissions on the mains port are measured as a voltage across a 50 Ω / 50 µH line impedance stabilisation network (LISN) between 150 kHz and 30 MHz, with a quasi-peak and an average limit. The Class B limit between 150 and 500 kHz falls linearly with the logarithm of frequency.
  "142ch6m": "CISPR 32 da sus límites por debajo de 1 GHz tanto para 10 m como para 3 m, y los valores a 3 m son 10 dB más altos, no los 10,5 dB de la fórmula. Esta página usa los valores de la tabla a 3 m y 10 m, una línea recta entre ellos y la fórmula 1/d para otras distancias y para los límites de la FCC. La fórmula supone campo lejano, por lo que es optimista cerca de un producto grande a bajas frecuencias.", // CISPR 32 lists its limits below 1 GHz for both 10 m and 3 m, and the 3 m values are a round 10 dB higher, not the 10.5 d
  "1ywxmxn": "Clase A y Clase B", // Class A and Class B
  "1koa619": "La Clase B es para equipos que pueden usarse en viviendas, cerca de receptores de radio y televisión; la Clase A es solo para locales comerciales e industriales y es unos 10 dB más permisiva. Las clases de la FCC cumplen el mismo papel en EE. UU.", // Class B is for equipment that may be used in homes, close to radio and TV receivers; Class A is for commercial and industrial places only, and is about 10 dB more relaxed. The FCC classes play the same role in the USA.
  "195ydw1": "Fuentes", // Sources
  "oc7qxc": "CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, anexo A: límites radiados 30 MHz–6 GHz, límites conducidos en el puerto de red de CA.", // CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Annex A: radiated limits 30 MHz–6 GHz, conducted limits on the AC mains port.
  "shs6e7": "FCC 47 CFR Part 15: §15.109 radiada, §15.107 conducida, §15.35 límite de pico 20 dB por encima del límite de promedio por encima de 1 GHz.", // FCC 47 CFR Part 15: §15.109 radiated, §15.107 conducted, §15.35 peak limit 20 dB above the average limit above 1 GHz.
  "6caj0": "Libro: 4.8 (límites de emisiones de RF), 6.4 (métodos de ensayo), 6.4.3 (ensayos por encima de 1 GHz).", // Book: 4.8 (RF emissions limits), 6.4 (test methods), 6.4.3 (tests above 1 GHz).
  "1iurf27": "Límite radiado a # [dBµV/m]", // Radiated limit at # [dBµV/m]
  "yq720e": "Conducida, puerto de red (CISPR # y FCC #)", // Conducted, mains port (CISPR # and FCC #)
  "5ld74k": "Límite conducido [dBµV]", // Conducted limit [dBµV]
  "12e4sf0": "Clase B cuasi-pico", // Class B quasi-peak
  "1hdpi4q": "Clase B promedio", // Class B average
  "h7rygv": "Clase A cuasi-pico", // Class A quasi-peak
  "22fosr": "Clase A promedio", // Class A average
  "vuco": "Norma", // Standard
  "exlx5t": "Radiada a #", // Radiated at #
  "sm7czz": "Detector", // Detector
  "14zyber": "Conducida QP", // Conducted QP
  "1p2plt5": "Conducida promedio", // Conducted average
  "fjn6iq": "cuasi-pico", // quasi-peak
  "fjasoy": "A #. En una frecuencia donde el límite cambia de escalón, se aplica el límite inferior.", // At #. At a frequency where the limit steps, the lower limit applies.
  "1xbd7et": "Clase B radiada", // Class B radiated
  "9qtgd0": "CISPR # a #, #", // CISPR # at #, #
  "23fmie": "Clase A radiada", // Class A radiated
  "smzfx": "Clase B conducida QP", // Class B conducted QP
  "2hk4xu": "solo #–#", // #–# only
  "iuv52a": "Corrección de distancia", // Distance correction
  "1tkfao0": "CISPR # por debajo de #, de # a la distancia de medida", // CISPR # below #, from # to the measuring distance
  "gyg2gp": "Radiada (por encima de #: promedio)", // Radiated (above #: average)
  "zz60yb": "Inductancia de PCB e impedancia de línea", // PCB inductance and line impedance
  "k2prt2": "PCB L y Z₀", // PCB L & Z₀
  "crwd0j": "Inductancia de un hilo, una pista, un par de ida y vuelta y un conductor sobre un plano de masa; impedancia y retardo de microstrip y stripline, también cargadas con la capacidad de los componentes.", // Inductance of a wire, a track, a go-and-return pair and a conductor over a ground plane; microstrip and stripline impedance and delay, also when loaded with device capacitance.
  "1k08civ": "Por encima de unos pocos kHz una conexión de masa es una inductancia, no una resistencia. Vea cómo la cambian la longitud, la distancia al retorno y un plano de masa, y qué impedancia y retardo tiene una pista.", // Above a few kHz a ground connection is an inductor, not a resistor. See how length, spacing to the return and a ground plane change it, and what impedance and delay a track has.
  "1kpdcfp": "Longitud", // Length
  "11t7v1y": "Conductor", // Conductor
  "14lzgtf": "Diámetro del hilo", // Wire diameter
  "1cla13k": "Ancho de pista", // Track width
  "1f3g9q": "Espesor del cobre", // Copper thickness
  "16dljf": "Distancia al conductor de retorno", // Distance to the return conductor
  "1chux38": "Altura sobre un plano de masa", // Height over a ground plane
  "1vnje9p": "Frecuencia para la impedancia", // Frequency for the impedance
  "1p85nlc": "Microstrip: altura del dieléctrico h", // Microstrip: dielectric height h
  "1lc55el": "Línea de transmisión", // Transmission line
  "r2bxf5": "Stripline: separación entre planos b", // Stripline: plane-to-plane spacing b
  "gkuyhl": "Permitividad relativa", // Relative permittivity
  "75ad0b": "Capacidad de carga de los componentes", // Device load capacitance
  "1ww9vfc": "Longitud de la línea cargada", // Length of the loaded line
  "lm56mb": "Libro D.5.3: placa de 1,6 mm, pista de 0,3 mm", // Book D.5.3: 1.6 mm board, 0.3 mm track
  "1phi027": "Placa de cuatro capas: 0,2 mm al plano", // Four-layer board: 0.2 mm to the plane
  "101ad1t": "Hilo de masa de 10 cm, 1 mm, a 2 cm de su retorno", // Ground wire 10 cm, 1 mm, 2 cm from its return
  "1fmrisw": "Inductancia de conductores", // Inductance of conductors
  "10dfq97": "L en µH con la longitud l en metros; las relaciones solo necesitan l, d, D, w y t en la misma unidad:", // L in µH with the length l in metres; the ratios only need l, d, D, w and t in the same unit:
  "1vm1lzl": "La inductancia de un conductor depende sobre todo de su longitud y solo débilmente (logarítmicamente) de su anchura. Lo que ayuda es acercar la corriente de retorno: la inductancia mutua M de los caminos de ida y vuelta cancela la mayor parte de su autoinductancia. Un plano de masa lo hace para todas las pistas a la vez, porque la corriente de retorno circula por el plano justo debajo de la pista.", // A conductor's inductance depends mostly on its length and only weakly (logarithmically) on its width. What helps is bringing the return current close: the mutual inductance M of the go and return paths cancels most of their self inductance. A ground plane does this for every track at once, because the return current flows in the plane right under the track.
  "wa0igj": "Líneas en una PCB", // Lines on a PCB
  "1ba0tis": "La fórmula de microstrip se usa mucho pero pierde precisión con pistas anchas (w/h por encima de 2 aproximadamente) e impedancias bajas; para trabajos con impedancia controlada use un solucionador de campos. La fórmula de stripline es de Wheeler (1978), para una pista centrada entre los planos; w′ es el ancho de la pista con una pequeña corrección por su espesor. Se mantiene dentro de un 0,5 % aproximadamente con pistas estrechas y anchas, mientras que la fórmula más corta del libro solo está pensada para las estrechas. La fórmula de la pista es de Grover; las demás, del apéndice D del libro.", // The microstrip formula is widely used but loses accuracy for wide tracks (w/h above about 2) and low impedances; use a f
  "3ukosz": "microstrip", // microstrip
  "mvj93f": "stripline", // stripline
  "1txhqye": "Regla práctica: unos 8 nH/cm (20 nH por pulgada) para un hilo o una pista aislados. A 100 MHz son 5 Ω por cm, así que 10 mA de corriente armónica dan 50 mV de ruido por cm de pista de masa.", // Rule of thumb: about 8 nH/cm (20 nH per inch) for an isolated wire or track. At 100 MHz that is 5 Ω per cm, so 10 mA of harmonic current gives 50 mV of noise per cm of ground track.
  "2iqt89": "Lleve cada señal rápida sobre un plano continuo y mantenga delgado el dieléctrico hasta el plano. Una ranura en el plano bajo una pista obliga a la corriente de retorno a rodearla y forma un bucle grande.", // Run every fast signal over an unbroken plane, and keep the dielectric to the plane thin. A slot in the plane under a track forces the return current around it and makes a large loop.
  "xcd0g9": "Mantenga los planos de alimentación y masa adyacentes y juntos, y las pistas críticas lejos del borde de la placa.", // Keep power and ground planes adjacent and close together, and critical tracks away from the board edge.
  "1mbmo2n": "Libro: 11.2.1 (impedancia de pista, ec. 11.2), 11.2.2 (plano de masa, ec. 11.3, 11.4), apéndice D.5.2 (inductancia), D.5.3 (retardo de propagación e impedancia). Autoinductancia de pistas: F. W. Grover, Inductance Calculations.", // Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.
  "y0yh6o": "Conductor único", // Single conductor
  "w1zzqw": "Hilo", // Wire
  "12mkiah": "Hilo, por longitud", // Wire, per length
  "95ckws": "Pista", // Track
  "1m0swxk": "Resistencia en CC, pista", // DC resistance, track
  "19z63h0": "Reactancia de la pista a #", // Reactance of the track at #
  "lde24g": "El camino de retorno está lejos: este es el peor caso.", // The return path is far away: this is the worst case.
  "1gkjumj": "Par de ida y vuelta (dos hilos)", // Go-and-return pair (two wires)
  "lo9kdh": "Inductancia del bucle", // Loop inductance
  "12eza3s": "Inductancia mutua M", // Mutual inductance M
  "vw34rq": "Ahorro al acercar el retorno", // Saved by bringing the return close
  "15ms2sd": "Sobre un plano de masa", // Over a ground plane
  "1vt66lr": "Hilo sobre el plano", // Wire over the plane
  "19m2ow": "Por longitud", // Per length
  "1vqpioc": "Camino de retorno en el plano ≈ #·h/w", // Plane return path ≈ #·h/w
  "18g1dwh": "Reactancia a #", // Reactance at #
  "gsvcdk": "La corriente de retorno circula por el plano justo debajo del conductor.", // The return current flows in the plane right under the conductor.
  "62ml16": "Microstrip y stripline", // Microstrip and stripline
  "1m3sxnv": "Microstrip Z₀", // Microstrip Z₀
  "1p6m570": "Retardo de microstrip", // Microstrip delay
  "c5fn7n": "Stripline Z₀", // Stripline Z₀
  "1ewvmh0": "Retardo de stripline", // Stripline delay
  "14ewohm": "Microstrip cargada Z₀ · retardo", // Loaded microstrip Z₀ · delay
  "gcqng8": "Stripline cargada Z₀ · retardo", // Loaded stripline Z₀ · delay
  "rdlztr": "w/h = #. Dentro del rango habitual de la fórmula. Capacidad de línea C₀ = # pF/cm (microstrip).", // w/h = #. Within the usual range of the formula. Line capacitance C₀ = # pF/cm (microstrip).
  "1dgnnky": "Impedancia de la conexión [Ω]", // Impedance of the connection [Ω]
  "8cslqr": "Pista, retorno lejano", // Track, return far away
  "1qeeoxc": "Par de ida y vuelta", // Go-and-return pair
  "drgw4y": "Hilo sobre un plano de masa", // Wire over a ground plane
  "p49gvc": "Inductancia de la pista", // Track inductance
  "8542gf": "# de largo, # a #", // # long, # at #
  "gsvd12": "# % menos que la pista sola", // # % less than the track alone
  "17cwjz6": "retardo #/cm", // delay #/cm
  "c746nu": "Eficacia de blindaje", // Shielding effectiveness
  "102na0o": "Blindaje", // Shielding
  "11hv3yk": "Profundidad de penetración, pérdidas por reflexión y absorción de una chapa metálica para campos eléctricos, magnéticos y de onda plana, la fuga de ranuras y matrices de agujeros, y lo que queda del blindaje en la práctica.", // Skin depth, reflection and absorption loss of a metal sheet for electric, magnetic and plane-wave fields, the leakage of slots and hole arrays, and what is left of the shield in practice.
  "oui6j8": "Una chapa metálica puede atenuar mucho más de 100 dB; sus ranuras y juntas deciden lo que realmente obtiene. Compare el material con sus aberturas en frecuencia.", // A sheet of metal can attenuate by well over 100 dB; its slots and seams decide what you actually get. Compare the material with its apertures over frequency.
  "1kk17cw": "Material", // Material
  "1bq4xu0": "Chapa", // Sheet
  "3pkg6o": "Cobre · σr 1 · µr 1", // Copper · σr 1 · µr 1
  "1qpuxqy": "Aluminio · σr 0.61 · µr 1", // Aluminium · σr 0.61 · µr 1
  "nuomig": "Plata · σr 1.08 · µr 1", // Silver · σr 1.08 · µr 1
  "14vy5ub": "Oro · σr 0.7 · µr 1", // Gold · σr 0.7 · µr 1
  "8k8xw9": "Latón · σr 0.26 · µr 1", // Brass · σr 0.26 · µr 1
  "17den4r": "Zinc · σr 0.3 · µr 1", // Zinc · σr 0.3 · µr 1
  "12jm8q1": "Estaño · σr 0.15 · µr 1", // Tin · σr 0.15 · µr 1
  "qwna49": "Níquel · σr 0.22 · µr 55", // Nickel · σr 0.22 · µr 55
  "159ohtw": "Acero dulce · σr 0.1 · µr 450", // Mild steel · σr 0.1 · µr 450
  "li0jk0": "Acero inoxidable 304 · σr 0.024 · µr 1", // Stainless steel 304 · σr 0.024 · µr 1
  "og3q5i": "Mu-metal · σr 0.03 · µr 20000", // Mu-metal · σr 0.03 · µr 20000
  "w064a2": "Propia: conductividad σr (cobre = 1)", // Custom: conductivity σr (copper = 1)
  "1w7unxk": "Propia: permeabilidad relativa µr", // Custom: relative permeability µr
  "gav0s6": "Permeabilidad con la frecuencia", // Permeability with frequency
  "1ygmwoo": "Cae hacia 1 por encima de 100 kHz (típico)", // Falls towards 1 above 100 kHz (typical)
  "smk3p": "Constante", // Constant
  "1l8hu45": "Espesor", // Thickness
  "4d0paf": "Campo", // Field
  "k0t1iw": "Eléctrico (alta impedancia: hilos, dv/dt)", // Electric (high impedance: wires, dv/dt)
  "1yst5uf": "Magnético (baja impedancia: bucles, di/dt)", // Magnetic (low impedance: loops, di/dt)
  "wkbqgm": "Onda plana (campo lejano)", // Plane wave (far field)
  "1rol2u1": "Distancia de la fuente al blindaje", // Distance from the source to the shield
  "11vdmw6": "Abertura o junta más larga", // Longest aperture or seam gap
  "gbgjqm": "Aberturas", // Apertures
  "14vi9gz": "Número de agujeros así cercanos entre sí", // Number of such holes close together
  "1udwbxe": "Representar desde", // Plot from
  "1c650m6": "Libro fig. 14.2: chapa de cobre de 0,25 mm", // Book Fig. 14.2: copper sheet 0.25 mm
  "1k5b7dk": "Caja de acero con una ranura de 10 cm", // Steel case with a 10 cm slot
  "1qivrh5": "Ventilación: 100 agujeros de 4 mm", // Vent: 100 holes of 4 mm
  "19er8rk": "Campo magnético de baja frecuencia: aluminio frente a mu-metal", // Low-frequency magnetic field: aluminium against mu-metal
  "1a97xbb": "Recubrimiento conductor: 2 µm de cobre sobre plástico", // Conductive coating: 2 µm of copper on plastic
  "1ctmm4o": "Una chapa de extensión infinita", // A sheet of infinite extent
  "lxqks2": "Una onda incidente se refleja en parte en la superficie de un conductor, y lo que entra se absorbe al atravesar el espesor. La eficacia de blindaje es la suma de la pérdida por reflexión R, la pérdida por absorción A y una corrección (negativa) B por las reflexiones múltiples en chapas delgadas:", // An incoming wave is partly reflected at the surface of a conductor, and what enters is absorbed as it travels through the thickness. Shielding effectiveness is the sum of the reflection loss R, the absorption loss A and a (negative) correction B for re-reflections inside thin sheets:
  "108kgd8": "f en Hz, r en m, σ<sub>r</sub> y µ<sub>r</sub> relativas al cobre y al vacío. La reflexión depende de la impedancia de onda: un campo eléctrico (alta impedancia) se refleja bien, un campo magnético (baja impedancia) mal, y ambos se convierten en onda plana más allá de λ/2π. La absorción solo depende del espesor en profundidades de penetración. Por eso los campos magnéticos de baja frecuencia son los más difíciles de blindar: necesitan material grueso y permeable.", // f in Hz, r in m, σ<sub>r</sub> and µ<sub>r</sub> relative to copper and to free space. Reflection depends on the wave impedance: an electric field (high impedance) is reflected well, a magnetic field (low impedance) badly, and both become a plane wave beyond λ/2π. Absorption depends only on the thickness in skin depths. Low-frequency magnetic fields are therefore the hardest to shield: they need thick, permeable material.
  "15i9k1k": "Una ranura de longitud L no detiene nada útil cuando L = λ/2, y por debajo atenúa 6 dB más cada vez que la frecuencia se reduce a la mitad. Los agujeros cercanos entre sí se suman como √n. El material y la abertura fugan en paralelo, así que decide el peor de los dos.", // A slot of length L leaks nothing useful to stop at L = λ/2, and 6 dB less per halving of frequency below that. Close-together holes add as √n. The material and the aperture leak in parallel, so the worse of the two decides.
  "103g9y0": "Las juntas entre paneles actúan como ranuras del tamaño de la separación entre fijaciones: fijaciones poco separadas, juntas solapadas o juntas conductoras las mantienen cortas.", // Seams between panels act as slots of the fastener spacing: close fastener spacing, overlapping joints or conductive gaskets keep them short.
  "8pxlwg": "Para la ventilación, muchos agujeros pequeños son mejores que unos pocos grandes con la misma área abierta. Un panal (una guía de onda por debajo del corte) da más, a costa de profundidad.", // For ventilation, many small holes are better than a few large ones with the same open area. Honeycomb (a waveguide below cut-off) gives more, at the cost of depth.
  "14mug28": "Un recubrimiento conductor delgado sobre plástico basta por encima de unos 30 MHz, donde la absorción en pocos µm ya es grande.", // A thin conductive coating on plastic is enough above about 30 MHz, where absorption in a few µm is already large.
  "1ndt13k": "Un blindaje no detiene las corrientes de modo común de los cables que lo atraviesan: fíltrelas o conecte sus pantallas en la entrada.", // A shield does not stop common-mode currents on cables that pass through it: filter them or bond their screens at the entry.
  "1195vqm": "La opción «cae hacia 1» es un modelo aproximado: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Los datos reales de su material y espesor pueden diferir mucho, y la saturación en campos intensos reduce aún más µr.", // The "falls towards 1" option is a rough model: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Real data for your material and thickness may differ a lot, and saturation in strong fields lowers µr further.
  "1hzrght": "Libro: 14.1.1 (teoría del blindaje para una barrera infinita, ec. 14.1), 14.1.2 (campos magnéticos de BF), 14.1.3 (aberturas, juntas), 14.2.3 (ventanas y ventilación, fig. 14.14), apéndice D.4 (fórmulas), D.5.1 (propiedades de los conductores).", // Book: 14.1.1 (shielding theory for an infinite barrier, eq. 14.1), 14.1.2 (LF magnetic fields), 14.1.3 (apertures, seams), 14.2.3 (windows and ventilation, Fig. 14.14), App. D.4 (formulas), D.5.1 (conductor properties).
  "clydrz": "Atenuación [dB]", // Attenuation [dB]
  "tpnifb": "SE práctica (chapa con aberturas)", // Practical SE (sheet with apertures)
  "rfnu7g": "Chapa, fuente eléctrica", // Sheet, electric source
  "1peq71l": "Pérdida por reflexión R", // Reflection loss R
  "1jcdpxg": "Pérdida por absorción A", // Absorption loss A
  "jnxnpz": "Blindaje práctico", // Practical shielding
  "1c1y24k": "a #; deciden las aberturas", // at #; the apertures decide
  "1n11avz": "Chapa sola", // Sheet alone
  "1rjujal": "Profundidad de penetración", // Skin depth
  "1au244c": "espesor = # profundidades de penetración; µr = #", // thickness = # skin depths; µr = #
  "j221zl": "L = λ/# a #", // L = λ/# at #
  "m3wst2": "Región del campo en el blindaje", // Field region at the shield
  "1niqc8y": "límite a # para r = #", // boundary at # for r = #
  "k0louo": "campo lejano (onda plana)", // far field (plane wave)
  "cjc938": "Chapa, onda plana", // Sheet, plane wave source
  "1lvf2rv": "onda plana (según lo elegido)", // plane wave (as chosen)
  "1oukx2j": "Chapa, fuente magnética", // Sheet, magnetic source
  "17h8tyl": "campo cercano, magnético", // near field, magnetic
  "1cuar0j": "Espectro de reloj y conmutación", // Clock and switching spectrum
  "vwifbe": "Espectro", // Spectrum
  "mhwvm": "Armónicos exactos de una onda trapezoidal de reloj o conmutación con cualquier ciclo de trabajo y flancos desiguales, la envolvente de 20/40 dB por década y el efecto de un flanco más lento.", // Exact harmonics of a trapezoidal clock or switching wave with any duty cycle and unequal edges, the 20/40 dB-per-decade envelope, and the effect of a slower edge.
  "127arwz": "Cada flanco de reloj y de conmutación es un peine de armónicos. Su nivel a las frecuencias donde radian cables y ranuras lo fija el tiempo de flanco, no la frecuencia de reloj.", // Every clock and switching edge is a comb of harmonics. Their level at the frequencies where cables and slots radiate is set by the edge time, not by the clock frequency.
  "xmk21q": "Frecuencia fundamental", // Fundamental frequency
  "tjavw2": "Forma de onda", // Waveform
  "1occjl": "Ciclo de trabajo (a media amplitud)", // Duty cycle (at half amplitude)
  "1x8srmh": "Amplitud pico a pico", // Peak-to-peak amplitude
  "fhdsxc": "Unidad de amplitud", // Amplitude unit
  "pa971j": "mA (corriente)", // mA (current)
  "1x0bpqg": "V (tensión)", // V (voltage)
  "jnj69x": "Comparar con otro tiempo de flanco", // Compare with another edge time
  "1tvj71g": "Comparación", // Comparison
  "1dudzcg": "Sí", // Yes
  "r5wqai": "No", // No
  "mfssh3": "Tiempo de flanco a comparar (ambos flancos)", // Edge time to compare (both edges)
  "yl7avs": "Permitividad relativa de la PCB", // PCB relative permittivity
  "plr5t5": "Comprobación como línea de transmisión", // Transmission line check
  "fumnlq": "Microstrip en superficie", // Surface microstrip
  "1igm22r": "Stripline interna", // Embedded stripline
  "g8x7bg": "Libro fig. 12.1: reloj de 15 MHz, 1 ns frente a 7 ns", // Book Fig. 12.1: 15 MHz clock, 1 ns against 7 ns
  "5wzkjt": "Ejemplo de la tabla 12.1: 74ALS a 30 MHz, 50 mA", // Table 12.1 working: 74ALS at 30 MHz, 50 mA
  "dzhp02": "Ejemplo de la tabla 12.2: 74HC a 10 MHz, 20 mA", // Table 12.2 working: 74HC at 10 MHz, 20 mA
  "ducr43": "Ciclo de trabajo del 33 %: sin tercer armónico", // Duty cycle 33 %: no third harmonic
  "1nwm2jr": "Flancos desiguales: aparecen armónicos pares", // Unequal edges: even harmonics appear
  "1m5mbvn": "Fuente conmutada: 200 kHz, 20 ns, 1 A", // Switching power supply: 200 kHz, 20 ns, 1 A
  "1go1xac": "De los flancos a los armónicos", // From edges to harmonics
  "vv7d9i": "Una onda periódica es una suma de senoides a múltiplos enteros de su frecuencia fundamental. Para un trapecio con tiempos de subida y bajada iguales t<sub>r</sub>, ancho de pulso τ = d·T a media amplitud y amplitud pico a pico I, el n-ésimo armónico tiene la amplitud", // A periodic wave is a sum of sine waves at whole multiples of its fundamental frequency. For a trapezoid with equal rise and fall times t<sub>r</sub>, pulse width τ = d·T at half amplitude and peak-to-peak amplitude I, the n-th harmonic has the amplitude
  "168sfp8": "La envolvente es plana hasta 1/(πτ), cae 20 dB por década hasta 1/(πt<sub>r</sub>) y 40 dB por década más allá. Por eso el tiempo de flanco decide cuánto queda a cientos de MHz.", // The envelope is flat up to 1/(πτ), falls at 20 dB per decade up to 1/(πt<sub>r</sub>) and at 40 dB per decade beyond. The edge time therefore decides how much is left at hundreds of MHz.
  "1rzbb42": "Esta calculadora no usa la fórmula anterior sino los coeficientes de Fourier exactos de la onda lineal a tramos, de modo que admite flancos desiguales y cualquier ciclo de trabajo. Con flancos iguales da exactamente la fórmula anterior. Su segunda derivada es una fila de impulsos en las esquinas t<sub>k</sub>, con pesos iguales al cambio de pendiente Δs<sub>k</sub>:", // This calculator does not use the formula above but the exact Fourier coefficients of the piecewise-linear wave, so unequal edges and any duty cycle are handled. With equal edges it gives exactly the formula above. Its second derivative is a row of impulses at the corners t<sub>k</sub>, with weights equal to the change of slope Δs<sub>k</sub>:
  "gw9okq": "Líneas de transmisión", // Transmission lines
  "15imh87": "Una pista debe diseñarse como línea de transmisión (impedancia adaptada, terminación) cuando la reflexión vuelve después de que el flanco ha terminado:", // A track needs to be designed as a transmission line (matched impedance, termination) when the reflection returns after the edge is complete:
  "zj9h4k": "−20 dB/década", // −20 dB/decade
  "10grfnu": "−40 dB/década", // −40 dB/decade
  "1ie8ti7": "log f", // log f
  "1m2sh7o": "Use la familia lógica y la velocidad de flanco más lentas que cumplan la temporización. Entre flancos de 1 ns y 7 ns, la envolvente de un reloj de 15 MHz baja unos 17 dB a 400 MHz (el libro: «cerca de 20 dB»).", // Use the slowest logic family and edge rate that meets the timing. Between 1 ns and 7 ns edges, the envelope of a 15 MHz clock drops by about 17 dB at 400 MHz (the book: &ldquo;approaching 20 dB&rdquo;).
  "ovtpw5": "Un ciclo de trabajo distinto del 50 % y tiempos de subida y bajada desiguales añaden armónicos pares. Un ciclo de trabajo de exactamente 1/3 elimina uno de cada tres armónicos.", // A duty cycle away from 50 % and unequal rise and fall times add even harmonics. A duty cycle of exactly 1/3 removes every third harmonic.
  "1su8wuw": "Una resistencia en serie de 22–47 Ω o una ferrita en el driver ralentiza el flanco en la línea sin cargar al driver.", // A series resistor of 22–47 Ω or a ferrite at the driver slows the edge on the line without loading the driver.
  "4tg856": "El reloj de espectro ensanchado reduce el nivel en un ancho de banda de medida de 120 kHz, pero no la energía total.", // Spread-spectrum clocking lowers the level in a 120 kHz measuring bandwidth, but not the total energy.
  "mbv9r5": "Libro: 12.1.1 (el espectro de Fourier, familias lógicas), apéndice D.7 (series de Fourier), 12.1.2.4 (oscilaciones en líneas de transmisión, ec. 12.2, tabla 12.3), apéndice D.5.3 (retardo de propagación).", // Book: 12.1.1 (the Fourier spectrum, logic families), App. D.7 (Fourier series), 12.1.2.4 (ringing on transmission lines, eq. 12.2, Table 12.3), App. D.5.3 (propagation delay).
  "9w25pd": "Amplitud del armónico [dBµA]", // Harmonic amplitude [dBµA]
  "pb5nje": "Armónicos, flancos #", // Harmonics, edges #
  "p2r8c4": "Armónicos, flancos #/#", // Harmonics, edges #/#
  "kbmtmd": "Envolvente", // Envelope
  "11y9how": "Envolvente, comparación", // Envelope, comparison
  "n8zedf": "#/πtr", // #/πtr
  "1o46ljx": "Tiempo [s]", // Time [s]
  "kg37l4": "Corriente [mA]", // Current [mA]
  "ijmkv4": "Fundamental", // Fundamental
  "kbiw6y": "# dBµA a #", // # dBµA at #
  "105095b": "Esquinas de la envolvente", // Envelope corners
  "1vw2mjz": "#/πτ · #/πtr (flanco más rápido)", // #/πτ · #/πtr (faster edge)
  "10fmwwt": "Armónico # a #", // Harmonic # at #
  "1fq5l92": "La comparación es menor en", // Comparison is lower by
  "1u4kxli": "en el armónico #, flancos de # en lugar de #", // at harmonic #, edges of # instead of #
  "1u4gc04": "t_pd = #/cm; las pistas más largas necesitan una línea adaptada", // t_pd = #/cm; longer tracks need a matched line
  "1r7q6l2": "Amplitud del armónico [dBµV]", // Harmonic amplitude [dBµV]
  "e35d61": "Tensión [V]", // Voltage [V]
  "s65d41": "# dBµV a #", // # dBµV at #
  "n0d3f8": "active la comparación", // switch the comparison on
  "19kk365": "cero: un nulo del ciclo de trabajo", // zero: a null of the duty cycle
  "10ohy1": "cero: los armónicos pares desaparecen con un ciclo de trabajo del # % y flancos iguales", // zero: even harmonics vanish at # % duty with equal edges
  "1we84sb": "Unidades, campos y líneas", // Units, fields and lines
  "hd0z9r": "Unidades y campos", // Units & fields
  "q1nbcw": "dBµV, dBm y voltios en cualquier impedancia, unidades de intensidad de campo, longitud de onda, campo cercano y lejano, impedancia de onda, ROE e incertidumbre por desadaptación.", // dBµV, dBm and volts in any impedance, field strength units, wavelength, near and far field, wave impedance, VSWR and mismatch uncertainty.
  "hwmut4": "Las conversiones que necesita a diario en el trabajo de CEM. Introduzca un nivel en cualquier unidad y léalo en todas las demás.", // The conversions you need every day in EMC work. Type a level in any unit and read it in all the others.
  "ugswyy": "Fundamentos", // Basics
  "i4lhtp": "Nivel", // Level
  "tneesx": "Tensión y potencia", // Voltage and power
  "t3mdrb": "Unidad", // Unit
  "mzjpw": "dBmV", // dBmV
  "1wpbtin": "dBV", // dBV
  "1wfc7to": "dBW", // dBW
  "xwfgu5": "mW", // mW
  "y8f2pf": "Impedancia", // Impedance
  "1rt1xsg": "Intensidad de campo", // Field strength
  "1costy5": "dBµA/m (campo lejano)", // dBµA/m (far field)
  "db1t9g": "W/m² (campo lejano)", // W/m² (far field)
  "1x7dkjj": "Longitud de onda y región del campo", // Wavelength and field region
  "1nuu3f0": "Mayor dimensión de la fuente", // Largest dimension of the source
  "1ms3o1u": "Distancia", // Distance
  "n1q32s": "Permitividad relativa del medio", // Relative permittivity of the medium
  "1v5ruq0": "ROE en la fuente", // VSWR at the source
  "1h8ef8x": "Desadaptación", // Mismatch
  "e0p7zt": "ROE en la carga", // VSWR at the load
  "1bk65oa": "Las relaciones usadas", // The relations used
  "l3h1si": "Las conversiones de campo H y de densidad de potencia solo valen en campo lejano, donde E/H = 377 Ω. En campo cercano, E y H deben medirse o calcularse por separado.", // The H-field and power-density conversions hold only in the far field, where E/H = 377 Ω. In the near field, E and H must be measured or calculated separately.
  "1cumyfb": "Campo cercano y campo lejano", // Near field and far field
  "dybwu9": "Cerca de una fuente el campo depende de qué es la fuente. Una fuente de alta tensión y baja corriente (un hilo corto, un dipolo) produce sobre todo un campo eléctrico con una impedancia de onda alta. Una fuente de alta corriente y baja tensión (un bucle) produce sobre todo un campo magnético con una impedancia de onda baja. Más allá de unos λ/2π ambos se convierten en una onda plana con E/H = 377 Ω.", // Close to a source the field depends on what the source is. A high-voltage, low-current source (a short wire, a dipole) makes mainly an electric field with a high wave impedance. A high-current, low-voltage source (a loop) makes mainly a magnetic field with a low wave impedance. Beyond about λ/2π both settle to a plane wave with E/H = 377 Ω.
  "1krb9pb": "La distancia de Rayleigh 2D²/λ es un segundo criterio. Se aplica a fuentes (y antenas) grandes respecto a la longitud de onda: más cerca, el diagrama de radiación aún no se ha formado.", // The Rayleigh distance 2D²/λ is a second criterion. It applies to sources (and antennas) that are large compared with the wavelength: closer than that, the radiation pattern is not yet formed.
  "k4rtsr": "Donde un cable se conecta a una antena o a un receptor que no es exactamente de 50 Ω, parte de la señal se refleja. La calibración elimina el efecto medio pero no la parte que depende de la fase, que queda como incertidumbre de la medida.", // Where a cable meets an antenna or a receiver that is not exactly 50 Ω, part of the signal is reflected. Calibration removes the average effect but not the phase-dependent part, which stays as an uncertainty of the measurement.
  "7eeery": "Libro: apéndice D.1 (el decibelio), D.2.4 (ROE), D.3 (campos), 10.1.4 (impedancia de onda, criterio de Rayleigh), 6.5 (incertidumbre por desadaptación).", // Book: App. D.1 (the deciBel), D.2.4 (VSWR), D.3 (fields), 10.1.4 (wave impedance, Rayleigh criterion), 6.5 (mismatch uncertainty).
  "525amd": "Tensión", // Voltage
  "bmcb9l": "dBmV · dBV", // dBmV · dBV
  "1jamndy": "Potencia", // Power
  "zziqow": "dBm · dBW", // dBm · dBW
  "15bphvi": "Corriente en Z", // Current into Z
  "1ns6h98": "En #: # dBm = # dBµV.", // In #: # dBm = # dBµV.
  "1omxskj": "H (campo lejano)", // H (far field)
  "el8wcl": "B (campo lejano)", // B (far field)
  "3zltbg": "# fT", // # fT
  "14caauu": "Densidad de potencia", // Power density
  "12otlhv": "E y H solo están ligados por # en campo lejano.", // E and H are linked by # only in the far field.
  "59kxvl": "Longitud de onda en el vacío", // Wavelength in free space
  "tyj723": "Longitud de onda en el medio", // Wavelength in the medium
  "uurp2l": "λ/# (monopolo resonante, ranura λ/# = # dB)", // λ/# (resonant monopole, slot λ/# = # dB)
  "1nxpksq": "Límite campo cercano/lejano λ/#π", // Near/far boundary λ/#π
  "driu6m": "Distancia de Rayleigh #D²/λ", // Rayleigh distance #D²/λ
  "biob9i": "A la distancia", // At the distance
  "t57rpa": "campo lejano", // far field
  "14oifmw": "Impedancia de onda, fuente eléctrica", // Wave impedance, electric source
  "ywiwin": "Impedancia de onda, fuente magnética", // Wave impedance, magnetic source
  "uyrrpt": "Γ fuente · Γ carga", // Γ source · Γ load
  "1odlndw": "Pérdida de retorno en la carga", // Return loss at the load
  "1fqjnle": "Pérdida por desadaptación en la carga", // Mismatch loss at the load
  "15hsbpn": "Incertidumbre", // Uncertainty
  "1t4too3": "La incertidumbre es lo que la calibración no puede eliminar: depende de la fase entre las dos reflexiones.", // The uncertainty is what calibration cannot remove: it depends on the phase between the two reflections.
  "1s0ijnd": "Distancia a la fuente [m]", // Distance from the source [m]
  "1v78ngz": "Impedancia de onda [Ω]", // Wave impedance [Ω]
  "j4m89y": "Fuente eléctrica (hilo, dipolo)", // Electric source (wire, dipole)
  "1myhs29": "Fuente magnética (bucle)", // Magnetic source (loop)
  "ndmy4s": "# dBµV · # dBm en #", // # dBµV · # dBm in #
  "18j0oqt": "Límite campo cercano/lejano", // Near/far boundary
  "630fb0": "λ = # a #", // λ = # at #
  "1i0846d": "Incertidumbre por desadaptación", // Mismatch uncertainty
  "1pq2l78": "# nT", // # nT
  "52mhhu": "# pT", // # pT
  "onrqou": "Acerca de", // About
  "1cizito": "Informe combinado", // Combined report
  "13n0icz": "Elige los módulos que quieres incluir. Cada uno se ejecuta con sus entradas actuales y se imprime con sus entradas, resultados y gráficos, uno tras otro. Al principio se seleccionan los módulos con entradas propias.", // Choose the modules to include. Each one runs with its current inputs and is printed with its inputs, results and plots, one after the other. Modules with inputs of your own are selected at the start.
  "1m7skbo": "Incluir las explicaciones", // Include the explanations
  "to8z8y": "Seleccionar todo", // Select all
  "mobjyh": "No seleccionar nada", // Select none
  "auazde": "Generar el informe", // Build the report
  "1b3jy34": "Basado en <b>EMC for Product Designers</b>, 4.ª ed., con los límites actuales", // Built on <b>EMC for Product Designers</b>, 4th ed., with current limits
  "qpbscj": "Calculadoras de diseño para compatibilidad electromagnética", // Design calculators for electromagnetic compatibility
  "hvc9kw": "Estime las emisiones antes del primer ensayo: desde el flanco del reloj hasta el campo a 10 m y el margen hasta el límite, y luego las soluciones. Cada calculadora muestra su modelo y las ecuaciones que lo sostienen. Los datos se guardan en este navegador. Pase el ratón por cualquier gráfica para leer valores.", // Estimate emissions before the first test: from the clock edge to the field at 10 m and the margin to the limit, then the fixes. Each calculator shows its model and the equations behind it. Inputs are remembered in this browser. Hover over any plot to read values.
  "bqgxho": "Sus entradas se guardan en este navegador. Guárdelas como un archivo de diseño para archivar un diseño, compartirlo con un colega o llevarlo a otro ordenador.", // Your inputs are kept in this browser. Save them as one design file to archive a design, share it with a colleague or move to another computer.
  "t19zw8": "Reglas principales de diseño CEM", // Main EMC design rules
  "v64x14": "Parafraseadas de los capítulos de diseño y la lista de comprobación de <i>EMC for Product Designers</i>.", // Paraphrased from the design chapters and the checklist of <i>EMC for Product Designers</i>.
  "1lbfp3j": "<b>Estime pronto</b>Calcule las emisiones de sus relojes y bucles antes del diseño de la placa. Si necesita un blindaje es una decisión de la primera semana, no del laboratorio de ensayos.", // <b>Estimate early</b>Work out the emissions of your clocks and loops before layout. Whether you need a shield is a decision for the first week, not the test lab.
  "1o8obti": "<b>El modo común gana</b>Microamperios de corriente de modo común en un cable radian tanto como miliamperios en un bucle de la PCB. Mantenga las corrientes de retorno ruidosas lejos del lugar donde se conectan los cables.", // <b>Common mode wins</b>Microamps of common-mode current on a cable radiate as much as milliamps in a PCB loop. Keep noisy return currents away from the place where cables connect.
  "wfkxyr": "<b>Bucles pequeños, planos continuos</b>Lleve cada señal rápida sobre un plano de masa continuo, para que su corriente de retorno circule justo debajo.", // <b>Small loops, solid planes</b>Route every fast signal over an unbroken ground plane, so its return current flows right under it.
  "g1z2kl": "<b>Flancos lentos</b>Use la lógica y la velocidad de flanco más lentas que cumplan su función. Un flanco más lento elimina los armónicos donde mejor radian cables y ranuras.", // <b>Slow edges</b>Use the slowest logic and edge rate that does the job. A slower edge removes the harmonics where cables and slots radiate best.
  "1281sof": "<b>Filtre en el límite</b>Filtre o blinde cada cable donde sale de la caja, contra una masa limpia, no en algún punto del interior.", // <b>Filter at the boundary</b>Filter or shield every cable where it leaves the enclosure, against a clean ground, not somewhere inside.
  "1c8btv9": "<b>Desacople de cerca</b>Cada CI necesita su condensador con las conexiones más cortas posibles: la inductancia de los terminales y vías decide la impedancia a alta frecuencia.", // <b>Decouple close</b>Each IC needs its capacitor with the shortest possible connections: the inductance of the leads and vias decides the high-frequency impedance.
  "10279yf": "<b>Agujeros, no metal</b>Un blindaje es tan bueno como su mayor ranura o junta. Muchos agujeros pequeños fugan menos que uno grande con la misma área.", // <b>Holes, not metal</b>A shield is as good as its largest slot or seam. Many small holes leak less than one big one with the same area.
  "1m9vfiv": "<b>Conozca las impedancias</b>La atenuación de catálogo de un filtro se mide entre 50 Ω. En su circuito puede ser mucho menor: calcúlela entre la fuente y la carga reales.", // <b>Know the impedances</b>A filter's catalogue attenuation is measured between 50 Ω. In your circuit it can be much less: work it out between the real source and load.
  "1pzrhoe": "Estimaciones de diseño a partir de modelos simplificados, pensadas para encontrar problemas pronto y comparar soluciones. No sustituyen un ensayo de conformidad. Los números de sección remiten a <i>EMC for Product Designers</i>, 4.ª ed. (2007); las líneas de límite proceden de las normas actuales citadas en cada módulo.", // Design estimates from simplified models, meant to find problems early and compare fixes. They do not replace a compliance test. Section numbers refer to <i>EMC for Product Designers</i>, 4th ed. (2007); limit lines come from the current standards named in each module.
  "2ap0kw": "Más herramientas de ingeniería", // More engineering tools
  "dpmjo6": "Licencia MIT", // MIT License
  "pzb6pw": "Versión 1.3 · E. Tozlu", // Version 1.3 · by E. Tozlu
  "vtlv41": "Hecho por E. Tozlu. Más herramientas de ingeniería en <a href=\"https://tools.ehcrea.com\" target=\"_blank\" rel=\"noopener\">tools.ehcrea.com</a> y <a href=\"https://ehcrea.com\" target=\"_blank\" rel=\"noopener\">ehcrea.com</a>.", // Made by E. Tozlu. More engineering tools at <a href="https://tools.ehcrea.com" target="_blank" rel="noopener">tools.ehcrea.com</a> and <a href="https://ehcrea.com" target="_blank" rel="noopener">ehcrea.com</a>.
  "1dbvl7a": "Código abierto bajo la <a href=\"https://github.com/ehcrea/emi-emc-calculators/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">licencia MIT</a>; el código fuente está en <a href=\"https://github.com/ehcrea/emi-emc-calculators\" target=\"_blank\" rel=\"noopener\">GitHub</a>.", // Open source under the <a href="https://github.com/ehcrea/emi-emc-calculators/blob/main/LICENSE" target="_blank" rel="noopener">MIT License</a>; the source code is on <a href="https://github.com/ehcrea/emi-emc-calculators" target="_blank" rel="noopener">GitHub</a>.
  "hpuf1r": "<strong>¿Le resulta útil?</strong> La herramienta es gratuita para todos y la desarrollo en mi tiempo libre. Puede apoyar su desarrollo en Patreon.", // <strong>Finding it useful?</strong> The tool is free for everyone and I build it in my spare time. You can support its development on Patreon.
  "59qaop": "<span aria-hidden=\"true\">♥</span> Apóyeme en Patreon", // <span aria-hidden="true">♥</span> Support me on Patreon
  "k4ap7z": "Los resultados son estimaciones de diseño a partir de modelos simplificados. Confirme un diseño con medidas y un ensayo de conformidad.", // Results are design estimates from simplified models. Confirm a design with measurements and a compliance test.
  "124xhhi": "onda plana", // plane wave
  "b9tmnj": "campo cercano", // near field
  "k89slz": "Las resonancias de la caja (la más baja cerca de 212/l MHz para un cubo de lado l m, ec. 14.4) pueden hacer el campo interior mayor que el exterior. El <a href=\"#vent\">diseño de rejillas de ventilación</a> las calcula para su caja.", // Enclosure resonances (the lowest near 212/l MHz for a cube of side l m, eq. 14.4) can make the field inside larger than outside. The <a href="#vent">vent and grille designer</a> lists them for your case.
  "li4vx3": "Diseño de rejillas de ventilación", // Vent and grille designer
  "qg79tj": "Ventilación", // Vents
  "17h2z2l": "Apantallamiento de rejillas de chapa perforada, malla y panal según el tamaño de agujero, el paso y el espesor, la pérdida de presión que cuestan, una búsqueda del patrón más abierto que cumple un objetivo y las resonancias de la caja que las rodea.", // Shielding of perforated sheet, mesh and honeycomb vents with hole size, pitch and thickness, the airflow they cost, a search for the most open pattern that meets a target, and the resonances of the case around them.
  "1hvkzu2": "Muchos agujeros pequeños apantallan mejor que unos pocos grandes, y una chapa gruesa mejor que una fina. Encuentre la rejilla más abierta que aún cumple su objetivo y vea dónde resuena la propia caja.", // Many small holes shield better than a few large ones, and a thick sheet better than a thin one. Find the most open grille that still meets your target, and see where the case itself resonates.
  "1z00iq0": "Agujeros", // Holes
  "1uh5oxq": "Rejilla", // Grille
  "1vx0wyj": "Redondos", // Round
  "1xl1lk6": "Cuadrados", // Square
  "z1nwar": "Hexagonales (panal)", // Hexagonal (honeycomb)
  "1qws152": "Ranuras", // Slots
  "10wd74b": "Disposición", // Arrangement
  "jli0bk": "Al tresbolillo (60°)", // Staggered (60°)
  "1s6adi0": "En línea", // In line
  "1thy96w": "Tamaño del agujero: diámetro, lado, entre caras o ancho de ranura", // Hole size: diameter, side, across flats or slot width
  "1trgihx": "Longitud de ranura (solo ranuras)", // Slot length (slots only)
  "s0gvt2": "Paso, de centro a centro", // Pitch, centre to centre
  "1ouzrih": "Espesor de la chapa (profundidad de celda en panal)", // Sheet thickness (cell depth for honeycomb)
  "18ov8li": "Ancho de la rejilla", // Grille width
  "1r4lkux": "Alto de la rejilla", // Grille height
  "12ohkdk": "Objetivo", // Target
  "gm91ef": "Frecuencia más alta a bloquear", // Highest frequency to block
  "8064lr": "Agujeros que se suman", // Holes that add up
  "5xtcor": "Los que están a menos de λ/2 entre sí (libro)", // Those within λ/2 of each other (book)
  "br3vnr": "Todos los agujeros de la rejilla (peor caso)", // Every hole in the grille (worst case)
  "tecfji": "Caudal del ventilador", // Fan airflow
  "ze8wtv": "Flujo de aire", // Airflow
  "12oeacb": "Presión estática máxima del ventilador", // Maximum static pressure of the fan
  "eoqghl": "Puente mínimo entre agujeros", // Smallest web between holes
  "1219ydv": "Búsqueda de patrón", // Pattern search
  "1lwqxld": "Agujero mínimo, como múltiplo del espesor", // Smallest hole, as a multiple of the thickness
  "1dukhwl": "Ancho de la caja (cara con la rejilla)", // Case width (face with the grille)
  "7kvjkh": "Caja", // Case
  "1l0sa0c": "Alto de la caja", // Case height
  "m13gvg": "Fondo de la caja", // Case depth
  "eqbhrf": "Ranura o junta en esa cara: longitud (0 = ninguna)", // Slot or seam in that face: length (0 = none)
  "1igpecs": "Alto de la ranura", // Slot height
  "1gz3fff": "Profundidad del punto dentro de la caja", // Depth of the point inside the case
  "1ypkxr7": "Libro: 100 agujeros de 4 mm", // Book: 100 holes of 4 mm
  "1ai0jex": "PC de sobremesa: rejilla trasera del ventilador de 120 mm, Rv 5-6 en acero de 0,8 mm", // Desktop PC: rear 120 mm fan grille, Rv 5-6 in 0.8 mm steel
  "yldz8a": "Servidor 1U: frontal con hexágonos de 3 mm en acero de 1 mm", // 1U server: front bezel with 3 mm hexagons in 1 mm steel
  "eq7r99": "Panel de panal: celdas de 3,2 mm, 12,7 mm de profundidad", // Honeycomb panel: 3.2 mm cells, 12.7 mm deep
  "9hrmk2": "Libro fig. 14.3: caja de 480 × 400 × 133 mm, ranura de 100 × 20 mm", // Book Fig. 14.3: 480 × 400 × 133 mm box, slot 100 × 20 mm
  "79698v": "Robinson 1998: caja de 300 × 120 × 300 mm, ranura de 100 × 5 mm", // Robinson 1998: 300 × 120 × 300 mm box, slot 100 × 5 mm
  "jupy93": "Agujeros en una chapa", // Holes in a sheet
  "11u8iyi": "Un agujero deja pasar como una ranura de su mayor dimensión L: nada útil con L = λ/2, y 6 dB más de apantallamiento por cada mitad de frecuencia por debajo. Los agujeros cercanos dejan pasar juntos, según la raíz cuadrada de su número. Una chapa gruesa añade un tercer término: cada agujero es entonces un tubo corto, una guía de onda por debajo de su frecuencia de corte, y el campo se extingue a lo largo de él.", // A hole leaks like a slot of its longest dimension L: nothing useful at L = λ/2, and 6 dB more shielding for every halving of frequency below that. Close-together holes leak together, as the square root of their number. A thick sheet adds a third term: each hole is then a short tube, a waveguide below its cut-off frequency, and the field dies away along it.
  "1r22b33": "Para un agujero redondo de diámetro d, la longitud de onda de corte es λ<sub>c</sub> = πd/1,841 (f<sub>c</sub> = 176 GHz·mm / d), lo que da unos 32 dB por cada diámetro de profundidad; para un agujero cuadrado de lado w, λ<sub>c</sub> = 2w y unos 27 dB por lado. Un hexágono cuenta como el agujero redondo de igual área, y una ranura como un rectángulo de su longitud, por lo que una ranura gana poco con la profundidad. La regla del libro t/w ≥ 4 para panal da más de 100 dB solo por la profundidad.", // For a round hole of diameter d the cut-off wavelength is λ<sub>c</sub> = πd/1.841 (f<sub>c</sub> = 176 GHz·mm / d), which gives about 32 dB for every diameter of depth; for a square hole of side w, λ<sub>c</sub> = 2w and about 27 dB per side. A hexagon counts as the round hole of the same area, and a slot as a rectangle of its length, so a slot gains little from depth. The book's rule t/w ≥ 4 for honeycomb gives over 100 dB from depth alone.
  "1rfaywk": "Los agujeros separados más de λ/2 no se suman a la fuga de los demás. Aquí n es el número de agujeros en una zona de λ/2 × λ/2 de la rejilla, o todos si elige el peor caso. A bajas frecuencias la zona cubre toda la rejilla. El apantallamiento nunca se toma peor que el de la abertura desnuda.", // Holes further apart than λ/2 do not add to the leakage of each other. Here n is the number of holes in a λ/2 × λ/2 patch of the grille, or all of them if you choose the worst case. At low frequencies the patch covers the whole grille. The shielding is never taken as worse than that of the bare opening.
  "sste27": "Área abierta y flujo de aire", // Open area and airflow
  "12ccvfk": "v es el caudal dividido por el área de la rejilla. El coeficiente de pérdida es el de Idelchik para una placa perforada delgada; una chapa más gruesa pierde algo menos. Reducir el área abierta a la mitad multiplica aproximadamente por cuatro la pérdida de presión, por eso conviene el patrón más abierto que aún cumple el objetivo.", // v is the airflow divided by the area of the grille. The loss coefficient is Idelchik's for a thin perforated plate; a thicker sheet loses somewhat less. Halving the open area roughly quadruples the pressure drop, which is why the most open pattern that still meets the target is the one to look for.
  "18wuiw8": "La búsqueda", // The search
  "rnemjn": "La búsqueda prueba en cada forma tamaños normalizados de agujero de 0,5 a 10 mm, y pasos de 0,1 mm desde el tamaño del agujero más el puente mínimo hasta tres veces el tamaño del agujero. Para cada forma y tamaño conserva el paso más ajustado que cumple el objetivo y lista los cinco con más área abierta. Los agujeros menores que el espesor de la chapa son difíciles de punzonar; cambie el múltiplo si su proveedor puede hacerlo mejor.", // The search tries standard hole sizes from 0.5 to 10 mm in each shape, and pitches in 0.1 mm steps from the hole size plus the smallest web up to three hole sizes. For each shape and size it keeps the tightest pitch that meets the target, and lists the five with the most open area. Holes smaller than the sheet thickness are hard to punch; change the multiple if your supplier can do better.
  "re1gzx": "La caja alrededor de la rejilla", // The case around the grille
  "v5n5v1": "Una caja metálica es una cavidad. En sus resonancias el campo interior crece, y el apantallamiento de cualquier abertura puede hacerse negativo: el campo dentro es mayor que fuera.", // A metal case is a cavity. At its resonances the field inside builds up, and the shielding of any aperture can become negative: the field inside is larger than outside.
  "d6qmyx": "con las dimensiones en metros y como mucho uno de k, m, n igual a cero. Para un cubo de lado l la más baja es 212/l MHz.", // with the dimensions in metres and at most one of k, m, n zero. For a cube of side l the lowest is 212/l MHz.
  "tomiq": "Con una ranura en la cara, la caja se modela como la línea de transmisión de Robinson: la ranura como una línea coplanar corta, la caja como una guía de onda cortocircuitada al fondo. Esto da el apantallamiento en un punto interior en función de la frecuencia y reproduce la fig. 14.3(c) del libro. Cubre una ranura (una ventana de pantalla, una junta entre paneles) y un modo de guía de onda, por lo que se dibuja hasta 2,5 veces la resonancia más baja; una rejilla no se modela dentro de la caja, así que tome las resonancias como aviso de que el valor de la rejilla puede ser optimista cerca de ellas.", // With a slot in the face, the case is modelled as Robinson's transmission line: the slot as a short coplanar strip line, the box as a waveguide shorted at the back. This gives the shielding at a point inside against frequency, and reproduces the book's Fig. 14.3(c). It covers one slot (a display window, a seam between panels) and one waveguide mode, so it is drawn up to 2.5 times the lowest resonance; a grille is not modelled inside the box, so use the resonances as a warning that the grille figure can be optimistic near them.
  "1z119ji": "Con la misma área abierta, los agujeros más pequeños apantallan mejor: reducir el agujero a la mitad gana 6 dB para un agujero pero cuesta 6 dB por cuatro veces más agujeros en la zona, así que la ganancia viene de la profundidad. Haga la chapa al menos tan gruesa como anchos son los agujeros.", // For the same open area, smaller holes shield better: halving the hole size gains 6 dB for one hole but costs 6 dB for four times as many holes in the patch, so the gain comes from depth. Make the sheet at least as thick as the holes are wide.
  "iz9rtb": "Cuando una chapa perforada no alcanza el objetivo, un panel de panal sí: cambia profundidad por apantallamiento.", // When a perforated sheet cannot reach the target, a honeycomb panel can: it trades depth for shielding.
  "f148q7": "Una la rejilla a la caja en todo su contorno. Una rejilla sujeta en pocos puntos deja pasar por las juntas a su alrededor, que son ranuras del largo de la separación entre tornillos.", // Bond the grille to the case all round. A grille held at a few points leaks through the seams around it, which are slots of the screw spacing.
  "fswekp": "La malla de alambre solo funciona como chapa perforada si los hilos hacen contacto en cada cruce.", // Wire mesh works like perforated sheet only if the wires make contact at every crossing.
  "1boyjgz": "Mantenga los cables lejos de la rejilla y fíltrelos o conéctelos donde entran: un blindaje no detiene la corriente en modo común de un cable que lo atraviesa.", // Keep cables away from the vent, and filter or bond them where they enter: a shield does not stop common-mode current on a cable that passes through it.
  "1yxsdx0": "Son estimaciones para una onda plana con incidencia normal sobre un panel plano. Las rejillas reales cerca de cables, ranuras y juntas pueden ser peores; una medición lo decide.", // These are estimates for a plane wave at normal incidence on a flat panel. Real grilles near cables, slots and seams can do worse; a measurement settles it.
  "vspsg0": "Libro: 14.2.3.2 (malla y panal, fig. 14.14), 14.1.3.1 (caja con ranura, fig. 14.3), ec. 14.3–14.4 (resonancia de la caja). Modelo de la caja: M. P. Robinson et al., IEEE Trans. EMC 40(3), 1998. Pérdida de presión: I. E. Idelchik, Handbook of Hydraulic Resistance, diagrama 8-1.", // Book: 14.2.3.2 (mesh and honeycomb, Fig. 14.14), 14.1.3.1 (box with a slot, Fig. 14.3), eqs. 14.3–14.4 (enclosure resonance). Box model: M. P. Robinson et al., IEEE Trans. EMC 40(3), 1998. Pressure drop: I. E. Idelchik, Handbook of Hydraulic Resistance, diagram 8-1.
  "1alk8s6": "Apantallamiento [dB]", // Shielding [dB]
  "1qhum6r": "Un agujero", // One hole
  "arzhnx": "Resonancia más baja de la caja", // Lowest case resonance
  "1l82lv9": "Objetivo # dB", // Target # dB
  "1stz3z9": "Área abierta [%]", // Open area [%]
  "i5ravm": "Apantallamiento a # [dB]", // Shielding at # [dB]
  "p7c792": "Área abierta", // Open area
  "fy3zor": "Redondos, al tresbolillo", // Round, staggered
  "jknq1q": "Redondos, en línea", // Round, in line
  "16olggt": "Cuadrados, en línea", // Square, in line
  "b9195y": "Hexagonales", // Hexagonal
  "gqolzd": "Su rejilla", // Your grille
  "1fn0bdg": "Usar", // Use
  "1arurnb": "Patrones más abiertos que cumplen el objetivo", // Most open patterns that meet the target
  "1vuws7d": "Patrón", // Pattern
  "d0y2y3": "Agujero", // Hole
  "xe6ekx": "Paso", // Pitch
  "1ucdvcr": "Pérdida de presión", // Pressure drop
  "2nvmex": "Pulse el botón de una fila, o un punto del gráfico, para cargar ese patrón. Rv y Rg son agujeros redondos al tresbolillo o en línea, Qg agujeros cuadrados en línea (nombres DIN 24041: agujero-paso en mm).", // Click a row’s button, or a point on the chart, to load that pattern. Rv and Rg are round holes staggered or in line, Qg square holes in line (DIN 24041 names: hole-pitch in mm).
  "13770do": "# × #, # agujeros", // # × #, # holes
  "1nqy4yi": "λ/2 es mayor que la rejilla: cuenta cada agujero", // λ/2 is larger than the grille: every hole counts
  "1qbkx34": "puente #", // web #
  "1opx71s": "La rejilla a escala, un detalle y un corte a través de la chapa", // The grille to scale, a close-up and a cross-section through the sheet
  "47tynt": "Frente: la rejilla (discontinua) y la ranura; punto: el punto interior", // Front: the grille (dashed) and the slot; dot: the point inside
  "1svvjl4": "Frente: la rejilla (discontinua)", // Front: the grille (dashed)
  "11r5qoi": "Campo eléctrico, visto desde arriba", // Electric field, seen from above
  "lvhqcb": "Campo eléctrico, visto de frente", // Electric field, seen from the front
  "1vozlc7": "Campo eléctrico, visto de lado", // Electric field, seen from the side
  "w5vfgn": "Resonancia más baja #, modo (#, #, #)", // Lowest resonance #, mode (#, #, #)
  "1avq5ez": "La caja con su rejilla, y el campo eléctrico de su resonancia más baja", // The case with its vent, and the electric field of its lowest resonance
  "12o48zr": "Resonancias de la caja (ec. 14.3)", // Case resonances (eq. 14.3)
  "pksa7r": "Modo (k, m, n)", // Mode (k, m, n)
  "6havir": "por debajo de su frecuencia más alta", // below your highest frequency
  "12s6xdm": "k, m y n cuentan las semiondas a lo ancho, a lo alto y en profundidad.", // k, m and n count half-waves across the width, the height and the depth.
  "f28ahi": "área abierta", // open area
  "462yi9": "Apantallamiento de la rejilla", // Grille shielding
  "6hmg7w": "a #; margen respecto al objetivo # dB", // at #; margin to the target # dB
  "l4kov8": "# agujeros, # de ellos en una zona de λ/#", // # holes, # of them in a λ/# patch
  "1nz9bs6": "dimensión mayor #; el número de agujeros cuesta # dB", // longest dimension #; the number of holes costs # dB
  "15pa5mf": "Profundidad (guía de onda bajo el corte)", // Depth (waveguide below cut-off)
  "1ly3tgz": "t/d = #: una chapa fina aporta poco; corte #", // t/d = #: a thin sheet adds little; cut-off #
  "1fmacd": "velocidad frontal #; # % de la presión máxima del ventilador", // face velocity #; # % of the fan’s maximum pressure
  "19eukf3": "Patrón más abierto que cumple el objetivo", // Most open pattern that meets the target
  "4z0lsd": "modo (#, #, #); # de los primeros # por debajo de la frecuencia más alta", // mode (#, #, #); # of the first # below the highest frequency
  "1v6rkzs": "λ/# a #", // λ/# at #
  "vqelau": "t/d = #; corte #", // t/d = #; cut-off #
  "oei0d4": "Dentro de la caja, a través de la ranura", // Inside the case, through the slot
  "164cdf2": "a #, # de profundidad; mínimo # dB a #", // at #, # deep; lowest # dB at #
  "1nxio3v": "ninguno", // none found
  "v5ae0q": "el más fuerte encontrado", // strongest found
  "1buixrc": "Ningún patrón en esta chapa cumple el objetivo a esta frecuencia. Use una chapa más gruesa, agujeros más pequeños con un paso mayor o un panel de panal.", // No pattern in this sheet meets the target at this frequency. Use a thicker sheet, smaller holes on a wider pitch, or a honeycomb panel.
  "nsqqah": "El paso debe ser mayor que el agujero.", // The pitch must be larger than the hole.
  "yql6dl": "Agujeros demasiado pequeños para dibujarlos a esta escala", // Holes too small to draw at this scale
  "16nqwj2": "el modelo vale hasta #; mínimo # dB a #", // the model holds up to #; lowest # dB at #
  "iaeaa2": "Cadena de medida", // Measurement chain
  "12vj743": "Medida", // Measurement
  "1yaeo4r": "De la lectura del receptor a la intensidad de campo con el factor de antena, la pérdida del cable y el preamplificador; el margen respecto al límite, y si el ruido de fondo del sistema es lo bastante bajo para medirlo.", // From the receiver reading to the field strength with the antenna factor, cable loss and preamplifier; the margin to the limit, and whether the system noise floor is low enough to measure it.
  "bs39kh": "Una intensidad de campo es la lectura del receptor más el factor de antena y la pérdida del cable, menos la ganancia del preamplificador. La misma cadena fija el campo más bajo que puede medir: compruebe que está bien por debajo del límite antes de fiarse de un resultado conforme.", // A field-strength result is the receiver reading plus the antenna factor and cable loss, minus any preamplifier gain. The same chain sets the lowest field you can measure: check it is well below the limit before you trust a pass.
  "13cynp0": "Lectura del receptor", // Receiver reading
  "1dyfxmb": "Factor de antena", // Antenna factor
  "2h4cja": "Cadena", // Chain
  "1yvpmsl": "Pérdida del cable", // Cable loss
  "11px94q": "Ganancia del preamplificador (0 = ninguno)", // Preamplifier gain (0 = none)
  "1n7prr5": "Factor de ruido del preamplificador", // Preamplifier noise figure
  "meo6gw": "Factor de ruido del receptor o analizador", // Receiver or analyser noise figure
  "1hqwxpm": "Ancho de banda de resolución", // Resolution bandwidth
  "1lqf34h": "1 MHz (por encima de 1 GHz)", // 1 MHz (above 1 GHz)
  "zpyuze": "Libro fig. 6.7: analizador solo a 1 GHz, 10 m, clase B", // Book Fig. 6.7: analyser alone at 1 GHz, 10 m, Class B
  "q3uei5": "Igual, con un preamplificador de 25 dB (NF 5 dB)", // Same, with a 25 dB preamplifier (NF 5 dB)
  "azyvfe": "BiLog a 100 MHz, 3 m, receptor de medida", // BiLog at 100 MHz, 3 m, test receiver
  "14tdwoq": "Bocina a 3 GHz, 3 m, preamplificador, ancho de banda de 1 MHz", // Horn at 3 GHz, 3 m, preamplifier, 1 MHz bandwidth
  "ipqqgn": "De la lectura a la intensidad de campo", // From reading to field strength
  "iewdv5": "El factor de antena convierte el campo en la antena en la tensión en sus bornes (apén. D.2.1); cada antena calibrada viene con una tabla de él frente a la frecuencia. Se relaciona con la ganancia por G = 20 log f<sub>MHz</sub> − 29,79 − AF (dBi, 50 Ω).", // The antenna factor converts the field at the antenna into the voltage at its terminals (App. D.2.1); each calibrated antenna comes with a table of it against frequency. It is related to the gain by G = 20 log f<sub>MHz</sub> − 29.79 − AF (dBi, 50 Ω).
  "aj00rg": "Ruido de fondo del sistema", // System noise floor
  "17n5yi8": "El factor de ruido de la cadena sigue a Friis: la pérdida L<sub>c</sub> del cable se suma al factor de ruido de todo lo que va detrás, y un preamplificador con ganancia suficiente oculta el ruido del receptor tras su propio factor de ruido, más bajo. Referido a la antena, el ruido de fondo en intensidad de campo es N + AF. Un analizador solo (unos +13 dBµV en 120 kHz) con 25 dB/m y 3 dB de cable queda en 41 dBµV/m a 1 GHz, 4 dB por encima del límite de clase B a 10 m (fig. 6.7).", // The noise figure of the chain follows Friis: the cable's loss L<sub>c</sub> adds to the noise figure of everything after it, and a preamplifier with enough gain hides the noise of the receiver behind its own, lower noise figure. Referred to the antenna, the noise floor in field strength is N + AF. An analyser alone (about +13 dBµV in 120 kHz) with 25 dB/m and 3 dB of cable sits at 41 dBµV/m at 1 GHz, 4 dB above the Class B limit at 10 m (Fig. 6.7).
  "1pelr4s": "CISPR 16-1-1 pide que el ruido afecte a una medida conforme en menos de 1 dB, así que el ruido de fondo debe estar al menos 6 dB por debajo del nivel que mide, y por tanto por debajo del límite.", // CISPR 16-1-1 asks that the noise affect a compliant measurement by less than 1 dB, so the noise floor should be at least 6 dB below the level you measure, and therefore below the limit.
  "oap2ry": "Consejos prácticos", // Practical hints
  "1fv5b2v": "Para alcanzar el ruido de fondo necesario a 10 m: mida a 3 m (el límite sube unos 10 dB), añada un preamplificador (gana su ganancia menos su factor de ruido) o use un receptor de medida.", // To reach the floor needed at 10 m: measure at 3 m (the limit rises by about 10 dB), add a preamplifier (it gains its gain less its noise figure), or use a test receiver.
  "ubqg0t": "Ponga el preamplificador en el extremo de la antena de un cable largo: la pérdida del cable delante de él se suma directamente al factor de ruido.", // Put the preamplifier at the antenna end of a long cable: the cable loss in front of it adds directly to the noise figure.
  "fudogu": "Un preamplificador puede saturarse con señales fuertes de banda ancha; compruebe su punto de compresión o use un preselector.", // A preamplifier can overload on strong broadband signals; check its compression point, or use a preselector.
  "1nh77g1": "Use el factor de antena y la pérdida del cable en cada frecuencia, de sus tablas de calibración; ambos cambian con la frecuencia.", // Use the antenna factor and cable loss at each frequency, from their calibration tables; both change with frequency.
  "1e8jycy": "Los factores de ruido son los de un sistema de 50 Ω a temperatura ambiente. El detector (cuasipico, promedio) y su ponderación cambian poco el ruido de fondo para ruido continuo, pero importan para señales impulsivas.", // The noise figures are those of a 50 Ω system at room temperature. The detector (quasi-peak, average) and its weighting do not change the noise floor much for continuous noise, but they matter for impulsive signals.
  "9zdkng": "Libro: 6.1.3 (sensibilidad y ruido de fondo), 6.2 (antenas, fig. 6.5–6.7), apén. D.2.1–D.2.2 (factor de antena y ganancia). Límites como en el módulo de límites de emisión.", // Book: 6.1.3 (sensitivity and noise floor), 6.2 (antennas, Figs. 6.5–6.7), App. D.2.1–D.2.2 (antenna factor and gain). Limits as in the emission-limits module.
  "dvnnxg": "Campo en la antena", // Field at the antenna
  "1su5x8d": "Salida de la antena", // Antenna output
  "5u06tz": "Tras el cable", // After the cable
  "z5i05l": "Diagrama de niveles de la cadena de medida: señal, ruido de fondo y límite en cada etapa", // Level diagram of the measurement chain: signal, noise floor and limit at each stage
  "1h76xr1": "Barras: su señal; línea verde: el ruido de fondo de la cadena referido a cada punto; discontinua: el límite.", // Bars: your signal; green line: the noise floor of the chain referred to each point; dashed: the limit.
  "19txgvp": "CISPR # B a #", // CISPR # B at #
  "hm24jr": "Intensidad de campo [dBµV/m]", // Field strength [dBµV/m]
  "1qgj90c": "Ruido de fondo del sistema (este AF y pérdida)", // System noise floor (this AF and loss)
  "y6e9c6": "Nivel más bajo medible con # dB de error", // Lowest level measurable within # dB
  "7bxji8": "Margen respecto al límite", // Margin to the limit
  "8x9vp6": "límite # dBµV/m a # (QP)", // limit # dBµV/m at # (QP)
  "y3a41f": "# dB por debajo del límite; se necesitan al menos # dB (CISPR ###)", // # dB below the limit; at least # dB needed (CISPR ###)
  "16hy35i": "Factor de ruido de la cadena", // Noise figure of the chain
  "zvte1w": "el receptor solo: # dBµV en #", // the receiver alone: # dBµV in #
  "uh8x84": "Lectura en el límite", // Reading at the limit
  "7oge94": "lo que muestra el receptor para un campo justo en el límite", // what the receiver shows for a field exactly at the limit
  "1po4vjn": "Ganancia de la antena", // Antenna gain
  "qs1vjn": "a partir del factor de antena (apén. D.#)", // from the antenna factor (App. D.#)
  "r6twen": "# dBi", // # dBi
  "1hq63ug": "límite # dBµV/m a # (AV)", // limit # dBµV/m at # (AV)
  "y9wr2e": "Tras el preamplificador", // After the preamplifier
  "11b9wdn": "CISPR # a #", // CISPR # at #
  "1ndi6xj": "FCC B a #", // FCC B at #
  "ry58gg": "FCC A a #", // FCC A at #
  "mmts9p": "Acoplamiento y diafonía", // Coupling and crosstalk
  "8cdhnd": "Diafonía", // Crosstalk
  "spdrqf": "Acoplamiento capacitivo e inductivo entre dos conductores sobre un plano de masa, diafonía en el extremo cercano y lejano por un flanco rápido, y el ruido en una conexión de masa compartida.", // Capacitive and inductive coupling between two conductors over a ground plane, near-end and far-end crosstalk from a fast edge, and the noise across a shared ground connection.
  "1p9znf6": "Un flanco rápido en un hilo induce una tensión en su vecino, a través del campo eléctrico (C·dV/dt) y del magnético (M·dI/dt). Vea cuál domina, cómo se suman en el extremo cercano y se cancelan en el lejano, y qué aporta la separación.", // A fast edge on one wire induces a voltage on its neighbour, through the electric field (C·dV/dt) and the magnetic field (M·dI/dt). See which one dominates, how they add at the near end and cancel at the far end, and what spacing buys you.
  "111aap2": "Acoplamiento", // Coupling
  "1kwdhvu": "Diámetro del conductor (o ancho de pista)", // Conductor diameter (or track width)
  "a21os1": "Geometría", // Geometry
  "1k1s3h5": "Separación, de centro a centro", // Spacing, centre to centre
  "oc3d64": "Altura sobre el plano de masa", // Height over the ground plane
  "1vidx7n": "Longitud en paralelo", // Length run side by side
  "jaenzh": "Permitividad relativa del aislamiento", // Relative permittivity of the insulation
  "x3cx60": "Escalón de tensión de la fuente", // Source voltage step
  "e9ajfv": "Circuito fuente", // Source circuit
  "118j6qe": "Tiempo de subida del flanco", // Rise time of the edge
  "b4c0oo": "Impedancia de la fuente", // Source impedance
  "hsujcl": "Impedancia de carga", // Load impedance
  "2w108c": "Víctima: impedancia en el extremo cercano", // Victim: impedance at the near end
  "p52xu6": "Circuito víctima", // Victim circuit
  "1b0wqb1": "Víctima: impedancia en el extremo lejano", // Victim: impedance at the far end
  "1179m11": "Pista de masa compartida: longitud (0 = masas separadas)", // Shared ground track: length (0 = separate grounds)
  "9yfizg": "Impedancia común", // Common impedance
  "w2ik0q": "Pista de masa compartida: ancho", // Shared ground track: width
  "1gd0y1g": "Libro: dos hilos aislados a 0,1 in (unos 50 pF/m)", // Book: two insulated wires 0.1 in apart (about 50 pF/m)
  "grcbwg": "Pistas de PCB: 0,2 mm de ancho, a 0,4 mm, 0,2 mm sobre el plano", // PCB tracks: 0.2 mm wide, 0.4 mm apart, 0.2 mm over the plane
  "1t6ah7a": "Cable plano: señal junto a una línea de reloj de 5 V", // Ribbon cable: signal next to a 5 V clock line
  "1jryxni": "Víctima de baja impedancia: domina el acoplamiento inductivo", // Low-impedance victim: inductive coupling dominates
  "xpfk6d": "Entrada de sensor de alta impedancia junto a un nodo de conmutación", // High-impedance sensor input next to a switching node
  "rj20pw": "Dos formas en que un conductor se acopla a su vecino", // Two ways a conductor couples to its neighbour
  "1eft5dm": "Una corriente variable en la fuente crea un campo magnético; induce una tensión en serie con la víctima (ec. 10.2). Una tensión variable crea un campo eléctrico; inyecta una corriente en la impedancia a masa de la víctima (ec. 10.3). Una impedancia común, como una pista de masa compartida, añade un tercer camino (ec. 10.1).", // A changing current in the source sets up a magnetic field; it induces a voltage in series with the victim (eq. 10.2). A changing voltage sets up an electric field; it injects a current into the victim's impedance to ground (eq. 10.3). A common impedance, such as a shared ground track, adds a third path (eq. 10.1).
  "bhufqi": "Extremo cercano y lejano", // Near and far end
  "119ollk": "En una longitud corta (mucho menor que una longitud de onda) las dos partes se suman por superposición. La corriente capacitiva se reparte entre ambos extremos con el mismo signo; la tensión inducida magnéticamente está en serie con la víctima, así que aparece con signos opuestos en los dos extremos:", // Over a short length (much less than a wavelength) the two parts add by superposition. The capacitive current divides between both ends with the same sign; the magnetically induced voltage is in series with the victim, so it appears with opposite signs at the two ends:
  "x4jhrs": "El acoplamiento capacitivo crece con la impedancia de la víctima, el inductivo no: los circuitos de alta impedancia captan campos eléctricos, los de baja, magnéticos. Variar la impedancia de la víctima mientras observa el ruido le dice cuál tiene.", // Capacitive coupling grows with the victim's impedance, inductive coupling does not: high-impedance circuits pick up electric fields, low-impedance circuits magnetic ones. Varying the victim's impedance while watching the noise tells you which one you have.
  "1yq09kb": "Acoplamiento por longitud", // Coupling per length
  "1vdpl95": "La capacidad es la de dos hilos en el espacio libre, escalada por la permitividad del aislamiento; la inductancia mutua es la de dos conductores sobre un plano de masa que lleva la corriente de retorno (apén. D.5). El gráfico reproduce la fig. 10.4: ambas caen con fuerza al crecer la separación, la inductancia más rápido cuando los conductores están cerca del plano.", // The capacitance is that of two wires in free space, scaled by the permittivity of the insulation; the mutual inductance is that of two conductors over a ground plane that carries the return current (App. D.5). The chart reproduces Fig. 10.4: both fall steeply as the spacing grows, the inductance faster when the conductors are close to the plane.
  "19y3q4r": "La separación funciona mejor cuando es grande frente a la altura sobre el plano: doblar D de h a 2h reduce M en más de la mitad.", // Spacing works best when it is large compared with the height over the plane: doubling D from h to 2h cuts M by more than half.
  "mfmska": "Acerque cada retorno a su señal: un plano de masa bajo el cable o las pistas reduce M para todos a la vez.", // Bring every return close to its signal: a ground plane under the cable or tracks lowers M for all of them at once.
  "1m9ljvv": "Ralentice los flancos donde pueda. Ambos tipos de acoplamiento escalan con dV/dt o dI/dt.", // Slow the edges where you can. Both kinds of coupling scale with dV/dt or dI/dt.
  "mon3or": "Una víctima de baja impedancia (terminada, con buffer) está a salvo del acoplamiento capacitivo; una de alta impedancia (entradas de sensores, líneas de reset y enable) necesita apantallamiento o un filtro en la entrada.", // A low-impedance victim (terminated, buffered) is safe from capacitive coupling; a high-impedance one (sensor inputs, reset and enable lines) needs screening or a filter at the input.
  "yjm6pz": "Mantenga separados los retornos de masa de los circuitos ruidosos y sensibles, unidos en un punto: una pista compartida de unos cm tiene decenas de nH.", // Keep separate ground returns for noisy and quiet circuits, joined at one point: a shared track of a few cm has tens of nH.
  "rniomm": "Este es el modelo de baja frecuencia del libro: válido mientras la longitud acoplada esté muy por debajo de una décima de longitud de onda en el cable (la banda sombreada del gráfico de frecuencia). Por encima, las líneas resuenan y el acoplamiento alcanza un máximo con picos y nulos (fig. 10.6); use ahí un simulador de líneas de transmisión. El gráfico temporal supone un flanco lineal: la tensión acoplada es un pulso mientras dura el flanco.", // This is the book's low-frequency model: valid while the coupled length is well below a tenth of a wavelength in the cable (the shaded band in the frequency chart). Above that the lines resonate and the coupling reaches a maximum with peaks and nulls (Fig. 10.6); use a transmission-line solver there. The time chart assumes a linear edge: the coupled voltage is a pulse for the duration of the edge.
  "37h33i": "Libro: 10.1.1 (acoplamiento conducido, magnético y eléctrico, ec. 10.1–10.3), 10.1.1.5 (separación, fig. 10.4), 10.1.2.1 (acoplamiento distribuido, ec. 10.4–10.8), apén. D.5.1–D.5.2 (capacidad e inductancia).", // Book: 10.1.1 (conducted, magnetic and electric coupling, eqs. 10.1–10.3), 10.1.1.5 (spacing, Fig. 10.4), 10.1.2.1 (distributed coupling, eqs. 10.4–10.8), App. D.5.1–D.5.2 (capacitance and inductance).
  "11a2jeb": "Sección de los conductores fuente y víctima sobre el plano de masa", // Cross-section of the source and victim conductors over the ground plane
  "19bof44": "Plano de masa (camino de retorno)", // Ground plane (return path)
  "5mm7rp": "Víctima", // Victim
  "x111g2": "La sección de los dos conductores (no a escala cuando las proporciones son extremas)", // The cross-section of the two conductors (not to scale when the ratios are extreme)
  "a1dhes": "Flanco de la fuente (a escala; # en la línea)", // Source edge (scaled; # on the line)
  "1yj16i5": "Diafonía en el extremo cercano", // Near-end crosstalk
  "11j9xac": "Diafonía en el extremo lejano", // Far-end crosstalk
  "5yhb4o": "Diafonía respecto a la línea fuente [dB]", // Crosstalk relative to the source line [dB]
  "1hl912a": "Extremo cercano", // Near end
  "188ea3b": "Extremo lejano", // Far end
  "1sioh65": "Parte capacitiva", // Capacitive part
  "lhd57h": "Parte inductiva (extremo cercano)", // Inductive part (near end)
  "4pwyg1": "Separación D [m]", // Spacing D [m]
  "3gmnyx": "Por cm: C [pF] · M [nH]", // Per cm: C [pF] · M [nH]
  "1xvsd9s": "Capacidad mutua [pF/cm]", // Mutual capacitance [pF/cm]
  "9dz0ek": "Inductancia mutua [nH/cm]", // Mutual inductance [nH/cm]
  "uao2vo": "# % del flanco, durante #; capacitiva # + inductiva #", // # % of the edge, for #; capacitive # + inductive #
  "1x7hue1": "# % del flanco; la parte inductiva resta aquí", // # % of the edge; the inductive part subtracts here
  "wfld64": "Capacidad de acoplamiento", // Coupling capacitance
  "1a2qabu": "# pF/m; I = C·dV/dt = #", // # pF/m; I = C·dV/dt = #
  "vk0a47": "Inductancia mutua", // Mutual inductance
  "1rvwwet": "# nH/cm; V = M·dI/dt = #", // # nH/cm; V = M·dI/dt = #
  "ed00xo": "Acoplamiento dominante", // Dominant coupling
  "1jc36wd": "baje la impedancia de la víctima, apantállela o aumente la separación", // lower the victim impedance, screen it, or increase the spacing
  "1g93juw": "capacitivo", // capacitive
  "ox029d": "Conexión de masa compartida", // Shared ground connection
  "15qvjqr": "L = # nH, V = L·dI/dt con # en #", // L = # nH, V = L·dI/dt with # in #
  "1h2kcqb": "El modelo de baja frecuencia vale hasta", // Low-frequency model holds up to
  "ojf2u5": "la longitud acoplada es allí λ/#; el flanco llega a unos #", // the coupled length is λ/# there; edge content reaches about #
  "y3lzlk": "acerque los caminos de retorno (un plano de masa) o aumente la separación", // bring the return paths closer (a ground plane), or increase the spacing
  "bmznl8": "inductivo", // inductive
  "nn1yn4": "Ferritas y bobinas de modo común", // Ferrites and common-mode chokes
  "1b6f5ld": "Ferritas", // Ferrites
  "18622z1": "Atenuación de una ferrita de clip o una bobina de modo común como divisor de impedancia entre las impedancias de fuente y carga del cable, frente a la frecuencia.", // Attenuation of a clip-on ferrite or a common-mode choke as an impedance divider between the source and load impedances of the cable, against frequency.
  "xnoig8": "Una ferrita solo funciona contra algo: añade unos cientos de ohmios en serie, así que atenúa bien en un circuito de baja impedancia y apenas en uno de alta.", // A ferrite only works against something: it adds a few hundred ohms in series, so it attenuates well in a low-impedance circuit and hardly at all in a high-impedance one.
  "bvqo3k": "Componente", // Component
  "1ygzi5f": "Manguito o perla de ferrita", // Ferrite sleeve or bead
  "19vbxzw": "Bobina de modo común", // Common-mode choke
  "bfkwcj": "Ferrita: impedancia en su pico (hoja de datos, una vuelta)", // Ferrite: impedance at its peak (datasheet, one turn)
  "m0v68f": "Ferrita: vueltas por el núcleo", // Ferrite: turns through the core
  "8cyug0": "Bobina: inductancia de modo común", // Choke: common-mode inductance
  "tdwlqa": "Bobina: Q en su autorresonancia", // Choke: Q at its self-resonance
  "9eqali": "Frecuencia del pico (autorresonancia)", // Frequency of the peak (self-resonance)
  "181amv": "Impedancia de la fuente (modo común)", // Source impedance (common mode)
  "hj7a76": "Impedancia de carga (modo común)", // Load impedance (common mode)
  "1mia31c": "Libro ec. 13.2: 100 Ω entre 10 Ω", // Book eq. 13.2: 100 Ω between 10 Ω
  "1o8e6b7": "Libro ec. 13.3: 100 Ω en un cable de 150 Ω", // Book eq. 13.3: 100 Ω on a 150 Ω cable
  "1fflrh1": "Ferrita de clip, dos vueltas, en un cable", // Clip-on ferrite, two turns, on a cable
  "1c8r151": "Ferrita junto a un condensador de filtro (baja impedancia de fuente)", // Ferrite next to a filter capacitor (low source impedance)
  "elpc5z": "Bobina de modo común de red 2 × 4,7 mH", // Mains common-mode choke 2 × 4.7 mH
  "dr9ncn": "Un divisor de impedancia", // An impedance divider
  "203l4a": "Para la corriente de modo común en un cable, una ferrita es una impedancia en serie entre la impedancia de fuente Z<sub>S</sub> y la de carga Z<sub>L</sub>. Su efecto es la relación de la corriente con y sin ella:", // For common-mode current on a cable, a ferrite is an impedance in series between the source impedance Z<sub>S</sub> and the load impedance Z<sub>L</sub>. What it does is the ratio of the current with and without it:
  "108oyc2": "100 Ω entre dos impedancias de 10 Ω da 15,6 dB; entre dos de 150 Ω solo 2,5 dB. Para un cable cuyo extremo lejano no conoce, 150 Ω es el promedio habitual de su impedancia de modo común; a un cuarto de longitud de onda de un extremo abierto puede bajar a unos pocos ohmios, y ahí la ferrita funciona mucho mejor.", // 100 Ω between two 10 Ω impedances gives 15.6 dB; between two 150 Ω impedances only 2.5 dB. For a cable whose far end you do not know, 150 Ω is the usual average for its common-mode impedance; a quarter wavelength from an open end it can drop to a few ohms, and the ferrite works much better there.
  "dskc2b": "El componente", // The component
  "1xcvc8h": "Ambos se modelan como R, L y C en paralelo. Un manguito de ferrita tiene muchas pérdidas (Q = 0,5): su impedancia sube con la frecuencia, es resistiva en su pico ancho y baja lentamente por encima. N vueltas multiplican su impedancia por N² y bajan el pico en un factor de unas N, porque la capacidad del devanado se mantiene. Una bobina de modo común tiene una inductancia mucho mayor, una autorresonancia más aguda y por encima es un condensador: funciona a baja frecuencia y deja de funcionar por encima de su resonancia.", // Both are modelled as a parallel R, L and C. A ferrite sleeve is lossy (Q = 0.5): its impedance rises with frequency, is resistive at its broad peak, and falls slowly above it. N turns multiply its impedance by N² and move the peak down by about N, because the winding capacitance stays. A common-mode choke has a much larger inductance, a sharper self-resonance and above it is a capacitor: it works at low frequency and stops working above its resonance.
  "19kfyhy": "Ponga la ferrita donde la impedancia es baja: junto a un condensador de filtro a masa, o junto a la unión de la pantalla con la caja.", // Put the ferrite where the impedance is low: right next to a filter capacitor to ground, or next to the screen's bond to the case.
  "1lowmz7": "Espere 6–10 dB de una ferrita de clip en un cable abierto, hasta 20 dB en las frecuencias en que el cable es de baja impedancia.", // Expect 6–10 dB from a clip-on ferrite on an open cable, up to 20 dB at the frequencies where the cable is a low impedance.
  "9m7ouv": "Elija el material por la banda de frecuencia: el pico de impedancia debe caer en su frecuencia problemática.", // Choose the material by the frequency band: the impedance peak should sit on your problem frequency.
  "ye0k4p": "Las corrientes grandes de continua o de baja frecuencia saturan el núcleo; una bobina de modo común lo evita para la corriente útil, porque el flujo de ida y el de retorno se cancelan.", // Large DC or low-frequency currents saturate the core; a common-mode choke avoids this for the wanted current, because its go and return flux cancel.
  "1x4sv7b": "Por encima de su autorresonancia una bobina es un condensador: añada una ferrita o una segunda bobina más pequeña para la banda de VHF.", // Above its self-resonance a choke is a capacitor: add a ferrite or a second, smaller choke for the VHF range.
  "vw0t60": "Las curvas reales de ferrita vienen de la permeabilidad compleja del material; el RLC en paralelo es una aproximación que ajusta el pico y la pendiente general. Use la curva de la hoja de datos donde importe. Las impedancias de fuente y carga aquí son resistivas; la impedancia de modo común de un cable real varía con la frecuencia y la longitud.", // Real ferrite curves are set by the material's complex permeability; the parallel RLC is an approximation that matches the peak and the general slope. Use the datasheet curve where it matters. The source and load impedances here are resistive; a real cable's common-mode impedance varies with frequency and length.
  "13jun26": "Libro: 13.1.3.2 (ferritas, fig. 13.20, ec. 13.2–13.3, fig. 13.21), 13.2.3 (filtro de red, bobina de modo común).", // Book: 13.1.3.2 (ferrites, Fig. 13.20, eqs. 13.2–13.3, Fig. 13.21), 13.2.3 (mains filter, common-mode choke).
  "2tas5x": "Circuito equivalente: la fuente de modo común con su impedancia, la ferrita en serie y la impedancia de carga", // Equivalent circuit: the common-mode source with its impedance, the ferrite in series, and the load impedance
  "18hcdvc": "Ferrita", // Ferrite
  "1pttncg": "Impedancia [Ω]", // Impedance [Ω]
  "1hsa9k9": "R (pérdidas)", // R (loss)
  "1icffs4": "|X| (reactancia)", // |X| (reactance)
  "1y128h4": "Su circuito: # y #", // Your circuit: # and #
  "1g4pjr1": "# a ambos lados", // # both sides
  "1qy75ab": "# a ambos lados (cable abierto)", // # both sides (open cable)
  "12n8srb": "Atenuación", // Attenuation
  "6se3yq": "a #, entre # y #", // at #, between # and #
  "1v12f4": "Impedancia del componente", // Impedance of the component
  "gwwqzf": "R #, X # a #", // R #, X # at #
  "4yvjju": "Impedancia de pico", // Peak impedance
  "129yvqb": "a #; # vueltas: × #", // at #; # turns: × #
  "coefgj": "En un circuito de #", // In a # circuit
  "1hwvkl7": "junto a un condensador de filtro o una unión de pantalla", // next to a filter capacitor or a screen bond
  "wsofzs": "En un cable abierto (#)", // On an open cable (#)
  "oqir1i": "la impedancia media habitual de modo común", // the usual average common-mode impedance
  "1y80ae4": "a #; por encima un condensador de # pF", // at #; a capacitor of # pF above it
  "1gii5um": "a #; por encima un condensador de # fF", // at #; a capacitor of # fF above it
  "vhbyx5": "Puerto de red: fuga y flicker", // Mains port: leakage and flicker
  "11mijt8": "Puerto de red", // Mains port
  "23fik": "Corriente de fuga a tierra de los condensadores Y de un filtro de red frente a los límites de seguridad, y el mayor condensador Y permitido; el cambio de tensión de una corriente de arranque frente a los límites de flicker de EN 61000-3-3.", // Earth leakage current of the Y capacitors in a mains filter against the safety limits and the largest Y capacitor allowed; the voltage change of an inrush current against the flicker limits of EN 61000-3-3.
  "1qjiufp": "Dos límites en la entrada de red fáciles de comprobar pronto: los condensadores Y que necesita un filtro derivan corriente al conductor de protección, y una gran corriente de arranque hunde la tensión de red lo bastante para suspender el ensayo de flicker.", // Two limits at the mains inlet that are easy to check early: the Y capacitors that a filter needs leak current into the protective earth, and a large inrush current dips the supply voltage enough to fail the flicker test.
  "13oz29t": "Red", // Mains
  "11xa6g0": "Tensión de red más alta", // Highest supply voltage
  "yyggip": "Fuga a tierra", // Earth leakage
  "tshywr": "Frecuencia de red", // Mains frequency
  "1t96u47": "Condensador Y, fase a tierra", // Y capacitor, line to earth
  "x69xxq": "Condensadores que fugan juntos", // Capacitors that leak together
  "2szhxr": "Uno (normal: el neutro está cerca de tierra)", // One (normal: the neutral is near earth)
  "1loekme": "Ambos en paralelo (fallo: neutro abierto)", // Both in parallel (fault: neutral open)
  "1914rlc": "Otra fuga (supresores, capacidad parásita)", // Other leakage (suppressors, stray capacitance)
  "1bb23n5": "Clase II (EN 60335-1): 0,25 mA", // Class II (EN 60335-1): 0.25 mA
  "1er2hyb": "EN 61010-1, condición normal: 0,5 mA", // EN 61010-1, normal condition: 0.5 mA
  "qg7x9q": "Clase I portátil (EN 60335-1): 0,75 mA", // Class I portable (EN 60335-1): 0.75 mA
  "m8fpae": "Clase I fija: 3,5 mA", // Class I stationary: 3.5 mA
  "1595n5r": "Médico, típico: 0,1 mA", // Medical, typical: 0.1 mA
  "1oy2zwu": "Alimentación", // Supply
  "1g43yo1": "Corriente de arranque y flicker", // Inrush and flicker
  "9zzcap": "Monofásica: 0,4 + j0,25 Ω", // Single phase: 0.4 + j0.25 Ω
  "1tfyjeu": "Trifásica: 0,24 + j0,15 Ω por fase", // Three phase: 0.24 + j0.15 Ω per phase
  "p86hu": "Tensión nominal (fase a neutro)", // Nominal voltage (line to neutral)
  "ap6tg1": "Corriente de arranque, primer semiperiodo (eficaz)", // Inrush current, first half-period (rms)
  "kla4o9": "Corriente estable tras el arranque (eficaz)", // Steady current after the inrush (rms)
  "1e6behl": "Constante de tiempo de caída del arranque", // Decay time constant of the inrush
  "18y82r7": "Factor de potencia de la corriente de arranque", // Power factor of the inrush current
  "1l5hjxb": "Límite de dmax", // Limit for dmax
  "124lf24": "General: dmax 4 %", // General: dmax 4 %
  "meivom": "Conmutado a mano o menos de dos veces al día: 6 %", // Switched manually or less than twice a day: 6 %
  "1sx4ewl": "Atendido durante el uso: 7 %", // Attended while in use: 7 %
  "js1gf3": "Libro: límite 0,75 mA, 250 V, 50 Hz", // Book: 0.75 mA limit, 250 V, 50 Hz
  "b6tlf9": "Libro ec. 8.1: 23 A de arranque en una fase", // Book eq. 8.1: 23 A inrush on a single phase
  "wfdjsi": "Fuente conmutada con NTC: 40 A de pico, caída rápida", // Switch-mode supply with an NTC: 40 A peak, fast decay
  "4ilpfp": "Arranque de motor: 30 A, caída lenta, cos φ 0,5", // Motor start: 30 A, slow decay, cos φ 0.5
  "1o68o6e": "Médico: dos condensadores Y de 1 nF, neutro abierto", // Medical: two 1 nF Y capacitors, neutral open
  "1sri14b": "Fuga a tierra de los condensadores Y", // Earth leakage of the Y capacitors
  "9t8cod": "Los condensadores de modo común C<sub>Y</sub> de un filtro de red unen las líneas de alimentación al conductor de protección, así que por él circula continuamente corriente a la frecuencia de red. Con la tensión máxima y la tolerancia del 20 % del condensador:", // The common-mode capacitors C<sub>Y</sub> of a mains filter connect the supply lines to the protective earth, so mains-frequency current flows in the earth conductor continuously. With the maximum supply voltage and the 20 % capacitor tolerance:
  "1fvd7f0": "En uso normal solo el condensador de la fase ve la tensión completa; con el neutro abierto, ambos fugan en paralelo. Cualquier otro camino a tierra, como los supresores, se suma al total. Los límites dependen de la norma de seguridad, la clase de protección y el uso del aparato; la lista tiene los valores del libro, así que compruebe la edición de la norma que le aplica.", // In normal use only the capacitor on the line conductor sees the full voltage; with the neutral open, both leak in parallel. Any other path to earth, such as transient suppressors, adds to the total. The limits depend on the safety standard, the protection class and the use of the apparatus; the list holds the book's values, so check the edition of the standard that applies to you.
  "1qlux8a": "Cambio de tensión por la corriente de arranque", // Voltage change from inrush
  "ftir4n": "EN 61000-3-3 mide el cambio relativo d(t) de la tensión eficaz, semiperiodo a semiperiodo, en una impedancia de referencia (0,4 + j0,25 Ω en monofásica, fig. 8.3). Límites: cambio estable d<sub>c</sub> ≤ 3,3 %, cambio máximo d<sub>max</sub> ≤ 4 % (6 % o 7 % en algunos casos), y d(t) por encima de 3,3 % no más de 500 ms.", // EN 61000-3-3 measures the relative change d(t) of the rms voltage, half-period by half-period, across a reference impedance (0.4 + j0.25 Ω for a single phase, Fig. 8.3). Limits: steady change d<sub>c</sub> ≤ 3.3 %, maximum change d<sub>max</sub> ≤ 4 % (6 % or 7 % in some cases), and d(t) above 3.3 % for no more than 500 ms.
  "1c2s2fd": "La corriente de arranque se modela como una caída exponencial desde su valor del primer semiperiodo hasta la corriente estable. La comprobación aproximada del libro (ec. 8.1) ignora la reactancia: si su arranque está muy por debajo de 23 A, no necesita preocuparse por d<sub>max</sub>.", // The inrush is modelled as decaying exponentially from its first half-period value to the steady current. The book's rough check (eq. 8.1) ignores the reactance: if your inrush is nowhere near 23 A you need not worry about d<sub>max</sub>.
  "1ddpscp": "La mayor parte de la atenuación de modo común debe venir de la bobina, no de C<sub>Y</sub>: el límite de fuga limita C<sub>Y</sub> a unos pocos nF, que dan solo 15–20 dB.", // Most of the common-mode attenuation should come from the choke, not from C<sub>Y</sub>: the leakage limit caps C<sub>Y</sub> at a few nF, which gives only 15–20 dB.
  "xrm3nr": "Los equipos médicos y de clase II tienen los límites más estrictos; ahí una segunda etapa de bobina suele salir más barata que más C<sub>Y</sub>.", // Medical and Class II equipment have the tightest limits; there a second choke stage is often cheaper than more C<sub>Y</sub>.
  "1njsas9": "Un termistor NTC, una resistencia puenteada por un relé o un arranque suave activo mantienen el arranque por debajo del límite de flicker.", // An NTC thermistor, a resistor shorted by a relay, or an active soft start keeps the inrush below the flicker limit.
  "1qkucdb": "dmax lo fija el primer semiperiodo: una caída rápida no ayuda, solo un pico más bajo.", // dmax is set by the first half-period: a fast decay does not help it, only a lower peak does.
  "19wmkep": "Esto comprueba d<sub>c</sub>, d<sub>max</sub> y el tiempo por encima de 3,3 %. El flicker de corta duración P<sub>st</sub> de cambios repetidos necesita un flickermetro (IEC 61000-4-15) y no se calcula aquí. Los límites de fuga son valores típicos; la corriente de contacto se mide con la red de IEC 60990, no como una simple corriente de condensador.", // This checks d<sub>c</sub>, d<sub>max</sub> and the time above 3.3 %. The short-term flicker P<sub>st</sub> of repeated changes needs a flickermeter (IEC 61000-4-15) and is not calculated here. Leakage limits are typical values; touch current is measured with the network of IEC 60990, not as a plain capacitor current.
  "w3soay": "Libro: 13.2.3.3 (seguridad, ec. 13.4, tabla 13.1), 8.1.4 (flicker, fig. 8.3, ec. 8.1). Normas: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.", // Book: 13.2.3.3 (safety considerations, eq. 13.4, Table 13.1), 8.1.4 (flicker, Fig. 8.3, eq. 8.1). Standards: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.
  "ser81o": "Fuga a #, #", // Leakage at #, #
  "1e1nhxp": "límite #", // limit #
  "vyf66h": "Condensador Y, cada uno [F]", // Y capacitor, each [F]
  "52en3f": "Corriente de fuga a tierra [A]", // Earth leakage current [A]
  "3qm3x6": "límite dmax # %", // dmax limit # %
  "9g9fkn": "Cambio relativo de tensión d(t) [%]", // Relative voltage change d(t) [%]
  "rv76r8": "d(t), por semiperiodo", // d(t), per half-period
  "azp30": "Corriente de fuga a tierra", // Earth leakage current
  "72szub": "límite #; lo cumple", // limit #; meets it
  "9rhf44": "Mayor condensador Y permitido", // Largest Y capacitor allowed
  "1gnw3om": "valor normalizado inferior más próximo: # nF", // nearest standard value below: # nF
  "1yc9udl": "Cambio máximo de tensión dmax", // Maximum voltage change dmax
  "r440uo": "límite # %; el mayor arranque que lo cumple es #", // limit # %; the largest inrush that meets it is #
  "14ttqd6": "Cambio estable dc", // Steady change dc
  "11c5yly": "límite # %", // limit # %
  "143t7az": "Tiempo por encima de # %", // Time above # %
  "1s9d2ep": "Impedancia efectiva de la red", // Effective supply impedance
  "6rtear": "R cos φ + X sin φ con factor de potencia #", // R cos φ + X sin φ at power factor #
  "1s8kjfc": "límite #; demasiado alta", // limit #; too high
  "8ab0wg": "valor normalizado inferior más próximo: # pF", // nearest standard value below: # pF
  "c130n9": "Coaxial: diámetro interior de la pantalla", // Coax: inner diameter of the screen
  "1vkh3fh": "Esfera: radio (aproximadamente un disipador o un mando)", // Sphere: radius (a heat sink or a knob, roughly)
  "1dh00u6": "Libro: 11.2.1 (impedancia de pista, ec. 11.2), 11.2.2 (plano de masa, ec. 11.3, 11.4), apén. D.5.1 (capacidad), D.5.2 (inductancia), D.5.3 (retardo e impedancia). Autoinductancia de la pista: F. W. Grover, Inductance Calculations.", // Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.1 (capacitance), D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.
  "r1ojlo": "Capacidad (apén. D.#)", // Capacitance (App. D.#)
  "6fskui": "Dos hilos, d y D de separación", // Two wires, d and D apart
  "yjulvq": "Pista sobre el plano (placas, sin efecto de borde)", // Track over the plane (plates, no fringing)
  "1akuom": "Coaxial, interior d, pantalla", // Coax, inner d, screen
  "7bwqrs": "Esfera, sola en el espacio", // Sphere, alone in space
  "1hnpg3": "En la longitud del conductor, con εr = #. ε₀ = # pF/cm; una esfera de radio r cm tiene unos #·r pF.", // Over the conductor length, with εr = #. ε₀ = # pF/cm; a sphere of radius r cm has about #·r pF.
  "1p1jfdc": "ESD, ráfagas y onda de choque", // ESD, burst and surge
  "g5yaqy": "Transitorios", // Transients
  "xt2f49": "Los pulsos de ensayo de ESD, ráfagas de transitorios rápidos y onda de choque de IEC 61000-4-2, -4-4 y -4-5: corriente de pico, tiempo de subida, di/dt, energía y espectro, y la tensión que inducen en un bucle junto a su camino de corriente.", // The ESD, fast-transient burst and surge test pulses of IEC 61000-4-2, -4-4 and -4-5: peak current, rise time, di/dt, energy and spectrum, and the voltage they induce in a loop next to their current path.
  "k6m0tr": "Un ensayo de inmunidad inyecta una corriente rápida y grande en algún punto de su producto. Su velocidad de cambio, no su tamaño, decide cuánta tensión aparece en los bucles del circuito junto a su camino.", // An immunity test injects a fast, large current somewhere in or on your product. Its rate of change, not its size, decides how much voltage appears in the circuit loops next to its path.
  "rb3lpz": "Inmunidad", // Immunity
  "zzjq3s": "Pulso de ensayo", // Test pulse
  "sdftxm": "ESD (IEC 61000-4-2)", // ESD (IEC 61000-4-2)
  "nxku1": "Ráfagas, EFT (IEC 61000-4-4)", // Burst, EFT (IEC 61000-4-4)
  "7halbj": "Onda de choque (IEC 61000-4-5)", // Surge (IEC 61000-4-5)
  "132ufwv": "Nivel de ensayo (tensión de carga o en vacío)", // Test level (charge or open-circuit voltage)
  "1wshdw4": "Onda de choque: acoplamiento", // Surge: coupling
  "4uvhxp": "Línea a línea: 2 Ω", // Line to line: 2 Ω
  "6epkj2": "Línea a tierra: 12 Ω", // Line to earth: 12 Ω
  "or4n21": "Líneas de señal: 42 Ω", // Signal lines: 42 Ω
  "bru1yz": "Distancia del camino de corriente al bucle", // Distance from the current path to the loop
  "1psiocl": "Bucle víctima", // Victim loop
  "17n1oaj": "Ancho del bucle (alejándose del camino de corriente)", // Loop width (away from the current path)
  "1exv8hq": "Longitud del bucle (a lo largo del camino de corriente)", // Loop length (along the current path)
  "1em0fwx": "ESD por contacto, 4 kV (nivel 2), a 5 cm de un bucle de 2 × 5 cm", // ESD contact, 4 kV (level 2), 5 cm from a 2 × 5 cm loop
  "bbtesd": "ESD por contacto, 8 kV (nivel 4), a 1 cm de un bucle de pista", // ESD contact, 8 kV (level 4), 1 cm from a PCB trace loop
  "117ahqe": "Ráfagas en un puerto de alimentación, 2 kV (nivel 3)", // Burst on a power port, 2 kV (level 3)
  "1iz70r0": "Onda de choque línea a tierra, 2 kV a través de 12 Ω", // Surge line to earth, 2 kV through 12 Ω
  "emwxic": "Onda de choque línea a línea, 1 kV a través de 2 Ω", // Surge line to line, 1 kV through 2 Ω
  "18ymhyt": "Los pulsos normalizados", // The standard pulses
  "yqt6tz": "<b>ESD</b> (IEC 61000-4-2): un condensador de 150 pF cargado a la tensión de ensayo se descarga a través de 330 Ω en el producto. La corriente de descarga por contacto en el blanco de 2 Ω la define la fórmula de la norma: 3,75 A por kV en el pico, subiendo en 0,8 ns, 2 A por kV a 30 ns y 1 A por kV a 60 ns.", // <b>ESD</b> (IEC 61000-4-2): a 150 pF capacitor charged to the test voltage discharges through 330 Ω into the product. The contact-discharge current into the 2 Ω target is defined by the standard's formula: 3.75 A per kV at the peak, rising in 0.8 ns, 2 A per kV at 30 ns and 1 A per kV at 60 ns.
  "xg2ar6": "con τ₁ = 1,1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16,6 A, I₂ = 9,3 A, n = 1,8.", // with τ₁ = 1.1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16.6 A, I₂ = 9.3 A, n = 1.8.
  "oa46u8": "<b>Ráfagas</b> (IEC 61000-4-4): pulsos de 5 ns de subida y 50 ns de duración de un generador de 50 Ω, en ráfagas de 15 ms (75 pulsos a 5 kHz) cada 300 ms. En una carga de 50 Ω el pico es la mitad de la tensión de ensayo en vacío.", // <b>Burst</b> (IEC 61000-4-4): pulses of 5 ns rise and 50 ns duration from a 50 Ω generator, in bursts of 15 ms (75 pulses at 5 kHz) every 300 ms. Into a 50 Ω load the peak is half the open-circuit test voltage.
  "tvx0xr": "<b>Onda de choque</b> (IEC 61000-4-5): el generador de onda combinada da 1,2/50 µs en vacío y 8/20 µs en cortocircuito desde 2 Ω efectivos. El acoplamiento línea a tierra añade 10 Ω (12 Ω en total), las líneas de señal 40 Ω (42 Ω). La forma 8/20 µs se mantiene para las impedancias mayores, lo que es una aproximación.", // <b>Surge</b> (IEC 61000-4-5): the combination wave generator gives 1.2/50 µs open circuit and 8/20 µs short circuit from an effective 2 Ω. Line-to-earth coupling adds 10 Ω (12 Ω in all), signal lines 40 Ω (42 Ω). The 8/20 µs shape is kept for the higher impedances, which is approximate.
  "yjc4bq": "Las formas de ráfagas y onda de choque se ajustan aquí a los tiempos de frente y de semivalor de las normas; las constantes de la tensión de choque salen iguales a las de la norma (τ₁ = 0,407 µs, τ₂ = 68,2 µs).", // Burst and surge shapes here are fitted to the standards' front and half-value times; the surge voltage constants come out as the standard's own (τ₁ = 0.407 µs, τ₂ = 68.2 µs).
  "6fa7xx": "Energía", // Energy
  "qh1pe0": "Como en la fig. 10.22, la energía es la entregada a una carga de referencia: el blanco de 2 Ω para ESD, 50 Ω para las ráfagas y una carga adaptada para la onda de choque, que recibe la mitad de la tensión en vacío y la mitad de la corriente de cortocircuito. La energía real en su producto depende de su impedancia.", // As in Fig. 10.22, the energy is that delivered into a reference load: the 2 Ω target for ESD, 50 Ω for the burst, and a matched load for the surge, which receives half the open-circuit voltage and half the short-circuit current. The real energy in your product depends on its impedance.
  "1pdpyth": "Tensión inducida", // Induced voltage
  "1lym64g": "El camino de corriente es un conductor largo y recto (una trenza de masa, el borde del chasis, un cable) y la víctima un bucle rectangular en el mismo plano. La tensión sigue la derivada de la corriente: un pulso de ESD de unos pocos amperios induce más que una onda de choque de mil, porque sube mil veces más rápido.", // The current path is a long straight conductor (a ground strap, the chassis edge, a cable) and the victim a rectangular loop in the same plane. The voltage follows the derivative of the current: an ESD pulse of a few amps induces more than a surge of a thousand, because it rises a thousand times faster.
  "8yrri7": "Mantenga los bucles sensibles (reset, reloj, entradas analógicas) pequeños y lejos de los caminos de las corrientes de ensayo: carcasas de conectores, bordes del chasis, trenzas de masa.", // Keep sensitive loops (reset, clock, analogue inputs) small and away from the paths that test currents take: connector shells, chassis edges, ground straps.
  "1jx6h5y": "Dé a la corriente de ESD un camino previsto al chasis en el punto de entrada, para que no cruce el circuito.", // Give the ESD current an intended path to chassis at the point of entry, so it does not cross the circuit.
  "1q27xlb": "Un plano de masa bajo el bucle reduce su área a la altura de las pistas sobre el plano.", // A ground plane under the loop shrinks its area to the height of the tracks over the plane.
  "1yuiip7": "La energía de la onda de choque necesita un supresor en el puerto; las ráfagas y la ESD necesitan filtrado y diseño de placa, porque su energía es pequeña pero sus flancos rápidos.", // Surge energy needs a suppressor at the port; burst and ESD need filtering and layout, because their energy is small but their edges are fast.
  "s4i4if": "La descarga al aire de ESD no tiene forma de onda definida en la norma; usar la fórmula de contacto al nivel de descarga al aire sobrestima su velocidad de subida. Los caminos de corriente reales no son infinitamente largos y el bucle puede no estar en su plano; tome el resultado como una estimación superior para la geometría dada.", // ESD air discharge is not defined by a waveform in the standard; using the contact formula at the air-discharge level overstates its rise rate. Real current paths are not infinitely long and the loop may not lie in their plane; take the result as an upper estimate for the given geometry.
  "ntfbvz": "Libro: 10.3.2 (transitorios, fig. 10.22), 10.3.3 (ESD, fig. 10.24), 10.3.4 (campos magnéticos de BF, ec. 10.14–10.15), ec. 10.2. Formas de onda: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.", // Book: 10.3.2 (transients, Fig. 10.22), 10.3.3 (ESD, Fig. 10.24), 10.3.4 (LF magnetic fields, eqs. 10.14–10.15), eq. 10.2. Waveforms: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.
  "7ofd2e": "Vista en planta: el camino de la corriente de descarga o de choque y el bucle víctima a su lado", // Plan view: the discharge or surge current path and the victim loop beside it
  "nkw189": "Camino de la corriente de ensayo (i)", // Test current path (i)
  "8bofyt": "Corriente [A]", // Current [A]
  "4srmjr": "Tensión inducida en el bucle [V]", // Voltage induced in the loop [V]
  "1ci1vu2": "V = M·di/dt", // V = M·di/dt
  "1196skh": "Densidad espectral [dBµA/MHz]", // Spectral density [dBµA/MHz]
  "1tuh6zb": "ESD", // ESD
  "1m6b875": "Ráfagas", // Burst
  "o7v34p": "Onda de choque", // Surge
  "icaxsf": "Corriente de pico", // Peak current
  "1lxmyae": "a #, en el blanco de #", // at #, into the # target
  "1mk2bsn": "Tiempo de subida, #–# %", // Rise time, #–# %
  "1epgqqz": "di/dt máxima #/s", // steepest di/dt #/s
  "2b6heb": "Tensión inducida en el bucle", // Voltage induced in the loop
  "bt1zpm": "M = # nH; V = M·di/dt en el punto más empinado", // M = # nH; V = M·di/dt at the steepest point
  "1g6gt5f": "Campo magnético en el bucle", // Magnetic field at the loop
  "4t5j6r": "a #: H = #/m (ec. #)", // at #: H = #/m (eq. #)
  "jaob92": "Energía en la carga de referencia", // Energy in the reference load
  "150tb34": "almacenada en los # pF: # mJ", // stored in the # pF: # mJ
  "yzx926": "a #, en #", // at #, into #
  "1yix6c2": "por pulso; # pulsos por ráfaga", // per pulse; # pulses per burst
  "bcx7d1": "Tensión en vacío", // Open-circuit voltage
  "zr6aio": "#/#; la mitad sobre #", // #/#; half of it across #
  "3mvo97": "a #, cortocircuito a través de la impedancia de acoplamiento", // at #, short circuit through the coupling impedance
  "1e8hq5a": "en una carga adaptada (mitad de tensión, mitad de corriente)", // into a matched load (half voltage, half current)
  "rghpd4": "#/#; corriente de cortocircuito #, #/#", // #/#; short-circuit current #, #/#
  "vgsum4": "# mJ", // # mJ
  "kpwd0n": "Onda plana sobre una línea bifilar", // Plane wave onto a two-wire line
  "1r2ngzh": "Campo a cable", // Field to cable
  "18vhftf": "La tensión que un campo incidente impulsa en la carga al final de una línea bifilar o un par, para tres direcciones de la onda, frente a la frecuencia: el ensayo de inmunidad radiada visto desde el cable.", // The voltage an incident field drives into the load at the end of a two-wire line or a pair, for three directions of the wave, against frequency: the radiated immunity test seen from the cable.
  "1qeddy3": "El campo de un ensayo de inmunidad llega a su circuito sobre todo por sus cables. A baja frecuencia la línea es un bucle y capta el campo magnético; en sus resonancias la tensión puede alcanzar la intensidad de campo por la separación de los hilos, o más.", // An immunity test field reaches your circuit mainly along its cables. At low frequency the line is a loop and picks up the magnetic field; at its resonances the voltage can reach the field strength times the wire separation, or more.
  "tqw31x": "Longitud de la línea", // Line length
  "166mv5z": "Línea", // Line
  "nf74t4": "Separación de los dos hilos", // Spacing of the two wires
  "rq6915": "Impedancia del extremo fuente Z1", // Source-end impedance Z1
  "1gmkrla": "Terminaciones", // Terminations
  "1f4fps3": "Impedancia del extremo carga Z2 (su entrada)", // Load-end impedance Z2 (your input)
  "gu7234": "Intensidad de campo incidente", // Incident field strength
  "5j379z": "Par de 1 m en un ensayo de 10 V/m, 50 Ω en ambos extremos", // 1 m pair in a 10 V/m test, 50 Ω both ends
  "1mqvdm": "Cable de sensor de 2 m a una entrada de alta impedancia, 3 V/m", // 2 m sensor cable into a high-impedance input, 3 V/m
  "jo5w4i": "Par de cable plano, 30 cm, 10 V/m", // Ribbon cable pair, 30 cm, 10 V/m
  "oo8rcf": "Mazo de cables de vehículo 1,5 m, 100 V/m", // Vehicle harness 1.5 m, 100 V/m
  "1gc4uiv": "Los tres casos de Smith", // Smith's three cases
  "p9g19a": "Una línea bifilar de longitud s y separación b, terminada en Z<sub>1</sub> y Z<sub>2</sub>, tiene la impedancia característica Z<sub>0</sub> = 276·log₁₀(2b/a). Una onda plana de campo E impulsa una tensión V<sub>2</sub> = X·E en la carga, donde (apén. D.5.4):", // A two-wire line of length s and spacing b, terminated by Z<sub>1</sub> and Z<sub>2</sub>, has the characteristic impedance Z<sub>0</sub> = 276·log₁₀(2b/a). A plane wave of field E drives a voltage V<sub>2</sub> = X·E across the load, where (App. D.5.4):
  "14hnml1": "(a) el campo eléctrico está en el plano de los hilos y la onda llega de lado, transversal a la línea; (b) el mismo campo, pero la onda viaja a lo largo de la línea, de Z<sub>1</sub> hacia Z<sub>2</sub>; (c) el campo eléctrico está a lo largo de los hilos y la onda llega desde arriba, en el plano de los hilos.", // (a) the electric field is in the plane of the wires, and the wave arrives from the side, broadside to the line; (b) the same field, but the wave travels along the line, from Z<sub>1</sub> towards Z<sub>2</sub>; (c) the electric field lies along the wires, and the wave arrives from above, in the plane of the wires.
  "itf259": "Lo que muestran las curvas", // What the curves show
  "12v7hqp": "En el caso (c) el campo magnético atraviesa el bucle que forma la línea. A baja frecuencia la línea es entonces un bucle de área s·b, y V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): sube 20 dB por década. El caso (b) es cero con el extremo fuente adaptado, porque la onda y la tensión que induce viajan juntas. Cuando la línea mide un múltiplo de λ/2, los extremos desadaptados dan resonancias; entre ellas el acoplamiento se estabiliza en torno a E·b.", // In case (c) the magnetic field threads the loop formed by the line. At low frequency the line is then a loop of area s·b, and V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): it rises 20 dB per decade. Case (b) is zero with a matched source end, because the wave and the voltage it induces travel together. When the line is a multiple of λ/2 long, mismatched ends give resonances; between them the coupling levels off at about E·b.
  "1r5ui4o": "Trenzar el par convierte el bucle en muchos bucles pequeños de signo opuesto: el acoplamiento al modo diferencial baja con el trenzado, pero no el del modo común.", // Twisting the pair turns the loop into many small loops of opposite sign: the coupling to the differential mode falls by the twist, but not the common mode.
  "end3e6": "Mantenga juntos los hilos de un par: el acoplamiento es proporcional a su separación.", // Keep the wires of a pair together: the coupling is proportional to their spacing.
  "ihd1q8": "Una entrada de alta impedancia al final de una línea larga ve la tensión más alta en las resonancias de la línea. Fíltrela en el conector y limite el ancho de banda de lo que sigue.", // A high-impedance input at the end of a long line sees the largest voltage at the line's resonances. Filter it at the connector, and bandwidth-limit what follows.
  "nb8kmq": "El modo común, el cable frente al plano de masa, suele acoplar mucho más que este modo diferencial; trátelo con la estimación de campo a cable del cable como antena.", // The common mode, the cable against the ground plane, usually couples far more than this differential mode; treat it with the field-to-cable estimate of the cable as an antenna.
  "1k4usu1": "Este es el modo diferencial de una línea aislada en el espacio libre, con terminaciones resistivas. El modo común del cable frente a un plano de masa, que es lo que más excita un ensayo de inmunidad, necesita el mismo modelo con la altura sobre el plano en lugar de b.", // This is the differential mode of an isolated line in free space, with resistive terminations. The common mode of the cable against a ground plane, which is what an immunity test mostly excites, needs the same model with the height above the plane in place of b.
  "qd1xbl": "Libro: apén. D.5.4 (acoplamiento distribuido, según A. A. Smith, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (acoplamiento de campo a cable).", // Book: App. D.5.4 (distributed coupling, after A. A. Smith, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (field to cable coupling).
  "1n24nqt": "Vista lateral de la línea bifilar, sus terminaciones y las tres direcciones de la onda incidente", // Side view of the two-wire line, its terminations and the three directions of the incident wave
  "e2zxj": "flechas finas: dirección de E", // thin arrows: direction of E
  "1ocuaui": "Tensión en la carga [dBµV]", // Voltage at the load [dBµV]
  "jc6xjb": "(a) E vertical, onda de lado", // (a) E vertical, wave from the side
  "qb19u4": "(b) E vertical, onda a lo largo de la línea", // (b) E vertical, wave along the line
  "1vpl5ie": "(c) E a lo largo de los hilos, onda desde arriba", // (c) E along the wires, wave from above
  "kz6vlf": "Bucle pequeño, β·E·s·b", // Small loop, β·E·s·b
  "z8tdnr": "Tensión en la carga en el peor caso", // Worst-case voltage at the load
  "cwikhh": "# dBµV, caso (a), a # en #/m", // # dBµV, case (a), at # in #/m
  "15e9q3v": "Impedancia de la línea Z₀", // Line impedance Z₀
  "1go25wy": "#·log₁₀(#b/a); primera resonancia λ/# a #", // #·log₁₀(#b/a); first resonance λ/# at #
  "174iwqq": "Estimación como bucle a baja frecuencia", // Low-frequency loop estimate
  "qacw2u": "no válida: la línea no es corta frente a λ", // not valid: the line is not short against λ
  "ug4km5": "Campos de hilos, bucles y cables resonantes", // Fields of wires, loops and resonant cables
  "m6e0o7": "Campo cercano y lejano", // Near and far field
  "7gamnd": "Campo eléctrico y magnético de un hilo corto y un bucle pequeño frente a la distancia con las ecuaciones de campo completas, la impedancia de onda a través del campo cercano y lejano, y los lóbulos de un cable de una longitud de onda o más.", // Electric and magnetic field of a short wire and a small loop against distance with the full field equations, the wave impedance through the near and far field, and the lobes of a cable that is a wavelength or more long.
  "1lvalnb": "Cerca de una fuente, el campo depende del tipo de fuente: un hilo crea un campo de alta impedancia, sobre todo eléctrico, y un bucle uno de baja impedancia, sobre todo magnético. Más allá de λ/2π ambos son una onda plana de 377 Ω.", // Close to a source, the field depends on what kind of source it is: a wire makes a high-impedance, mostly electric field, a loop a low-impedance, mostly magnetic one. Beyond λ/2π both become a plane wave of 377 Ω.
  "osj821": "Hilo corto (dipolo eléctrico)", // Short wire (electric dipole)
  "zhro4c": "Bucle pequeño (dipolo magnético)", // Small loop (magnetic dipole)
  "bfsqh9": "Corriente (la mayor en el hilo)", // Current (the largest on the wire)
  "n5wj6g": "Longitud del hilo o cable", // Wire or cable length
  "10kw94": "Área del bucle", // Loop area
  "ho0sjb": "Observador", // Observer
  "n1ubf3": "Ángulo respecto al hilo o al eje del bucle", // Angle from the wire, or from the loop axis
  "1u63cak": "Libro D.3.5: bucle de 10 cm² con 10 mA a 30 MHz, 10 m", // Book D.3.5: loop of 10 cm² with 10 mA at 30 MHz, 10 m
  "1t9gg59": "Pista de 10 cm con 10 mA a 30 MHz, vista a 3 m", // 10 cm track with 10 mA at 30 MHz, seen at 3 m
  "14p2yuv": "Sonda de campo cercano: bucle de 1 cm² a 1 cm, 100 MHz", // Near-field probe: loop 1 cm² at 1 cm, 100 MHz
  "1kjx6h0": "Cable de 1 m con 1 mA a 150 MHz (media onda)", // 1 m cable with 1 mA at 150 MHz (half wave)
  "1wtkgfr": "Cable de 2 m a 300 MHz: dos longitudes de onda, cuatro lóbulos", // 2 m cable at 300 MHz: two wavelengths, four lobes
  "1dhopfb": "Las ecuaciones de campo", // The field equations
  "1ujdr47": "Para un hilo corto de longitud dl que lleva una corriente I (un dipolo eléctrico), el campo a una distancia r y un ángulo θ respecto al hilo es, con β = 2π/λ:", // For a short wire of length dl carrying a current I (an electric dipole) the field at a distance r and an angle θ from the wire is, with β = 2π/λ:
  "193yfyg": "y una E<sub>r</sub> radial que cae como 1/r² y 1/r³. Un bucle pequeño de área A (un dipolo magnético) tiene las mismas ecuaciones con E y H intercambiados:", // and a radial E<sub>r</sub> that falls as 1/r² and 1/r³. A small loop of area A (a magnetic dipole) has the same equations with E and H exchanged:
  "1a63uum": "Lejos solo quedan los términos 1/r: el campo cae como 1/r y E/H = Z<sub>0</sub> = 377 Ω. Cerca ganan los términos 1/r³: el campo E del hilo y el campo H del bucle caen como 1/r³, el otro campo como 1/r². Los términos son iguales en βr = 1, que es el límite r = λ/2π entre campo cercano y lejano.", // Far away only the 1/r terms are left: the field falls as 1/r and E/H = Z<sub>0</sub> = 377 Ω. Close in, the 1/r³ terms win: the wire's E field and the loop's H field fall as 1/r³, the other field as 1/r². The terms are equal at βr = 1, which is the boundary r = λ/2π between near and far field.
  "1c8roos": "Impedancia de onda", // Wave impedance
  "rsmrap": "La relación de los campos transversales, E<sub>θ</sub>/H<sub>φ</sub> o E<sub>φ</sub>/H<sub>θ</sub>, es la impedancia de onda. En el campo cercano es de unos 1/(2πf ε₀ r) para un hilo y 2πf µ₀ r para un bucle (apén. D.3.2). Por eso una chapa fina blinda el campo cercano de un hilo mucho mejor que el de un bucle: la pérdida por reflexión depende de la desadaptación entre la impedancia de onda y el metal.", // The ratio of the transverse fields, E<sub>θ</sub>/H<sub>φ</sub> or E<sub>φ</sub>/H<sub>θ</sub>, is the wave impedance. In the near field it is about 1/(2πf ε₀ r) for a wire and 2πf µ₀ r for a loop (App. D.3.2). This is why a thin sheet of metal shields a wire's near field far better than a loop's: the reflection loss depends on the mismatch between the wave impedance and the metal.
  "1e4dfrk": "En la gráfica de distancia el campo magnético se dibuja como Z<sub>0</sub>·H, para que ambas curvas coincidan en el campo lejano: donde la curva H está por encima de la E, el campo es magnético.", // In the plot of distance the magnetic field is drawn as Z<sub>0</sub>·H, so that both curves meet in the far field: where the H curve lies above the E curve, the field is magnetic.
  "1g9f0nt": "Un cable más largo que λ/2", // A cable longer than λ/2
  "1cnyhm2": "Las ecuaciones del hilo corto suponen la misma corriente en todo el hilo. En un cable comparable a la longitud de onda la corriente es una onda estacionaria, y el campo lejano es (apén. D.3.6):", // The short-wire equations assume the same current all along the wire. On a cable that is comparable to the wavelength the current is a standing wave, and the far field is (App. D.3.6):
  "vgrns6": "I<sub>m</sub> es la corriente en los vientres de la onda estacionaria; en un cable más corto que λ/2 la corriente mayor, en su centro, es I<sub>m</sub>·sin(βL/2), y esa es la corriente que se introduce aquí. El campo es máximo cuando el cable mide media longitud de onda, 60·I/R. Los cables más largos no radian más, pero su campo se divide en varios lóbulos, de modo que la dirección más fuerte se aleja de la transversal.", // I<sub>m</sub> is the current at the antinodes of the standing wave; on a cable shorter than λ/2 the largest current, at its centre, is I<sub>m</sub>·sin(βL/2), and that is the current you enter here. The field is greatest when the cable is half a wavelength long, 60·I/R. Longer cables do not radiate more, but their field splits into several lobes, so the strongest direction moves away from broadside.
  "1jx069z": "Mida el campo cercano de un bucle (bucle de conmutación, transformador) con una sonda de bucle pequeña y el de un hilo o un disipador con una sonda de varilla: cada sonda capta sobre todo su propio tipo de campo.", // Measure the near field of a loop (switching loop, transformer) with a small loop probe and of a wire or a heatsink with a stub probe: each probe picks up mainly its own kind of field.
  "q1ss94": "Por debajo de unos λ/2π, un campo medido a 3 m no escala a 10 m con 1/r: los términos de campo cercano caen más rápido.", // Below about λ/2π a field measured at 3 m does not scale to 10 m by 1/r: the near-field terms fall faster.
  "1lmhm8p": "En las frecuencias en que un cable mide media longitud de onda (150 MHz para 1 m), es una buena antena; ahí suelen tener su máximo las emisiones en modo común.", // At the frequencies where a cable is half a wavelength long (150 MHz for 1 m), it is a good antenna; this is where common-mode emissions usually peak.
  "39kslu": "Son campos en el espacio libre; un plano de masa, las reflexiones de un emplazamiento de ensayo y la forma real del cable los cambian. La ecuación del cable resonante es una ecuación de campo lejano para un hilo recto y fino con una corriente sinusoidal.", // These are free-space fields; a ground plane, a test site's reflections and the cable's real shape change them. The resonant-cable equation is a far-field equation for a straight, thin wire with a sinusoidal current.
  "1w0o0e1": "Libro: apén. D.3.2 (campo cercano y lejano), D.3.5 (bucle y monopolo), D.3.6 (cable resonante), D.3.8 (ecuaciones de campo), 10.1.4 (fig. 10.9).", // Book: App. D.3.2 (near and far field), D.3.5 (loop and monopole), D.3.6 (resonant cable), D.3.8 (field equations), 10.1.4 (Fig. 10.9).
  "aswdvp": "El hilo como cable resonante", // The wire as a resonant cable
  "1085g7t": "Distancia [m]", // Distance [m]
  "s04qoy": "Campo [dBµV/m]", // Field [dBµV/m]
  "zxlum5": "Distancia en longitudes de onda, r/λ", // Distance in wavelengths, r/λ
  "n8o6gy": "Hilo (campo E)", // Wire (E field)
  "1rez68k": "Bucle (campo H)", // Loop (H field)
  "5ahj3m": "Diagrama de radiación del cable en el plano del hilo", // Radiation pattern of the cable in the plane of the wire
  "1cq05i6": "Campo lejano más fuerte [dBµV/m]", // Strongest far field [dBµV/m]
  "e2ygty": "Cable resonante (D.#)", // Resonant cable (D.#)
  "vhpowt": "Hilo corto, misma corriente", // Short wire, same current
  "maxrji": "Campo eléctrico", // Electric field
  "71lit6": "#/m a #", // #/m at #
  "xu6137": "Campo magnético", // Magnetic field
  "481icz": "#/m, B = # pT", // #/m, B = # pT
  "a46faq": "cerca de una onda plana", // close to a plane wave
  "1cqllo0": "está en el campo lejano (r = # × λ/#π)", // you are in the far field (r = # × λ/#π)
  "10a82cr": "Fórmula de campo lejano (D.#)", // Far-field formula (D.#)
  "15hk67w": "coincide con # dB de diferencia", // agrees within # dB
  "dafis3": "Como cable resonante", // As a resonant cable
  "kg4dxl": "L = # λ; máximo en θ = #°", // L = # λ; strongest at θ = #°
  "1mjpex1": "#/m, B = # fT", // #/m, B = # fT
  "9qh019": "#/m, B = # nT", // #/m, B = # nT
  "otvj8v": "baja impedancia: sobre todo magnético", // low impedance: mostly magnetic
  "13e82ft": "está en el campo cercano (r = # × λ/#π)", // you are in the near field (r = # × λ/#π)
  "63vn4h": "tan cerca la fórmula #/r no vale", // the #/r formula is wrong this close
  "2f2b9h": "Armónicos de red frente a EN 61000-3-2", // Mains harmonics against EN 61000-3-2
  "1bzh1dr": "Armónicos", // Harmonics
  "djdb4z": "Las corrientes armónicas de un rectificador con condensador de entrada o de una carga con control de fase, a partir del ángulo de conducción o de disparo y la potencia, frente a los límites de EN 61000-3-2 para la clase A, B, C o D.", // The harmonic currents of a capacitor-input rectifier or a phase-angle controlled load, from its conduction or firing angle and power, against the limits of EN 61000-3-2 for Class A, B, C or D.
  "1bwq6c5": "Un rectificador con condensador de depósito solo toma corriente cerca del pico de la tensión de red, en pulsos cortos llenos de armónicos impares. Por encima de 75 W la norma de armónicos los limita, y para un PC o un televisor los límites crecen con la potencia.", // A rectifier with a reservoir capacitor draws current only near the peak of the mains voltage, in short pulses rich in odd harmonics. Above 75 W the harmonics standard limits them, and for a PC or a TV the limits scale with the power.
  "mgtyu7": "Clase", // Class
  "1xtq0ev": "Equipo", // Equipment
  "1ych77w": "Clase A: electrodomésticos, herramientas, reguladores, audio y todo lo que no sea B, C o D", // Class A: appliances, tools, dimmers, audio and everything not in B, C or D
  "198k35y": "Clase B: herramientas portátiles, soldadores de arco no profesionales", // Class B: portable tools, non-professional arc welders
  "1g6exy4": "Clase C: equipos de iluminación", // Class C: lighting equipment
  "cy4ui2": "Clase D: PC y monitores, receptores de televisión, frigoríficos con accionamiento de velocidad variable (hasta 600 W)", // Class D: PCs and monitors, TV receivers, fridges with variable-speed drives (up to 600 W)
  "199jurc": "Circuito de entrada", // Input circuit
  "jtca1t": "Rectificador con condensador de depósito", // Rectifier with reservoir capacitor
  "y8kdk9": "Control de fase de una carga resistiva", // Phase-angle control of a resistive load
  "1uk5vr6": "Potencia de entrada", // Input power
  "1elkskb": "Tensión de red", // Mains voltage
  "11f71jp": "Rectificador: ángulo de conducción de cada pulso de corriente", // Rectifier: conduction angle of each current pulse
  "9rba91": "Control de fase: ángulo de disparo", // Phase-angle control: firing angle
  "18rry9c": "Fuente de PC, 200 W, sin PFC (clase D)", // PC power supply, 200 W, no PFC (Class D)
  "1yn9a5b": "La misma fuente con bobina PFC pasiva (pulsos más anchos)", // Same supply with a passive PFC choke (wider pulses)
  "1bdzh98": "PFC activo, casi senoidal (clase D)", // Active PFC, close to a sine (Class D)
  "1r8u522": "Regulador de lámparas independiente, 1 kW a 90° (clase A)", // Independent lamp dimmer, 1 kW at 90° (Class A)
  "cv3l8w": "Driver LED, 60 W, con PFC activo (clase C)", // LED driver, 60 W, with active PFC (Class C)
  "1urikx1": "Herramienta eléctrica, 800 W, control de velocidad por triac (clase B)", // Power tool, 800 W, triac speed control (Class B)
  "lmckap": "Electrodoméstico, rectificador de 600 W (clase A)", // Household appliance, 600 W rectifier (Class A)
  "tooouj": "De dónde vienen los armónicos", // Where the harmonics come from
  "wjosx8": "Un rectificador con condensador de depósito solo conduce mientras la tensión de red supera la del condensador, con un ángulo de conducción de típicamente 40–70° en torno a cada pico (§10.4). La corriente se modela aquí como un pulso de medio coseno de esa anchura, algo adelantado al pico; a 180° se convierte en un seno, que es lo que toma un corrector activo del factor de potencia. Un control de fase (regulador por triac, control de velocidad de motor) conecta una carga resistiva en el ángulo de disparo en cada semiciclo. Ambas corrientes se escalan a la potencia de entrada y se descomponen en armónicos con una serie de Fourier.", // A rectifier with a reservoir capacitor conducts only while the mains voltage is above the capacitor's voltage, for a conduction angle of typically 40–70° around each peak (§10.4). The current is modelled here as a half-cosine pulse of that width, slightly ahead of the peak; at 180° it becomes a sine, which is what an active power factor corrector draws. A phase-angle controller (triac dimmer, motor speed control) switches a resistive load on at the firing angle in each half cycle. Both currents are scaled to the input power and split into harmonics by a Fourier series.
  "64b0nw": "Los límites", // The limits
  "ratkfi": "EN 61000-3-2 se aplica a equipos de hasta 16 A por fase en redes públicas de baja tensión. Los límites de clase A son corrientes absolutas, por ejemplo 2,30 A en el 3.º y 1,14 A en el 5.º armónico, y 0,15·15/n A para los armónicos impares de 15 a 39. La clase B es la clase A por 1,5. La clase C (iluminación de más de 25 W) es un porcentaje de la fundamental: 30·λ % en el 3.º (λ el factor de potencia del circuito), 10 % en el 5.º, 7 %, 5 % y 3 %. La clase D, para 75–600 W, es por vatio: 3,4 mA/W en el 3.º, 1,9 en el 5.º, 1,0, 0,5, 0,35 y 3,85/n mA/W, nunca más que la corriente de clase A.", // EN 61000-3-2 applies to equipment up to 16 A per phase on public low-voltage networks. Class A limits are absolute currents, for example 2.30 A at the 3rd and 1.14 A at the 5th harmonic, and 0.15·15/n A for the odd harmonics from 15 to 39. Class B is Class A times 1.5. Class C (lighting above 25 W) is a percentage of the fundamental: 30·λ % at the 3rd (λ the circuit power factor), 10 % at the 5th, 7 %, 5 % and 3 %. Class D, for 75–600 W, is per watt: 3.4 mA/W at the 3rd, 1.9 at the 5th, 1.0, 0.5, 0.35 and 3.85/n mA/W, never more than the Class A current.
  "833al2": "Los equipos que no son de iluminación por debajo de 75 W no tienen límites; la clase C por debajo de 25 W tiene sus propios límites más simples, que esta página no comprueba.", // Equipment other than lighting below 75 W has no limits; Class C below 25 W has its own simpler limits that this page does not check.
  "3yufw9": "Un ángulo de conducción mayor reduce todos los armónicos. Una bobina en serie antes del condensador de depósito (PFC pasivo) ensancha el pulso; una etapa PFC activa toma una corriente casi senoidal y cumple la clase D con un amplio margen.", // A wider conduction angle lowers every harmonic. A series choke before the reservoir (passive PFC) widens the pulse; an active PFC stage draws an almost sinusoidal current and passes Class D with a large margin.
  "ipgh3b": "Los límites por vatio de la clase D son aproximadamente un tercio del 3.er armónico de un rectificador simple: por encima de 75 W una fuente tipo PC sin PFC no cumple.", // Class D's per-watt limits are about a third of a plain rectifier's 3rd harmonic: above 75 W a PC-type supply without PFC fails.
  "1mzhz5r": "El control de fase es peor con un ángulo de disparo de 90°; la conducción total o nula no tiene armónicos. El control por trenes de ondas (ciclos completos encendidos y apagados) evita los armónicos pero causa flicker.", // Phase-angle control is worst at a firing angle of 90°; full or zero conduction has no harmonics. Burst-fire control (whole cycles on and off) avoids harmonics but causes flicker.
  "i1tyda": "Los terceros armónicos de las cargas monofásicas se suman en el neutro de una red trifásica.", // The 3rd harmonics of single-phase loads add in the neutral of a three-phase supply.
  "nbxqmw": "Las formas de corriente son modelos. Los pulsos reales de un rectificador dependen de la impedancia de fuente de la red (la fuente de ensayo de la norma tiene límites para ella), del condensador y de la carga. Compruebe los valores en la edición vigente de la norma; el ensayo tiene también reglas para armónicos fluctuantes y para el promediado que aquí no se modelan.", // The current shapes are models. Real rectifier pulses depend on the source impedance of the mains (the standard's test supply has limits on it), on the capacitor and on the load. Check the values in the current edition of the standard; the test also has rules for fluctuating harmonics and for averaging that are not modelled here.
  "aal13s": "Libro: 8.1 (armónicos de red y flicker), 10.4 (armónicos de fuentes de alimentación). Límites: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), tablas 1–4.", // Book: 8.1 (mains harmonics and flicker), 10.4 (power supply harmonics). Limits: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), Tables 1–4.
  "8ywwu": "Tiempo [s] (un ciclo a #)", // Time [s] (one cycle at #)
  "ktvr9g": "Tensión de red (escalada)", // Mains voltage (scaled)
  "1qsgtlq": "Corriente de entrada", // Input current
  "1hdsenk": "Límite clase D", // Class D limit
  "1gmn4cv": "Número de armónico", // Harmonic number
  "1f2pqyw": "Corriente armónica [A]", // Harmonic current [A]
  "qzjzey": "Dentro del límite", // Within the limit
  "irmdy7": "Por encima del límite", // Over the limit
  "c75exd": "Peor armónico frente a su límite", // Worst harmonic against its limit
  "12gxl0": "armónico #: # frente a #", // harmonic #: # against #
  "1pspiqt": "Corriente fundamental", // Fundamental current
  "dnqd82": "eficaz #, pico #", // rms #, peak #
  "1ob15h3": "#.º y #.º armónico", // #rd and #th harmonic
  "e3q0qv": "# % y # % de la fundamental", // # % and # % of the fundamental
  "1drlldb": "Distorsión armónica total", // Total harmonic distortion
  "utn1o1": "de la corriente, armónicos # a #", // of the current, harmonics # to #
  "qjnc0l": "Factor de potencia", // Power factor
  "lhprk5": "# VA aparentes para #", // # VA apparent for #
  "1v5xuq7": "Límite clase A", // Class A limit
  "1sh6os8": "# kVA aparentes para #", // # kVA apparent for #
  "1wki0ml": "Límite clase C", // Class C limit
  "gz1gle": "Límite clase B", // Class B limit
  "1755jeb": "Filtro de red: modo diferencial y común", // Mains filter: differential and common mode
  "1e71wjh": "Filtro de red", // Mains filter
  "bc0av6": "Pérdida de inserción de un filtro de red en modo diferencial y común entre la LISN de CISPR 16 y las impedancias reales del equipo, y las emisiones conducidas que deja frente a los límites.", // Insertion loss of a mains filter in differential and common mode between the CISPR 16 LISN and the real impedances of the equipment, and the conducted emissions it leaves against the limits.
  "haponx": "Un filtro especificado entre 50 Ω en ambos lados se comporta de otra manera en el producto: la LISN es 50 Ω con 50 µH, y el equipo unos pocos ohmios en modo diferencial y unos cientos de picofaradios en modo común.", // A filter specified between 50 Ω on both sides behaves differently in the product: the LISN is 50 Ω with 50 µH, the equipment a few ohms in differential mode and a few hundred picofarads in common mode.
  "fokewx": "C<sub>X1</sub>, lado de red", // C<sub>X1</sub>, mains side
  "1vvvdef": "Filtro", // Filter
  "w9b9wu": "C<sub>X2</sub>, lado del equipo", // C<sub>X2</sub>, equipment side
  "1ilizni": "C<sub>Y</sub>, cada línea a tierra", // C<sub>Y</sub>, each line to earth
  "1uxklt0": "Bobina de modo común, inductancia", // Common-mode choke, inductance
  "1buxiln": "Inductancia diferencial en cada línea (fuga de la bobina)", // Differential inductance in each line (choke leakage)
  "m5o3mn": "Capacidad del devanado de la bobina", // Choke winding capacitance
  "4cqq3e": "Inductancia en serie de cada condensador", // Series inductance of each capacitor
  "16iyqs6": "Impedancia en modo diferencial del equipo", // Differential-mode impedance of the equipment
  "xvduvo": "Capacidad parásita a tierra (fuente de modo común)", // Stray capacitance to earth (common-mode source)
  "1rxllnr": "Modo diferencial sin filtrar a 150 kHz", // Unfiltered differential mode at 150 kHz
  "1ipb4d5": "Emisiones sin el filtro (en la LISN)", // Emissions without the filter (at the LISN)
  "wz4i4a": "su pendiente", // its slope
  "15e3b6f": "Modo común sin filtrar a 150 kHz", // Unfiltered common mode at 150 kHz
  "1ltomw3": "Margen de diseño", // Design margin
  "184uw8w": "Filtro típico de una etapa, convertidor de 100 W", // Typical one-stage filter, 100 W converter
  "1rw5uqg": "Médico: condensadores Y limitados a 470 pF", // Medical: Y capacitors limited to 470 pF
  "18c97t1": "Condensadores X pequeños y solo la inductancia de fuga", // Small X capacitors and only the leakage inductance
  "1oxjjbw": "Accionamiento industrial clase A, 1 kW", // Class A industrial drive, 1 kW
  "1msqx5i": "Dos circuitos en uno", // Two circuits in one
  "1x8qtmt": "El filtro actúa sobre dos tipos de ruido (fig. 13.25). El ruido en modo diferencial sale por L y vuelve por N; ve C<sub>X1</sub>, C<sub>X2</sub> y la inductancia de fuga de la bobina, cuya inductancia principal se anula para él. El ruido en modo común sale por L y N a la vez y vuelve por tierra; ve la inductancia completa de la bobina y los dos condensadores Y en paralelo.", // The filter works on two kinds of noise (Fig. 13.25). Differential-mode noise flows out on L and back on N; it sees C<sub>X1</sub>, C<sub>X2</sub> and the leakage inductance of the choke, whose main inductance cancels for it. Common-mode noise flows out on L and N together and back through earth; it sees the full inductance of the choke and the two Y capacitors in parallel.
  "1464emz": "Las terminaciones son las de un ensayo de conformidad (fig. 13.27): en el lado de red, las dos ramas 50 Ω // 50 µH de la LISN de CISPR 16, en serie para el modo diferencial (100 Ω // 100 µH) y en paralelo para el modo común (25 Ω // 25 µH). En el lado del equipo, una fuente en modo diferencial de unos pocos ohmios (el condensador de depósito y el rectificador) y una fuente en modo común detrás de la capacidad parásita a tierra, típicamente 100–1000 pF.", // The terminations are those of a compliance test (Fig. 13.27): on the mains side, the two 50 Ω // 50 µH arms of the CISPR 16 LISN, in series for differential mode (100 Ω // 100 µH) and in parallel for common mode (25 Ω // 25 µH). On the equipment side, a differential-mode source of a few ohms (the reservoir capacitor and the rectifier) and a common-mode source behind the stray capacitance to earth, typically 100–1000 pF.
  "1mp3hoz": "Cada circuito se resuelve como una cadena de impedancias en serie y en paralelo. La bobina tiene su capacidad de devanado en paralelo y cada condensador una inductancia en serie, de modo que la pérdida se estabiliza y cae a alta frecuencia como en un filtro real.", // Each circuit is solved as a chain of series and shunt impedances. The choke has its winding capacitance across it, and each capacitor a series inductance, so the loss levels off and falls at high frequency as it does in a real filter.
  "sb6ehw": "Emisiones tras el filtro", // Emissions after the filter
  "tbvc9l": "Usted introduce los niveles sin filtrar en modo diferencial y común en la LISN, de una medida con un separador de modos o de una estimación, como un nivel a 150 kHz y una pendiente. Se resta a cada uno la pérdida del filtro, y los dos se suman en amplitud, que es el peor caso para la tensión que ve una rama de la LISN.", // You enter the unfiltered differential- and common-mode levels at the LISN, from a measurement with a mode separator or an estimate, as a level at 150 kHz and a slope. The filter's loss is subtracted from each, and the two are added in amplitude, which is the worst case for the voltage one LISN arm sees.
  "1fvbri9": "C<sub>Y</sub> está limitado por la corriente de fuga a tierra (vea la página del puerto de red); unos pocos nanofaradios solo dan 15–20 dB. Obtenga la pérdida en modo común de la bobina, o de dos bobinas en serie si C<sub>Y</sub> debe ser pequeño.", // C<sub>Y</sub> is limited by the earth leakage current (see the mains-port page); a few nanofarads give only 15–20 dB. Get the common-mode loss from the choke, or from two chokes in series if C<sub>Y</sub> must be small.
  "18j0zcj": "Un C<sub>X</sub> de 0,1 µF tiene unos 10 Ω a 150 kHz, no menos que la impedancia de fuente de una fuente mayor: la pérdida diferencial en la parte baja de la banda necesita microfaradios o más inductancia de fuga.", // A 0.1 µF C<sub>X</sub> is about 10 Ω at 150 kHz, no lower than the source impedance of a larger supply: the differential loss at the bottom of the band needs microfarads or more leakage inductance.
  "ucivp4": "La capacidad del devanado fija la autorresonancia de la bobina; por encima, la bobina es un condensador. Los devanados seccionados o una segunda bobina pequeña ayudan por encima de 10 MHz.", // The winding capacitance sets the choke's self-resonance; above it the choke is a capacitor. Sectioned windings or a small second choke help above 10 MHz.
  "1mv5xuu": "El rendimiento del filtro por encima de 1 MHz es sobre todo montaje: monte el filtro donde entra el cable, una su carcasa al chasis y mantenga separados los cables de entrada y salida.", // Filter performance above 1 MHz is mostly layout: mount the filter where the cable enters, bond its case to the chassis, and keep the input and output wiring apart.
  "8n98gu": "Para diseñar la frecuencia de corte a partir de una atenuación A necesaria a la frecuencia F, ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (apén. D.6.1); la página de filtros lo hace para un LC.", // To design the corner frequency from a required attenuation A at frequency F, ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (App. D.6.1); the filter page does this for an LC.
  "12n2rl7": "El modelo es lineal: el núcleo de una bobina real pierde inductancia con corriente continua o de red por un devanado desequilibrado, y con la temperatura. Las ramas de la LISN se toman como 50 Ω // 50 µH ideales; las impedancias del equipo son valores fijos, y en realidad varían con la carga y la frecuencia.", // The model is linear: the core of a real choke loses inductance with DC or mains current through an unbalanced winding, and with temperature. The LISN arms are taken as ideal 50 Ω // 50 µH; the equipment impedances are fixed values, and in reality vary with load and frequency.
  "1qnlwry": "Filtro de red: condensadores X entre líneas, una bobina de modo común y condensadores Y a tierra", // Mains filter: X capacitors across the line, a common-mode choke, and Y capacitors to earth
  "vo1282": "Lado de la LISN", // LISN side
  "xf0uxa": "Lado del equipo", // Equipment side
  "fb4y7h": "Necesaria, diferencial", // Needed, differential
  "1t9yext": "Necesaria, común", // Needed, common
  "6440zk": "Nivel en la LISN [dBµV]", // Level at the LISN [dBµV]
  "1dbu010": "Con el filtro", // With the filter
  "116sgw3": "Sin él", // Without
  "yepgxx": "Límite de cuasipico", // Quasi-peak limit
  "17vfris": "Peor margen frente al límite de promedio", // Worst margin to the average limit
  "gu7kb4": "a #; el margen de diseño es # dB", // at #; the design margin is # dB
  "wx25g6": "Pérdida a #", // Loss at #
  "79w51x": "modo diferencial / común", // differential / common mode
  "1t6bj6q": "Autorresonancia de la bobina", // Choke self-resonance
  "rw5w97": "por encima la bobina es un condensador", // above it the choke is a capacitor
  "126pvot": "Fuga a tierra de C<sub>Y</sub>", // Earth leakage of C<sub>Y</sub>
  "171919x": "#, #, +# % de tolerancia (ec. #)", // #, #, +# % tolerance (eq. #)
  "yaxz7p": "a #; cumple el margen de diseño", // at #; meets the design margin
  "1pe788t": "Muestreo de producción: la regla 80/80", // Production sampling: the 80/80 rule
  "y83qro": "Regla 80/80", // 80/80 rule
  "1vdwfg8": "Si una muestra de 3 a 12 unidades demuestra, con un 80 % de confianza, que el 80 % de la producción cumple el límite de emisión: L ≥ X + k·S a partir de su media y su desviación típica, y los fallos permitidos en una muestra.", // Whether a sample of 3 to 12 units shows, with 80 % confidence, that 80 % of production meets the emission limit: L ≥ X + k·S from their mean and standard deviation, and the failures allowed in a sample.
  "1srjlye": "Que una unidad pase el ensayo dice poco de las mil siguientes. El esquema de muestreo de CISPR pide un margen que crece con la dispersión entre unidades y se reduce con el número que se mide.", // One unit passing the test says little about the next thousand. The CISPR sampling scheme asks for a margin that grows with the spread between units and shrinks with the number you measured.
  "1sgbyg8": "Unidades medidas", // Units measured
  "1ua1sp5": "Muestra medida", // Measured sample
  "10whte2": "Media de sus niveles de emisión en la peor frecuencia", // Mean of their emission levels at the worst frequency
  "bka8tz": "Desviación típica entre las unidades", // Standard deviation between the units
  "ngakog": "Límite a esa frecuencia", // Limit at that frequency
  "ws0wua": "Unidades ensayadas (pasan o fallan)", // Units tested (pass or fail)
  "1eha2rz": "Contar fallos", // Counting failures
  "1pfmuj6": "Unidades que fallaron", // Units that failed
  "1ck3ubf": "5 unidades, media 4 dB bajo el límite, dispersión 2 dB", // 5 units, mean 4 dB under the limit, spread 2 dB
  "15tfxha": "Misma media, dispersión 4 dB: no cumple", // Same mean, spread 4 dB: fails
  "1496k9y": "Solo 3 unidades (k = 2,04)", // 3 units only (k = 2.04)
  "1xymh79": "12 unidades (k = 1,20)", // 12 units (k = 1.20)
  "h6iki8": "Niveles medidos", // Measured levels
  "12sg2lz": "Las normas de emisión de CISPR pretenden que al menos el 80 % de la producción en serie cumpla el límite, con un 80 % de confianza. Con los niveles de emisión de n unidades idénticas, 3 ≤ n ≤ 12, a la frecuencia crítica, el producto cumple si (ec. 2.1)", // The CISPR emission standards aim for at least 80 % of series production to meet the limit, with 80 % confidence. With the emission levels of n identical units, 3 ≤ n ≤ 12, at the critical frequency, the product complies if (eq. 2.1)
  "1elcgnh": "k procede de la distribución t no central y baja de 2,04 para tres unidades a 1,20 para doce:", // k comes from the non-central t-distribution and falls from 2.04 for three units to 1.20 for twelve:
  "1vmzzm3": "Las unidades que varían poco necesitan poco margen; las que varían mucho, mucho. En la práctica, cumplir la regla 80/80 significa apuntar a que un 95 % de los productos esté dentro del límite.", // Units that vary little need little margin; units that vary a lot need a lot. In practice, meeting the 80/80 rule means aiming for about 95 % of products within the limit.
  "lprlmi": "El segundo esquema, igual para emisiones e inmunidad, cuenta las unidades que fallan: en una muestra de n, no pueden fallar más de c (tabla 2.1, distribución binomial):", // The second scheme, for emissions and immunity alike, counts units that fail: in a sample of n, no more than c may fail (Table 2.1, binomial distribution):
  "qh4wi9": "La dispersión entre unidades la fijan las cosas que varían en producción: el recorrido de los cables, el contacto de pantallas y juntas, las tolerancias de los componentes, la posición de un cable plano. Fíjelas en el diseño y el margen necesario baja.", // The spread between units is set by things that vary in production: cable routing, the contact of screens and gaskets, component tolerances, the lay of a ribbon cable. Fix them in the design, and the margin you need falls.
  "1w3x0a4": "Medir más unidades baja k, pero la ganancia real es una mejor estimación de la dispersión.", // Measuring more units lowers k, but the real gain is a better estimate of the spread.
  "14vcotj": "El esquema de muestreo solo funciona para emisiones medidas como niveles; la inmunidad se juzga contando fallos.", // The sampling scheme only works for emissions measured as levels; immunity is judged by counting failures.
  "12psgkq": "La página muestra también la parte de la producción por encima del límite si los niveles siguen una distribución normal con la media y la dispersión medidas: una estimación, no una garantía.", // The page also shows the share of production above the limit if the levels are normally distributed with the measured mean and spread: an estimate, not a guarantee.
  "41ibrz": "Libro: 2.2.4.1 (control de producción, esquemas de muestreo de CISPR, ec. 2.1, tabla 2.1). Norma: CISPR 16-4-3 (consideraciones estadísticas para la conformidad de productos fabricados en serie).", // Book: 2.2.4.1 (production control, CISPR sampling schemes, eq. 2.1, Table 2.1). Standard: CISPR 16-4-3 (statistical considerations for compliance of mass-produced products).
  "1cycgiq": "Nivel de emisión [dBµV(/m)]", // Emission level [dBµV(/m)]
  "1ebesrb": "Parte de la producción por dB", // Share of production per dB
  "176990d": "nivel", // level
  "1chg6kw": "Dispersión estimada de la producción", // Estimated spread of production
  "1rty8kq": "Por encima del límite", // Above the limit
  "1tuwo9g": "X + kS", // X + kS
  "183lcrz": "k·S con S = # dB", // k·S with S = # dB
  "15b3egl": "su margen # dB", // your margin # dB
  "764yxq": "Unidades medidas, n", // Units measured, n
  "2tgckh": "Margen necesario bajo el límite [dB]", // Margin needed below the limit [dB]
  "11i5g05": "cumple la regla #/#: # dB bajo el límite", // meets the #/# rule: # dB below the limit
  "gc2id7": "Factor k", // Factor k
  "9g5l12": "para # unidades", // for # units
  "1p6h79c": "Margen necesario", // Margin needed
  "1ljl1g3": "su media está # dB bajo el límite", // your mean is # dB below the limit
  "cpqet6": "Media más alta que cumple", // Highest mean that passes
  "1cgxvpd": "con esta dispersión y # unidades", // with this spread and # units
  "ykglol": "Parte de la producción por encima del límite", // Share of production above the limit
  "1eswivb": "si los niveles siguen una distribución normal", // if the levels are normally distributed
  "4r9t0m": "# fallaron; la tabla # permite # de #", // # failed; Table # allows # in #
  "r99n4s": "cumple", // passes
  "djmr5o": "supera el límite en # dB", // exceeds the limit by # dB
  "1xpjr3w": "Ancho de banda del receptor, detector y tiempo de barrido", // Receiver bandwidth, detector and scan time
  "d8alld": "Tiempo de barrido", // Scan time
  "1bxtibi": "Cómo cambian el suelo de ruido y la lectura de señales de banda estrecha y de banda ancha con el ancho de banda de medida, y cuánto dura un barrido por pasos con cada detector, a partir de los anchos de banda y las constantes de tiempo de los detectores de CISPR 16.", // How the noise floor and the reading of narrowband and broadband signals change with the measuring bandwidth, and how long a stepped scan takes with each detector, from the CISPR 16 bandwidths and detector time constants.
  "1lrrevd": "Una señal de banda estrecha se lee igual en cualquier ancho de banda; el ruido y los impulsos se leen más altos en uno más ancho. Y un barrido de cuasipico, que avanza a media anchura de banda y espera lo suficiente para el detector, tarda casi una hora solo en la banda conducida.", // A narrowband signal reads the same in any bandwidth; noise and impulses read higher in a wider one. And a quasi-peak scan, stepping at half the bandwidth and dwelling long enough for the detector, takes close to an hour over the conducted band alone.
  "4uxrcp": "Frecuencia inicial", // Start frequency
  "u9kkco": "Barrido", // Scan
  "1bs6yfb": "Frecuencia final", // Stop frequency
  "1f63eg8": "Ancho de banda de medida (6 dB)", // Measuring bandwidth (6 dB)
  "14xj8og": "200 Hz (banda A)", // 200 Hz (band A)
  "b6k511": "9 kHz (banda B)", // 9 kHz (band B)
  "1ffjcxe": "120 kHz (bandas C y D)", // 120 kHz (bands C and D)
  "d8xany": "Tamaño del paso, como fracción del ancho de banda", // Step size, as a fraction of the bandwidth
  "8bmotu": "Pico", // Peak
  "38tski": "Cuasipico", // Quasi-peak
  "jzhdjc": "Promedio", // Average
  "l2ty4s": "Tiempo de permanencia en cada frecuencia", // Dwell time at each frequency
  "1dj0fi0": "Número de posiciones (alturas × ángulos × polarizaciones)", // Number of positions (heights × angles × polarisations)
  "jziar6": "Figura de ruido del receptor", // Receiver noise figure
  "177ed2m": "Señales", // Signals
  "n8pmp": "Nivel de la señal de banda estrecha", // Narrowband signal level
  "g0om8z": "Señal de banda ancha, lectura en el ancho de banda elegido", // Broadband signal, reading in the chosen bandwidth
  "f9y3pl": "Libro: cuasipico 150 kHz – 30 MHz, 3 constantes de tiempo (53 min)", // Book: quasi-peak 150 kHz – 30 MHz, 3 time constants (53 min)
  "1dwwkzb": "Prebarrido de pico 30 MHz – 1 GHz, 4 alturas × 8 ángulos × 2 polarizaciones", // Peak prescan 30 MHz – 1 GHz, 4 heights × 8 angles × 2 polarisations
  "1obs28d": "Cuasipico 30 MHz – 1 GHz, 1 s en señales desconocidas", // Quasi-peak 30 MHz – 1 GHz, 1 s on unknown signals
  "1g15zdv": "Promedio 150 kHz – 30 MHz, 1 ms de permanencia", // Average 150 kHz – 30 MHz, 1 ms dwell
  "12tygm4": "Pico 1 – 6 GHz, 1 MHz de ancho de banda", // Peak 1 – 6 GHz, 1 MHz bandwidth
  "pqecft": "Ancho de banda y ruido", // Bandwidth and noise
  "oeiz2q": "La potencia de ruido en un receptor crece con su ancho de banda (ec. 6.1); su suelo en una entrada de 50 Ω es", // The noise power in a receiver grows with its bandwidth (eq. 6.1); its floor in a 50 Ω input is
  "1b2wvc2": "así que pasar de 10 kHz a 120 kHz lo sube 10,8 dB, y desde 9 kHz 11,2 dB. Una señal de banda estrecha (un armónico de reloj) cabe en el ancho de banda y se lee igual en cualquier ancho de banda. Una señal de banda ancha es más ancha que el ancho de banda: el ruido aleatorio se lee 10 dB más alto por década de ancho de banda, y los impulsos con una frecuencia de repetición inferior al ancho de banda 20 dB más, porque el filtro del receptor convierte cada impulso en un pulso cuya altura crece con el ancho de banda.", // so going from 10 kHz to 120 kHz raises it by 10.8 dB, and from 9 kHz by 11.2 dB. A narrowband signal (a clock harmonic) fits inside the bandwidth and reads the same in any bandwidth. A broadband signal spreads wider than the bandwidth: random noise reads 10 dB higher per decade of bandwidth, and impulses with a repetition rate below the bandwidth 20 dB higher, because the receiver's filter turns each impulse into a pulse whose height grows with the bandwidth.
  "160umau": "Banda", // Band
  "198uyr6": "Rango", // Range
  "5lc0i": "Ancho de banda", // Bandwidth
  "n11lt4": "Carga QP", // QP charge
  "1n43ny4": "Descarga QP", // QP discharge
  "1m4qnl2": "Factor de sobrecarga", // Overload factor
  "13e9kb7": "Tabla 6.1, detector de cuasipico de CISPR 16-1-1. Por encima de 1 GHz solo se usan detectores de pico y de promedio, con un ancho de banda de 1 MHz.", // Table 6.1, CISPR 16-1-1 quasi-peak detector. Above 1 GHz only peak and average detectors are used, with a 1 MHz bandwidth.
  "10lbhbx": "Avanzar aproximadamente a media anchura de banda (0,6 es el óptimo para la forma del filtro CISPR) cubre la banda sin huecos. Un detector de cuasipico necesita unas tres constantes de tiempo de descarga para estabilizarse, lo que en 150 kHz – 30 MHz con pasos de 4,5 kHz da 53 minutos; para señales desconocidas el libro recomienda al menos 1 s. Un detector de promedio solo necesita alrededor de 1 ms donde importa, por encima de una frecuencia de repetición de 1,8 kHz.", // Stepping at about half the bandwidth (0.6 is the optimum for the CISPR filter shape) covers the band without gaps. A quasi-peak detector needs about three discharge time constants to settle, which over 150 kHz – 30 MHz in 4.5 kHz steps gives 53 minutes; for unknown signals the book recommends at least 1 s. An average detector needs only about 1 ms where it matters, above a repetition rate of 1.8 kHz.
  "1gf55of": "Barra rápido con el detector de pico y mida luego solo las frecuencias cercanas al límite con cuasipico y promedio: la lectura de pico nunca es menor que ninguna de las dos.", // Scan fast with the peak detector, then measure only the frequencies close to the limit with quasi-peak and average: the peak reading is never lower than either.
  "1qxx447": "En un ensayo radiado el tiempo de barrido se multiplica por cada altura de antena, ángulo de la mesa giratoria y polarización; un prebarrido de pico lo hace viable.", // On a radiated test the scan time is multiplied by every antenna height, turntable angle and polarisation; a peak prescan makes that practical.
  "1ql5zlz": "Un ancho de banda más estrecho baja el suelo de ruido pero no una señal de banda estrecha: úselo para saber si una señal es real o ruido. La medida de conformidad debe usar el ancho de banda de la norma.", // A narrower bandwidth lowers the noise floor but does not lower a narrowband signal: use it to tell whether a signal is real or noise. The compliance measurement must use the standard's bandwidth.
  "6s3ph4": "Las señales que van y vienen (una ráfaga cada pocos segundos) necesitan un tiempo de permanencia al menos igual a su periodo de repetición, o un barrido lento las perderá.", // Signals that come and go (a burst every few seconds) need a dwell time at least as long as their repetition period, or a slow scan will miss them.
  "u24cy5": "Las lecturas de banda ancha siguen las pendientes ideales para ruido aleatorio y para impulsos con una frecuencia de repetición muy inferior al ancho de banda. Las señales reales quedan entre ambas, y los detectores de cuasipico y de promedio ponderan las señales impulsivas según su frecuencia de repetición (fig. 6.3).", // The broadband readings follow the ideal slopes for random noise and for impulses with a repetition rate well below the bandwidth. Real signals lie in between, and the quasi-peak and average detectors weight impulsive signals by their repetition rate (Fig. 6.3).
  "1e4umov": "Libro: 6.1.3.1 (ancho de banda, ec. 6.1, tabla 6.1), 6.1.3.2 (detectores, fig. 6.3), 6.1.3.4 (tiempo de medida, ec. 6.2). Receptor: CISPR 16-1-1.", // Book: 6.1.3.1 (bandwidth, eq. 6.1, Table 6.1), 6.1.3.2 (detectors, Fig. 6.3), 6.1.3.4 (measurement time, eq. 6.2). Receiver: CISPR 16-1-1.
  "7oz141": "Ancho de banda de medida [Hz]", // Measuring bandwidth [Hz]
  "a2oiva": "Lectura [dBµV]", // Reading [dBµV]
  "vds2b7": "Señal de banda estrecha", // Narrowband signal
  "z4uoz5": "Ruido aleatorio (# dB/década)", // Random noise (# dB/decade)
  "l4in7w": "Impulsos (# dB/década)", // Impulses (# dB/decade)
  "7exxa0": "Suelo de ruido del receptor", // Receiver noise floor
  "j9s4qh": "Tiempo de permanencia [s]", // Dwell time [s]
  "hpv3mc": "Tiempo de barrido [s]", // Scan time [s]
  "14pf2i3": "permanencia", // dwell
  "1xw3q0w": "Este rango y paso", // This span and step
  "m2k5fc": "# frecuencias × #", // # frequencies × #
  "1mxszis": "Pasos", // Steps
  "d7715q": "cada uno de # en #", // # each over #
  "114cafj": "Suelo de ruido", // Noise floor
  "1nrig7u": "en # con NF # dB; # → # añade # dB (ec. #)", // in # with NF # dB; # → # adds # dB (eq. #)
  "1l4s7sj": "Banda CISPR al inicio", // CISPR band at the start
  "1tno274": "ancho de banda #; descarga de cuasipico #, # constantes de tiempo #", // bandwidth #; quasi-peak discharge #, # time constants #
  "1ypg3ss": "esta banda pide #", // this band asks for #
  "l6s4bn": "como pide la norma", // as the standard asks
  "1b08ako": "# por posición × # posiciones", // # per position × # positions
  "11pz3md": "ancho de banda #; solo pico y promedio", // bandwidth #; peak and average only
  "1w7po8r": "no es el ancho de banda de la norma", // not the standard bandwidth
  "mui74f": "Supresores de transitorios: varistor, diodo TVS, tubo de gas", // Transient suppressors: varistor, TVS diode, gas tube
  "3602g8": "Supresores", // Suppressors
  "1wpb3wi": "La corriente, la tensión de limitación y la energía de un varistor, un diodo TVS o un tubo de descarga de gas ante un surge o una onda oscilatoria, resueltas frente a la impedancia de fuente, con las comprobaciones de tensión de trabajo, valores nominales y lo que soporta el circuito protegido.", // The current, clamping voltage and energy of a varistor, a TVS diode or a gas discharge tube in a surge or ring wave, solved against the source impedance, with the checks on working voltage, ratings and what the protected circuit can withstand.
  "5xhnbz": "Un supresor debe quedar al margen a la tensión de trabajo más alta, luego limitar el transitorio por debajo de lo que soporta el circuito, y sobrevivir a la energía que absorbe. La impedancia de fuente del transitorio decide la corriente.", // A suppressor must stay out of the way at the highest working voltage, then clamp the transient below what the circuit can take, and survive the energy it absorbs. The source impedance of the transient decides the current.
  "bq9bz1": "Transitorio", // Transient
  "13u0pc": "Surge 1,2/50 µs – 8/20 µs (IEC 61000-4-5)", // Surge 1.2/50 µs – 8/20 µs (IEC 61000-4-5)
  "18t9bn7": "Onda oscilatoria 0,5 µs – 100 kHz (IEEE C62.41)", // Ring wave 0.5 µs – 100 kHz (IEEE C62.41)
  "gbmer0": "Tensión de pico en circuito abierto", // Open-circuit peak voltage
  "6uxaor": "Impedancia de fuente (2, 12 o 42 Ω para IEC; 30 Ω o 12 Ω para la onda oscilatoria)", // Source impedance (2, 12 or 42 Ω for IEC; 30 Ω or 12 Ω for the ring wave)
  "13o5dor": "Supresor", // Suppressor
  "sioclm": "Varistor de óxido metálico", // Metal-oxide varistor
  "cuzf6e": "Diodo TVS (zener)", // TVS (zener) diode
  "1mxzmg4": "Tubo de descarga de gas", // Gas discharge tube
  "s9fcsi": "Tensión del varistor a 1 mA, o tensión de ruptura del TVS", // Varistor voltage at 1 mA, or TVS breakdown voltage
  "1ofav8n": "Tensión de limitación a la corriente de prueba (hoja de datos)", // Clamping voltage at the test current (datasheet)
  "qxfycf": "Corriente de prueba para la tensión de limitación", // Test current for the clamping voltage
  "17r88bw": "Tubo de gas: tensión de cebado al impulso", // Gas tube: impulse sparkover voltage
  "1cxdpbw": "Tubo de gas: tensión de arco", // Gas tube: arc voltage
  "abtala": "Corriente de pico nominal, 8/20 µs", // Rated peak current, 8/20 µs
  "1blhszr": "Energía nominal", // Rated energy
  "26j8y6": "La tensión de trabajo es", // Working voltage is
  "2387oz": "Red alterna, eficaz", // AC mains, rms
  "1tfy21g": "Continua o señal, pico", // DC or signal, peak
  "dmckg6": "Tensión de trabajo más alta", // Highest working voltage
  "1xcxz5g": "Tensión que soporta el circuito protegido", // Voltage the protected circuit withstands
  "ivgsw5": "Inductancia de los terminales y pistas del supresor", // Inductance of the suppressor leads and tracks
  "1gjgkvf": "Red, 2 kV entre líneas (2 Ω), varistor de 275 V", // Mains, 2 kV line to line (2 Ω), 275 V varistor
  "lys2ms": "Red, 4 kV de línea a tierra (12 Ω), varistor de 275 V", // Mains, 4 kV line to earth (12 Ω), 275 V varistor
  "6wydyw": "Libro tabla 13.3: circuito derivado largo, onda oscilatoria 6 kV / 200 A, limitación a 500 V", // Book Table 13.3: long branch circuit, 6 kV / 200 A ring wave, 500 V clamp
  "1ioyn8r": "Libro tabla 13.3: alimentador principal, 6 kV / 3 kA, 8/20 µs, limitación a 500 V", // Book Table 13.3: major feeder, 6 kV / 3 kA, 8/20 µs, 500 V clamp
  "z6woy9": "Entrada de 24 V CC, 1 kV a través de 42 Ω, diodo TVS de 33 V", // 24 V DC input, 1 kV over 42 Ω, 33 V TVS diode
  "1rzx66n": "Línea de señal exterior, 4 kV a través de 42 Ω, tubo de gas de 230 V", // Outdoor signal line, 4 kV over 42 Ω, 230 V gas tube
  "1rn3fyr": "Recta de carga y limitación", // Load line and clamp
  "fmmol1": "El supresor está entre los conductores de la línea (fig. 13.33). El generador de transitorios es una tensión en circuito abierto v(t) detrás de una impedancia de fuente Z<sub>S</sub>, así que en cada instante la corriente resuelve", // The suppressor sits across the line (Fig. 13.33). The transient generator is an open-circuit voltage v(t) behind a source impedance Z<sub>S</sub>, so at every instant the current solves
  "wjhh9n": "con la característica del dispositivo: un varistor es una ley de potencia por sus dos puntos de la hoja de datos, un diodo TVS una tensión de ruptura más una resistencia dinámica, y un tubo de gas está abierto hasta que la tensión alcanza su tensión de cebado, y luego es un arco de unos 20 V.", // with the device's characteristic: a varistor is a power law through its two datasheet points, a TVS diode a breakdown voltage plus a dynamic resistance, and a gas tube is open until the voltage reaches its sparkover voltage, then an arc of about 20 V.
  "1vn79ar": "La energía que absorbe el dispositivo es ∫ V<sub>clamp</sub>·i dt. El surge es la onda combinada de IEC 61000-4-5: su corriente de cortocircuito, 8/20 µs, impulsa el dispositivo, y su tensión en circuito abierto, 1,2/50 µs, es lo que ve el circuito antes de que el dispositivo conduzca. La onda oscilatoria es la onda de 0,5 µs – 100 kHz de IEEE C62.41 para el cableado de red interior.", // The energy the device absorbs is ∫ V<sub>clamp</sub>·i dt. The surge is the IEC 61000-4-5 combination wave: its short-circuit current, 8/20 µs, drives the device, and its open-circuit voltage, 1.2/50 µs, is what the circuit sees before the device conducts. The ring wave is the 0.5 µs – 100 kHz wave of IEEE C62.41 for indoor mains wiring.
  "b5bdpp": "Las tres comprobaciones", // The three checks
  "1rdo06v": "1. A la tensión de trabajo más alta el dispositivo no debe conducir: la fuga del varistor en la cresta debe estar muy por debajo de 1 mA, y la ruptura del TVS por encima de la cresta. 2. La tensión de limitación, más L·di/dt en los terminales, debe quedar por debajo de lo que soporta el circuito protegido. 3. La corriente de pico y la energía deben estar dentro de los valores nominales del dispositivo, con margen para surges repetidos.", // 1. At the highest working voltage the device must not conduct: the varistor's leakage at the crest should be well below 1 mA, the TVS's breakdown above the crest. 2. The clamping voltage, plus L·di/dt across the leads, must stay below what the protected circuit withstands. 3. The peak current and energy must be within the device's ratings, with margin for repeated surges.
  "1m2zofh": "Tipo", // Type
  "149rxdd": "Fuga", // Leakage
  "i4rped": "Corriente subsiguiente", // Follow current
  "17on9oi": "Tensión de limitación", // Clamp voltage
  "nrnldq": "Respuesta", // Response
  "1uco6eo": "Varistor de ZnO", // ZnO varistor
  "1fzsi68": "moderada", // moderate
  "r90oai": "no", // no
  "ew9h86": "media", // medium
  "h5yol9": "alta", // high
  "6lgzr": "Zener (TVS)", // Zener (TVS)
  "m0aa9t": "baja", // low
  "12ztmh": "baja a media", // low to medium
  "pr3cf": "rápida", // fast
  "rvgw7n": "Explosor, GDT", // Spark gap, GDT
  "12osqxv": "nula", // zero
  "ltbyq8": "sí", // yes
  "y1b0r5": "cebado alto, limitación baja", // high ignition, low clamp
  "zxftdv": "muy baja", // very low
  "ueleig": "lenta", // slow
  "18mrwwj": "Tabla 13.4 del libro. La tabla 13.3 sugiere diseñar para 0,8 J (circuitos derivados largos, onda oscilatoria 6 kV / 200 A, limitación a 500 V) y 40 J (alimentadores principales, 6 kV / 3 kA, 8/20 µs): más de lo que da este modelo de forma de onda para la misma limitación, así que las cifras del libro incluyen margen.", // Table 13.4 of the book. Table 13.3 suggests designing for 0.8 J (long branch circuits, 6 kV / 200 A ring wave, 500 V clamp) and 40 J (major feeders, 6 kV / 3 kA, 8/20 µs): more than this waveform model gives for the same clamp, so the book's figures include margin.
  "1yaxibl": "Ponga el supresor donde entra el transitorio, con conexiones cortas y directas a la línea y a la masa a la que deriva: 1 cm de terminal son unos 10 nH.", // Put the suppressor where the transient enters, with short, direct connections to the line and to the ground it diverts to: 1 cm of lead is about 10 nH.
  "1dp6evs": "Combine tipos para líneas expuestas a rayos: un tubo de gas para la energía, una resistencia o bobina en serie, y luego un diodo TVS para limitar lo que pasa durante el cebado lento del tubo.", // Combine types for lines that see lightning: a gas tube to take the energy, a series resistor or inductor, then a TVS diode to clamp what gets past the tube's slow ignition.
  "1yyztxv": "Un tubo de gas en una línea de red o de continua alimentada sigue conduciendo tras el surge, porque su tensión de arco está por debajo de la alimentación: ponga un varistor en serie con él.", // A gas tube across a mains or a powered DC line keeps conducting after the surge, because its arc voltage is below the supply: put a varistor in series with it.
  "1a69xgd": "Un varistor envejece con cada surge grande y su fuga aumenta. Elija uno especificado para muchos más surges de los que aplica el ensayo, y protéjalo con un fusible para que un fallo no se convierta en un incendio.", // A varistor ages with every large surge and its leakage rises. Choose one rated for many more surges than the test applies, and fuse it so that a failure does not become a fire.
  "7k4bka": "Los supresores a tierra en la red aumentan la corriente de fuga y pueden necesitar la aprobación de la norma de seguridad.", // Earthed suppressors on the mains add to the leakage current and may need the safety standard's approval.
  "2l85mf": "El generador se modela como su tensión en circuito abierto y su corriente de cortocircuito detrás de una resistencia; el generador híbrido real es una red RLC y sus formas de onda cambian con la carga. Los modelos de los dispositivos se ajustan a dos puntos de la hoja de datos e ignoran la temperatura, el envejecimiento y el sobreimpulso de la respuesta de un varistor. Compruebe el resultado con los datos de selección del fabricante.", // The generator is modelled as its open-circuit voltage and short-circuit current behind a resistance; the real hybrid generator is an RLC network and its waveforms change with the load. The device models are fitted to two datasheet points and ignore temperature, ageing and the overshoot of a varistor's response. Check the result with the device maker's selection data.
  "mu3di4": "Libro: 13.2.5 (supresión de transitorios, figs. 13.32–13.33, tablas 13.3–13.4), 13.2.5.1 (montaje, fig. 13.34), 10.3.2 (transitorios). Formas de onda: IEC 61000-4-5:2014, IEEE C62.41.2-2002.", // Book: 13.2.5 (transient suppression, Figs. 13.32–13.33, Tables 13.3–13.4), 13.2.5.1 (layout, Fig. 13.34), 10.3.2 (transients). Waveforms: IEC 61000-4-5:2014, IEEE C62.41.2-2002.
  "1isg3m": "soporta #", // withstand #
  "1h2sxt6": "Sin el supresor", // Without the suppressor
  "1p4s9r2": "En el circuito protegido", // Across the protected circuit
  "1he9zbi": "Corriente del supresor", // Suppressor current
  "v5omew": "Característica del dispositivo", // Device characteristic
  "16l8ik7": "Recta de carga de la fuente en el pico", // Source load line at the peak
  "7k2vv9": "Pico en el circuito protegido", // Peak across the protected circuit
  "jeuphh": "limitación # + L·di/dt #; soporta #", // clamp # + L·di/dt #; withstands #
  "1k2feh8": "nominal #; cortocircuito #", // rated #; short-circuit #
  "okrwnj": "Energía absorbida", // Energy absorbed
  "1ecinml": "nominal # J", // rated # J
  "a3kybe": "A la tensión de trabajo", // At the working voltage
  "11yjdlz": "fuga en el pico de trabajo #; manténgala por debajo de #", // leakage at the working peak #; keep it below #
  "9c7pnc": "di/dt más abrupto", // Steepest di/dt
  "dx5bxq": "# en # nH de terminales", // # across # nH of leads
  "1iscze4": "ruptura # frente a # × el pico de trabajo #", // breakdown # against # × the working peak #
  "115f9rj": "Correcto", // OK
  "1do0dss": "Arco del tubo de gas", // Gas tube arc
  "19pdux2": "la tensión de arco está por encima de la tensión de trabajo, así que el arco se apaga", // the arc voltage is above the working voltage, so the arc goes out
  "1p5ask9": "el arco (#) está por debajo del pico de trabajo #: ponga un varistor o un limitador de corriente en serie", // the arc (#) is below the working peak #: put a varistor or a current limit in series
  "ezra9h": "corriente subsiguiente", // follow current
  "1belcez": "Espectro de una forma de onda medida", // Spectrum of a measured waveform
  "qyz9ht": "Espectro de forma de onda", // Waveform spectrum
  "6vjjze": "Pegue o cargue un periodo de una forma de onda de un osciloscopio (CSV) y obtenga su espectro de armónicos, comparado con la envolvente del trapecio que se ajusta a ella: lo que las oscilaciones y el sobreimpulso añaden a las emisiones.", // Paste or load one period of a waveform from an oscilloscope (CSV) and get its harmonic spectrum, compared with the envelope of the trapezoid that fits it: what ringing and overshoot add to the emissions.
  "1o1pqjw": "El modelo del trapecio da la envolvente de un flanco ideal. Una forma de onda real oscila, tiene sobreimpulso y una cola lenta, y eso aparece como picos por encima de la envolvente a la frecuencia de oscilación.", // The trapezoid model gives the envelope of an ideal edge. A real waveform rings, overshoots and has a slow tail, and these show up as peaks above the envelope at the ringing frequency.
  "hki9qd": "Datos", // Data
  "e5so1x": "Muestras pegadas o cargadas", // Pasted or loaded samples
  "1r68w0j": "Ejemplo: reloj con oscilaciones", // Example: clock with ringing
  "auuzp5": "Ejemplo: nodo de conmutación de un convertidor", // Example: converter switch node
  "1bi2j44": "Ejemplo: trapecio ideal", // Example: ideal trapezoid
  "1m8wyo9": "Intervalo de muestreo, si solo hay una columna", // Sample spacing, if there is only one column
  "5y7py5": "Las muestras son", // The samples are
  "ihq7ju": "Multiplicar por (relación de la sonda, shunt 1/R)", // Multiply by (probe ratio, shunt 1/R)
  "y3nm7b": "El registro es", // The record is
  "prbm3g": "Exactamente un periodo (sin ventana)", // Exactly one period (no window)
  "ygd7": "No exactamente un periodo (ventana de Hann)", // Not exactly one period (Hann window)
  "1cge0hu": "Frecuencia a leer", // Frequency to read
  "16kzus1": "Ejemplo: reloj de 25 MHz con oscilación a 600 MHz", // Example: 25 MHz clock with ringing at 600 MHz
  "1oyrsvb": "Ejemplo: nodo de conmutación de un convertidor de 100 kHz, 48 V", // Example: switch node of a 100 kHz converter, 48 V
  "19hsl4": "Ejemplo: trapecio ideal, 10 MHz, flancos de 5 ns", // Example: ideal trapezoid, 10 MHz, 5 ns edges
  "ss6w08": "Sus propias muestras, de una sonda 10:1", // Your own samples, from a probe 10:1
  "1f23npf": "De muestras a armónicos", // From samples to harmonics
  "h6dom9": "Si el registro es un periodo T de una forma de onda repetitiva, la transformada discreta de Fourier de sus N muestras da directamente la serie de Fourier del apén. D.7: el armónico n está en n/T, y su amplitud de pico es", // If the record is one period T of a repetitive waveform, the discrete Fourier transform of its N samples gives the Fourier series of App. D.7 directly: harmonic n lies at n/T, and its peak amplitude is
  "11hhndo": "Las muestras se remuestrean a una potencia de dos y se transforman con una FFT. La frecuencia más alta es la mitad de la frecuencia de muestreo; para un flanco con tiempo de subida t<sub>r</sub>, muestree al menos cada t<sub>r</sub>/5 para ver el espectro hasta 1/πt<sub>r</sub> y más allá.", // The samples are resampled to a power of two and transformed with an FFT. The highest frequency is half the sample rate; for an edge of rise time t<sub>r</sub>, sample at least every t<sub>r</sub>/5 to see the spectrum to 1/πt<sub>r</sub> and beyond.
  "1e8rfj8": "El trapecio ajustado", // The fitted trapezoid
  "xyyz3p": "A partir de las muestras, la página mide la amplitud pico a pico, los tiempos de subida y bajada del 10–90 % y la anchura a media amplitud, y dibuja la envolvente del trapecio con esos valores (§12.1.1): plana hasta 1/(πτ), −20 dB/década hasta 1/(πt<sub>r</sub>), luego −40 dB/década. Donde los armónicos reales la superan, algo de la forma de onda que el trapecio no tiene, normalmente oscilaciones, está produciendo las emisiones.", // From the samples, the page measures the peak-to-peak amplitude, the 10–90 % rise and fall times and the width at half amplitude, and draws the envelope of the trapezoid with those values (§12.1.1): flat to 1/(πτ), −20 dB/decade to 1/(πt<sub>r</sub>), then −40 dB/decade. Where the real harmonics rise above it, something in the waveform that the trapezoid does not have, usually ringing, is making the emissions.
  "1j6xi6k": "Un periodo o no", // One period or not
  "1o4o3ab": "Si el registro no es exactamente un periodo, el salto entre su final y su inicio añade un flanco falso, y los armónicos se emborronan. Una ventana de Hann lleva ambos extremos a cero y oculta el salto, a costa de picos más anchos; las amplitudes se corrigen por la pérdida de la ventana.", // If the record is not exactly one period, the jump between its end and its start adds a false edge, and the harmonics smear. A Hann window tapers both ends to zero and hides the jump, at the cost of wider peaks; the amplitudes are corrected for the window's loss.
  "44v2an": "Mida con un muelle de masa corto en la sonda, no con el cable de masa largo: la inductancia del cable resuena con la capacidad de la sonda a unos cientos de MHz y añade un pico que no está en el circuito.", // Measure with a short ground spring on the probe, not the long ground lead: the lead's inductance rings with the probe's capacitance at a few hundred MHz and adds a peak that is not in the circuit.
  "e9h1zi": "Las oscilaciones en un nodo de conmutación aparecen como un pico a la frecuencia de oscilación, muy por encima de la envolvente del trapecio. Un snubber o una resistencia de puerta que las amortigüe baja ahí las emisiones más que un flanco más lento.", // Ringing at a switch node shows as a peak at the ringing frequency, well above the trapezoid's envelope. A snubber or a gate resistor that damps it lowers the emissions there more than a slower edge would.
  "16zzqf1": "Para una corriente, mida en un shunt conocido o con una sonda de corriente, e introduzca su factor de transferencia como multiplicador.", // For a current, measure across a known shunt or with a current probe, and enter its transfer factor as the multiplier.
  "1ntqdki": "Los niveles son las amplitudes de los armónicos de la propia forma de onda, en dBµV (o dBµA). Lo que aparece en una LISN o una antena depende del camino de acoplamiento; use para ello la estimación de emisiones o el modelo de LISN. Un receptor con un ancho de banda de 9 o 120 kHz suma los armónicos que caen en su ancho de banda.", // The levels are the amplitudes of the harmonics of the waveform itself, in dBµV (or dBµA). What appears at a LISN or an antenna depends on the coupling path; use the emissions estimate or the LISN model for that. A receiver with a 9 or 120 kHz bandwidth adds harmonics that fall in its bandwidth.
  "18n7tcs": "Libro: apén. D.7 (serie de Fourier), 12.1.1 (el espectro del trapecio, fig. 12.1).", // Book: App. D.7 (Fourier series), 12.1.1 (the trapezoid spectrum, Fig. 12.1).
  "110bbeh": "Se muestra un ejemplo; escriba o pegue en el cuadro para usar los suyos.", // Showing an example; type or paste into the box to use your own.
  "1gqbz4y": "Valor [V]", // Value [V]
  "15s7j2r": "Envolvente del trapecio ajustado", // Envelope of the fitted trapezoid
  "yx9tlm": "Armónico más cercano a la frecuencia a leer", // Harmonic nearest the frequency to read
  "1gkle8k": "armónico # a #: #", // harmonic # at #: #
  "u7dqkv": "periodo #, # muestras cada #; hasta #", // period #, # samples every #; up to #
  "1400ty1": "Trapecio ajustado", // Fitted trapezoid
  "vmjiwa": "de techo a base (pico a pico #); subida #, bajada #, ciclo de trabajo # %", // top to base (peak to peak #); rise #, fall #, duty # %
  "311zvc": "Lo que más supera la envolvente", // Most above the envelope
  "nxymfl": "a #: oscilación o sobreimpulso", // at #: ringing or overshoot
  "18rwzao": "Muestreo", // Sampling
  "91zn5b": "# muestras en el flanco de subida; se necesitan # o más", // # samples on the rising edge; # or more are needed
  "jah40q": "Pegue al menos 8 muestras, o elija un ejemplo.", // Paste at least 8 samples, or choose an example.
  "y1y3f2": "Sin datos", // No data
  "13ra6vw": "Muestras", // Samples
  "fcp9vz": "pegue o cargue una forma de onda", // paste or load a waveform
  "1gsctfp": "Valor [A]", // Value [A]
  "1dw4k8q": "Corriente", // Current
  // v1.4
  "yxhccj": "En una frase", // In one sentence
  "pcl1hg": "Continuar con", // Continue with
  "1yc7mn1": "Primero prediga, luego compruebe", // Predict, then check
  "1c7r8bb": "Probar", // Try it
  "ootbe7": "Otra vez", // Again
  "1fydf1y": "Hay valores de ejemplo cargados.", // Example values are loaded.
  "qb37dg": "Recuperar mis entradas", // Put my inputs back
  "18fqem7": "Conservar estos", // Keep these
  "1e30p3g": "Ejemplo resuelto, paso # de #", // Worked example, step # of #
  "1hzmxtu": "Atrás", // Back
  "1bhqoze": "Paso siguiente", // Next step
  "1bnyhn9": "Salir del ejemplo", // Leave the example
  "185ucaa": "Terminar", // Finish
  "1esoh6h": "Hacer el recorrido", // Take the tour
  "1rrxv6z": "<b>¿Es nuevo aquí?</b> Un recorrido de un minuto muestra dónde está todo.", // <b>New here?</b> A one-minute tour shows where everything is.
  "13g1wjf": "No, gracias", // No thanks
  "1nccmit": "Saltar el recorrido", // Skip the tour
  "1padbm0": "Siguiente", // Next
  "13cn9g1": "Hecho", // Done
  "134v75m": "Paso # de #", // Step # of #
  "168ocb5": "Elija una calculadora", // Pick a calculator
  "1x5tdqd": "Entradas y preajustes", // Inputs and presets
  "65ww37": "Cambie cualquier valor en el campo o con el deslizador. Los preajustes cargan ejemplos resueltos del libro. Sus entradas se guardan en este navegador, también tras recargar.", // Change any value with the field or the slider. Presets load worked examples from the book.
  "17jx85x": "Resultados", // Results
  "x9hkye": "Los resultados clave se actualizan mientras escribe. Un valor en rojo incumple un requisito o una regla de diseño; el texto pequeño bajo cada valor dice cómo se obtuvo.", // The key results update as you type. A red value breaks a requirement or a design rule; the
  "mp0vu5": "Pequeños experimentos: adivine primero la respuesta y luego pulse el botón. Se cargan los valores del ejemplo, y puede recuperar sus propias entradas cuando quiera.", // Small experiments: guess the answer first, then press the button. The example values are l
  "1cs0rdv": "Gráficas", // Plots
  "x1iw4z": "Pase el ratón sobre una gráfica, o tóquela, para leer valores. El botón de la esquina descarga los datos representados como CSV.", // Hover over a plot, or touch it, to read values. The button in the corner downloads the plo
  "jr4rd6": "Animaciones", // Animations
  "b1zmjl": "Muchos módulos muestran la física en movimiento, calculada a partir de sus entradas. Reproduzca, pause, arrastre el deslizador de tiempo o cambie la velocidad. Solo se ejecutan mientras están en pantalla.", // Many modules show the physics in motion, computed from your inputs. Play, pause, drag the 
  "8kq6dd": "Comparar, compartir e imprimir", // Compare, share and print
  "1lsenh5": "Guarde un diseño como referencia para verlo junto a sus cambios. Un enlace compartido lleva todas las entradas del módulo, e imprimir da un informe limpio con las entradas.", // Keep a design as a reference to see it next to your changes. A share link carries all inpu
  "e8giz8": "La física detrás", // The physics behind it
  "4td0ca": "Bajo la calculadora, cada módulo explica su modelo, las ecuaciones y las reglas de diseño del libro, con los números de sección para consultarlas.", // Below the calculator, each module explains its model, the equations and the book's design 
  "iec1b4": "Idioma, ayuda y tema", // Language, help and theme
  "15gjhiy": "Cambie aquí el idioma o entre claro y oscuro. Acerca de da contexto y vuelve a iniciar este recorrido. El archivo de diseño de la página de resumen guarda todos los módulos a la vez.", // Switch the language or between light and dark here. About has background and starts this t
  "1lrfcr9": "Todas las calculadoras", // All calculators
  "1yi8ahg": "Un flanco pasa junto al conductor vecino", // An edge passes the neighbour
  "co2gt6": "Solo hay acoplamiento mientras cambian la tensión y la corriente. La corriente capacitiva se reparte entre los dos extremos y la tensión inductiva empuja la corriente en un solo sentido, así que ambas se suman en el extremo cercano y se restan en el lejano.", // Coupling happens only while the voltage and current change. The capacitive current splits 
  "f53a9x": "línea fuente: suben la tensión y la corriente", // source line: voltage and current step up
  "1gpn3rn": "capacitivo: en ambos sentidos", // capacitive: both ways
  "1xli6z5": "inductivo: en un sentido", // inductive: one way
  "1qpspw8": "Un escalón de tensión en un conductor empuja un pulso hacia su vecino, visible en ambos extremos", // A voltage step on one conductor pushes a pulse into its neighbour, seen at both ends
  "525crr": "estable: no hay acoplamiento", // steady: nothing couples
  "1ye7sta": "durante el flanco, entra corriente en el conductor vecino", // during the edge, current flows into the neighbour
  "1er96wo": "estable de nuevo: la diafonía ha terminado", // steady again: the crosstalk is over
  "9hmlu8": "Una onda pasa sobre la línea", // A wave rolls over the line
  "1o2e89": "Las flechas muestran el campo eléctrico en un instante y la barra, la tensión en la carga para la dirección que elija. La altura de la barra compara las tres direcciones.", // Arrows show the electric field at one moment, the bar the voltage at the load for the dire
  "vxfwar": "tensión en la carga", // load voltage
  "o4zyv5": "línea # = # λ", // line # = # λ
  "ongs5q": "toda la línea recibe el empuje en el mismo instante", // the whole line is pushed at the same moment
  "1ysrwuf": "Flechas de campo de una onda que pasa sobre una línea de dos hilos, y la tensión que dejan en la carga", // Field arrows of a passing wave over a two-wire line, and the voltage they leave at the loa
  "mpg6fe": "# a #/m", // # at #/m
  "1m8ue79": "E vertical, onda desde el lado", // E vertical, wave from the side
  "1n1os6t": "E vertical, onda a lo largo de la línea", // E vertical, wave along the line
  "11fxg0u": "E a lo largo de los hilos, onda desde arriba", // E along the wires, wave from above
  "5bwa8": "la onda recorre la línea: el empuje llega más tarde al extremo lejano", // the wave runs along the line: the push arrives later at the far end
  "1gw9i0p": "E a lo largo de los hilos: ambos hilos reciben casi el mismo empuje, solo cuenta la diferencia", // E along the wires: both wires get nearly the same push, only the difference counts
  "1dlvtrx": "El hilo como antena", // The wire as an antenna
  "ben3b9": "La frecuencia sube hasta que el hilo pasa de medir una décima de longitud de onda a dos y media. A media longitud de onda la corriente encaja justo en el cable: entra en resonancia, y una pequeña tensión de ruido produce una gran corriente. Muy por encima, el diagrama se divide en lóbulos. La curva de campo supone la misma corriente máxima a cada frecuencia.", // The frequency rises from a tenth of a wavelength to two and a half. At half a wavelength t
  "1qavoqx": "corriente a lo largo del cable", // current along the cable
  "1ygi7gy": "diagrama de radiación", // radiation pattern
  "12uc04q": "campo más intenso", // strongest field
  "a3qjjq": "# a #", // # to #
  "1b1aq83": "longitud del cable #", // cable length #
  "1uebgf8": "La corriente a lo largo de un cable, su diagrama de radiación y el campo más intenso mientras sube la frecuencia", // The current along a cable, its radiation pattern and the strongest field while the frequen
  "m5b0ig": "L = # λ a #", // L = # λ at #
  "rxruod": "corto: una antena débil, un lóbulo ancho", // short: a weak antenna, one broad lobe
  "wbq9fa": "media onda: el cable resuena", // half a wave: the cable resonates
  "vanz7a": "largo: varios lóbulos en distintas direcciones", // long: several lobes in different directions
  "1aiakov": "Una onda llega al blindaje", // A wave meets the shield
  "1sjsbxf": "El metal refleja casi toda la onda, y lo que entra se extingue en unas pocas profundidades de penetración. A la ranura no le importa el metal: deja pasar el campo, y más cuanto más se acerca su longitud a media longitud de onda. Dibujo esquemático; los números salen de sus entradas.", // The metal reflects nearly all of the wave, and what enters dies out within a few skin dept
  "1xi9x22": "onda incidente", // incoming wave
  "o3fn60": "onda reflejada", // reflected wave
  "1rmi2oc": "detrás del blindaje: # dB", // behind the shield: # dB
  "p0xylt": "ranura #, λ/# = #", // slot #, λ/# = #
  "pxago6": "dentro del metal, primeras # de # profundidades de penetración: # dB en todo el espesor", // inside the metal, first # of # skin depths: # dB over the whole thickness
  "7qfxqd": "Una onda llega desde la izquierda, se refleja en el blindaje y se filtra por la ranura", // A wave comes in from the left, is reflected by the shield and leaks through the slot
  "ikxz5c": "la ranura deja pasar más que el metal", // the slot leaks more than the metal
  "1mivy5h": "Del pulso a los armónicos", // From pulse to harmonics
  "1c0roos": "Cada armónico añade una onda sinusoidal. Unos pocos ya dan al pulso su forma; los altos solo hacen más abruptos los flancos. Por eso un flanco más lento elimina armónicos altos y deja la señal utilizable.", // Each harmonic adds one sine wave. A few of them already give the pulse its shape; the high
  "4uhusd": "Suma de los armónicos hasta ahora", // Sum of the harmonics so far
  "dbf6f4": "Armónicos, margen de 60 dB", // Harmonics, 60 dB range
  "11d1y7p": "Un pulso de reloj construido con sus armónicos, junto a las barras de su espectro", // A clock pulse built up from its harmonics, next to the bars of its spectrum
  "1yevaem": "armónicos # a #", // harmonics # to #
  "1q4hh85": "Una sobretensión llega al supresor", // A surge meets the suppressor
  "1nvn1q5": "El tiempo avanza despacio al principio para que se vea el frente de la sobretensión. El supresor conduce la corriente. La tensión que ve su circuito es la de limitación más la caída en los terminales, que el resultado incluye.", // Time runs slowly at first, so that the front of the surge can be seen. The suppressor carr
  "1b4qhjs": "impedancia de la fuente", // source impedance
  "68swob": "supresor", // suppressor
  "1ku2whd": "su circuito", // your circuit
  "6nrccr": "tensión sin y con el supresor", // voltage without and with the suppressor
  "1uxf60d": "nivel soportado", // withstand level
  "lnh11t": "La corriente de choque pasa por el supresor mientras la tensión en el circuito protegido se mantiene baja", // The surge current flows through the suppressor while the voltage across the protected circ
  "1avt4o8": "Fuentes y emisiones", // Sources and emissions
  "1g79vwa": "Del flanco de un reloj al campo en la antena de ensayo.", // From a clock edge to the field at the test antenna.
  "1vlw5t7": "Bucles, pistas y condensadores: el lugar más barato para resolver un problema.", // Loops, tracks and capacitors: the cheapest place to solve a problem.
  "pkpjc7": "Filtros y red", // Filters and mains
  "s8ddv6": "Mantenga el ruido fuera de los cables y cumpla las reglas de la conexión a la red.", // Keep noise off the cables, and stay within the rules of the mains port.
  "ym4zz5": "Blindaje e inmunidad", // Shielding and immunity
  "1n6rc7v": "Mantenga los campos dentro o fuera, y resista descargas y sobretensiones.", // Keep fields in or out, and survive discharges and surges.
  "23mddo": "Límites y medición", // Limits and measurement
  "16lj1l1": "Lo que piden las normas y lo que muestra de verdad un receptor de medida.", // What the standards ask, and what a test receiver really shows.
  "hfg14j": "La frecuencia de reloj fija dónde están los armónicos, pero los flancos deciden hasta dónde siguen siendo fuertes.", // The clock frequency sets where the harmonics are, but the edges decide how far up they sta
  "1814kg6": "Haga los flancos tres veces más lentos, 6 ns en lugar de 2 ns. ¿Cuánto se debilita el armónico 11?", // Make the edges three times slower, 6 ns instead of 2 ns. How much weaker is the 11th harmo
  "63znbp": "Unos 10 dB, mientras que la fundamental apenas cambia. Unos flancos más lentos suelen ser la medida de CEM más barata.", // About 10 dB weaker, while the fundamental hardly changes. Slower edges are often the cheap
  "4xkctv": "Duplique la corriente de conmutación. ¿Qué le pasa a cada armónico?", // Double the switching current. What happens to every harmonic?
  "e990ko": "Cada uno sube 6 dB. La corriente cuenta una vez y la frecuencia, más: el campo de un bucle crece también con el cuadrado de la frecuencia.", // Each one rises by 6 dB. Current counts once, frequency counts more: the field of a loop al
  "15mtzn9": "La oscilación en un flanco devuelve los armónicos que un flanco suave había eliminado.", // Ringing on an edge puts back the harmonics that a gentle edge had removed.
  "1e4z9ti": "Cargue el trapecio limpio en lugar del reloj con oscilación. ¿Cuánto sobresalen sus armónicos de la envolvente?", // Load the clean trapezoid instead of the ringing clock. How far do its harmonics stick out 
  "rz88r0": "Mucho menos. El reloj con oscilación queda casi 11 dB por encima de la envolvente de un flanco limpio, a la frecuencia a la que oscila.", // Much less. The ringing clock stands almost 11 dB above the envelope of a clean edge, at th
  "1e5dpmo": "Unos microamperios en un cable radian tanto como unos miliamperios en un bucle de la placa.", // Microamps on a cable radiate as much as milliamps in a loop on the board.
  "1hwxm9j": "Ponga la placa en una caja con 20 dB de blindaje, pero deje el cable como está. ¿Cuánto mejora el peor margen?", // Put the board in a case with 20 dB of shielding, but leave the cable as it is. How much do
  "nzhz0u": "Menos de 1 dB. El cable sale del blindaje y sigue radiando. Trate primero el camino más fuerte.", // Less than 1 dB. The cable leaves the shield and keeps radiating. Treat the stronger path f
  "wxk20a": "Reduzca a la mitad el área del bucle. ¿Cuánto gana el margen en modo diferencial?", // Halve the loop area. How much does the differential mode margin gain?
  "w83hyr": "La mitad del área son 6 dB, a cualquier frecuencia y sin coste. Un plano de masa bajo la pista consigue mucho más.", // Half the area is 6 dB, at every frequency and at no cost. A ground plane under the track d
  "183iqy9": "Cerca de una fuente, los campos eléctrico y magnético van cada uno por su lado; a partir de más o menos un sexto de longitud de onda viajan juntos como una sola onda.", // Close to a source the electric and magnetic fields go their own way; from about a sixth of
  "bwfozg": "Acérquese diez veces más al hilo, de 3 m a 0,3 m. ¿Sube el campo 20 dB?", // Move ten times closer to the wire, from 3 m to 0.3 m. Does the field rise by 20 dB?
  "11ex2hh": "Sube unos 50 dB. En el campo cercano de un hilo corto, el campo eléctrico cae con el cubo de la distancia, así que la regla 1/r no se cumple.", // It rises by about 50 dB. In the near field of a short wire the electric field falls with t
  "e2lzmw": "Ahora aléjese diez veces más, a 30 m. ¿Cuál es la impedancia de onda?", // Now go ten times further away, to 30 m. What does the wave impedance become?
  "x49i9h": "376 Ω, casi exactamente los 377 Ω del espacio libre: a esta distancia es una onda plana.", // 376 Ω, almost exactly the 377 Ω of free space: at this distance it is a plane wave.
  "1efodqj": "Una familia lógica más rápida reduce el área de bucle y la pista de masa permitidas, incluso con la misma frecuencia de reloj.", // A faster logic family shrinks the loop area and ground track you may use, even at the same
  "okdyam": "Sustituya la lógica HC por la familia AC, más rápida, a los mismos 10 MHz. ¿Cuánta área de bucle queda?", // Replace HC logic with the faster AC family at the same 10 MHz. How much loop area is left?
  "1j5s5k8": "Una octava parte. El reloj es el mismo; los flancos más rápidos y la mayor corriente consumen el resto del presupuesto.", // One eighth. The clock is the same; the faster edges and the higher current take the rest o
  "jh0b7e": "Ensaye a 3 m en lugar de 10 m. La antena está más cerca: ¿hay que reducir el bucle?", // Test at 3 m instead of 10 m. The antenna is closer: must the loop get smaller?
  "1a49dw1": "Apenas: alrededor de un 5 %. A 3 m el campo es 10,5 dB mayor, y el límite sube casi lo mismo, 10 dB.", // Barely: by about 5 %. At 3 m the field is 10.5 dB higher, and the limit is raised by almost as much, 10 dB.
  "17008pp": "Por encima de unos kilohercios una pista es una inductancia, y la forma de hacerla pequeña es acercar la corriente de retorno.", // Above a few kilohertz a track is an inductor, and bringing the return current close is the
  "1ownvhs": "Haga la pista el doble de ancha. ¿Se reduce su inductancia a la mitad?", // Make the track twice as wide. Does its inductance halve?
  "1gvb3qx": "Solo baja un 10 %. La anchura entra a través de un logaritmo: un retorno cercano ayuda mucho más.", // It falls by only 10 %. Width enters through a logarithm: a close return path helps far mor
  "u32y4w": "Acerque el plano de masa, a 0,4 mm bajo el hilo en lugar de 1,6 mm. ¿Qué pasa con la inductancia sobre el plano?", // Move the ground plane closer, 0.4 mm below the wire instead of 1.6 mm. What happens to the
  "1nueua0": "Baja a menos de la mitad, porque la corriente de retorno circula ahora justo al lado del hilo.", // It more than halves, because the return current now flows right next to the wire.
  "iuqk1": "A alta frecuencia, un condensador de desacoplo solo es tan bueno como la inductancia de sus conexiones.", // At high frequency a decoupling capacitor is only as good as the inductance of its connecti
  "un6nje": "Use condensadores locales diez veces mayores. ¿Funcionan hasta una frecuencia más alta?", // Use local capacitors that are ten times larger. Do they work up to a higher frequency?
  "m9k0c": "No, la resonancia baja. Por encima de ella manda la inductancia, y esa no ha cambiado.", // No, the resonance moves down. Above it the inductance rules, and that has not changed.
  "u5th9z": "Acorte en cambio las conexiones: 0,5 nH en lugar de 1,5 nH. ¿Adónde va la autorresonancia?", // Shorten the connections instead: 0.5 nH rather than 1.5 nH. Where does the self-resonance 
  "1tk4jhb": "Sube por un factor de 1,4, y la impedancia queda por debajo del objetivo hasta casi el doble de frecuencia.", // It rises by a factor of 1.4, and the impedance stays below the target up to almost twice t
  "dbs6sa": "La diafonía nace del cambio: dura lo que dura el flanco y crece cuando el flanco es más rápido.", // Crosstalk is made by change: it lasts as long as the edge and grows as the edge gets faste
  "e841ip": "Haga el flanco el doble de rápido. ¿Qué le pasa a la diafonía en el extremo cercano?", // Make the edge twice as fast. What happens to the near-end crosstalk?
  "c3ukxm": "Se duplica: tanto la corriente capacitiva como la tensión inductiva siguen la velocidad de cambio.", // It doubles: both the capacitive current and the inductive voltage follow the rate of chang
  "1oyg91a": "Baje la resistencia del extremo cercano de la línea en reposo de 100 Ω a 10 Ω. ¿Qué queda en el extremo cercano?", // Lower the near-end resistor of the quiet line from 100 Ω to 10 Ω. What is left at the near
  "deoq0c": "Una décima parte. Pero mire el extremo lejano: allí domina ahora la parte inductiva, y el pulso es mayor que antes.", // A tenth. But look at the far end: there the inductive part now dominates, and the pulse is
  "1smczhr": "Un filtro no tiene una atenuación propia: depende de las impedancias a ambos lados.", // A filter has no attenuation of its own: it depends on the impedances on both sides.
  "199dpnb": "Un catálogo promete 40 dB. Ponga el filtro entre 50 Ω y 50 Ω en lugar de 1 Ω y 1000 Ω. ¿Cuánto gana?", // A catalogue promises 40 dB. Put the filter between 50 Ω and 50 Ω instead of 1 Ω and 1000 Ω
  "eo51t9": "Solo ahora obtiene los 40 dB. Entre 1 Ω y 1000 Ω el mismo filtro da 14 dB.", // Only now do you get the 40 dB. Between 1 Ω and 1000 Ω the same filter gives 14 dB.
  "r2ktkw": "Una ferrita añade unos cien ohmios, y eso solo importa donde la impedancia del circuito es baja.", // A ferrite adds a hundred ohms or so, which matters only where the circuit impedance is low
  "3z22ld": "Pase el cable dos veces por la ferrita. ¿Qué le ocurre a su impedancia?", // Loop the cable through the ferrite twice. What happens to its impedance?
  "96ggh6": "Se hace unas cuatro veces mayor, porque crece con el cuadrado de las vueltas. Al mismo tiempo, el máximo baja de frecuencia.", // About four times higher, since it grows with the square of the turns. The peak moves to a 
  "e2ac7u": "Use la ferrita entre 5 Ω y 5 Ω en lugar de en un cable abierto de 150 Ω. ¿Cuánto más atenúa?", // Use the ferrite between 5 Ω and 5 Ω instead of on an open 150 Ω cable. How much more does 
  "16jgun4": "Unos 20 dB más. Ponga la ferrita junto a un condensador de filtro o a la conexión de una pantalla, donde la impedancia es baja.", // About 20 dB more. Place a ferrite next to a filter capacitor or a screen bond, where the i
  "fapgv6": "Un filtro de red es dos filtros en uno, porque el ruido diferencial y el de modo común siguen caminos distintos.", // A mains filter is two filters in one, because differential and common mode noise take diff
  "1no6fax": "Reduzca a la mitad los condensadores Y, por ejemplo para bajar la corriente de fuga a tierra. ¿Cuánto margen pierde?", // Halve the Y capacitors, for example to lower the earth leakage. How much margin do you los
  "11s9f52": "Unos 3,5 dB, aquí suficientes para superar el límite. El choque debe compensar unos condensadores Y pequeños.", // About 3.5 dB, enough to go over the limit here. The choke has to make up for small Y capac
  "19t0hfz": "Los condensadores Y que filtran el ruido también llevan corriente de fuga a tierra, y la seguridad limita su tamaño.", // The Y capacitors that filter noise also carry earth leakage, and safety limits how large t
  "1uaxsj5": "Venda el mismo producto en un país con 60 Hz y la misma tensión. ¿Qué pasa con la corriente de fuga a tierra?", // Sell the same product in a 60 Hz country at the same voltage. What happens to the earth le
  "5z0icw": "Sube un 16 %: la parte que pasa por el condensador sigue la frecuencia.", // It rises by 16 %: the part through the capacitor follows the frequency.
  "1tnnvw0": "Reduzca a la mitad la corriente de arranque. ¿Cumple la caída de tensión el límite del 4 %?", // Halve the inrush current. Does the voltage dip pass the 4 % limit?
  "1kep6rb": "Sí, con un 2,2 %. La caída sigue directamente la corriente de arranque, así que lo habitual es un limitador de esa corriente.", // Yes, at 2.2 %. The dip follows the inrush current directly, so an inrush limiter is the us
  "9pdhuh": "Un rectificador toma su corriente en picos cortos, y cuanto más corto es el pico, más fuertes son los armónicos.", // A rectifier draws its current in short peaks, and the shorter the peak, the stronger the h
  "267pbd": "Deje que el rectificador conduzca 90° en lugar de 60°. ¿Qué pasa con la distorsión armónica total?", // Let the rectifier conduct for 90° instead of 60°. What happens to the total harmonic disto
  "130duxd": "Baja del 97 % al 62 %, y esta fuente cumple ahora el límite.", // It falls from 97 % to 62 %, and this supply now meets the limit.
  "1ts9f4g": "Un blindaje es tan bueno como su agujero más grande; el metal casi nunca es el punto débil.", // A shield is as good as its largest hole; the metal is almost never the weak point.
  "kuzjqf": "Use aluminio tres veces más grueso. ¿Cuánto mejora la caja?", // Use aluminium that is three times thicker. How much better is the case?
  "w2thf0": "Nada. La chapa ya era mucho mejor de lo necesario: decide la ranura.", // Not at all. The sheet was already far better than needed: the slot decides.
  "1afxjee": "Mantenga la chapa y reduzca la ranura a la mitad, de 50 mm a 25 mm. ¿Y ahora?", // Keep the sheet and halve the slot, from 50 mm to 25 mm. What now?
  "w4fqo2": "6 dB mejor. Cada vez que la ranura más larga se reduce a la mitad se ganan otros 6 dB.", // 6 dB better. Every halving of the longest slot gives another 6 dB.
  "x632c5": "Muchos agujeros pequeños dejan pasar el mismo aire y retienen más campo que unos pocos grandes.", // Many small holes let the same air through and hold back more field than a few large ones.
  "1oq0pib": "Reduzca a la mitad el tamaño de los agujeros y el paso, para que el área abierta no cambie. ¿Cuánto blindaje añade?", // Halve the hole size and the pitch, so that the open area stays the same. How much shieldin
  "hhdy3f": "8 dB más con la misma área abierta. En proporción a su tamaño, los agujeros pequeños también son más profundos, lo que añade atenuación.", // 8 dB more with the same open area. Relative to their size the smaller holes are also deepe
  "15z37cn": "Use una rejilla de 3 mm de espesor en lugar de 1 mm. ¿Qué añade la profundidad?", // Use a 3 mm thick grille instead of 1 mm. What does the depth add?
  "mqoxe8": "16 dB. Cada agujero actúa como una guía de onda corta por debajo de su corte, y por eso funcionan los paneles de nido de abeja.", // 16 dB. Each hole acts as a short waveguide below its cut-off, which is why honeycomb panel
  "znv286": "Un cable capta mejor un campo cuando su longitud ronda media longitud de onda; hacerlo más largo añade poco.", // A cable picks up a field best when its length is near half a wavelength; making it longer 
  "fyri63": "Haga la línea el doble de larga a 100 MHz. ¿Se duplica la tensión en el peor caso?", // Make the line twice as long at 100 MHz. Does the worst-case voltage double?
  "ebbh4u": "Se queda igual. La línea ya no es corta frente a la longitud de onda, así que sus tramos se contrarrestan.", // It stays the same. The line is no longer short against the wavelength, so its parts work a
  "1hxqlfo": "Reduzca a la mitad la separación de los dos hilos. ¿Cuánta tensión queda?", // Halve the spacing of the two wires. How much voltage is left?
  "4acb96": "Aquí, unos dos tercios. Un par trenzado va más allá, porque los bucles se anulan entre sí.", // About two thirds here. A twisted pair goes further, because the loops cancel each other.
  "a0s4ee": "Una descarga termina en nanosegundos, y esa velocidad es la que induce tensiones en los bucles cercanos.", // A discharge is over in nanoseconds, and that speed is what induces voltages in loops nearb
  "13etfgh": "Una sobretensión lleva más de 20 veces la corriente de la descarga. ¿Induce más tensión en el mismo bucle?", // A surge carries over 20 times the current of the discharge. Does it induce more voltage in
  "hviyw6": "No, mucha menos: 0,17 V frente a 63 V. La sobretensión sube miles de veces más despacio. Destruye por energía; la descarga perturba por velocidad.", // No, far less: 0.17 V against 63 V. The surge rises thousands of times more slowly. It dest
  "mzu27w": "Aleje el bucle al doble de distancia del camino de la corriente. ¿Cuánta tensión queda?", // Move the loop twice as far from the current path. How much voltage is left?
  "1357rf9": "Más o menos la mitad. La distancia ayuda, pero un bucle más pequeño ayuda en proporción directa.", // Roughly half. Distance helps, but a smaller loop helps in direct proportion.
  "wc0k0f": "Un supresor no absorbe toda la sobretensión: la impedancia de la fuente limita la corriente y se lleva la mayor parte de la energía.", // A suppressor does not absorb the whole surge: the source impedance limits the current and 
  "wcqh1d": "La misma sobretensión de 2 kV llega a través de 12 Ω en lugar de 2 Ω. ¿Cuánta energía debe absorber el varistor?", // The same 2 kV surge arrives through 12 Ω instead of 2 Ω. How much energy must the varistor
  "1bjxzo2": "Alrededor de un sexto: la corriente se reduce en esa proporción, mientras que la tensión de limitación cambia poco.", // About one sixth: the current is that much smaller, while the clamping voltage changes litt
  "1g5tb34": "El límite entre campo cercano y lejano se mueve con la frecuencia: mitad de longitud de onda, mitad de distancia.", // The boundary between near and far field moves with frequency: half the wavelength, half th
  "m709wj": "Pase de 100 MHz a 200 MHz. ¿Dónde empieza ahora el campo lejano?", // Go from 100 MHz to 200 MHz. Where does the far field begin now?
  "d2maz1": "A la mitad de distancia, 24 cm.", // At half the distance, 24 cm.
  "fmf5qv": "Un límite no significa nada sin su distancia, su detector y su ancho de banda.", // A limit means nothing without its distance, its detector and its bandwidth.
  "wbgyfa": "Mida a 3 m en lugar de 10 m. ¿Cuánto cambia el límite de la clase B?", // Measure at 3 m instead of 10 m. How much does the Class B limit change?
  "8eoqqx": "Sube 10 dB. El campo cae con 1/distancia, lo que daría 20·log(10/3) = 10,5 dB, y CISPR 32 redondea sus límites a 3 m a 40 y 47 dBµV/m.", // It rises by 10 dB. The field falls as 1/distance, which would be 20·log(10/3) = 10.5 dB, and CISPR 32 rounds its 3 m lim
  "16brhry": "Solo se puede demostrar la conformidad si el ruido de fondo de toda la cadena está muy por debajo del límite.", // You can only prove compliance if the noise floor of the whole chain is well below the limi
  "gfpnom": "Añada un preamplificador de 20 dB en la antena. ¿Cuánto baja el ruido de fondo del sistema?", // Add a 20 dB preamplifier at the antenna. How far does the noise floor of the system drop?
  "1mh1hu2": "Casi 19 dB. El primer amplificador fija el ruido de la cadena, así que debe ir antes de la pérdida del cable. El campo sale ahora 20 dB más bajo, porque la lectura se ha mantenido y se resta la ganancia.", // Almost 19 dB. The first amplifier sets the noise of the chain, so it belongs before the ca
  "cyrsbq": "Un barrido de cuasi-pico es lento porque el detector necesita tiempo en cada paso, así que barra primero con pico.", // A quasi-peak scan is slow because the detector needs time at every step, so scan with peak
  "13gevjn": "Barra con un detector de pico de 20 ms en lugar de 480 ms de cuasi-pico. ¿Cuánto tarda?", // Scan with a 20 ms peak detector instead of 480 ms of quasi-peak. How long does it take?
  "zwmynx": "Unos 2 minutos en lugar de 53. El pico nunca marca menos que el cuasi-pico, así que solo las pocas frecuencias críticas necesitan el detector lento.", // About 2 minutes instead of 53. Peak never reads lower than quasi-peak, so only the few cri
  "1m1rhn": "Una muestra que pasa demuestra poco sobre una serie: la dispersión entre unidades también necesita margen.", // One sample that passes proves little about a series: the spread between units needs margin
  "v2aloc": "Mida 3 unidades en lugar de 5, con la misma media y dispersión. ¿Cuánto margen más necesita?", // Measure 3 units instead of 5, with the same mean and spread. How much more margin do you n
  "e7whds": "Un tercio más. Con menos muestras sabe menos sobre la dispersión, y el factor k lo compensa.", // A third more. With fewer samples you know less about the spread, and the factor k makes up
  "1lqkble": "¿Qué fuerza tienen los armónicos?", // How strong are the harmonics?
  "1xgj6kd": "Un reloj de 25 MHz con flancos de 2 ns conmuta 30 mA. El armónico 11 es todavía alrededor de una vigésima parte de la fundamental.", // A 25 MHz clock with 2 ns edges switches 30 mA. The 11th harmonic is still about a twentiet
  "1lycfrb": "¿Qué llega a la antena de ensayo?", // What reaches the test antenna?
  "9v2tq2": "El primer diseño tiene un bucle de 4 cm², 2 cm de pista de masa y un cable de 1 m. Supera el límite de la clase B por ambos caminos.", // The first layout has a 4 cm² loop, 2 cm of ground track and a 1 m cable. It is over the Cl
  "1we6iv6": "¿Qué diseño está permitido?", // What layout is allowed?
  "16q8tua": "Dé la vuelta a la pregunta: ¿qué tamaño pueden tener el bucle y la pista de masa con este reloj?", // Turn the question around: how large may the loop and the ground track be for this clock?
  "1hdjngl": "¿Qué añade una ferrita en el cable?", // What does a ferrite on the cable add?
  "girovk": "El cable está peor cerca de 75 MHz. Dos vueltas por un manguito dan allí una atenuación útil.", // The cable is worst near 75 MHz. Two turns through a sleeve give useful attenuation there.
  "y8d4xz": "¿Pasa la nueva placa?", // Does the new board pass?
  "1i0p3om": "Con un bucle de 0,5 cm² sobre un plano, 3 mm de pista de masa y la ferrita, la estimación queda unos 10 dB por debajo del límite. Es tanto como su incertidumbre, así que mida pronto.", // With a 0.5 cm² loop over a plane, 3 mm of ground track and the ferrite, the estimate is about 10 dB below the limit. Tha
  "p5dv07": "¿Puede verlo el ensayo?", // Can the test see it?
  "6k2u6i": "Compruebe el montaje: con un preamplificador, el ruido de fondo queda lo bastante por debajo del límite para fiarse de la lectura.", // Check the test setup: with a preamplifier the noise floor lies far enough below the limit 
  "y8ztz": "¿Pasará también la serie?", // Will the series pass too?
  "yn84pl": "Cinco unidades de producción tienen una dispersión de 2 dB. La regla 80/80 añade un margen para ella, y aún queda sitio.", // Five units from production spread by 2 dB. The 80/80 rule adds a margin for that spread, a
  "s5um74": "margen respecto al límite", // margin to the limit
  "k32v0n": "armónicos por encima del límite", // harmonics over the limit
  "1uj294q": "Sobre el papel, por encima del límite: los flancos rápidos llevan su energía demasiado arriba en el espectro.", // Over the limit on paper: the fast edges carry their energy too far up the spectrum.
  "1ljtao3": "Una placa con un cable radia hacia una antena de ensayo, y un receptor compara los armónicos de su reloj con el límite", // A circuit board with a cable radiates towards a test antenna, and a receiver sweeps the ha
  "1e4v4vs": "placa con un reloj de 25 MHz", // board with a 25 MHz clock
  "1tnnkwa": "cable de 1 m", // 1 m cable
  "umc09h": "antena a 10 m", // antenna at 10 m
  "1vp6n2p": "Campo frente al límite de la clase B [dBµV/m]", // Field against the Class B limit [dBµV/m]
  "16pukv8": "receptor en #", // receiver at #
  "1gczd1z": "lo más cerca del límite en #", // closest to the limit at #
  "zj1abq": "Por debajo del límite sobre el papel, pero con menos margen que la incertidumbre de la estimación.", // Under the limit on paper, but with less margin than the uncertainty of the estimate.
  "nmbpvr": "Muy silencioso, pero los flancos ocupan ahora gran parte del periodo de reloj.", // Very quiet, but the edges now take up a large part of the clock period.
  "zi0zc5": "Cambie un número y vea qué le hace al campo en la antena de ensayo. Cada calculadora está junto a la física de la que procede, con animaciones, pequeños experimentos y las reglas de diseño.", // Change a number and see what it does to the field at the test antenna. Each calculator sit
  "2ow9c8": "Del reloj a la conformidad en 7 pasos", // From clock to compliance in 7 steps
  "jxk3kl": "Pruébelo: ¿cómo de rápidos pueden ser los flancos del reloj?", // Try it: how fast may the clock edges be?
  "w74hj3": "Tiempo de subida y bajada", // Rise and fall time
  "5du32": "Un reloj de 25 MHz en una placa pequeña con un cable de 1 m, peor caso a 10 m. Una estimación para comparar diseños, no un resultado de ensayo. <a href=\"#emission\">Estime su propia placa</a>", // A 25 MHz clock on a small board with a 1 m cable, worst case at 10 m. An estimate to compa
  "5cymcc": "Ejemplo: del reloj a la conformidad en 7 pasos", // Worked example: from clock to compliance in 7 steps
  "whttzz": "Una placa de control, desde los flancos de su reloj hasta la producción en serie. Cada paso abre una calculadora con los valores del ejemplo, y sus propias entradas se conservan.", // One controller board, from its clock edges to series production. Each step opens a calcula
  "15cxpvp": "Versión 1.4 · por E. Tozlu", // Version 1.4 · by E. Tozlu
  "mqwbb6": "Este menú muestra todas las calculadoras por tema, y la fila bajo la barra superior, las del tema actual. La visita continúa en la calculadora de espectro.", // This menu lists every calculator by topic, and the row below the top bar shows the calculators of the current topic. The
  // v1.5
  "5u6df4": "Cables externos", // External cables
  "3ho55k": "Alimentación de red", // Mains supply
  "1pzb34n": "Caja metálica o con recubrimiento", // Metal or coated case
  "9d9ios": "Entradas analógicas", // Analogue inputs
  "1xmzasb": "Producción en serie", // Series production
  "nhl5tt": "Planificación y división", // Plan and partition
  "10hjhng": "Circuitos y componentes", // Circuits and components
  "jdnk33": "Cables", // Cables
  "1wsh9u": "Masa y puesta a tierra", // Grounding
  "w15tyo": "Filtros y protección", // Filters and protection
  "1qoykkz": "Caja y blindaje", // Case and shielding
  "njfxf": "Ensayo y producción", // Test and production
  "rlfw1j": "Su resultado", // Your result
  "o6bvql": "Calculadora", // Calculator
  "5mau71": "Nota", // Note
  "n6hn1l": "Abierto", // Open
  "3bddjj": "No hace falta", // Not needed
  "1welm89": "No hay puntos abiertos.", // No open points.
  "yx8up9": "Todo lo que corresponde está hecho.", // Everything that applies is done.
  "11tqqpk": "¿Borrar todas las marcas y notas de la lista?", // Clear all marks and notes of the checklist?
  "1ryh8xf": "En la lista de comprobación:", // On the design checklist:
  "2ed3hr": "Lista de comprobación", // Checklist
  "1mb42im": "# de # hechos", // # of # done
  "15i747n": "Fije el objetivo de CEM antes de empezar el diseño", // Set the EMC target before the design starts
  "1yuygam": "Anote las normas, la clase y los niveles de inmunidad que debe cumplir el producto. Cada decisión posterior se mide con ellos.", // Write down the standards, the class and the immunity levels the product must meet. Every l
  "ot24nq": "Estime las emisiones antes del trazado", // Estimate the emissions before the layout
  "wpuwig": "Una estimación temprana muestra si el problema son los relojes, los bucles o los cables, mientras un cambio todavía es barato.", // An early estimate shows whether clocks, loops or cables are the problem, while a change is
  "ogulms": "Separe los circuitos ruidosos, los sensibles y los de interfaz", // Separate noisy, sensitive and interface circuits
  "w39tc9": "Marque qué circuitos conmutan rápido y cuáles se perturban con facilidad, y dé a cada grupo su propia zona en la placa.", // Mark which circuits switch fast and which are easily disturbed, and give each group its ow
  "xr377z": "Agrupe los conectores en un solo lugar", // Group the connectors in one place
  "bwoiz8": "Si todos los cables salen por un lado, ninguna corriente de ruido tiene que cruzar la placa de un cable a otro.", // When all cables leave at one side, no noise current has to cross the board from one cable 
  "h1eyxi": "Use los flancos más lentos que aún funcionen", // Use the slowest edges that still work
  "1cs3pe6": "Elija familias lógicas lentas y limite la pendiente de las líneas de datos. El flanco decide hasta dónde llegan los armónicos.", // Choose slow logic families and limit the slew rate of data lines. The edge decides how far
  "1hv3w2q": "Ponga resistencias en serie en las líneas rápidas de reloj y datos", // Put series resistors in fast clock and data lines
  "xxn5up": "Una pequeña resistencia en el excitador hace más lento el flanco y amortigua la oscilación que devuelve los armónicos.", // A small resistor at the driver slows the edge and damps the ringing that brings the harmon
  "1klg3kd": "Desacople cada integrado en sus pines de alimentación", // Decouple every IC at its power pins
  "gh07xh": "Use condensadores pequeños con conexiones cortas, para que la impedancia de alimentación quede por debajo del objetivo.", // Use small capacitors with short connections, so that the supply impedance stays below the 
  "14p9b5p": "No use más ancho de banda analógico del necesario", // Keep analogue bandwidth no higher than needed
  "10ml1f8": "Un circuito que no responde a las radiofrecuencias es difícil de perturbar con ellas. Compruebe también la estabilidad de los amplificadores de banda ancha.", // A circuit that does not respond to radio frequencies is hard to upset with them. Check wid
  "1h5huqs": "Filtre las entradas analógicas sensibles", // Filter sensitive analogue inputs
  "d3rfan": "Una resistencia, una ferrita o un condensador pequeño aleja las radiofrecuencias del primer semiconductor, que las rectificaría.", // A resistor, a ferrite or a small capacitor keeps radio frequencies away from the first sem
  "1cabbsu": "No deje ningún pin de entrada al aire", // Leave no input pin floating
  "10dbzlg": "Conecte las entradas sin usar a 0 V o a la alimentación. Un pin al aire capta campos y puede conmutar solo.", // Tie unused inputs to 0 V or to the supply. A floating pin picks up fields and can switch b
  "1633akv": "Ponga un watchdog en cada procesador", // Give every processor a watchdog
  "6hvai9": "Tras una descarga o una ráfaga, el programa puede quedarse bloqueado. Un watchdog reinicia el producto sin ayuda del usuario.", // After a discharge or a burst the program may hang. A watchdog restarts the product without
  "lg0jro": "Evite las entradas activadas por flanco, o protéjalas", // Avoid edge-triggered inputs, or protect them
  "1v4nr6n": "Basta un pulso corto para activarlas. Lea el nivel más de una vez o filtre la línea.", // One short pulse is enough to trigger them. Read the level more than once, or filter the li
  "s7r6d0": "Use un plano de masa sin interrupciones", // Use an unbroken ground plane
  "pm9zgk": "Así la corriente de retorno circula justo debajo de su pista. Si no se puede evitar un hueco, ninguna pista rápida debe cruzarlo.", // The return current then flows right under its track. If a gap cannot be avoided, no fast t
  "duj05w": "Mantenga los bucles rápidos dentro del área permitida", // Keep fast loops within the allowed area
  "fqlrta": "El área del bucle fija el campo en modo diferencial. El presupuesto de trazado dice qué tamaño puede tener con su lógica y su reloj.", // The loop area sets the differential mode field. The layout budget says how large it may be
  "fyiicc": "Lleve las pistas críticas sobre un solo plano, lejos de su borde", // Keep critical tracks over one plane, away from its edge
  "10ybw5z": "Una pista que cambia a otro plano pierde su camino de retorno. Manténgase a una distancia del borde del plano de al menos diez veces la altura de la pista.", // A track that changes to another plane loses its return path. Stay at least ten times the t
  "15iyzy5": "Aleje las pistas sensibles de las rápidas", // Keep sensitive tracks away from fast ones
  "1tpmu3w": "La distancia, una altura pequeña sobre el plano y un tramo paralelo corto reducen la diafonía.", // Distance, a low height over the plane and a short parallel run all lower the crosstalk.
  "1b9sw4l": "Termine las líneas largas", // Terminate long lines
  "1t4a3pj": "Una pista más larga que la longitud crítica refleja sus flancos. Adáptela a la impedancia de la línea.", // A track longer than the critical length reflects its edges. Match it to the line impedance
  "pxxeg2": "Mantenga pequeños los nodos de conmutación", // Keep switching nodes small
  "1c8jvny": "Un nodo cuya tensión varía rápido hace pasar corriente por cada capacitancia parásita. No le dé más cobre del que necesita.", // A node with a fast voltage swing drives current through every stray capacitance. Give it n
  "1n2ge5n": "Conecte cada relleno de cobre a 0 V", // Connect every copper fill to 0 V
  "17yur2j": "Una zona de cobre sin conectar transmite el ruido en lugar de bloquearlo.", // A floating copper area passes noise on instead of blocking it.
  "1ttutki": "Reparta pines de masa por los conectores entre placas", // Spread ground pins along board connectors
  "s3pdan": "Colóquelos junto a las señales rápidas y las sensibles, para que cada una tenga cerca un camino de retorno.", // Place them next to the fast and the sensitive signals, so that each has a return path clos
  "pguymg": "Separe los cables de señal y los de potencia", // Keep signal and power cables apart
  "19pagjq": "Un tramo paralelo largo acopla el ruido de uno a otro.", // A long parallel run couples noise from one into the other.
  "u5bnmk": "Conecte las pantallas de los cables en todo su contorno y en ambos extremos", // Connect cable screens all the way round, at both ends
  "igp9js": "Una conexión en coleta añade inductancia, y una pantalla conectada en un solo extremo sirve de poco a radiofrecuencia.", // A pigtail adds inductance, and a screen connected at one end only does little at radio fre
  "eq8ayj": "Trence los pares que llevan señales rápidas o equilibradas", // Twist pairs that carry fast or balanced signals
  "up9gm3": "Las vueltas vecinas captan tensiones opuestas, que se anulan.", // Neighbouring twists pick up opposite voltages, which cancel.
  "c66nfb": "Ponga ferritas donde circula corriente de modo común", // Fit ferrites where common mode current flows
  "14ftyqq": "Amortiguan la resonancia del cable y reducen la corriente que más radia.", // They damp the resonance of the cable and lower the current that radiates most.
  "a6mboj": "Lleve los cables internos lejos de las ranuras y cerca del metal", // Keep internal cables away from slots and close to metal
  "j4n7ao": "Un cable próximo a una abertura hace pasar el campo por ella.", // A cable near an opening carries the field through it.
  "kynt7y": "Dibuje el sistema de masa como caminos de retorno", // Draw the ground system as return paths
  "70ifq0": "La masa es por donde vuelve la corriente, no solo un símbolo de 0 V. Decida pronto qué corriente sigue qué camino.", // Ground is where the current flows back, not just a 0 V symbol. Decide early which current 
  "1ol9zyf": "No comparta conexiones de masa entre circuitos ruidosos y sensibles", // Share no ground connection between noisy and sensitive circuits
  "a2r1um": "La corriente de un circuito crea una tensión en la parte compartida, y el otro la ve como una señal.", // The current of one circuit makes a voltage across the shared part, and the other circuit s
  "1cybi4g": "Dé a las interfaces su propia zona de masa limpia", // Give the interfaces their own clean ground area
  "46qm9r": "Los filtros y las pantallas de los cables se conectan ahí, y por ella no circula corriente de la lógica.", // Filters and cable screens connect there, and no logic current flows through it.
  "pgrh4o": "Haga cortas y anchas las trenzas de tierra", // Make earth straps short and wide
  "1wdgj3i": "A alta frecuencia cuenta su inductancia, no su resistencia.", // At high frequency their inductance counts, not their resistance.
  "1wnq4nw": "Haga contactos metálicos que se conserven bien", // Make metal contacts that stay good
  "j273d2": "Mantenga la pintura fuera de las superficies de contacto, deles un acabado conductor y combine metales que no se corroan entre sí.", // Keep paint off the contact surfaces, give them a conductive finish, and pair metals that d
  "1e14n2b": "Prevea un filtro de red para este producto", // Plan a mains filter for this product
  "ha65c": "Suponga que lo necesita y diséñelo para las impedancias de su equipo, no para 50 Ω.", // Assume that you need one, and design it for the impedances of your equipment, not for 50 Ω
  "1ijdgq0": "Compruebe la corriente de fuga a tierra de los condensadores Y", // Check the earth leakage of the Y capacitors
  "1r9qca7": "Los condensadores mayores filtran mejor, pero la seguridad limita la corriente que los atraviesa.", // Larger capacitors filter better, but safety limits the current through them.
  "1dz3ytx": "Compruebe las corrientes armónicas de la entrada de red", // Check the harmonic currents of the mains input
  "1uwzz08": "Un rectificador sin corrección puede superar los límites de EN 61000-3-2.", // A rectifier without correction can exceed the limits of EN 61000-3-2.
  "1pt21c": "Filtre todas las líneas de entrada y salida", // Filter every input and output line
  "18xrhhq": "Use condensadores a la masa de la interfaz, choques de modo común o ambos.", // Use capacitors to the interface ground, common mode chokes, or both.
  "10peja2": "Coloque los filtros justo en el conector", // Place filters right at the connector
  "1675gef": "Una pista entre el filtro y el conector vuelve a captar ruido. Mantenga separados los hilos de antes y después del filtro.", // A track between the filter and the connector picks up noise again. Keep the wires before a
  "1p9wk1p": "Dé a cada filtro un camino corto a masa", // Give every filter a short path to ground
  "175l13o": "Los condensadores solo pueden desviar el ruido si su conexión a masa tiene poca inductancia.", // The capacitors can only divert noise if their ground connection has a low inductance.
  "1aiooi7": "Suprima el ruido de interruptores, relés y motores en sus bornes", // Suppress switches, relays and motors at their terminals
  "ilo4f0": "Detenga el ruido en su origen, antes de que los hilos lo extiendan.", // Stop the noise at its source, before the wires spread it.
  "5kf1zr": "Proteja los puertos contra sobretensiones y descargas", // Protect the ports against surges and discharges
  "32k2s9": "Elija un supresor que limite por debajo de lo que soporta su circuito, y conéctelo con terminales cortos.", // Choose a suppressor that clamps below what your circuit withstands, and connect it with sh
  "awnv5q": "Busque la ranura o junta más grande", // Find the largest slot or seam
  "pxs2l3": "La abertura más larga decide el blindaje, no el metal. Manténgala muy por debajo de media longitud de onda.", // The longest opening decides the shielding, not the metal. Keep it far below half a wavelen
  "1jv0c78": "Use muchos agujeros de ventilación pequeños", // Use many small ventilation holes
  "1ywp5pf": "Dejan pasar el mismo aire que unos pocos grandes y retienen más campo.", // They let the same air through as a few large ones and hold back more field.
  "1b3y7e9": "Una los paneles a lo largo de toda la junta", // Join panels along the whole seam
  "1yhym44": "Use juntas conductoras o tornillos poco separados. Cada hueco entre dos contactos es una ranura.", // Use conductive gaskets or closely spaced screws. Every gap between two contacts is a slot.
  "1xff490": "Compruebe las resonancias de la caja", // Check the case for resonances
  "mwkfjk": "En sus resonancias, una caja puede reforzar el campo interior. Ayudan varias conexiones entre la placa y la caja.", // At its resonances a case can strengthen the field inside. Several connections between boar
  "wpff5l": "Decida dónde se conecta 0 V a la caja", // Decide where 0 V connects to the case
  "19o402q": "Elija los puntos a propósito y decida si conectan para corriente continua o solo para radiofrecuencia.", // Choose the points on purpose, and decide whether they connect for DC or only for radio fre
  "1lnxtzk": "Prepare una caja de plástico para un recubrimiento conductor", // Prepare a plastic case for a conductive coating
  "199qtpb": "Decídalo antes de fabricar el molde, por si los ensayos muestran que necesita un blindaje.", // Decide this before the mould is made, in case the tests show that you need a shield.
  "1pyqhs3": "Ensaye pronto y a menudo", // Test early and often
  "1i80hys": "Compruebe cada prototipo con medios sencillos, como una sonda de campo cercano o una pinza de corriente, en lugar de esperar al laboratorio.", // Check each prototype with simple means, such as a near-field probe or a current clamp, ins
  "e50qwp": "Compruebe que su montaje de medida puede ver el límite", // Check that your test setup can see the limit
  "pt03uc": "El ruido de fondo del receptor, el cable y la antena debe quedar muy por debajo.", // The noise floor of receiver, cable and antenna must lie well below it.
  "14l7oxs": "Pruebe descargas, ráfagas y sobretensiones en un prototipo", // Try discharges, bursts and surges on a prototype
  "wrezmy": "Busque reinicios y datos erróneos, no solo daños.", // Look for resets and wrong data, not only for damage.
  "9lslq": "Prevea un margen para la producción en serie", // Plan a margin for series production
  "1udqmx1": "Las unidades difieren entre sí. La regla 80/80 dice cuánto margen necesita esa dispersión.", // Units differ from each other. The 80/80 rule says how much margin that spread needs.
  "cuwdda": "Anote por qué existe cada medida de CEM", // Record why each EMC measure is there
  "1vn35sq": "Si no, una reducción de costes posterior podría eliminarla.", // Otherwise a later cost reduction may remove it.
  "11eyg47": "Lista de comprobación del diseño", // Design checklist
  "70sa5h": "Borrar la lista", // Clear the checklist
  "zxdw3n": "Imprimir la lista", // Print the checklist
  "12eesr8": "Repase estos puntos antes de cerrar el trazado. Marque lo que está hecho, anote por qué y vea sus propios resultados de las calculadoras junto a los puntos correspondientes.", // Go through these points before the layout is frozen. Mark what is done, note why, and see 
  "1f0rhm5": "Su producto tiene", // Your product has
  "y8csbi": "Proyecto", // Project
  "1qcg6mb": "Mostrar solo los puntos abiertos", // Show open points only
  "17mub94": "Sus marcas y notas se quedan en este navegador y se guardan en el archivo de diseño. Los puntos parafrasean el apéndice A y la sección 11.2.4 de <i>EMC for Product Designers</i>, con algunos puntos de buena práctica añadidos. Una lista terminada no sustituye a un ensayo de conformidad.", // Your marks and notes stay in this browser and are saved in the design file. The points are
  "1s16lak": "Del primer plan a la producción en serie: qué decidir, qué comprobar y qué calculadora ayuda.", // From the first plan to series production: what to decide, what to check, and which calcula
  // v1.6
  "eeikfo": "Las normas de producto para otros equipos (CISPR 11, CISPR 14-1, CISPR 25) tienen sus propios límites. Los límites militares de MIL-STD-461H tienen su propia página. Compruebe la edición que se aplica a su producto.", // Product standards for other equipment (CISPR 11, CISPR 14-1, CISPR 25) have their own limi
  "1nj4uof": "Frecuencia de ruido más baja", // Lowest noise frequency
  "7jo24i": "Normalmente la frecuencia de conmutación. El margen se comprueba desde aquí hacia arriba; los límites CISPR empiezan en 150 kHz, CE102 en 10 kHz.", // Usually the switching frequency. The margin is checked from here up; CISPR limits start at
  "p88izp": "MIL-STD-461H CE102, alimentación de 28 V", // MIL-STD-461H CE102, 28 V supply
  "18c84s0": "MIL-STD-461H CE102, alimentación de 115 V", // MIL-STD-461H CE102, 115 V supply
  "qnc75f": "MIL-STD-461H CE102, alimentación de 220 V", // MIL-STD-461H CE102, 220 V supply
  "f23h8o": "MIL-STD-461H CE102, alimentación de 270 V", // MIL-STD-461H CE102, 270 V supply
  "17er09j": "MIL-STD-461H CE102, alimentación de 440 V", // MIL-STD-461H CE102, 440 V supply
  "kj7jep": "Alimentación militar de 28 V, 100 kHz, frente a CE102", // 28 V military supply, 100 kHz, against CE102
  "k9ncj9": "Libro: 13.2.3.2 (filtro de red típico, fig. 13.25, fig. 13.26), 13.2.3.4 (pérdida de inserción frente a impedancia, fig. 13.27), apén. D.6 (filtros). LISN: CISPR 16-1-2. CE102: MIL-STD-461H, figura CE102-1.", // Book: 13.2.3.2 (typical mains filter, Fig. 13.25, Fig. 13.26), 13.2.3.4 (insertion loss ag
  "7iy4yt": "Límite CE#", // CE# limit
  "cte07u": "Peor margen frente al límite CE#", // Worst margin to the CE# limit
  "10y56f6": "Límites militares: MIL-STD-461H", // Military limits: MIL-STD-461H
  "1d4blzv": "MIL-STD-461H", // MIL-STD-461H
  "lfit8y": "Los límites de emisión RE102 y CE102 y los niveles de ensayo RS103 y CS114 de MIL-STD-461H para equipos de aeronaves, buques, submarinos, tierra y espacio, y el blindaje y el filtrado que exigen.", // Emission limits RE102 and CE102 and test levels RS103 and CS114 of MIL-STD-461H for aircra
  "kbj6nl": "Los equipos militares se ensayan a 1 m, con detector de pico y frente a transmisores de radio cercanos. Elija la plataforma y vea lo estricto que es y cuánto blindaje necesita su circuito.", // Military equipment is tested at 1 m, with a peak detector, and against radio transmitters 
  "ye3aoi": "Plataforma", // Platform
  "1vvgpzw": "Dónde se usa", // Where it is used
  "ri64k4": "Avión de ala fija, exterior", // Fixed-wing aircraft, external
  "1364aaq": "Avión de ala fija, interior, 25 m o más", // Fixed-wing aircraft, internal, 25 m or longer
  "co5ro0": "Avión de ala fija, interior, menos de 25 m", // Fixed-wing aircraft, internal, shorter than 25 m
  "tqtuz": "Helicóptero, exterior", // Helicopter, external
  "1p8a345": "Helicóptero, interior", // Helicopter, internal
  "ssn6uk": "Buque, sobre cubierta o expuesto bajo cubierta", // Ship, above deck or exposed below deck
  "15aqerk": "Buque metálico, bajo cubierta", // Metal ship, below deck
  "lnjl3m": "Buque no metálico, bajo cubierta", // Non-metallic ship, below deck
  "1g4ijdj": "Submarino, fuera del casco de presión", // Submarine, outside the pressure hull
  "1vg9hkq": "Submarino, dentro del casco de presión", // Submarine, inside the pressure hull
  "r54v5g": "Tierra, móvil", // Ground, mobile
  "j5fr4c": "Tierra, fijo", // Ground, fixed
  "1hrh82t": "Espacio", // Space
  "1eklb0k": "Fuerza", // Service
  "afx16s": "Ejército de Tierra", // Army
  "9w638x": "Armada", // Navy
  "1b3cx78": "Fuerza Aérea", // Air Force
  "lg83d4": "Tensión de alimentación", // Supply voltage
  "1nnrmap": "Para una tensión entre dos filas, la fila inferior es la opción segura.", // For a voltage between two rows, the lower row is the safe choice.
  "4yup1y": "Su equipo", // Your equipment
  "1r04nux": "Su campo a 1 m, pico", // Its field at 1 m, peak
  "14jl3uc": "Campo que el circuito soporta sin blindaje", // Field the circuit withstands without a shield
  "1ii1cwf": "Corriente de cable que el circuito soporta sin filtro", // Cable current the circuit withstands without a filter
  "1rxpmcg": "Vehículo del Ejército de Tierra, 28 V", // Army vehicle, 28 V
  "4mj9i3": "Helicóptero, equipo exterior", // Helicopter, external equipment
  "12v2ye0": "Avión de transporte grande, interior, Fuerza Aérea", // Large transport aircraft, inside, Air Force
  "dhay3a": "Buque metálico, bajo cubierta, 440 V", // Metal ship, below deck, 440 V
  "8ed11t": "Unidad de vehículo espacial, 28 V", // Spacecraft unit, 28 V
  "80t7m0": "Cuatro requisitos que marcan el diseño", // Four requirements that shape the design
  "12eyreu": "<b>RE102</b> limita el campo eléctrico que radian el equipo y sus cables. La antena está a 1 m porque en un vehículo o una aeronave una antena de radio puede estar igual de cerca. El límite depende de la plataforma: es más bajo donde las antenas ven el equipo directamente.", // <b>RE102</b> limits the electric field the equipment and its cables radiate. The antenna s
  "1ygw34y": "<b>CE102</b> limita la tensión de ruido en los conductores de alimentación de 10 kHz a 10 MHz, medida en una LISN de 50 µH. La curva básica es para 28 V; las tensiones de alimentación más altas tienen de 6 a 12 dB más. La justificación de la norma indica que un conductor de alimentación con x dBµV da unos x − 40 dBµV/m en la antena de varilla hasta 10 MHz, así que un filtro deficiente también puede incumplir RE102.", // <b>CE102</b> limits the noise voltage on the power leads from 10 kHz to 10 MHz, measured a
  "1w5a6td": "<b>RS103</b> es el campo que el equipo debe soportar, <b>CS114</b> la corriente de radiofrecuencia inyectada en sus cables. Ambos están modulados por pulsos a 1 kHz con un ciclo de trabajo del 50 %.", // <b>RS103</b> is the field the equipment must withstand, <b>CS114</b> the radio-frequency c
  "xa5wo3": "El blindaje y el filtrado mostrados son la relación simple entre el nivel de ensayo y lo que soporta su circuito. Añada un margen para las tolerancias. La corriente calibrada en el dispositivo de CS114 no es exactamente la corriente de su cable.", // The shielding and filtering shown are the plain ratio between the test level and what your
  "c20k5y": "Comparación con CISPR", // Comparing with CISPR
  "164vauj": "La línea discontinua de CISPR 32 está convertida a 1 m con la regla 1/d. Es solo una comparación aproximada: los detectores y los anchos de banda son distintos, y a 1 m la antena está en el campo cercano a frecuencias bajas. Por la misma razón, una estimación de emisión en campo lejano no debe compararse directamente con RE102.", // The dashed CISPR 32 line is converted to 1 m with the 1/d rule. That is only a rough compa
  "1rpl4y9": "De dónde salen los números", // Where the numbers come from
  "1tz3b3f": "RE102: figuras RE102-1 a RE102-4. El codo de la curva de submarinos cerca de 0,8 MHz se ha leído en la figura.", // RE102: Figures RE102-1 to RE102-4. The corner of the submarine curve near 0.8 MHz is read 
  "mbd0hr": "CE102: figura CE102-1.", // CE102: Figure CE102-1.
  "m9krg7": "RS103: tabla XI. CS114: tabla VI y figura CS114-1.", // RS103: Table XI. CS114: Table VI and Figure CS114-1.
  "1lsfdm5": "Ancho de banda del receptor: tabla II.", // Receiver bandwidth: Table II.
  "pltxnw": "El contrato decide qué requisitos se aplican y puede cambiar los límites. Esta página cubre 4 de los 19 requisitos. Los equipos en la superestructura de un submarino y en la cubierta del hangar de un portaaviones tienen reglas propias, indicadas bajo las tablas de la norma.", // The contract decides which requirements apply and may change the limits. This page covers 
  "dwpvm3": "Fuente: MIL-STD-461H, 17 de abril de 2026, secciones 4.3.10, 5.5, 5.12, 5.18, 5.21 y apéndice A.", // Source: MIL-STD-461H, 17 April 2026, sections 4.3.10, 5.5, 5.12, 5.18, 5.21 and Appendix A
  "6jakvx": "RE#: emisiones radiadas", // RE#: radiated emissions
  "spvgqo": "Campo a # [dBµV/m]", // Field at # [dBµV/m]
  "lbsr9y": "Límite RE#", // RE# limit
  "c7wyt5": "CISPR # Clase B a #", // CISPR # Class B at #
  "aloawr": "El suyo", // Yours
  "1h3lj3i": "CE#: ruido en los conductores de alimentación", // CE#: noise on the power leads
  "7bn7ug": "Tensión en la LISN [dBµV]", // Voltage at the LISN [dBµV]
  "p18188": "CISPR # Clase B, cuasi-pico", // CISPR # Class B, quasi-peak
  "1nes5tk": "RS#: campo que hay que soportar", // RS#: field to withstand
  "bgwaik": "Intensidad de campo [V/m]", // Field strength [V/m]
  "1u19ya9": "Nivel RS#", // RS# level
  "u92bx7": "Su circuito sin blindaje", // Your circuit without a shield
  "hxemw1": "CS#: corriente inyectada en los cables", // CS#: current injected into cables
  "112baza": "Corriente [dBµA]", // Current [dBµA]
  "x61sqe": "Nivel CS#", // CS# level
  "1i0w1bk": "Su circuito sin filtro", // Your circuit without a filter
  "131xnm0": "Requisito", // Requirement
  "17uumi7": "Nivel a #", // Level at #
  "7ni5db": "RE#, emisiones radiadas", // RE#, radiated emissions
  "ljcjrn": "CE#, emisiones conducidas", // CE#, conducted emissions
  "qq7jiu": "RS#, inmunidad a campos radiados", // RS#, radiated susceptibility
  "fkymx8": "CS#, inyección en cables", // CS#, cable injection
  "1l84irv": "RS# es opcional por encima de #, y para la Fuerza Aérea también por debajo de #: allí solo se aplica si lo pide el contrato.", // RS# is optional above #, and for the Air Force also below #: it applies there only if the 
  "1oze7n1": "a #, #, pico", // at #, #, peak
  "yqpjdj": "Margen de su equipo", // Margin of your equipment
  "ui0ws4": "por debajo del límite RE#", // below the RE# limit
  "1o6orle": "RS#: #/m", // RS#: #/m
  "ya9ek9": "Filtrado de cable necesario", // Cable filtering needed
  "1pj9vkr": "CS#: #", // CS#: #
  "j9nzwx": "Ancho de banda del receptor", // Receiver bandwidth
  "1uqla2c": "ancho de banda de # dB, detector de pico", // # dB bandwidth, peak detector
  "pgpkm7": "CS# cubre #–#", // CS# covers #–#
  "w9gh38": "Cable de alimentación completo, modo común", // Whole power cable, common mode
  "wnkh18": "RS# empieza en #", // RS# starts at #
  "11lf2ri": "alimentación de #, pico", // # supply, peak
  "bfv5vk": "se aplica de # a #", // applies from # to #
  "1ux34ak": "RS#: #/m, opcional aquí", // RS#: #/m, optional here
  "1wgwzzx": "por encima del límite RE#", // over the RE# limit
  "wfmxqm": "no especificado para esta fuerza y plataforma", // not specified for this service and platform
  "1qkzx4h": "El mismo equipo puede cumplir el límite en una plataforma e incumplirlo por 20 dB en otra, así que defina primero la plataforma.", // The same equipment can meet the limit on one platform and miss it by 20 dB on another, so 
  "1liii2m": "El equipo pasa de un vehículo del Ejército de Tierra a una instalación terrestre de la Fuerza Aérea. ¿Cuánto cambia el límite RE102?", // The unit moves from an Army vehicle to an Air Force ground site. How much does the RE102 l
  "1tz8unq": "Sube 20 dB. Los equipos del Ejército de Tierra trabajan junto a sus propias antenas de radio, así que su límite es mucho más bajo.", // It rises by 20 dB. Army equipment works next to its own radio antennas, so its limit is fa
  "qnre0q": "Móntelo en el exterior de un helicóptero, en 200 V/m. ¿Cuánto blindaje más necesita el circuito?", // Mount it outside a helicopter instead, in 200 V/m. How much more shielding does the circui
  "m4de5c": "12 dB más: el campo es cuatro veces mayor que los 50 V/m para equipos de tierra.", // 12 dB more: the field is four times higher than the 50 V/m for ground equipment.
  "1tf4f6e": "Versión 1.9 · por E. Tozlu", // Version 1.9 · by E. Tozlu
  "86m6ow": "Un conjunto gratuito de calculadoras de diseño para compatibilidad electromagnética en el navegador, para ingenieros, diseñadores y estudiantes: conversiones de dB y de campo, límites de emisión civiles y militares, el espectro de flancos de reloj y conmutación, estimaciones de emisión radiada de bucles de PCB y cables, el ruido de los convertidores DC-DC, área de bucle y longitud de pista permitidas, inductancia de PCB e impedancia de línea, desacoplo, diafonía, filtros LC, ferritas, blindaje, rejillas de ventilación con las resonancias de la caja, campos cercano y lejano, acoplamiento de campo a cable, el espectro de una forma de onda medida, filtros de red, supresores de transitorios, armónicos de red, fuga y flicker en la red, pulsos de ESD, ráfagas y onda de choque, la cadena de medida, el tiempo de barrido del receptor y la regla 80/80 de producción. Todos los cálculos se ejecutan en su navegador y cada calculadora muestra sus ecuaciones. Los diseños pueden guardarse en un archivo y abrirse desde él. Cada calculadora tiene un enlace para compartir y un informe imprimible, y la interfaz está disponible en inglés, alemán, neerlandés, turco y español.", // A free, browser-based set of design calculators for electromagnetic compatibility, for engineers, designers and students
  "8cu8ky": "Los modelos siguen la literatura pública sobre diseño CEM, principalmente <i>EMC for Product Designers</i>, 4.ª edición, de Tim Williams (Newnes/Elsevier, 2007). Los números de sección remiten a ese libro. Las líneas de límite proceden de las ediciones actuales de CISPR 32 / EN 55032, FCC Part 15 y MIL-STD-461H. Las figuras están redibujadas y el texto parafraseado. Sin afiliación ni respaldo del autor, la editorial ni los organismos de normalización.", // The models follow the public literature on EMC design, mainly <i>EMC for Product Designers
  "yr0bru": "Probablemente por encima del límite: el exceso es mayor que la incertidumbre de ±# dB.", // Likely over the limit: the excess is larger than the ±# dB uncertainty.
  "lxynct": "Probablemente por debajo del límite: el margen es mayor que la incertidumbre de ±# dB.", // Likely under the limit: the margin is larger than the ±# dB uncertainty.
  "weei2r": "Demasiado justo para decidir: la estimación tiene una incertidumbre de ±# dB o más.", // Too close to call: the estimate is uncertain by ±# dB or more.
  "nr3cmq": "Mostrar menos entradas", // Show fewer inputs
  "adlsh1": "Mostrar todas las entradas (+#)", // Show all inputs (+#)
  "8pjvv": "Gráfico", // Chart
  "yq877z": "máximo", // highest
  "1ska4zf": "mínimo", // lowest
  "1dr8mv5": "Marcado", // Marked
  "il8y6e": "Calculadoras de este tema", // Calculators of this topic
  "u9hmxx": "Saltar al contenido", // Skip to the content
  "1ynk7kh": "Convertidor DC-DC: reductor y elevador", // DC-DC converter: buck and boost
  "1tt3q6a": "Convertidor DC-DC", // DC-DC converter
  "31g6lh": "Un convertidor reductor o elevador frente a los límites: el rizado que sale por el filtro de entrada, el campo del bucle caliente y del nodo de conmutación, la oscilación y su snubber, y si el convertidor sigue estable con el filtro.", // A buck or boost converter against the limits: the ripple that leaves through the input filter, the field of the hot loop
  "1wg6oiw": "Un convertidor conmutado suele ser la fuente de ruido más fuerte de una placa. Vea qué camino decide y qué aportan el filtro de entrada, el trazado, los flancos y un snubber.", // A switching converter is often the strongest noise source on a board. See which path decides, and what the input filter,
  "1uc6cz9": "Tipo de convertidor", // Converter type
  "1oeppf3": "Convertidor", // Converter
  "4s26si": "Reductor (buck)", // Buck (step-down)
  "101rfuf": "Elevador (boost)", // Boost (step-up)
  "15exjop": "Tensión de entrada", // Input voltage
  "huxg96": "Tensión de salida", // Output voltage
  "1yjhxrd": "Corriente de salida", // Output current
  "1cb3r49": "Frecuencia de conmutación", // Switching frequency
  "pjggq5": "Tiempo de subida y bajada del interruptor", // Rise and fall time of the switch
  "16opslv": "Inductor del convertidor", // Converter inductor
  "48ep2w": "Rendimiento", // Efficiency
  "wmkpts": "Condensadores cerámicos de entrada, nominal", // Ceramic input capacitors, nominal
  "1g09148": "Condensadores de entrada", // Input capacitors
  "efhuud": "Capacidad restante a la tensión de trabajo", // Capacitance left at the working voltage
  "10c8mlv": "Las cerámicas X5R y X7R pierden capacidad con tensión continua, sobre todo en tamaños pequeños. Léala en la curva de polarización DC del componente. Se aplica a C<sub>in</sub> y al condensador del filtro.", // X5R and X7R ceramics lose capacitance under DC voltage, small sizes the most. Read it from the DC-bias curve of the part
  "cy9ok5": "su resistencia serie", // their series resistance
  "c6p8hw": "su inductancia serie", // their series inductance
  "uko2gj": "Filtro de entrada", // Input filter
  "1am47c9": "Montado", // Fitted
  "deku7v": "Ninguno", // None
  "b1jq8r": "Inductor del filtro", // Filter inductor
  "158sgux": "Condensador cerámico del filtro, nominal", // Ceramic filter capacitor, nominal
  "bxu5jz": "Condensador de amortiguamiento (electrolítico)", // Damping capacitor (electrolytic)
  "cgf2zr": "su resistencia serie", // its series resistance
  "1ls5c5y": "Resistencia del inductor del filtro", // Resistance of the filter inductor
  "1iozt6f": "Capacidad del devanado del inductor del filtro", // Winding capacitance of the filter inductor
  "11lusu3": "Bucle caliente, área", // Hot loop, area
  "1woj3tr": "Trazado", // Layout
  "g21jxe": "Bucle caliente, inductancia", // Hot loop, inductance
  "1xp5y6l": "Capacidad en el nodo de conmutación", // Capacitance at the switch node
  "1wo1iz3": "Bucle caliente, resistencia", // Hot loop, resistance
  "15gutqr": "Capacidad parásita del nodo de conmutación al entorno", // Stray capacitance of the switch node to the surroundings
  "2ykcht": "Snubber RC", // RC snubber
  "4jcen2": "Snubber en el nodo de conmutación", // Snubber at the switch node
  "kb2p84": "Condensador del snubber", // Snubber capacitor
  "1jebwxr": "Resistencia del snubber", // Snubber resistor
  "18j5iqy": "12 V a 3.3 V, 3 A, 500 kHz con filtro de entrada", // 12 V to 3.3 V, 3 A, 500 kHz with an input filter
  "1tsjipi": "El mismo convertidor sin el filtro", // Same converter without the filter
  "1nx4j0p": "Mal trazado: condensador de entrada lejos del interruptor", // Poor layout: input capacitor far from the switch
  "1aoizcz": "24 V a 5 V, 2 A, 400 kHz", // 24 V to 5 V, 2 A, 400 kHz
  "jauuoc": "Elevador: 5 V a 12 V, 1 A, 600 kHz", // Boost: 5 V to 12 V, 1 A, 600 kHz
  "1t208rh": "Tres salidas de un convertidor", // Three ways out of a converter
  "170frz2": "<b>Por la entrada.</b> Un convertidor reductor toma su corriente de los condensadores de entrada en pulsos. Los armónicos de estos pulsos crean una tensión de rizado en los condensadores, y esa tensión impulsa corriente hacia la línea de alimentación. Un convertidor elevador tiene el inductor en la entrada, así que toma una corriente suave con un pequeño rizado triangular.", // <b>Through the input.</b> A buck converter takes its current from the input capacitors in pulses. The harmonics of these
  "fy3vqx": "<b>Desde el bucle caliente.</b> Es el bucle en el que la corriente salta en cada flanco: condensador de entrada, interruptor y diodo en un reductor; condensador de salida, diodo e interruptor en un elevador. Radia como un bucle pequeño, en proporción a su área.", // <b>From the hot loop.</b> This is the loop in which the current jumps at every edge: input capacitor, switch and diode i
  "mkhifi": "<b>Desde el nodo de conmutación.</b> Su tensión salta toda la tensión de entrada (reductor) o de salida (elevador). Una capacidad parásita de una décima de picofaradio basta para impulsar corriente de modo común por los cables.", // <b>From the switch node.</b> Its voltage jumps by the full input (buck) or output (boost) voltage. A stray capacitance o
  "8s4urx": "Oscilación", // Ringing
  "10uq54w": "La inductancia L<sub>p</sub> del bucle caliente y la capacidad C<sub>sw</sub> del nodo de conmutación forman un circuito resonante. Cada flanco lo hace oscilar, y los armónicos cercanos a esta frecuencia aumentan:", // The inductance L<sub>p</sub> of the hot loop and the capacitance C<sub>sw</sub> of the switch node form a resonant circu
  "60ldo0": "Y<sub>sw</sub> es la admitancia de C<sub>sw</sub> con el snubber en paralelo. La corriente del bucle es (V·Y<sub>sw</sub> + I)·H, con los trapecios de la tensión V y la corriente I conmutadas. Las dos partes se suman en amplitud, que es el caso más desfavorable.", // Y<sub>sw</sub> is the admittance of C<sub>sw</sub> with the snubber in parallel. The loop current is (V·Y<sub>sw</sub> +
  "fmjky9": "¿Desestabiliza el filtro al convertidor?", // Will the filter upset the converter?
  "33ylha": "Un convertidor con salida regulada toma menos corriente cuando sube su tensión de entrada. Para el filtro parece una resistencia negativa. Si la impedancia de salida Z<sub>o</sub> del filtro se le acerca, ambos oscilan:", // A converter with a regulated output draws less current when its input voltage rises. To the filter it looks like a negat
  "1wb2czf": "Procure al menos 6 dB entre ambas, con la tensión de entrada más baja y a plena carga. El pico de Z<sub>o</sub> está donde el inductor del filtro resuena con los condensadores de entrada, y un condensador de amortiguamiento con algo de resistencia serie lo reduce.", // Aim for at least 6 dB between them at the lowest input voltage and full load. The peak of Z<sub>o</sub> is where the fil
  "1l4i13": "Coloque el condensador de entrada (reductor) o el de salida (elevador) justo al lado del interruptor y del diodo, sobre un plano de masa sin cortes. Así el bucle caliente tiene menos área y menos inductancia.", // Place the input capacitor (buck) or the output capacitor (boost) right next to the switch and the diode, over an unbroke
  "1dc653i": "Elija los condensadores cerámicos por la capacidad que queda a la tensión de trabajo. La mitad de la capacidad cuesta 6 dB en cada etapa del filtro.", // Choose ceramic capacitors by the capacitance that is left at the working voltage. Half the capacitance costs 6 dB in eac
  "2ji1of": "Para amortiguar, empiece con C<sub>d</sub> de al menos cuatro veces la capacidad cerámica de entrada y una resistencia serie cercana a √(L<sub>f</sub>/C<sub>in</sub>). Un condensador electrolítico corriente suele tener ya esa resistencia.", // For damping, start with C<sub>d</sub> at least four times the ceramic input capacitance and a series resistance near √(L
  "13ks284": "Para un snubber, empiece con R = √(L<sub>p</sub>/C<sub>sw</sub>) y un condensador de tres a cuatro veces C<sub>sw</sub>. Cuesta una potencia de C·V²·f.", // For a snubber, start with R = √(L<sub>p</sub>/C<sub>sw</sub>) and a capacitor of three to four times C<sub>sw</sub>. It 
  "8m8x0k": "Mantenga pequeño el cobre del nodo de conmutación y conecte a él el extremo interior del devanado del inductor, no el exterior.", // Keep the copper of the switch node small, and connect the inner end of the inductor winding to it, not the outer end.
  "1exoikv": "Esto es una estimación, con una incertidumbre de ±10 dB o más. El pulso de corriente del convertidor reductor se toma como plano. No se cuentan el campo que se acopla desde el bucle caliente o el inductor del convertidor directamente al filtro, la recuperación inversa del diodo, el reloj de espectro ensanchado ni los modos de carga baja. Cada armónico cuenta por su valor eficaz, como lo lee un receptor; la página de estimación de emisiones usa valores de pico, como el libro, lo que da 3 dB más.", // This is an estimate, uncertain by ±10 dB or more. The current pulse of the buck converter is taken as flat. The estimate
  "1nhqkyx": "CISPR 32 y FCC Part 15 fijan límites conducidos para el puerto de red. En una entrada de continua sirven aquí como referencia. Los vehículos tienen sus propios límites (CISPR 25), que no están incluidos. Las dos ramas de la LISN son de 50 Ω // 50 µH, una en cada línea de alimentación.", // CISPR 32 and FCC Part 15 set conducted limits for the mains port. On a DC input they serve here as a yardstick. Vehicles
  "17se59x": "Libro: 12.1.5 (fuentes conmutadas, bucle de alto di/dt), 10.2.1 (bucle y cable, ecs. 10.12, 10.13), ap. D.7 (trapecio). Oscilación, filtro y amortiguamiento: análisis de circuitos; el criterio de estabilidad es de Middlebrook.", // Book: 12.1.5 (switching supplies, high di/dt loop), 10.2.1 (loop and cable, eqs. 10.12, 10.13), App. D.7 (trapezoid). Ri
  "1hubysr": "Convertidor con su filtro de entrada, el bucle caliente y el nodo de conmutación", // Converter with its input filter, the hot loop and the switch node
  "12cbb4y": "bucle caliente", // hot loop
  "crqh77": "nodo de conmutación", // switch node
  "1tpvi0w": "snubber", // snubber
  "1rxh2u9": "Conducido, # a #", // Conducted, # to #
  "dolv7c": "Radiado, # a #", // Radiated, # to #
  "10mmf5u": "Bucle caliente", // Hot loop
  "1fpkpff": "Nodo de conmutación y cable", // Switch node and cable
  "k349p0": "Límite radiado", // Radiated limit
  "sw1jjq": "Flanco de subida en el nodo de conmutación", // Rising edge at the switch node
  "78i57z": "Filtro frente a la entrada del convertidor", // Filter against the converter input
  "hzse7s": "Impedancia de salida del filtro", // Output impedance of the filter
  "czlxio": "Resistencia de entrada del convertidor (negativa)", // Input resistance of the converter (negative)
  "1ebwd51": "Con el snubber", // With the snubber
  "1b49frh": "lo fija el ruido radiado", // set by the radiated noise
  "1niuyxc": "lo fija el ruido conducido", // set by the conducted noise
  "n0f8uk": "Margen conducido", // Conducted margin
  "18f2acb": "Margen radiado", // Radiated margin
  "1y9dpa8": "a # (armónico #), sobre todo rizado de entrada", // at # (harmonic #), mostly input ripple
  "w40mwm": "a # (armónico #), sobre todo modo común", // at # (harmonic #), mostly common mode
  "1j01i8c": "a # (armónico #), sobre todo del bucle caliente", // at # (harmonic #), mostly from the hot loop
  "co2t7d": "a # (armónico #), sobre todo del nodo de conmutación", // at # (harmonic #), mostly from the switch node
  "19rueqw": "el nodo de conmutación alcanza #", // the switch node peaks at #
  "gi7ajc": "Estabilidad con el filtro", // Filter stability
  "1j070we": "R_in # frente al pico de Z_o, #; objetivo: # dB", // R_in # over the peak of Z_o, #; aim for # dB
  "18ar1mo": "sin filtro", // no filter fitted
  "n7ilce": "Corriente del condensador de entrada", // Input capacitor current
  "1utkkzb": "valor eficaz; rizado #", // r.m.s.; ripple #
  "1hc6xr0": "Snubber para probar", // Snubber to try
  "9mqvk2": "costaría #", // would cost #
  "1grmnnz": "Pérdida en el snubber", // Snubber loss
  "fan5hq": "un buen valor inicial de R: #", // a good resistor to start with: #
  "1fmupqv": "Un convertidor reductor necesita una salida por debajo de su tensión de entrada", // A buck converter needs an output below its input voltage
  "r80apb": "Un convertidor elevador necesita una salida por encima de su tensión de entrada", // A boost converter needs an output above its input voltage
  "xyf3g": "Los flancos no caben en el periodo de conmutación", // The edges do not fit in the switching period
  "1sos7jv": "El filtro de entrada solo detiene lo que pasa por la entrada: el bucle caliente y el nodo de conmutación radian sin pasar por él.", // The input filter only stops what comes through the input: the hot loop and the switch node radiate past it.
  "1gwrpav": "A 12 V estos condensadores cerámicos conservan solo la mitad de su capacidad. ¿Cuánto margen conducido vería si se fiara del valor nominal?", // At 12 V these ceramic capacitors keep only half of their capacitance. How much conducted margin would you see if you tru
  "lpp0eu": "Unos 8 dB más, y nada de ello es real. Tome la capacidad de la curva de polarización DC del componente.", // About 8 dB more, and none of it real. Take the capacitance from the DC-bias curve of the part.
  "5mwmdi": "Monte un snubber RC en el nodo de conmutación. ¿Cuánto gana el margen radiado?", // Fit an RC snubber at the switch node. How much does the radiated margin gain?
  "9kzdbw": "Unos 10 dB, porque los peores armónicos están en la frecuencia de oscilación. El precio son 72 mW.", // About 10 dB, because the worst harmonics sit at the ringing frequency. The price is 72 mW.
  "1sxlus8": "Quite el condensador de amortiguamiento para ahorrar. Las emisiones apenas cambian, pero ¿sigue siendo adecuado el filtro para el convertidor?", // Leave out the damping capacitor to save money. The emissions hardly change, but does the filter still suit the converter
  "1pjdi12": "No. La resonancia del filtro supera ahora la resistencia de entrada del convertidor, y la alimentación puede empezar a oscilar.", // No. The resonance of the filter now rises above the input resistance of the converter, and the supply can start to oscil
};
