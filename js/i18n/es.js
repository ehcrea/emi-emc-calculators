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
  "kzs3eg": "Compartir enlace", // Share link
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
  "1g1rk3m": "Las líneas de límite con las que se mide cada producto. Los límites radiados se convierten a su distancia de medida con la regla 1/d que usan las normas.", // The limit lines every product is measured against. Radiated limits are converted to your measuring distance with the 1/d rule the standards use.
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
  "l0omys": "La conversión 1/d es lo que permiten las normas para una medida a otra distancia. Supone campo lejano, por lo que es optimista cerca de un producto grande a bajas frecuencias.", // The 1/d conversion is what the standards allow for a measurement at another distance. It assumes the far field, so it is optimistic close to a large product at low frequencies.
  "1ywxmxn": "Clase A y Clase B", // Class A and Class B
  "1koa619": "La Clase B es para equipos que pueden usarse en viviendas, cerca de receptores de radio y televisión; la Clase A es solo para locales comerciales e industriales y es unos 10 dB más permisiva. Las clases de la FCC cumplen el mismo papel en EE. UU.", // Class B is for equipment that may be used in homes, close to radio and TV receivers; Class A is for commercial and industrial places only, and is about 10 dB more relaxed. The FCC classes play the same role in the USA.
  "195ydw1": "Fuentes", // Sources
  "oc7qxc": "CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, anexo A: límites radiados 30 MHz–6 GHz, límites conducidos en el puerto de red de CA.", // CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Annex A: radiated limits 30 MHz–6 GHz, conducted limits on the AC mains port.
  "shs6e7": "FCC 47 CFR Part 15: §15.109 radiada, §15.107 conducida, §15.35 límite de pico 20 dB por encima del límite de promedio por encima de 1 GHz.", // FCC 47 CFR Part 15: §15.109 radiated, §15.107 conducted, §15.35 peak limit 20 dB above the average limit above 1 GHz.
  "aw9upw": "Las normas de producto para otros equipos (CISPR 11, CISPR 14-1, CISPR 25, MIL-STD-461) tienen sus propios límites. Compruebe la edición que se aplica a su producto.", // Product standards for other equipment (CISPR 11, CISPR 14-1, CISPR 25, MIL-STD-461) have their own limits. Check the edition that applies to your product.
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
  "dty49k": "de # a la distancia de medida", // from # to the measuring distance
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
  "tdavmt": "La fórmula de microstrip se usa mucho pero pierde precisión con pistas anchas (w/h por encima de 2 aproximadamente) e impedancias bajas; para trabajos con impedancia controlada use un solucionador de campos. La fórmula de la pista es de Grover; las demás, del apéndice D del libro.", // The microstrip formula is widely used but loses accuracy for wide tracks (w/h above about 2) and low impedances; use a field solver for controlled-impedance work. The track formula is Grover's; the others are from Appendix D of the book.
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
  "kr13ll": "Versión 1.0 · E. Tozlu", // Version 1.0 · by E. Tozlu
  "gxy47v": "Un conjunto gratuito de calculadoras de diseño para compatibilidad electromagnética en el navegador, para ingenieros, diseñadores y estudiantes: conversiones de dB y de campo, límites de emisión, el espectro de flancos de reloj y conmutación, estimaciones de emisión radiada de bucles de PCB y cables, área de bucle y longitud de pista permitidas, inductancia de PCB e impedancia de línea, desacoplo, diafonía, filtros LC, ferritas, blindaje, rejillas de ventilación con las resonancias de la caja, fuga y flicker en la red, pulsos de ESD, ráfagas y onda de choque, y la cadena de medida. Todos los cálculos se ejecutan en su navegador y cada calculadora muestra sus ecuaciones. Los diseños pueden guardarse en un archivo y abrirse desde él. Cada calculadora tiene un enlace para compartir y un informe imprimible, y la interfaz está disponible en inglés, alemán, neerlandés, turco y español.", // A free, browser-based set of design calculators for electromagnetic compatibility, for engineers, designers and students: dB and field conversions, emission limits, the spectrum of clock and switching edges, radiated emission estimates from PCB loops and cables, allowed loop area and track length, PCB inductance and line impedance, decoupling, crosstalk, LC filters, ferrites, shielding, ventilation grilles with the resonances of the case, mains leakage and flicker, ESD, burst and surge pulses, and the measurement chain. All calculations run in your browser and every calculator shows its equations. Designs can be saved to and opened from a file. Every calculator has a share link and a printable report, and the interface is available in English, German, Dutch, Turkish and Spanish.
  "n6jtdk": "Los modelos siguen la literatura pública sobre diseño CEM, principalmente <i>EMC for Product Designers</i>, 4.ª edición, de Tim Williams (Newnes/Elsevier, 2007). Los números de sección remiten a ese libro. Las líneas de límite proceden de las ediciones actuales de CISPR 32 / EN 55032 y FCC Part 15. Las figuras están redibujadas y el texto parafraseado. Sin afiliación ni respaldo del autor, la editorial ni los organismos de normalización.", // The models follow the public literature on EMC design, mainly <i>EMC for Product Designers</i>, 4th edition, by Tim Williams (Newnes/Elsevier, 2007). Section numbers refer to that book. Limit lines are taken from the current editions of CISPR 32 / EN 55032 and FCC Part 15. Figures are redrawn and the text is paraphrased. Not affiliated with or endorsed by the author, the publisher or the standards bodies.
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
};
