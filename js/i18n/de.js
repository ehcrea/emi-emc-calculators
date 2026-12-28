/* Deutsch interface strings. Keys are TK.key(English); the English is in the comment.
 * List the strings with: node tools/i18n-strings.js de */
window.TK_I18N = window.TK_I18N || {};
TK_I18N.de = {
  "1jsxhz2": "Vorgabe", // Preset
  "ndei90": "Vorgabe wählen…", // Choose a preset…
  "kqoxa5": "Auf Standardwerte zurücksetzen", // Reset to defaults
  "51i0on": "Die Eingaben aller Module als eine JSON-Datei herunterladen", // Download the inputs of every module as one JSON file
  "1k42zny": "Entwurf speichern", // Save design
  "101b115": "Eine früher gespeicherte Entwurfsdatei laden", // Load a design file saved earlier
  "2xofo9": "Entwurf öffnen", // Open design
  "thnxru": "Übersicht", // Overview
  "cms19o": "Abschnitt", // Section
  "9zccf0": "Link kopieren", // Copy link
  "uwo24i": "Bericht drucken", // Print report
  "p4774m": "Diesen Link kopieren:", // Copy this link:
  "foo2qb": "Link kopiert", // Link copied
  "jka5fv": "Bericht", // Report
  "17s6ks8": "Eingaben", // Inputs
  "1s3nrrb": "Diese Eingaben erneut öffnen:", // Open these inputs again:
  "1l0xxoj": "Schließen", // Close
  "16us7mj": "Sprache", // Language
  "1n8cxuc": "Vergleichen", // Compare
  "clqlz2": "Aktuellen Entwurf als Referenz hinzufügen", // Add the current design as a reference
  "mh796d": "Referenz aus einer Entwurfsdatei hinzufügen…", // Add a reference from a design file…
  "w4nn9": "Referenzen löschen", // Clear the references
  "1ndknwo": "Bis zu drei Referenzen. Eine vierte ersetzt die älteste.", // Up to three references. Adding a fourth replaces the oldest.
  "1c7vrcq": "Referenz", // Reference
  "eumzzr": "Referenz #", // Reference #
  "6cub1w": "Diese Eingaben als Referenz behalten: Diagramme und Ergebnisse zeigen sie dann neben Ihren Änderungen", // Keep these inputs as a reference: plots and results then show it next to your changes
  "7vkoqj": "Dies ist keine Datei der EMV-Designrechner.", // This is not an EMI/EMC Design Calculators file.
  "10yndjw": "Diese Datei enthält keine Eingaben für dieses Modul.", // This file has no inputs for this module.
  "1524bs3": "Die Datei konnte nicht geöffnet werden.", // Could not open this file.
  "iswzke": "Wählen Sie mindestens ein Modul.", // Choose at least one module.
  "14f44q1": "Gepunktete Kurven und die Zeilen „Referenz“ zeigen den Referenzentwurf.", // Dotted curves and the “Reference” lines show the reference design.
  "gykjr6": "Die dargestellten Daten als CSV herunterladen", // Download the plotted data as CSV
  "bk85tv": "Abspielen", // Play
  "j4z771": "Pause", // Pause
  "6k4ohi": "Animationszeit", // Animation time
  "gbxw42": "Animationsgeschwindigkeit", // Animation speed
  "17305b4": "Was die Animation zeigt", // What the animation shows
  "qctlas": "Layout-Budget: Schleifenfläche und Masseleiterbahn", // Layout budget: loop area and ground track
  "1yox5n4": "Layout-Budget", // Layout budget
  "1i3048b": "Die größte Signalschleife und die längste Masseleiterbahn, die eine Logikfamilie bei einem gegebenen Takt haben darf, bevor sie den Grenzwert überschreitet. Reproduziert die Tabellen 12.1 und 12.2 des Buchs mit heutigen Grenzwerten.", // The largest signal loop and the longest ground track a logic family can have at a given clock before it exceeds the limit. Reproduces the book's Tables 12.1 and 12.2 with today's limits.
  "5jl211": "Die Emissionsabschätzung rückwärts: Wie groß darf eine Schleife für eine Logikfamilie und eine Taktfrequenz sein, und wie lang darf der Massepfad zu einem Kabel sein?", // Run the emission estimate backwards: for a logic family and a clock frequency, how big may a loop be, and how long may the ground path to a cable be?
  "5o0ey8": "Leiterplattenlayout", // PCB layout
  "13nnq0z": "Logikfamilie", // Logic family
  "drn7as": "Schaltung", // Circuit
  "pg31b3": "Eigene Flanke und eigener Strom", // Custom edge and current
  "86amvy": "Eigene: Anstiegs- und Abfallzeit", // Custom: rise and fall time
  "1r71328": "Eigener: Schaltstrom ΔI", // Custom: switching current ΔI
  "9jq44f": "Taktfrequenz", // Clock frequency
  "1o3fems": "Grenzwert", // Limit
  "dbbxmt": "Prüfung", // Test
  "cfqnda": "CISPR 32 / EN 55032 Klasse B", // CISPR 32 / EN 55032 Class B
  "c5r1ob": "CISPR 32 / EN 55032 Klasse A", // CISPR 32 / EN 55032 Class A
  "i7yjzw": "FCC Part 15 Klasse B", // FCC Part 15 Class B
  "j1xd2t": "FCC Part 15 Klasse A", // FCC Part 15 Class A
  "fuwmj7": "Messabstand", // Measuring distance
  "df9j0m": "Kabellänge", // Cable length
  "17sgoop": "Gleichtaktmodell", // Common-mode model
  "1x8zkl3": "Induktivität der Masseleiterbahn", // Ground track inductance
  "cskbzw": "Koppeldämpfung zum Kabel", // Coupling loss to the cable
  "37l3lv": "Gleichtaktimpedanz des Kabels", // Common-mode impedance of the cable
  "lyhuag": "Kabel länger als λ/4", // Cable longer than λ/4
  "1m66rnn": "Als λ/4 rechnen (resonantes Kabel)", // Count it as λ/4 (resonant cable)
  "13zje28": "Formel für kurze Kabel beibehalten (Buch, Tabelle 12.2)", // Keep the short-cable formula (book Table 12.2)
  "1sbhbf0": "Buch, Tabellen 12.1 und 12.2 (Formel für kurze Kabel)", // Book Tables 12.1 and 12.2 (short-cable formula)
  "6p9nrb": "74HC bei 10 MHz (Rechenbeispiel zu Tabelle 12.2)", // 74HC at 10 MHz (Table 12.2 working)
  "9runyu": "Schnelle MCU-I/O: 1 ns, 40 mA bei 50 MHz", // Fast MCU I/O: 1 ns, 40 mA at 50 MHz
  "103t6kt": "Industrieprodukt, Klasse A in 10 m", // Industrial product, Class A at 10 m
  "ia6c6h": "Wie das Budget bestimmt wird", // How the budget is found
  "1chg272": "Für jede Oberschwingung des Takts zwischen 30 MHz und 1 GHz werden die Emissionsformeln nach der Schleifenfläche oder der Masseinduktivität aufgelöst, die den Grenzwert gerade erreicht. Die kleinste Antwort über alle Oberschwingungen ist das Budget, und die Oberschwingung, die es festlegt, wird angezeigt. Der Takt ist ein Trapez mit 50 % Tastgrad, der Flankenzeit der Familie und ihrem dynamischen Schaltstrom ΔI (dem Strom, der die Lastkapazität umlädt, nicht dem statischen Ausgangsstrom).", // For each harmonic of the clock between 30 MHz and 1 GHz, the emission formulas are solved for the loop area, or for the ground inductance, that would just reach the limit. The smallest answer over all harmonics is the budget, and the harmonic that sets it is shown. The clock is a trapezoid with 50 % duty cycle, the family's edge time and its dynamic switching current ΔI (the current that charges the load capacitance, not the static output current).
  "x6kcw1": "L′ ist die Induktivität je Länge der Masseleiterbahn: 2,8 nH/cm für eine 0,5-mm-Bahn im Abstand von 0,5 mm zu ihrer Signalbahn, wie im Buch. Eine Massefläche ergibt viel weniger (siehe das Leiterplatten-Modul).", // L′ is the inductance per length of the ground track: 2.8 nH/cm for a 0.5 mm track 0.5 mm from its signal track, as in the book. A ground plane gives far less (see the PCB module).
  "1uj7brq": "Die Tabellen des Buchs verwenden bei jeder Frequenz die Formel für kurze Kabel. Oberhalb der Viertelwellenfrequenz des Kabels (75 MHz für 1 m) steigt diese Formel weiter, ein echtes Kabel aber nicht; „Als λ/4 rechnen\" ist hier die Voreinstellung. Die Gegentakttabelle gilt für eine Schleife; n ähnliche Schleifen addieren sich mit √n.", // The book's tables use the short-cable formula at every frequency. Above the cable's quarter-wave frequency (75 MHz for 1 m), that formula keeps rising while a real cable does not; "Count it as λ/4" is the default here. The differential-mode table holds for one loop; n similar loops add as √n.
  "1pwew6x": "Das Ergebnis lesen", // Reading the result
  "1912ez6": "Wenn Ihr Layout die Schleifenfläche nicht einhalten kann, ist eine Massefläche nötig. Bei schneller Logik oberhalb von etwa 30 MHz ist schon die Schleife des Gehäuses selbst zu groß, und eine Schirmung wird unvermeidlich.", // If your layout cannot meet the loop area, a ground plane is needed. With fast logic above about 30 MHz even the package's own loop is too large, and shielding becomes unavoidable.
  "1xoj4p7": "Die Bahnlänge ist meist das schwierigere Budget: Die Gleichtaktemission der Kabel, nicht die der Schleifen, überwiegt normalerweise. Halten Sie Logik-Rückströme aus der Masse zwischen Schaltung und Kabelsteckern heraus, oder filtern Sie die Kabel am Stecker gegen eine saubere Masse.", // The track length is usually the harder budget: common-mode emission from cables, not the loops, normally dominates. Keep logic return currents out of the ground between the circuit and the cable connectors, or filter the cables to a clean ground at the connector.
  "z1y3k7": "Diese Budgets einzuhalten ist notwendig, nicht hinreichend: Andere Pfade können trotzdem abstrahlen.", // Passing these budgets is necessary, not sufficient: other paths can still radiate.
  "1t8lu4w": "Buch: 12.1.2.1 (Gegentaktabstrahlung, Tabelle 12.1), 12.1.2.2 (Gleichtaktabstrahlung, Tabelle 12.2), 11.2 (Leiterplattenlayout).", // Book: 12.1.2.1 (differential mode radiation, Table 12.1), 12.1.2.2 (common mode radiation, Table 12.2), 11.2 (PCB layout).
  "1jnf5xb": "Gegentakt", // Differential mode
  "xkwz0j": "Taktfrequenz [Hz]", // Clock frequency [Hz]
  "1m4zwgg": "Zulässige Schleifenfläche [cm²]", // Allowed loop area [cm²]
  "xzrkfz": "Gleichtakt", // Common mode
  "1qyi39b": "Zulässige Masseleiterbahn [cm]", // Allowed ground track [cm]
  "9r0das": "Schleifenfläche [cm²] beim Takt", // Loop area [cm²] at the clock
  "768bdh": "Masseleiterbahn [cm] beim Takt", // Ground track [cm] at the clock
  "1wqx223": "Mit dem links gewählten Grenzwert, Abstand und Kabelmodell. „—\": Die Flanken passen nicht in die Taktperiode.", // With the limit, distance and cable model chosen on the left. "—": the edges do not fit in the clock period.
  "10szlmc": "Zulässige Schleifenfläche", // Allowed loop area
  "7ll8se": "bestimmt durch Oberschwingung # bei #", // set by harmonic # at #
  "vr9xn1": "Zulässige Masseleiterbahn", // Allowed ground track
  "s2xuh0": "Bei dieser Oberschwingung", // At that harmonic
  "3m6yaa": "Kritische Leitungslänge", // Critical line length
  "zi1brb": "bei #/cm (FR#-Stripline, Tabelle #)", // at #/cm (FR# stripline, Table #)
  "15dsham": "Eigene", // Custom
  "1eyqfee": "Abblockkondensatoren", // Decoupling capacitors
  "16nc89": "Abblockung", // Decoupling
  "1l07kdh": "Mindestkapazität für einen Spannungseinbruch, die Impedanz lokaler und Pufferkondensatoren mit ESR, ESL und Montageinduktivität gegenüber der Zielimpedanz, und die Resonanzen zwischen ihnen.", // Minimum capacitance for a supply droop, the impedance of local and bulk capacitors with their ESR, ESL and mounting inductance against the target impedance, and the resonances between them.
  "9tahwk": "Ein Abblockkondensator wirkt nur bis zu der Frequenz, ab der seine eigene Induktivität und die seiner Anschlüsse überwiegt. Bemessen Sie die Kapazität und prüfen Sie dann die Impedanz, die das IC wirklich sieht.", // A decoupling capacitor only works up to the frequency where its own inductance and that of its connections takes over. Size the capacitance, then check the impedance the IC really sees.
  "sluomj": "Stromsprung ΔI", // Current step ΔI
  "t1oh6x": "Last", // Load
  "1fuba8n": "Dauer des Sprungs Δt", // Duration of the step Δt
  "192voks": "Zulässiger Spannungseinbruch ΔV", // Allowed supply droop ΔV
  "1qp16l": "Kapazität", // Capacitance
  "1vyh53x": "Lokale Kondensatoren", // Local capacitors
  "oouyc8": "ESL des Bauteils", // ESL of the part
  "1d55pkb": "Montageinduktivität (Leiterbahnen und Vias)", // Mounting inductance (tracks and vias)
  "18usssq": "Anzahl parallel", // Number in parallel
  "ph6iky": "Pufferkondensatoren", // Bulk capacitors
  "1x2c132": "Bustreiber der 74er-Reihe: 1 A in 3 ns, 0,25 V Einbruch", // 74-series bus driver: 1 A in 3 ns, 0.25 V droop
  "x7qx07": "Mikrocontroller auf einer 4-Lagen-Leiterplatte", // Microcontroller on a 4-layer board
  "tc1p9s": "FPGA-Kern: viele kleine Kondensatoren unter dem Gehäuse", // FPGA core: many small capacitors under the package
  "1ylm044": "Zwei Fragen", // Two questions
  "15kdyb3": "<b>Wie viel Kapazität?</b> Während eines Stromsprungs ΔI der Dauer Δt müssen die Kondensatoren die Ladung liefern, wobei die Spannung um nicht mehr als ΔV sinkt:", // <b>How much capacitance?</b> During a current step ΔI lasting Δt, the capacitors must supply the charge while the voltage drops by no more than ΔV:
  "hzxhig": "<b>Bis zu welcher Frequenz wirkt er?</b> Ein realer Kondensator ist ein Reihen-R-L-C. Seine Impedanz fällt mit 1/(ωC) bis zur Eigenresonanz und steigt dann mit ωL. L ist die eigene ESL des Bauteils plus die Induktivität der Leiterbahnen und Vias, die ihn anschließen, und diese ist meist größer:", // <b>Up to what frequency does it work?</b> A real capacitor is a series R-L-C. Its impedance falls as 1/(ωC) down to its self-resonance, then rises as ωL. The L is the part's own ESL plus the inductance of the tracks and vias that connect it, which is usually larger:
  "omppty": "Zwei verschiedene Kondensatoren parallel bilden zwischen sich eine Parallelresonanz, bei der die Induktivität des Pufferkondensators auf die Kapazität des lokalen trifft: Dort hat die Impedanz eine Spitze. Ein niedriger ESR macht die Spitze schärfer.", // Two different capacitors in parallel form a parallel resonance between them, where the inductance of the bulk part meets the capacitance of the local part: the impedance has a peak there. Low ESR makes the peak sharper.
  "qidsmh": "Auslegungshinweise", // Design hints
  "18tnohy": "Setzen Sie jeden Kondensator direkt an die Versorgungspins des ICs, mit den kürzesten und breitesten Verbindungen zu den Flächen. Die Montageinduktivität zu halbieren bringt mehr, als die Kapazität zu verdoppeln.", // Place each capacitor right at the IC's supply pins, with the shortest and widest connections to the planes. Halving the mounting inductance is worth more than doubling the capacitance.
  "uyj5tu": "Mehrere gleiche Kondensatoren parallel senken sowohl die Impedanz der Kapazität als auch die der Induktivität, ohne eine Parallelresonanz hinzuzufügen.", // Several equal capacitors in parallel lower both the capacitance's and the inductance's impedance, without adding a parallel resonance.
  "8z9jjp": "Liegen Versorgungs- und Masseflächen dicht beieinander, ist das Flächenpaar selbst bei den höchsten Frequenzen ein induktivitätsarmer Kondensator.", // With power and ground planes close together, the plane pair itself is a low-inductance capacitor at the highest frequencies.
  "1o46wpk": "Eine Ferritperle in Reihe mit der Versorgung eines störenden ICs, hinter seinem lokalen Kondensator, hält seinen Schaltstrom von der Versorgung der Leiterplatte fern.", // A ferrite bead in series with the supply of a noisy IC, after its local capacitor, keeps its switching current off the board's supply.
  "ni18ra": "Buch: 12.1.3 (Abblockung digitaler Schaltungen, Gl. 12.3; Platzierung der Kondensatoren, Resonanz, Ferrite), 11.2.2 (Versorgungs- und Masseflächen).", // Book: 12.1.3 (digital circuit decoupling, eq. 12.3; capacitor placement, resonance, ferrites), 11.2.2 (power and ground planes).
  "iscrvd": "Frequenz [Hz]", // Frequency [Hz]
  "eumt0n": "Vom IC gesehene Impedanz [Ω]", // Impedance seen by the IC [Ω]
  "1rkmtmp": "Alle Kondensatoren", // All capacitors
  "c17rbw": "Lokal: # × # nF", // Local: # × # nF
  "wdrc6i": "Puffer: # × # µF", // Bulk: # × # µF
  "3zy9s1": "Ziel #", // target #
  "3ralu5": "Mindestkapazität", // Minimum capacitance
  "7islrm": "bestückt: # µF", // fitted: # µF
  "tthrrc": "Zielimpedanz", // Target impedance
  "1o8n0sq": "Unter dem Ziel", // Below the target
  "13h4wfb": "der Sprung braucht es bis etwa #/πΔt = #", // the step needs it up to about #/πΔt = #
  "abah2t": "Eigenresonanz, lokal", // Self-resonance, local
  "1t0s3fb": "L = # nH je Kondensator", // L = # nH per capacitor
  "eyxxct": "Spitze der Parallelresonanz", // Parallel resonance peak
  "t38uo1": "bei #", // at #
  "126sq6p": "L = # pH je Kondensator", // L = # pH per capacitor
  "1uqtn6c": "Abschätzung der abgestrahlten Emission", // Radiated emission estimate
  "15l08us": "Emissionsabschätzung", // Emission estimate
  "onpo8z": "Ein Takt- oder Schaltstrom durch eine Leiterplattenschleife (Gegentakt) und über Massestörungen auf ein Kabel (Gleichtakt): das Feld in 3 oder 10 m gegenüber dem Grenzwert, Oberschwingung für Oberschwingung, und die Abhilfen.", // A clock or switching current through a PCB loop (differential mode) and through ground noise onto a cable (common mode): the field at 3 or 10 m against the limit, harmonic by harmonic, and the fixes.
  "tjwymq": "Verfolgen Sie einen Takt von seinen Flanken bis zum Feld an der Messantenne. Ändern Sie Schleifenfläche, Masseleiterbahn oder Kabel, fügen Sie einen Schirm oder eine Gleichtaktdrossel hinzu und beobachten Sie den Abstand zum Grenzwert.", // Follow a clock from its edges to the field at the test antenna. Change the loop area, the ground track or the cable, add a shield or a common-mode choke, and watch the margin to the limit.
  "1ji98iv": "Emissionen", // Emissions
  "r5qyuw": "Quelle", // Source
  "eh3rt7": "Tastgrad", // Duty cycle
  "d6dj4p": "Anstiegszeit", // Rise time
  "1iyq93t": "Abfallzeit", // Fall time
  "1aikpbr": "Schaltstrom ΔI (Spitze-Spitze)", // Switching current ΔI (peak-to-peak)
  "16lwlnc": "Schleifenfläche von Signal und Rückleiter", // Loop area of signal and return
  "wa8q71": "Gegentakt (Leiterplattenschleife)", // Differential mode (PCB loop)
  "1xtnwyo": "Ähnliche Schleifen bei dieser Frequenz", // Similar loops at this frequency
  "1ra8zm6": "Masseleiterbahn zwischen Schaltung und Kabel", // Ground track between the circuit and the cable
  "k0b1wf": "Gleichtakt (Kabel)", // Common mode (cable)
  "r8nzd1": "Induktivität dieses Massepfads", // Inductance of that ground path
  "7gqn73": "Gehäuseschirmung (Gegentakt)", // Enclosure shielding (differential mode)
  "uagl7g": "Abhilfen", // Fixes
  "14g8oi1": "Kabelfilter oder Ferrit (Gleichtakt)", // Cable filter or ferrite (common mode)
  "1ly7msp": "Mikrocontrollerplatine: 25 MHz, 2 ns, 1 m Kabel", // Microcontroller board: 25 MHz, 2 ns, 1 m cable
  "1qpzgz": "Rechenbeispiel zu Tabelle 12.1: 74ALS bei 30 MHz, Schleife am Grenzwert", // Table 12.1 working: 74ALS at 30 MHz, loop at the limit
  "vwtgx3": "Rechenbeispiel zu Tabelle 12.2: 74HC bei 10 MHz, Masseleiterbahn am Grenzwert", // Table 12.2 working: 74HC at 10 MHz, ground track at the limit
  "1lcf08m": "Schnelle Logik: 100 MHz, 1 ns, 50 mA", // Fast logic: 100 MHz, 1 ns, 50 mA
  "r6gg13": "Gleiche Platine, verbessert: Fläche, kurze Masse, Ferrit", // Same board, fixed: plane, short ground, ferrite
  "1q5jl6a": "Zwei Wege, auf denen eine Schaltung abstrahlt", // Two ways a circuit radiates
  "u11932": "<b>Gegentakt.</b> Der Signalstrom und sein Rückstrom bilden auf der Leiterplatte eine Schleife. Eine Schleife, die viel kleiner als eine Viertelwellenlänge ist, strahlt ein Feld ab, das proportional zu ihrer Fläche, dem Strom und dem Quadrat der Frequenz ist. In 10 m, mit Bodenreflexion und der ungünstigsten Ausrichtung:", // <b>Differential mode.</b> The signal current and its return form a loop on the PCB. A loop much smaller than a quarter wavelength radiates a field proportional to its area, the current and the square of the frequency. At 10 m, with ground reflection and the worst orientation:
  "16bklev": "<b>Gleichtakt.</b> Der Rückstrom erzeugt außerdem eine kleine Spannung V<sub>N</sub> an der Induktivität der Masseleiterbahn zwischen dem Bezugspunkt der Schaltung und der Stelle, an der das Kabel angeschlossen ist. Diese Spannung treibt einen Gleichtaktstrom auf dem Kabel, das wie eine Monopolantenne abstrahlt:", // <b>Common mode.</b> The return current also develops a small voltage V<sub>N</sub> across the inductance of the ground track between the circuit's reference and the point where the cable connects. That voltage drives a common-mode current along the cable, which radiates like a monopole antenna:
  "p0ul7m": "Dabei ist f in MHz, die Kabellänge L in m und I<sub>CM</sub> in mA, in 10 m. Die Koppeldämpfung k (20 dB im Buch) steht für den unsicheren Pfad über Streukapazitäten zur Bezugsmasse. Z<sub>CM</sub> ist eine mittlere Kabelimpedanz von etwa 150 Ω. Beide Felder fallen mit 1/d. Jede Oberschwingung I<sub>n</sub> stammt aus dem Trapezspektrum, und die beiden Felder werden leistungsmäßig addiert.", // Here f is in MHz, the cable length L in m and I<sub>CM</sub> in mA, at 10 m. The coupling loss k (20 dB in the book) stands for the uncertain path through stray capacitance to the ground reference. Z<sub>CM</sub> is an average cable impedance of about 150 Ω. Both fields fall as 1/d. Each harmonic I<sub>n</sub> comes from the trapezoid spectrum, and the two fields are added as a power sum.
  "1ddo9mv": "Dies sind Abschätzungen für den ungünstigsten Fall einer nackten Platine in einem Kunststoffgehäuse, mit den Unsicherheiten des Buchmodells: Kabelresonanzen, der Streukopplungspfad und die wirkliche Kabelimpedanz können das Ergebnis um ±10 dB oder mehr verschieben. Nutzen Sie sie, um zu finden, welche Oberschwingungen und welcher Mechanismus Aufmerksamkeit brauchen, und um Abhilfen zu vergleichen. Nutzen Sie sie nicht, um ein Prüfergebnis vorherzusagen.", // These are worst-case estimates for a bare board in a plastic enclosure, with the uncertainties of the book's model: cable resonances, the stray coupling path and the real cable impedance can move the result by ±10 dB or more. Use them to find which harmonics and which mechanism will need attention, and to compare fixes. Do not use them to predict a test result.
  "1vxcfux": "Signalschleife", // signal loop
  "1wtmsre": "Kabel, I_CM", // cable, I_CM
  "cdgu4s": "Antenne, 3 oder 10 m", // antenna, 3 or 10 m
  "1lpx9qq": "Leiterplatte", // PCB
  "7258v0": "Was die Abhilfen bewirken", // What the fixes do
  "13prbnv": "<b>Kleinere Schleifen</b> (eine Massefläche unter jeder schnellen Leiterbahn) senken den Gegentakt direkt: Die halbe Fläche bringt 6 dB.", // <b>Smaller loops</b> (a ground plane under every fast track) lower the differential mode directly: half the area is 6 dB.
  "vyz06r": "<b>Weniger Masseinduktivität</b> zwischen Schaltung und Kabelstecker, oder eine saubere Masse am Stecker, beseitigt die Spannung, die das Kabel treibt.", // <b>Less ground inductance</b> between the circuit and the cable connector, or a clean ground at the connector, removes the voltage that drives the cable.
  "ftwka7": "<b>Ein Schirm</b> hilft nur gegen den Gegentakt. Ein Kabel, das den Schirm verlässt, strahlt weiter ab, wenn es nicht gefiltert oder sein Schirm an der Durchführung kontaktiert ist.", // <b>A shield</b> helps against the differential mode only. A cable that leaves the shield still radiates unless it is filtered or its screen is bonded at the entry.
  "1j5qf2e": "<b>Ein Ferrit oder ein Filter</b> am Kabel senkt den Gleichtaktstrom. Seine wirkliche Dämpfung hängt von den Impedanzen um ihn herum ab.", // <b>A ferrite or a filter</b> on the cable lowers the common-mode current. Its real attenuation depends on the impedances around it.
  "1vujnvr": "<b>Eine langsamere Flanke</b> senkt die hohen Oberschwingungen beider.", // <b>A slower edge</b> lowers the high harmonics of both.
  "15cjegp": "Buch: 10.2.1 (abgestrahlte Emissionen, Gl. 10.12, 10.13), 12.1.2 (Abstrahlung von Logikschaltungen, Gl. 12.1, Tabellen 12.1 und 12.2), Anh. D.3.5–D.3.6 (kleine Schleife, Monopol, resonantes Kabel).", // Book: 10.2.1 (radiated emissions, eqs. 10.12, 10.13), 12.1.2 (radiation from logic circuits, eq. 12.1, Tables 12.1 and 12.2), App. D.3.5–D.3.6 (small loop, monopole, resonant cable).
  "28l6wz": "E bei # [dBµV/m]", // E at # [dBµV/m]
  "1l5nk": "Grenzwert CISPR # B", // CISPR # B limit
  "9a0rvx": "ungünstigste #", // worst #
  "1y2esly": "Oberschwingung", // Harmonic
  "13a3v6p": "Frequenz", // Frequency
  "t57sb": "Abstand [dB]", // Margin [dB]
  "vjj11f": "Die acht Oberschwingungen, die dem Grenzwert am nächsten liegen (oder ihn am weitesten überschreiten), #–#. Abstand = Grenzwert − Gesamtfeld; negativ heißt über dem Grenzwert.", // The eight harmonics closest to (or furthest over) the limit, #–#. Margin = limit − total field; negative means over the limit.
  "1kzunqb": "Ungünstigster Abstand zum Grenzwert", // Worst margin to the limit
  "1bsfcrc": "bei # (Oberschwingung #) · # Oberschwingungen über dem Grenzwert", // at # (harmonic #) · # harmonics over the limit
  "1iq067n": "Abstand im Gegentakt", // Differential mode margin
  "5yowjm": "bei # (Oberschwingung #); die Schleife gilt als klein bis #", // at # (harmonic #); the loop counts as small up to #
  "ra6ewj": "Abstand im Gleichtakt", // Common mode margin
  "b6zaax": "bei # (Oberschwingung #), I_CM = #; Kabel λ/# bei #", // at # (harmonic #), I_CM = #; cable λ/# at #
  "bqiojx": "Nötige Schirmung", // Shielding needed
  "122p02y": "für den Gegentakt, vor jeder Sicherheitsreserve", // for the differential mode, before any safety margin
  "11nv0fz": "Nötige Kabeldämpfung", // Cable attenuation needed
  "1vgi7mq": "für den Gleichtakt, vor jeder Sicherheitsreserve", // for the common mode, before any safety margin
  "tw8e1l": "keine Masseleiterbahn zwischen Schaltung und Kabel", // no ground track between circuit and cable
  "au9kfa": "Grenzwert CISPR #", // CISPR # limit
  "95w9y2": "Grenzwert FCC B", // FCC B limit
  "lyg6f": "Grenzwert FCC A", // FCC A limit
  "1x6iw2y": "Filterentwurf und Einfügungsdämpfung", // Filter design and insertion loss
  "345x4c": "Filter", // Filters
  "rifmtj": "Ein LC-Tiefpass zweiter Ordnung aus der benötigten Dämpfung, mit seinem Verhalten zwischen der realen Quelle und Last; und was ein Katalogfilter, das zwischen 50 Ω spezifiziert ist, in Ihrer Schaltung bringt.", // A second-order LC low-pass filter from the attenuation you need, with its response between the real source and load; and what a catalogue filter rated between 50 Ω gives in your circuit.
  "1798zd1": "Ein Filter dämpft nur so viel, wie die Impedanzen um es herum zulassen. Entwerfen Sie ein LC-Filter für eine benötigte Dämpfung, prüfen Sie seine Dämpfung in der realen Schaltung und übertragen Sie einen 50-Ω-Katalogwert auf Ihre Impedanzen.", // A filter attenuates only as much as the impedances around it let it. Design an LC filter for a required attenuation, check its damping in the real circuit, and translate a catalogue 50 Ω figure to your impedances.
  "107mwgx": "Filterung", // Filtering
  "ke41ag": "Benötigte Dämpfung", // Required attenuation
  "qbodcu": "Entwurf des LC-Tiefpasses", // LC low-pass design
  "mjofd2": "Bei der Frequenz", // At frequency
  "zvb91u": "Lastwiderstand für den Entwurf", // Design load resistance
  "1vt4zb6": "Dämpfungsgrad ζ", // Damping factor ζ
  "1pcs6ao": "Runden auf", // Round to
  "dbgqde": "Exakte Werte", // Exact values
  "1a5fiyn": "Reihe E6", // E6 series
  "uea7j8": "Reihe E12", // E12 series
  "1g44iuj": "Reihe E24", // E24 series
  "zycqa5": "Quellwiderstand", // Source resistance
  "8dilqu": "Reale Schaltung", // Real circuit
  "h8lswa": "Lastwiderstand", // Load resistance
  "hz3agw": "Einfügungsdämpfung laut Katalog (50 Ω / 50 Ω)", // Catalogue insertion loss (50 Ω / 50 Ω)
  "u207vg": "Katalogfilter", // Catalogue filter
  "1d0qj93": "Ihre Quellimpedanz", // Your source impedance
  "17xd6by": "Ihre Lastimpedanz", // Your load impedance
  "1hlo86h": "DC-Eingang eines Schaltnetzteils: 40 dB bei 150 kHz", // DC input of a switching supply: 40 dB at 150 kHz
  "ffsmm2": "Signalleitung: 30 dB bei 100 MHz an 1 kΩ", // Signal line: 30 dB at 100 MHz into 1 kΩ
  "g5w1vx": "Schwache Dämpfung: Einfügungsverstärkung nahe der Eckfrequenz", // Light damping: insertion gain near the corner
  "1y85g38": "Netzfilter: 50-Ω-Angabe gegenüber 1 Ω Netzimpedanz", // Mains filter: 50 Ω rating against 1 Ω supply impedance
  "1ixida9": "Entwurf des LC-Tiefpasses", // Designing the LC low-pass
  "1wyxrll": "Ein Filter zweiter Ordnung fällt oberhalb seiner Eckfrequenz mit 40 dB je Dekade, also legt eine Dämpfung A bei der Frequenz F die Eckfrequenz auf", // A second-order filter falls at 40 dB per decade above its corner, so an attenuation A at frequency F puts the corner at
  "7bwi2i": "ζ zwischen 0,7 und 1 ist eine gute Wahl, wenn die Last bekannt ist. Deutlich unter 0,7 schwingt das Filter und ergibt eine Einfügungs<i>verstärkung</i> um die Eckfrequenz; deutlich über 1 kostet es Dämpfung unterhalb der Eckfrequenz. Die Kurve „reale Schaltung\" verwendet die gerundeten Bauteilwerte mit den eingegebenen Quell- und Lastwiderständen:", // ζ between 0.7 and 1 is a good choice when the load is known. Much less than 0.7 makes the filter ring and gives insertion <i>gain</i> around the corner frequency; much more than 1 costs attenuation below the corner. The curve "real circuit" uses the rounded component values with the source and load resistances you enter:
  "1pcrn9b": "Dasselbe Verfahren entwirft den Gegentakt- und den Gleichtaktteil eines Netzfilters; die Gleichtaktschaltung ist symmetrisch zur Erde und lässt sich als zwei getrennte Hälften behandeln.", // The same procedure designs the differential-mode and the common-mode parts of a mains filter; the common-mode circuit is symmetrical about earth and can be treated as two separate halves.
  "16dlurw": "Katalogfilter in Ihrer Schaltung", // Catalogue filters in your circuit
  "u9ok02": "Filter werden zwischen 50 Ω Quelle und Last spezifiziert. Sind Ihre Impedanzen ohmsch, aber anders, folgt die Transferimpedanz Z<sub>T</sub> des Filters aus dem 50-Ω-Wert, und daraus die Einfügungsdämpfung zwischen Z<sub>S</sub> und Z<sub>L</sub>:", // Filters are rated between 50 Ω source and load. If your impedances are resistive but different, the filter's transfer impedance Z<sub>T</sub> follows from the 50 Ω figure, and from it the insertion loss between Z<sub>S</sub> and Z<sub>L</sub>:
  "vcxmzj": "Eine niederohmige Quelle oder Last (ein Stromnetz liegt bei den tieferen Frequenzen oft unter 1 Ω) kann vom Katalogwert Dutzende dB abziehen. Blindimpedanzen ändern ihn erneut, in beide Richtungen; dann hilft nur eine Messung in der realen Schaltung.", // A low-impedance source or load (a mains supply is often below 1 Ω at the lower frequencies) can take tens of dB off the catalogue figure. Reactive impedances change it again, in either direction; then only a measurement in the real circuit tells.
  "1qmp3mb": "Buch: Anh. D.6.1 (Tiefpass zweiter Ordnung), D.6.2 (Einfügungsdämpfung und Impedanz), 13.2.1 (Filteraufbau), 13.2.3 (Netzfilter).", // Book: App. D.6.1 (second-order low-pass filter), D.6.2 (insertion loss against impedance), 13.2.1 (filter configuration), 13.2.3 (mains filters).
  "ffxcc2": "Übertragung relativ zu ohne Filter [dB]", // Transfer relative to no filter [dB]
  "2rua5t": "Entwurf, ζ = #", // Design, ζ = #
  "1n4zpl5": "Reale Schaltung: # µH, # nF", // Real circuit: # µH, # nF
  "15v2d9": "# dB gefordert", // # dB required
  "1tq2yzn": "Katalogfilter mit # dB in #", // Catalogue filter rated # dB in #
  "19f25av": "Quellimpedanz Z_S [Ω]", // Source impedance Z_S [Ω]
  "w4lfip": "Einfügungsdämpfung [dB]", // Insertion loss [dB]
  "1e2cy6f": "#-Angabe", // # rating
  "nddc4b": "Ihre", // yours
  "9uhohz": "Induktivität L", // Inductor L
  "nlqlvp": "E#-Wert; exakt # µH", // E# value; exact # µH
  "1yxf7qa": "Kondensator C", // Capacitor C
  "neufs4": "E#-Wert; exakt # nF", // E# value; exact # nF
  "aiha5q": "Eckfrequenz", // Corner frequency
  "i53yi3": "entworfen #", // designed #
  "11dskhq": "Dämpfung in der realen Schaltung", // Damping in the real circuit
  "uktxvq": "mit R_S = #, R_L = #", // with R_S = #, R_L = #
  "3os2ws": "Dämpfung bei der Anforderung", // Attenuation at the requirement
  "1x6buu1": "bei #; Spitzenverstärkung # dB", // at #; peak gain # dB
  "1704sj1": "Katalogfilter in Ihrer Schaltung", // Catalogue filter in your circuit
  "1mp47oo": "Angabe # dB; Z_T = #", // rated # dB; Z_T = #
  "1d5qvie": "Reale Schaltung: # µH, # µF", // Real circuit: # µH, # µF
  "o5pt9n": "E#-Wert; exakt # µF", // E# value; exact # µF
  "1intiaf": "Reale Schaltung: # µH, # pF", // Real circuit: # µH, # pF
  "19m4y9u": "E#-Wert; exakt # pF", // E# value; exact # pF
  "156et9g": "exakt", // exact
  "14tj4yr": "unterdämpft: Einfügungsverstärkung und Nachschwingen", // underdamped: insertion gain and ringing
  "9e6ce6": "Emissionsgrenzwerte", // Emission limits
  "1765wbp": "Grenzwerte", // Limits
  "1t3ub16": "Grenzwerte für die Abstrahlung nach CISPR 32 / EN 55032 und FCC Part 15, Klasse A und B, in jedem Messabstand, und die leitungsgebundenen Grenzwerte am Netzanschluss.", // Radiated limits of CISPR 32 / EN 55032 and FCC Part 15, Class A and B, at any measuring distance, and the conducted limits on the mains port.
  "1udvs5b": "Die Grenzwertlinien, an denen jedes Produkt gemessen wird. Die Abstrahlungsgrenzwerte gelten für Ihren Messabstand: bei 3 m und 10 m die Werte aus den Normen, bei anderen Abständen umgerechnet.", // The limit lines every product is measured against. Radiated limits are shown for your measuring distance: the values in 
  "he556p": "Normen", // Standards
  "1sbajif": "Abgestrahlt", // Radiated
  "gmo3ls": "Darstellen bis", // Plot up to
  "1649hbs": "Frequenz von Interesse", // Frequency of interest
  "17b2vz": "Nachschlagen", // Look up
  "15vepc6": "Über 1 GHz", // Above 1 GHz
  "1xgy8ob": "Mittelwert-Grenzwert", // Average limit
  "1pqo2lx": "Spitzenwert-Grenzwert", // Peak limit
  "mkdb5h": "Was die Grenzwerte bedeuten", // What the limits mean
  "4fw0i2": "Abgestrahlte Emissionen werden mit einer Antenne in festem Abstand zum Produkt (3 m oder 10 m) auf einem Messplatz mit reflektierender Bodenfläche gemessen, wobei die Antennenhöhe durchfahren und das Produkt gedreht wird, um das Maximum zu finden. Unter 1 GHz wird der Quasi-Spitzenwert-Detektor verwendet, über 1 GHz der Mittelwert- und der Spitzenwert-Detektor.", // Radiated emissions are measured with an antenna at a set distance from the product (3 m or 10 m), on a site with a reflecting ground plane, scanning the antenna height and turning the product to find the maximum. Below 1 GHz the quasi-peak detector is used; above 1 GHz the average and peak detectors.
  "qm6veq": "Leitungsgebundene Emissionen am Netzanschluss werden als Spannung an einer 50 Ω / 50 µH Netznachbildung (LISN) zwischen 150 kHz und 30 MHz gemessen, mit einem Quasi-Spitzenwert- und einem Mittelwert-Grenzwert. Der Grenzwert der Klasse B zwischen 150 und 500 kHz fällt linear mit dem Logarithmus der Frequenz.", // Conducted emissions on the mains port are measured as a voltage across a 50 Ω / 50 µH line impedance stabilisation network (LISN) between 150 kHz and 30 MHz, with a quasi-peak and an average limit. The Class B limit between 150 and 500 kHz falls linearly with the logarithm of frequency.
  "142ch6m": "CISPR 32 führt seine Grenzwerte unter 1 GHz sowohl für 10 m als auch für 3 m auf; die 3-m-Werte liegen um glatte 10 dB höher, nicht um die 10,5 dB der Formel. Diese Seite verwendet bei 3 m und 10 m die Tabellenwerte, dazwischen eine gerade Linie, und für andere Abstände sowie für die FCC-Grenzwerte die 1/d-Formel. Die Formel setzt das Fernfeld voraus und ist daher nahe an einem großen Produkt bei tiefen Frequenzen optimistisch.", // CISPR 32 lists its limits below 1 GHz for both 10 m and 3 m, and the 3 m values are a round 10 dB higher, not the 10.5 d
  "1ywxmxn": "Klasse A und Klasse B", // Class A and Class B
  "1koa619": "Klasse B gilt für Geräte, die in Wohnungen nahe an Radio- und Fernsehempfängern betrieben werden können; Klasse A nur für Gewerbe- und Industriebereiche und ist etwa 10 dB großzügiger. Die FCC-Klassen spielen in den USA dieselbe Rolle.", // Class B is for equipment that may be used in homes, close to radio and TV receivers; Class A is for commercial and industrial places only, and is about 10 dB more relaxed. The FCC classes play the same role in the USA.
  "195ydw1": "Quellen", // Sources
  "oc7qxc": "CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Anhang A: Abstrahlungsgrenzwerte 30 MHz–6 GHz, leitungsgebundene Grenzwerte am Wechselstrom-Netzanschluss.", // CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Annex A: radiated limits 30 MHz–6 GHz, conducted limits on the AC mains port.
  "shs6e7": "FCC 47 CFR Part 15: §15.109 abgestrahlt, §15.107 leitungsgebunden, §15.35 Spitzenwert-Grenzwert 20 dB über dem Mittelwert-Grenzwert oberhalb von 1 GHz.", // FCC 47 CFR Part 15: §15.109 radiated, §15.107 conducted, §15.35 peak limit 20 dB above the average limit above 1 GHz.
  "6caj0": "Buch: 4.8 (HF-Emissionsgrenzwerte), 6.4 (Prüfverfahren), 6.4.3 (Prüfungen über 1 GHz).", // Book: 4.8 (RF emissions limits), 6.4 (test methods), 6.4.3 (tests above 1 GHz).
  "1iurf27": "Abstrahlungsgrenzwert in # [dBµV/m]", // Radiated limit at # [dBµV/m]
  "yq720e": "Leitungsgebunden, Netzanschluss (CISPR # und FCC #)", // Conducted, mains port (CISPR # and FCC #)
  "5ld74k": "Leitungsgebundener Grenzwert [dBµV]", // Conducted limit [dBµV]
  "12e4sf0": "Klasse B Quasi-Spitzenwert", // Class B quasi-peak
  "1hdpi4q": "Klasse B Mittelwert", // Class B average
  "h7rygv": "Klasse A Quasi-Spitzenwert", // Class A quasi-peak
  "22fosr": "Klasse A Mittelwert", // Class A average
  "vuco": "Norm", // Standard
  "exlx5t": "Abgestrahlt in #", // Radiated at #
  "sm7czz": "Detektor", // Detector
  "14zyber": "Leitungsgebunden QP", // Conducted QP
  "1p2plt5": "Leitungsgebunden Mittelwert", // Conducted average
  "fjn6iq": "Quasi-Spitzenwert", // quasi-peak
  "fjasoy": "Bei #. Bei einer Frequenz, an der der Grenzwert springt, gilt der niedrigere Grenzwert.", // At #. At a frequency where the limit steps, the lower limit applies.
  "1xbd7et": "Klasse B abgestrahlt", // Class B radiated
  "9qtgd0": "CISPR # in #, #", // CISPR # at #, #
  "23fmie": "Klasse A abgestrahlt", // Class A radiated
  "smzfx": "Klasse B leitungsgebunden QP", // Class B conducted QP
  "2hk4xu": "nur #–#", // #–# only
  "iuv52a": "Abstandskorrektur", // Distance correction
  "1tkfao0": "CISPR # unter #, von # auf den Messabstand", // CISPR # below #, from # to the measuring distance
  "gyg2gp": "Abgestrahlt (über #: Mittelwert)", // Radiated (above #: average)
  "zz60yb": "Leiterplatten-Induktivität und Leitungsimpedanz", // PCB inductance and line impedance
  "k2prt2": "Leiterplatte L & Z₀", // PCB L & Z₀
  "crwd0j": "Induktivität eines Drahts, einer Leiterbahn, eines Hin- und Rückleiterpaars und eines Leiters über einer Massefläche; Impedanz und Laufzeit von Microstrip und Stripline, auch bei Belastung durch Bauteilkapazitäten.", // Inductance of a wire, a track, a go-and-return pair and a conductor over a ground plane; microstrip and stripline impedance and delay, also when loaded with device capacitance.
  "1k08civ": "Oberhalb einiger kHz ist eine Masseverbindung eine Induktivität, kein Widerstand. Sehen Sie, wie Länge, Abstand zum Rückleiter und eine Massefläche sie verändern, und welche Impedanz und Laufzeit eine Leiterbahn hat.", // Above a few kHz a ground connection is an inductor, not a resistor. See how length, spacing to the return and a ground plane change it, and what impedance and delay a track has.
  "1kpdcfp": "Länge", // Length
  "11t7v1y": "Leiter", // Conductor
  "14lzgtf": "Drahtdurchmesser", // Wire diameter
  "1cla13k": "Leiterbahnbreite", // Track width
  "1f3g9q": "Kupferdicke", // Copper thickness
  "16dljf": "Abstand zum Rückleiter", // Distance to the return conductor
  "1chux38": "Höhe über einer Massefläche", // Height over a ground plane
  "1vnje9p": "Frequenz für die Impedanz", // Frequency for the impedance
  "1p85nlc": "Microstrip: Dielektrikumshöhe h", // Microstrip: dielectric height h
  "1lc55el": "Übertragungsleitung", // Transmission line
  "r2bxf5": "Stripline: Abstand der Flächen b", // Stripline: plane-to-plane spacing b
  "gkuyhl": "Relative Permittivität", // Relative permittivity
  "75ad0b": "Lastkapazität der Bauteile", // Device load capacitance
  "1ww9vfc": "Länge der belasteten Leitung", // Length of the loaded line
  "lm56mb": "Buch D.5.3: 1,6-mm-Platine, 0,3-mm-Leiterbahn", // Book D.5.3: 1.6 mm board, 0.3 mm track
  "1phi027": "Vierlagen-Platine: 0,2 mm zur Fläche", // Four-layer board: 0.2 mm to the plane
  "101ad1t": "Massedraht 10 cm, 1 mm, 2 cm von seinem Rückleiter", // Ground wire 10 cm, 1 mm, 2 cm from its return
  "1fmrisw": "Induktivität von Leitern", // Inductance of conductors
  "10dfq97": "L in µH mit der Länge l in Metern; die Verhältnisse brauchen nur l, d, D, w und t in derselben Einheit:", // L in µH with the length l in metres; the ratios only need l, d, D, w and t in the same unit:
  "1vm1lzl": "Die Induktivität eines Leiters hängt hauptsächlich von seiner Länge ab und nur schwach (logarithmisch) von seiner Breite. Was hilft, ist den Rückstrom nahe heranzuführen: Die Gegeninduktivität M von Hin- und Rückweg hebt den größten Teil ihrer Eigeninduktivität auf. Eine Massefläche tut das für jede Leiterbahn auf einmal, weil der Rückstrom in der Fläche direkt unter der Leiterbahn fließt.", // A conductor's inductance depends mostly on its length and only weakly (logarithmically) on its width. What helps is bringing the return current close: the mutual inductance M of the go and return paths cancels most of their self inductance. A ground plane does this for every track at once, because the return current flows in the plane right under the track.
  "wa0igj": "Leitungen auf einer Leiterplatte", // Lines on a PCB
  "1ba0tis": "Die Microstrip-Formel ist weit verbreitet, wird aber bei breiten Leiterbahnen (w/h über etwa 2) und niedrigen Impedanzen ungenau; für impedanzkontrollierte Arbeit einen Feldlöser verwenden. Die Stripline-Formel stammt von Wheeler (1978) und gilt für eine Leiterbahn mittig zwischen den Flächen; w′ ist die Leiterbahnbreite mit einer kleinen Korrektur für ihre Dicke. Sie bleibt bei schmalen und breiten Leiterbahnen innerhalb von etwa 0,5 %, während die kürzere Formel des Buchs nur für schmale gedacht ist. Die Leiterbahnformel stammt von Grover; die übrigen aus Anhang D des Buchs.", // The microstrip formula is widely used but loses accuracy for wide tracks (w/h above about 2) and low impedances; use a f
  "3ukosz": "Microstrip", // microstrip
  "mvj93f": "Stripline", // stripline
  "1txhqye": "Faustregel: etwa 8 nH/cm (20 nH je Zoll) für einen frei liegenden Draht oder eine Leiterbahn. Bei 100 MHz sind das 5 Ω je cm, also ergeben 10 mA Oberschwingungsstrom 50 mV Störung je cm Masseleiterbahn.", // Rule of thumb: about 8 nH/cm (20 nH per inch) for an isolated wire or track. At 100 MHz that is 5 Ω per cm, so 10 mA of harmonic current gives 50 mV of noise per cm of ground track.
  "2iqt89": "Führen Sie jedes schnelle Signal über eine ununterbrochene Fläche und halten Sie das Dielektrikum zur Fläche dünn. Ein Schlitz in der Fläche unter einer Leiterbahn zwingt den Rückstrom um ihn herum und bildet eine große Schleife.", // Run every fast signal over an unbroken plane, and keep the dielectric to the plane thin. A slot in the plane under a track forces the return current around it and makes a large loop.
  "xcd0g9": "Halten Sie Versorgungs- und Masseflächen benachbart und dicht beieinander, und kritische Leiterbahnen vom Platinenrand fern.", // Keep power and ground planes adjacent and close together, and critical tracks away from the board edge.
  "1mbmo2n": "Buch: 11.2.1 (Leiterbahnimpedanz, Gl. 11.2), 11.2.2 (Massefläche, Gl. 11.3, 11.4), Anh. D.5.2 (Induktivität), D.5.3 (Laufzeit und Impedanz). Eigeninduktivität von Leiterbahnen: F. W. Grover, Inductance Calculations.", // Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.
  "y0yh6o": "Einzelner Leiter", // Single conductor
  "w1zzqw": "Draht", // Wire
  "12mkiah": "Draht, je Länge", // Wire, per length
  "95ckws": "Leiterbahn", // Track
  "1m0swxk": "Gleichstromwiderstand, Leiterbahn", // DC resistance, track
  "19z63h0": "Reaktanz der Leiterbahn bei #", // Reactance of the track at #
  "lde24g": "Der Rückweg ist weit entfernt: Das ist der ungünstigste Fall.", // The return path is far away: this is the worst case.
  "1gkjumj": "Hin- und Rückleiterpaar (zwei Drähte)", // Go-and-return pair (two wires)
  "lo9kdh": "Schleifeninduktivität", // Loop inductance
  "12eza3s": "Gegeninduktivität M", // Mutual inductance M
  "vw34rq": "Eingespart durch einen nahen Rückleiter", // Saved by bringing the return close
  "15ms2sd": "Über einer Massefläche", // Over a ground plane
  "1vt66lr": "Draht über der Fläche", // Wire over the plane
  "19m2ow": "Je Länge", // Per length
  "1vqpioc": "Rückweg in der Fläche ≈ #·h/w", // Plane return path ≈ #·h/w
  "18g1dwh": "Reaktanz bei #", // Reactance at #
  "gsvcdk": "Der Rückstrom fließt in der Fläche direkt unter dem Leiter.", // The return current flows in the plane right under the conductor.
  "62ml16": "Microstrip und Stripline", // Microstrip and stripline
  "1m3sxnv": "Microstrip Z₀", // Microstrip Z₀
  "1p6m570": "Microstrip-Laufzeit", // Microstrip delay
  "c5fn7n": "Stripline Z₀", // Stripline Z₀
  "1ewvmh0": "Stripline-Laufzeit", // Stripline delay
  "14ewohm": "Belastete Microstrip Z₀ · Laufzeit", // Loaded microstrip Z₀ · delay
  "gcqng8": "Belastete Stripline Z₀ · Laufzeit", // Loaded stripline Z₀ · delay
  "rdlztr": "w/h = #. Im üblichen Bereich der Formel. Leitungskapazität C₀ = # pF/cm (Microstrip).", // w/h = #. Within the usual range of the formula. Line capacitance C₀ = # pF/cm (microstrip).
  "1dgnnky": "Impedanz der Verbindung [Ω]", // Impedance of the connection [Ω]
  "8cslqr": "Leiterbahn, Rückleiter weit entfernt", // Track, return far away
  "1qeeoxc": "Hin- und Rückleiterpaar", // Go-and-return pair
  "drgw4y": "Draht über einer Massefläche", // Wire over a ground plane
  "p49gvc": "Induktivität der Leiterbahn", // Track inductance
  "8542gf": "# lang, # bei #", // # long, # at #
  "gsvd12": "# % weniger als die Leiterbahn allein", // # % less than the track alone
  "17cwjz6": "Laufzeit #/cm", // delay #/cm
  "c746nu": "Schirmdämpfung", // Shielding effectiveness
  "102na0o": "Schirmung", // Shielding
  "11hv3yk": "Skintiefe, Reflexions- und Absorptionsdämpfung eines Metallblechs für elektrische, magnetische und ebene Wellenfelder, die Leckage von Schlitzen und Lochfeldern, und was in der Praxis vom Schirm übrig bleibt.", // Skin depth, reflection and absorption loss of a metal sheet for electric, magnetic and plane-wave fields, the leakage of slots and hole arrays, and what is left of the shield in practice.
  "oui6j8": "Ein Metallblech kann weit über 100 dB dämpfen; seine Schlitze und Fugen entscheiden, was Sie wirklich erhalten. Vergleichen Sie das Material mit seinen Öffnungen über der Frequenz.", // A sheet of metal can attenuate by well over 100 dB; its slots and seams decide what you actually get. Compare the material with its apertures over frequency.
  "1kk17cw": "Werkstoff", // Material
  "1bq4xu0": "Blech", // Sheet
  "3pkg6o": "Kupfer · σr 1 · µr 1", // Copper · σr 1 · µr 1
  "1qpuxqy": "Aluminium · σr 0.61 · µr 1", // Aluminium · σr 0.61 · µr 1
  "nuomig": "Silber · σr 1.08 · µr 1", // Silver · σr 1.08 · µr 1
  "14vy5ub": "Gold · σr 0.7 · µr 1", // Gold · σr 0.7 · µr 1
  "8k8xw9": "Messing · σr 0.26 · µr 1", // Brass · σr 0.26 · µr 1
  "17den4r": "Zink · σr 0.3 · µr 1", // Zinc · σr 0.3 · µr 1
  "12jm8q1": "Zinn · σr 0.15 · µr 1", // Tin · σr 0.15 · µr 1
  "qwna49": "Nickel · σr 0.22 · µr 55", // Nickel · σr 0.22 · µr 55
  "159ohtw": "Baustahl · σr 0.1 · µr 450", // Mild steel · σr 0.1 · µr 450
  "li0jk0": "Edelstahl 304 · σr 0.024 · µr 1", // Stainless steel 304 · σr 0.024 · µr 1
  "og3q5i": "Mu-Metall · σr 0.03 · µr 20000", // Mu-metal · σr 0.03 · µr 20000
  "w064a2": "Eigene: Leitfähigkeit σr (Kupfer = 1)", // Custom: conductivity σr (copper = 1)
  "1w7unxk": "Eigene: relative Permeabilität µr", // Custom: relative permeability µr
  "gav0s6": "Permeabilität über der Frequenz", // Permeability with frequency
  "1ygmwoo": "Fällt oberhalb 100 kHz gegen 1 (typisch)", // Falls towards 1 above 100 kHz (typical)
  "smk3p": "Konstant", // Constant
  "1l8hu45": "Dicke", // Thickness
  "4d0paf": "Feld", // Field
  "k0t1iw": "Elektrisch (hochohmig: Drähte, dv/dt)", // Electric (high impedance: wires, dv/dt)
  "1yst5uf": "Magnetisch (niederohmig: Schleifen, di/dt)", // Magnetic (low impedance: loops, di/dt)
  "wkbqgm": "Ebene Welle (Fernfeld)", // Plane wave (far field)
  "1rol2u1": "Abstand von der Quelle zum Schirm", // Distance from the source to the shield
  "11vdmw6": "Längste Öffnung oder Fugenlücke", // Longest aperture or seam gap
  "gbgjqm": "Öffnungen", // Apertures
  "14vi9gz": "Anzahl solcher Löcher nahe beieinander", // Number of such holes close together
  "1udwbxe": "Darstellen ab", // Plot from
  "1c650m6": "Buch Abb. 14.2: Kupferblech 0,25 mm", // Book Fig. 14.2: copper sheet 0.25 mm
  "1k5b7dk": "Stahlgehäuse mit 10-cm-Schlitz", // Steel case with a 10 cm slot
  "1qivrh5": "Lüftung: 100 Löcher zu 4 mm", // Vent: 100 holes of 4 mm
  "19er8rk": "Niederfrequentes Magnetfeld: Aluminium gegen Mu-Metall", // Low-frequency magnetic field: aluminium against mu-metal
  "1a97xbb": "Leitfähige Beschichtung: 2 µm Kupfer auf Kunststoff", // Conductive coating: 2 µm of copper on plastic
  "1ctmm4o": "Ein unendlich ausgedehntes Blech", // A sheet of infinite extent
  "lxqks2": "Eine einfallende Welle wird an der Oberfläche eines Leiters teilweise reflektiert, und was eindringt, wird beim Durchlaufen der Dicke absorbiert. Die Schirmdämpfung ist die Summe aus Reflexionsdämpfung R, Absorptionsdämpfung A und einer (negativen) Korrektur B für Mehrfachreflexionen in dünnen Blechen:", // An incoming wave is partly reflected at the surface of a conductor, and what enters is absorbed as it travels through the thickness. Shielding effectiveness is the sum of the reflection loss R, the absorption loss A and a (negative) correction B for re-reflections inside thin sheets:
  "108kgd8": "f in Hz, r in m, σ<sub>r</sub> und µ<sub>r</sub> bezogen auf Kupfer und den freien Raum. Die Reflexion hängt vom Feldwellenwiderstand ab: Ein elektrisches Feld (hochohmig) wird gut reflektiert, ein magnetisches Feld (niederohmig) schlecht, und beide werden jenseits von λ/2π zur ebenen Welle. Die Absorption hängt nur von der Dicke in Skintiefen ab. Niederfrequente Magnetfelder sind daher am schwersten zu schirmen: Sie brauchen dickes, permeables Material.", // f in Hz, r in m, σ<sub>r</sub> and µ<sub>r</sub> relative to copper and to free space. Reflection depends on the wave impedance: an electric field (high impedance) is reflected well, a magnetic field (low impedance) badly, and both become a plane wave beyond λ/2π. Absorption depends only on the thickness in skin depths. Low-frequency magnetic fields are therefore the hardest to shield: they need thick, permeable material.
  "15i9k1k": "Ein Schlitz der Länge L hält bei L = λ/2 nichts Nennenswertes mehr auf, und darunter 6 dB weniger je Halbierung der Frequenz. Nahe beieinander liegende Löcher addieren sich mit √n. Material und Öffnung lecken parallel, also entscheidet das schlechtere von beiden.", // A slot of length L leaks nothing useful to stop at L = λ/2, and 6 dB less per halving of frequency below that. Close-together holes add as √n. The material and the aperture leak in parallel, so the worse of the two decides.
  "103g9y0": "Fugen zwischen Blechen wirken als Schlitze vom Abstand der Befestigungen: Enge Befestigungsabstände, überlappende Fugen oder leitfähige Dichtungen halten sie kurz.", // Seams between panels act as slots of the fastener spacing: close fastener spacing, overlapping joints or conductive gaskets keep them short.
  "8pxlwg": "Für die Lüftung sind viele kleine Löcher besser als wenige große mit derselben offenen Fläche. Wabengitter (ein Hohlleiter unterhalb der Grenzfrequenz) bringen mehr, auf Kosten der Bautiefe.", // For ventilation, many small holes are better than a few large ones with the same open area. Honeycomb (a waveguide below cut-off) gives more, at the cost of depth.
  "14mug28": "Eine dünne leitfähige Beschichtung auf Kunststoff genügt oberhalb von etwa 30 MHz, wo die Absorption in wenigen µm schon groß ist.", // A thin conductive coating on plastic is enough above about 30 MHz, where absorption in a few µm is already large.
  "1ndt13k": "Ein Schirm hält keine Gleichtaktströme auf Kabeln auf, die ihn durchdringen: Filtern Sie sie oder kontaktieren Sie ihre Schirme an der Durchführung.", // A shield does not stop common-mode currents on cables that pass through it: filter them or bond their screens at the entry.
  "1195vqm": "Die Option „fällt gegen 1\" ist ein grobes Modell: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Echte Daten für Ihr Material und Ihre Dicke können stark abweichen, und Sättigung in starken Feldern senkt µr weiter.", // The "falls towards 1" option is a rough model: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Real data for your material and thickness may differ a lot, and saturation in strong fields lowers µr further.
  "1hzrght": "Buch: 14.1.1 (Schirmtheorie für eine unendliche Wand, Gl. 14.1), 14.1.2 (NF-Magnetfelder), 14.1.3 (Öffnungen, Fugen), 14.2.3 (Fenster und Lüftung, Abb. 14.14), Anh. D.4 (Formeln), D.5.1 (Leitereigenschaften).", // Book: 14.1.1 (shielding theory for an infinite barrier, eq. 14.1), 14.1.2 (LF magnetic fields), 14.1.3 (apertures, seams), 14.2.3 (windows and ventilation, Fig. 14.14), App. D.4 (formulas), D.5.1 (conductor properties).
  "clydrz": "Dämpfung [dB]", // Attenuation [dB]
  "tpnifb": "Praktische SE (Blech mit Öffnungen)", // Practical SE (sheet with apertures)
  "rfnu7g": "Blech, elektrische Quelle", // Sheet, electric source
  "1peq71l": "Reflexionsdämpfung R", // Reflection loss R
  "1jcdpxg": "Absorptionsdämpfung A", // Absorption loss A
  "jnxnpz": "Praktische Schirmung", // Practical shielding
  "1c1y24k": "bei #; die Öffnungen entscheiden", // at #; the apertures decide
  "1n11avz": "Blech allein", // Sheet alone
  "1rjujal": "Skintiefe", // Skin depth
  "1au244c": "Dicke = # Skintiefen; µr = #", // thickness = # skin depths; µr = #
  "j221zl": "L = λ/# bei #", // L = λ/# at #
  "m3wst2": "Feldbereich am Schirm", // Field region at the shield
  "1niqc8y": "Grenze bei # für r = #", // boundary at # for r = #
  "k0louo": "Fernfeld (ebene Welle)", // far field (plane wave)
  "cjc938": "Blech, ebene Welle", // Sheet, plane wave source
  "1lvf2rv": "ebene Welle (wie gewählt)", // plane wave (as chosen)
  "1oukx2j": "Blech, magnetische Quelle", // Sheet, magnetic source
  "17h8tyl": "Nahfeld, magnetisch", // near field, magnetic
  "1cuar0j": "Spektrum von Takt und Schaltflanken", // Clock and switching spectrum
  "vwifbe": "Spektrum", // Spectrum
  "mhwvm": "Exakte Oberschwingungen einer trapezförmigen Takt- oder Schaltwelle mit beliebigem Tastgrad und ungleichen Flanken, die Hüllkurve mit 20/40 dB je Dekade, und die Wirkung einer langsameren Flanke.", // Exact harmonics of a trapezoidal clock or switching wave with any duty cycle and unequal edges, the 20/40 dB-per-decade envelope, and the effect of a slower edge.
  "127arwz": "Jede Takt- und Schaltflanke ist ein Kamm von Oberschwingungen. Ihr Pegel bei den Frequenzen, bei denen Kabel und Schlitze abstrahlen, wird von der Flankenzeit bestimmt, nicht von der Taktfrequenz.", // Every clock and switching edge is a comb of harmonics. Their level at the frequencies where cables and slots radiate is set by the edge time, not by the clock frequency.
  "xmk21q": "Grundfrequenz", // Fundamental frequency
  "tjavw2": "Signalform", // Waveform
  "1occjl": "Tastgrad (bei halber Amplitude)", // Duty cycle (at half amplitude)
  "1x8srmh": "Spitze-Spitze-Amplitude", // Peak-to-peak amplitude
  "fhdsxc": "Einheit der Amplitude", // Amplitude unit
  "pa971j": "mA (Strom)", // mA (current)
  "1x0bpqg": "V (Spannung)", // V (voltage)
  "jnj69x": "Mit einer anderen Flankenzeit vergleichen", // Compare with another edge time
  "1tvj71g": "Vergleich", // Comparison
  "1dudzcg": "Ja", // Yes
  "r5wqai": "Nein", // No
  "mfssh3": "Flankenzeit zum Vergleich (beide Flanken)", // Edge time to compare (both edges)
  "yl7avs": "Relative Permittivität der Leiterplatte", // PCB relative permittivity
  "plr5t5": "Prüfung als Übertragungsleitung", // Transmission line check
  "fumnlq": "Außenliegende Microstrip", // Surface microstrip
  "1igm22r": "Innenliegende Stripline", // Embedded stripline
  "g8x7bg": "Buch Abb. 12.1: 15-MHz-Takt, 1 ns gegen 7 ns", // Book Fig. 12.1: 15 MHz clock, 1 ns against 7 ns
  "5wzkjt": "Rechenbeispiel zu Tabelle 12.1: 74ALS bei 30 MHz, 50 mA", // Table 12.1 working: 74ALS at 30 MHz, 50 mA
  "dzhp02": "Rechenbeispiel zu Tabelle 12.2: 74HC bei 10 MHz, 20 mA", // Table 12.2 working: 74HC at 10 MHz, 20 mA
  "ducr43": "Tastgrad 33 %: keine dritte Oberschwingung", // Duty cycle 33 %: no third harmonic
  "1nwm2jr": "Ungleiche Flanken: gerade Oberschwingungen erscheinen", // Unequal edges: even harmonics appear
  "1m5mbvn": "Schaltnetzteil: 200 kHz, 20 ns, 1 A", // Switching power supply: 200 kHz, 20 ns, 1 A
  "1go1xac": "Von Flanken zu Oberschwingungen", // From edges to harmonics
  "vv7d9i": "Eine periodische Welle ist eine Summe von Sinuswellen bei ganzzahligen Vielfachen ihrer Grundfrequenz. Für ein Trapez mit gleicher Anstiegs- und Abfallzeit t<sub>r</sub>, Pulsbreite τ = d·T bei halber Amplitude und Spitze-Spitze-Amplitude I hat die n-te Oberschwingung die Amplitude", // A periodic wave is a sum of sine waves at whole multiples of its fundamental frequency. For a trapezoid with equal rise and fall times t<sub>r</sub>, pulse width τ = d·T at half amplitude and peak-to-peak amplitude I, the n-th harmonic has the amplitude
  "168sfp8": "Die Hüllkurve ist flach bis 1/(πτ), fällt mit 20 dB je Dekade bis 1/(πt<sub>r</sub>) und darüber mit 40 dB je Dekade. Die Flankenzeit entscheidet daher, wie viel bei Hunderten von MHz übrig bleibt.", // The envelope is flat up to 1/(πτ), falls at 20 dB per decade up to 1/(πt<sub>r</sub>) and at 40 dB per decade beyond. The edge time therefore decides how much is left at hundreds of MHz.
  "1rzbb42": "Dieser Rechner verwendet nicht die obige Formel, sondern die exakten Fourier-Koeffizienten der stückweise linearen Welle, sodass ungleiche Flanken und jeder Tastgrad behandelt werden. Bei gleichen Flanken ergibt er genau die obige Formel. Ihre zweite Ableitung ist eine Folge von Impulsen an den Ecken t<sub>k</sub>, mit Gewichten gleich der Steigungsänderung Δs<sub>k</sub>:", // This calculator does not use the formula above but the exact Fourier coefficients of the piecewise-linear wave, so unequal edges and any duty cycle are handled. With equal edges it gives exactly the formula above. Its second derivative is a row of impulses at the corners t<sub>k</sub>, with weights equal to the change of slope Δs<sub>k</sub>:
  "gw9okq": "Übertragungsleitungen", // Transmission lines
  "15imh87": "Eine Leiterbahn muss als Übertragungsleitung (angepasste Impedanz, Abschluss) ausgelegt werden, wenn die Reflexion erst nach dem Ende der Flanke zurückkommt:", // A track needs to be designed as a transmission line (matched impedance, termination) when the reflection returns after the edge is complete:
  "zj9h4k": "−20 dB/Dekade", // −20 dB/decade
  "10grfnu": "−40 dB/Dekade", // −40 dB/decade
  "1ie8ti7": "log f", // log f
  "1m2sh7o": "Verwenden Sie die langsamste Logikfamilie und Flankensteilheit, die das Timing erfüllt. Zwischen 1-ns- und 7-ns-Flanken fällt die Hüllkurve eines 15-MHz-Takts bei 400 MHz um etwa 17 dB (das Buch: „nahezu 20 dB\").", // Use the slowest logic family and edge rate that meets the timing. Between 1 ns and 7 ns edges, the envelope of a 15 MHz clock drops by about 17 dB at 400 MHz (the book: &ldquo;approaching 20 dB&rdquo;).
  "ovtpw5": "Ein Tastgrad abseits von 50 % und ungleiche Anstiegs- und Abfallzeiten fügen gerade Oberschwingungen hinzu. Ein Tastgrad von genau 1/3 beseitigt jede dritte Oberschwingung.", // A duty cycle away from 50 % and unequal rise and fall times add even harmonics. A duty cycle of exactly 1/3 removes every third harmonic.
  "1su8wuw": "Ein Serienwiderstand von 22–47 Ω oder ein Ferrit am Treiber verlangsamt die Flanke auf der Leitung, ohne den Treiber zu belasten.", // A series resistor of 22–47 Ω or a ferrite at the driver slows the edge on the line without loading the driver.
  "4tg856": "Spread-Spectrum-Takte senken den Pegel in einer Messbandbreite von 120 kHz, aber nicht die Gesamtenergie.", // Spread-spectrum clocking lowers the level in a 120 kHz measuring bandwidth, but not the total energy.
  "mbv9r5": "Buch: 12.1.1 (das Fourier-Spektrum, Logikfamilien), Anh. D.7 (Fourier-Reihen), 12.1.2.4 (Nachschwingen auf Übertragungsleitungen, Gl. 12.2, Tabelle 12.3), Anh. D.5.3 (Laufzeit).", // Book: 12.1.1 (the Fourier spectrum, logic families), App. D.7 (Fourier series), 12.1.2.4 (ringing on transmission lines, eq. 12.2, Table 12.3), App. D.5.3 (propagation delay).
  "9w25pd": "Amplitude der Oberschwingung [dBµA]", // Harmonic amplitude [dBµA]
  "pb5nje": "Oberschwingungen, Flanken #", // Harmonics, edges #
  "p2r8c4": "Oberschwingungen, Flanken #/#", // Harmonics, edges #/#
  "kbmtmd": "Hüllkurve", // Envelope
  "11y9how": "Hüllkurve, Vergleich", // Envelope, comparison
  "n8zedf": "#/πtr", // #/πtr
  "1o46ljx": "Zeit [s]", // Time [s]
  "kg37l4": "Strom [mA]", // Current [mA]
  "ijmkv4": "Grundschwingung", // Fundamental
  "kbiw6y": "# dBµA bei #", // # dBµA at #
  "105095b": "Ecken der Hüllkurve", // Envelope corners
  "1vw2mjz": "#/πτ · #/πtr (schnellere Flanke)", // #/πτ · #/πtr (faster edge)
  "10fmwwt": "Oberschwingung # bei #", // Harmonic # at #
  "1fq5l92": "Der Vergleich liegt niedriger um", // Comparison is lower by
  "1u4kxli": "bei Oberschwingung #, Flanken von # statt #", // at harmonic #, edges of # instead of #
  "1u4gc04": "t_pd = #/cm; längere Leiterbahnen brauchen eine angepasste Leitung", // t_pd = #/cm; longer tracks need a matched line
  "1r7q6l2": "Amplitude der Oberschwingung [dBµV]", // Harmonic amplitude [dBµV]
  "e35d61": "Spannung [V]", // Voltage [V]
  "s65d41": "# dBµV bei #", // # dBµV at #
  "n0d3f8": "den Vergleich einschalten", // switch the comparison on
  "19kk365": "null: eine Nullstelle des Tastgrads", // zero: a null of the duty cycle
  "10ohy1": "null: gerade Oberschwingungen verschwinden bei # % Tastgrad mit gleichen Flanken", // zero: even harmonics vanish at # % duty with equal edges
  "1we84sb": "Einheiten, Felder und Leitungen", // Units, fields and lines
  "hd0z9r": "Einheiten & Felder", // Units & fields
  "q1nbcw": "dBµV, dBm und Volt in jeder Impedanz, Einheiten der Feldstärke, Wellenlänge, Nah- und Fernfeld, Feldwellenwiderstand, VSWR und Fehlanpassungsunsicherheit.", // dBµV, dBm and volts in any impedance, field strength units, wavelength, near and far field, wave impedance, VSWR and mismatch uncertainty.
  "hwmut4": "Die Umrechnungen, die Sie in der EMV-Arbeit täglich brauchen. Geben Sie einen Pegel in einer beliebigen Einheit ein und lesen Sie ihn in allen anderen ab.", // The conversions you need every day in EMC work. Type a level in any unit and read it in all the others.
  "ugswyy": "Grundlagen", // Basics
  "i4lhtp": "Pegel", // Level
  "tneesx": "Spannung und Leistung", // Voltage and power
  "t3mdrb": "Einheit", // Unit
  "mzjpw": "dBmV", // dBmV
  "1wpbtin": "dBV", // dBV
  "1wfc7to": "dBW", // dBW
  "xwfgu5": "mW", // mW
  "y8f2pf": "Impedanz", // Impedance
  "1rt1xsg": "Feldstärke", // Field strength
  "1costy5": "dBµA/m (Fernfeld)", // dBµA/m (far field)
  "db1t9g": "W/m² (Fernfeld)", // W/m² (far field)
  "1x7dkjj": "Wellenlänge und Feldbereich", // Wavelength and field region
  "1nuu3f0": "Größte Abmessung der Quelle", // Largest dimension of the source
  "1ms3o1u": "Abstand", // Distance
  "n1q32s": "Relative Permittivität des Mediums", // Relative permittivity of the medium
  "1v5ruq0": "VSWR an der Quelle", // VSWR at the source
  "1h8ef8x": "Fehlanpassung", // Mismatch
  "e0p7zt": "VSWR an der Last", // VSWR at the load
  "1bk65oa": "Die verwendeten Beziehungen", // The relations used
  "l3h1si": "Die Umrechnungen für das H-Feld und die Leistungsdichte gelten nur im Fernfeld, wo E/H = 377 Ω. Im Nahfeld müssen E und H getrennt gemessen oder berechnet werden.", // The H-field and power-density conversions hold only in the far field, where E/H = 377 Ω. In the near field, E and H must be measured or calculated separately.
  "1cumyfb": "Nahfeld und Fernfeld", // Near field and far field
  "dybwu9": "Nahe an einer Quelle hängt das Feld davon ab, was die Quelle ist. Eine Quelle mit hoher Spannung und kleinem Strom (ein kurzer Draht, ein Dipol) erzeugt hauptsächlich ein elektrisches Feld mit hohem Feldwellenwiderstand. Eine Quelle mit hohem Strom und kleiner Spannung (eine Schleife) erzeugt hauptsächlich ein magnetisches Feld mit niedrigem Feldwellenwiderstand. Jenseits von etwa λ/2π gehen beide in eine ebene Welle mit E/H = 377 Ω über.", // Close to a source the field depends on what the source is. A high-voltage, low-current source (a short wire, a dipole) makes mainly an electric field with a high wave impedance. A high-current, low-voltage source (a loop) makes mainly a magnetic field with a low wave impedance. Beyond about λ/2π both settle to a plane wave with E/H = 377 Ω.
  "1krb9pb": "Der Rayleigh-Abstand 2D²/λ ist ein zweites Kriterium. Er gilt für Quellen (und Antennen), die groß gegenüber der Wellenlänge sind: Näher als dieser Abstand ist das Strahlungsdiagramm noch nicht ausgebildet.", // The Rayleigh distance 2D²/λ is a second criterion. It applies to sources (and antennas) that are large compared with the wavelength: closer than that, the radiation pattern is not yet formed.
  "k4rtsr": "Wo ein Kabel auf eine Antenne oder einen Empfänger trifft, der nicht genau 50 Ω hat, wird ein Teil des Signals reflektiert. Die Kalibrierung entfernt den mittleren Effekt, aber nicht den phasenabhängigen Teil, der als Messunsicherheit bleibt.", // Where a cable meets an antenna or a receiver that is not exactly 50 Ω, part of the signal is reflected. Calibration removes the average effect but not the phase-dependent part, which stays as an uncertainty of the measurement.
  "7eeery": "Buch: Anh. D.1 (das Dezibel), D.2.4 (VSWR), D.3 (Felder), 10.1.4 (Feldwellenwiderstand, Rayleigh-Kriterium), 6.5 (Fehlanpassungsunsicherheit).", // Book: App. D.1 (the deciBel), D.2.4 (VSWR), D.3 (fields), 10.1.4 (wave impedance, Rayleigh criterion), 6.5 (mismatch uncertainty).
  "525amd": "Spannung", // Voltage
  "bmcb9l": "dBmV · dBV", // dBmV · dBV
  "1jamndy": "Leistung", // Power
  "zziqow": "dBm · dBW", // dBm · dBW
  "15bphvi": "Strom in Z", // Current into Z
  "1ns6h98": "In #: # dBm = # dBµV.", // In #: # dBm = # dBµV.
  "1omxskj": "H (Fernfeld)", // H (far field)
  "el8wcl": "B (Fernfeld)", // B (far field)
  "3zltbg": "# fT", // # fT
  "14caauu": "Leistungsdichte", // Power density
  "12otlhv": "E und H sind nur im Fernfeld durch # verknüpft.", // E and H are linked by # only in the far field.
  "59kxvl": "Wellenlänge im freien Raum", // Wavelength in free space
  "tyj723": "Wellenlänge im Medium", // Wavelength in the medium
  "uurp2l": "λ/# (resonanter Monopol, Schlitz λ/# = # dB)", // λ/# (resonant monopole, slot λ/# = # dB)
  "1nxpksq": "Nah-/Fernfeld-Grenze λ/#π", // Near/far boundary λ/#π
  "driu6m": "Rayleigh-Abstand #D²/λ", // Rayleigh distance #D²/λ
  "biob9i": "Im Abstand", // At the distance
  "t57rpa": "Fernfeld", // far field
  "14oifmw": "Feldwellenwiderstand, elektrische Quelle", // Wave impedance, electric source
  "ywiwin": "Feldwellenwiderstand, magnetische Quelle", // Wave impedance, magnetic source
  "uyrrpt": "Γ Quelle · Γ Last", // Γ source · Γ load
  "1odlndw": "Rückflussdämpfung an der Last", // Return loss at the load
  "1fqjnle": "Fehlanpassungsverlust an der Last", // Mismatch loss at the load
  "15hsbpn": "Unsicherheit", // Uncertainty
  "1t4too3": "Die Unsicherheit ist das, was die Kalibrierung nicht entfernen kann: Sie hängt von der Phase zwischen den beiden Reflexionen ab.", // The uncertainty is what calibration cannot remove: it depends on the phase between the two reflections.
  "1s0ijnd": "Abstand von der Quelle [m]", // Distance from the source [m]
  "1v78ngz": "Feldwellenwiderstand [Ω]", // Wave impedance [Ω]
  "j4m89y": "Elektrische Quelle (Draht, Dipol)", // Electric source (wire, dipole)
  "1myhs29": "Magnetische Quelle (Schleife)", // Magnetic source (loop)
  "ndmy4s": "# dBµV · # dBm in #", // # dBµV · # dBm in #
  "18j0oqt": "Nah-/Fernfeld-Grenze", // Near/far boundary
  "630fb0": "λ = # bei #", // λ = # at #
  "1i0846d": "Fehlanpassungsunsicherheit", // Mismatch uncertainty
  "1pq2l78": "# nT", // # nT
  "52mhhu": "# pT", // # pT
  "onrqou": "Über", // About
  "1cizito": "Gesamtbericht", // Combined report
  "13n0icz": "Wählen Sie die Module für den Bericht. Jedes läuft mit seinen aktuellen Eingaben und wird mit Eingaben, Ergebnissen und Diagrammen nacheinander gedruckt. Module mit eigenen Eingaben sind zu Beginn ausgewählt.", // Choose the modules to include. Each one runs with its current inputs and is printed with its inputs, results and plots, one after the other. Modules with inputs of your own are selected at the start.
  "1m7skbo": "Erläuterungen einschließen", // Include the explanations
  "to8z8y": "Alle auswählen", // Select all
  "mobjyh": "Keine auswählen", // Select none
  "auazde": "Bericht erstellen", // Build the report
  "1b3jy34": "Beruht auf <b>EMC for Product Designers</b>, 4. Aufl., mit aktuellen Grenzwerten", // Built on <b>EMC for Product Designers</b>, 4th ed., with current limits
  "qpbscj": "Designrechner für elektromagnetische Verträglichkeit", // Design calculators for electromagnetic compatibility
  "hvc9kw": "Schätzen Sie Emissionen vor der ersten Prüfung ab: von der Taktflanke bis zum Feld in 10 m und dem Abstand zum Grenzwert, dann die Abhilfen. Jeder Rechner zeigt sein Modell und die Gleichungen dahinter. Eingaben werden in diesem Browser gespeichert. Fahren Sie mit der Maus über ein Diagramm, um Werte abzulesen.", // Estimate emissions before the first test: from the clock edge to the field at 10 m and the margin to the limit, then the fixes. Each calculator shows its model and the equations behind it. Inputs are remembered in this browser. Hover over any plot to read values.
  "bqgxho": "Ihre Eingaben bleiben in diesem Browser. Speichern Sie sie als eine Entwurfsdatei, um einen Entwurf zu archivieren, ihn mit Kollegen zu teilen oder auf einen anderen Rechner mitzunehmen.", // Your inputs are kept in this browser. Save them as one design file to archive a design, share it with a colleague or move to another computer.
  "t19zw8": "Wichtige EMV-Entwurfsregeln", // Main EMC design rules
  "v64x14": "Sinngemäß nach den Entwurfskapiteln und der Checkliste von <i>EMC for Product Designers</i>.", // Paraphrased from the design chapters and the checklist of <i>EMC for Product Designers</i>.
  "1lbfp3j": "<b>Früh abschätzen</b>Ermitteln Sie die Emissionen Ihrer Takte und Schleifen vor dem Layout. Ob Sie einen Schirm brauchen, entscheidet sich in der ersten Woche, nicht im Prüflabor.", // <b>Estimate early</b>Work out the emissions of your clocks and loops before layout. Whether you need a shield is a decision for the first week, not the test lab.
  "1o8obti": "<b>Gleichtakt gewinnt</b>Mikroampere Gleichtaktstrom auf einem Kabel strahlen so viel ab wie Milliampere in einer Leiterplattenschleife. Halten Sie störende Rückströme von der Stelle fern, an der Kabel angeschlossen werden.", // <b>Common mode wins</b>Microamps of common-mode current on a cable radiate as much as milliamps in a PCB loop. Keep noisy return currents away from the place where cables connect.
  "wfkxyr": "<b>Kleine Schleifen, durchgehende Flächen</b>Führen Sie jedes schnelle Signal über eine ununterbrochene Massefläche, sodass sein Rückstrom direkt darunter fließt.", // <b>Small loops, solid planes</b>Route every fast signal over an unbroken ground plane, so its return current flows right under it.
  "g1z2kl": "<b>Langsame Flanken</b>Verwenden Sie die langsamste Logik und Flankensteilheit, die die Aufgabe erfüllt. Eine langsamere Flanke entfernt die Oberschwingungen dort, wo Kabel und Schlitze am besten abstrahlen.", // <b>Slow edges</b>Use the slowest logic and edge rate that does the job. A slower edge removes the harmonics where cables and slots radiate best.
  "1281sof": "<b>An der Grenze filtern</b>Filtern oder schirmen Sie jedes Kabel dort, wo es das Gehäuse verlässt, gegen eine saubere Masse, nicht irgendwo im Inneren.", // <b>Filter at the boundary</b>Filter or shield every cable where it leaves the enclosure, against a clean ground, not somewhere inside.
  "1c8btv9": "<b>Nah abblocken</b>Jedes IC braucht seinen Kondensator mit den kürzestmöglichen Verbindungen: Die Induktivität der Anschlüsse und Vias bestimmt die Impedanz bei hohen Frequenzen.", // <b>Decouple close</b>Each IC needs its capacitor with the shortest possible connections: the inductance of the leads and vias decides the high-frequency impedance.
  "10279yf": "<b>Löcher, nicht Metall</b>Ein Schirm ist so gut wie sein größter Schlitz oder seine größte Fuge. Viele kleine Löcher lecken weniger als ein großes mit derselben Fläche.", // <b>Holes, not metal</b>A shield is as good as its largest slot or seam. Many small holes leak less than one big one with the same area.
  "1m9vfiv": "<b>Die Impedanzen kennen</b>Die Katalogdämpfung eines Filters wird zwischen 50 Ω gemessen. In Ihrer Schaltung kann sie viel geringer sein: Rechnen Sie sie zwischen der realen Quelle und Last aus.", // <b>Know the impedances</b>A filter's catalogue attenuation is measured between 50 Ω. In your circuit it can be much less: work it out between the real source and load.
  "1pzrhoe": "Entwurfsabschätzungen aus vereinfachten Modellen, um Probleme früh zu finden und Abhilfen zu vergleichen. Sie ersetzen keine Konformitätsprüfung. Abschnittsnummern beziehen sich auf <i>EMC for Product Designers</i>, 4. Aufl. (2007); die Grenzwertlinien stammen aus den aktuellen Normen, die in jedem Modul genannt sind.", // Design estimates from simplified models, meant to find problems early and compare fixes. They do not replace a compliance test. Section numbers refer to <i>EMC for Product Designers</i>, 4th ed. (2007); limit lines come from the current standards named in each module.
  "2ap0kw": "Weitere Ingenieurwerkzeuge", // More engineering tools
  "dpmjo6": "MIT-Lizenz", // MIT License
  "pzb6pw": "Version 1.3 · E. Tozlu", // Version 1.3 · by E. Tozlu
  "vtlv41": "Erstellt von E. Tozlu. Weitere Ingenieurwerkzeuge auf <a href=\"https://tools.ehcrea.com\" target=\"_blank\" rel=\"noopener\">tools.ehcrea.com</a> und <a href=\"https://ehcrea.com\" target=\"_blank\" rel=\"noopener\">ehcrea.com</a>.", // Made by E. Tozlu. More engineering tools at <a href="https://tools.ehcrea.com" target="_blank" rel="noopener">tools.ehcrea.com</a> and <a href="https://ehcrea.com" target="_blank" rel="noopener">ehcrea.com</a>.
  "1dbvl7a": "Open Source unter der <a href=\"https://github.com/ehcrea/emi-emc-calculators/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">MIT-Lizenz</a>; der Quellcode liegt auf <a href=\"https://github.com/ehcrea/emi-emc-calculators\" target=\"_blank\" rel=\"noopener\">GitHub</a>.", // Open source under the <a href="https://github.com/ehcrea/emi-emc-calculators/blob/main/LICENSE" target="_blank" rel="noopener">MIT License</a>; the source code is on <a href="https://github.com/ehcrea/emi-emc-calculators" target="_blank" rel="noopener">GitHub</a>.
  "hpuf1r": "<strong>Hilfreich?</strong> Das Werkzeug ist für alle kostenlos, und ich entwickle es in meiner Freizeit. Sie können die Entwicklung auf Patreon unterstützen.", // <strong>Finding it useful?</strong> The tool is free for everyone and I build it in my spare time. You can support its development on Patreon.
  "59qaop": "<span aria-hidden=\"true\">♥</span> Auf Patreon unterstützen", // <span aria-hidden="true">♥</span> Support me on Patreon
  "k4ap7z": "Die Ergebnisse sind Entwurfsabschätzungen aus vereinfachten Modellen. Bestätigen Sie einen Entwurf durch Messungen und eine Konformitätsprüfung.", // Results are design estimates from simplified models. Confirm a design with measurements and a compliance test.
  "124xhhi": "ebene Welle", // plane wave
  "b9tmnj": "Nahfeld", // near field
  "k89slz": "Gehäuseresonanzen (die tiefste bei etwa 212/l MHz für einen Würfel der Kantenlänge l m, Gl. 14.4) können das Feld innen größer machen als außen. Die <a href=\"#vent\">Lüftungsgitter-Auslegung</a> listet sie für Ihr Gehäuse.", // Enclosure resonances (the lowest near 212/l MHz for a cube of side l m, eq. 14.4) can make the field inside larger than outside. The <a href="#vent">vent and grille designer</a> lists them for your case.
  "li4vx3": "Lüftungsgitter-Auslegung", // Vent and grille designer
  "qg79tj": "Lüftung", // Vents
  "17h2z2l": "Schirmwirkung von Lochblech-, Gewebe- und Wabenlüftungen nach Lochgröße, Teilung und Dicke, der Strömungswiderstand, den sie kosten, eine Suche nach dem offensten Lochbild, das ein Ziel erreicht, und die Resonanzen des Gehäuses darum.", // Shielding of perforated sheet, mesh and honeycomb vents with hole size, pitch and thickness, the airflow they cost, a search for the most open pattern that meets a target, and the resonances of the case around them.
  "1hvkzu2": "Viele kleine Löcher schirmen besser als wenige große, und ein dickes Blech besser als ein dünnes. Finden Sie das offenste Gitter, das Ihr Ziel noch erreicht, und sehen Sie, wo das Gehäuse selbst in Resonanz gerät.", // Many small holes shield better than a few large ones, and a thick sheet better than a thin one. Find the most open grille that still meets your target, and see where the case itself resonates.
  "1z00iq0": "Löcher", // Holes
  "1uh5oxq": "Gitter", // Grille
  "1vx0wyj": "Rund", // Round
  "1xl1lk6": "Quadratisch", // Square
  "z1nwar": "Sechseckig (Wabe)", // Hexagonal (honeycomb)
  "1qws152": "Schlitze", // Slots
  "10wd74b": "Anordnung", // Arrangement
  "jli0bk": "Versetzt (60°)", // Staggered (60°)
  "1s6adi0": "In Reihe", // In line
  "1thy96w": "Lochgröße: Durchmesser, Seite, Schlüsselweite oder Schlitzbreite", // Hole size: diameter, side, across flats or slot width
  "1trgihx": "Schlitzlänge (nur Schlitze)", // Slot length (slots only)
  "s0gvt2": "Teilung, Mitte zu Mitte", // Pitch, centre to centre
  "1ouzrih": "Blechdicke (Zellentiefe bei Waben)", // Sheet thickness (cell depth for honeycomb)
  "18ov8li": "Gitterbreite", // Grille width
  "1r4lkux": "Gitterhöhe", // Grille height
  "12ohkdk": "Ziel", // Target
  "gm91ef": "Höchste zu sperrende Frequenz", // Highest frequency to block
  "8064lr": "Löcher, die sich addieren", // Holes that add up
  "5xtcor": "Die innerhalb von λ/2 zueinander (Buch)", // Those within λ/2 of each other (book)
  "br3vnr": "Alle Löcher des Gitters (ungünstigster Fall)", // Every hole in the grille (worst case)
  "tecfji": "Luftstrom des Lüfters", // Fan airflow
  "ze8wtv": "Luftstrom", // Airflow
  "12oeacb": "Maximaler statischer Druck des Lüfters", // Maximum static pressure of the fan
  "eoqghl": "Kleinster Steg zwischen Löchern", // Smallest web between holes
  "1219ydv": "Lochbildsuche", // Pattern search
  "1lwqxld": "Kleinstes Loch als Vielfaches der Dicke", // Smallest hole, as a multiple of the thickness
  "1dukhwl": "Gehäusebreite (Seite mit dem Gitter)", // Case width (face with the grille)
  "7kvjkh": "Gehäuse", // Case
  "1l0sa0c": "Gehäusehöhe", // Case height
  "m13gvg": "Gehäusetiefe", // Case depth
  "eqbhrf": "Schlitz oder Fuge in dieser Seite: Länge (0 = keiner)", // Slot or seam in that face: length (0 = none)
  "1igpecs": "Schlitzhöhe", // Slot height
  "1gz3fff": "Tiefe des Punkts im Gehäuse", // Depth of the point inside the case
  "1ypkxr7": "Buch: 100 Löcher von 4 mm", // Book: 100 holes of 4 mm
  "1ai0jex": "Desktop-PC: hinteres 120-mm-Lüftergitter, Rv 5-6 in 0,8 mm Stahl", // Desktop PC: rear 120 mm fan grille, Rv 5-6 in 0.8 mm steel
  "yldz8a": "1U-Server: Frontblende mit 3-mm-Sechsecken in 1 mm Stahl", // 1U server: front bezel with 3 mm hexagons in 1 mm steel
  "eq7r99": "Wabenpaneel: 3,2-mm-Zellen, 12,7 mm tief", // Honeycomb panel: 3.2 mm cells, 12.7 mm deep
  "9hrmk2": "Buch Abb. 14.3: Gehäuse 480 × 400 × 133 mm, Schlitz 100 × 20 mm", // Book Fig. 14.3: 480 × 400 × 133 mm box, slot 100 × 20 mm
  "79698v": "Robinson 1998: Gehäuse 300 × 120 × 300 mm, Schlitz 100 × 5 mm", // Robinson 1998: 300 × 120 × 300 mm box, slot 100 × 5 mm
  "jupy93": "Löcher in einem Blech", // Holes in a sheet
  "11u8iyi": "Ein Loch lässt durch wie ein Schlitz seiner größten Abmessung L: bei L = λ/2 schirmt es nichts Nennenswertes, darunter je Halbierung der Frequenz 6 dB mehr. Nahe beieinander liegende Löcher lassen gemeinsam durch, mit der Wurzel ihrer Anzahl. Ein dickes Blech bringt einen dritten Term: jedes Loch ist dann ein kurzes Rohr, ein Hohlleiter unterhalb seiner Grenzfrequenz, und das Feld klingt darin ab.", // A hole leaks like a slot of its longest dimension L: nothing useful at L = λ/2, and 6 dB more shielding for every halving of frequency below that. Close-together holes leak together, as the square root of their number. A thick sheet adds a third term: each hole is then a short tube, a waveguide below its cut-off frequency, and the field dies away along it.
  "1r22b33": "Für ein rundes Loch mit Durchmesser d ist die Grenzwellenlänge λ<sub>c</sub> = πd/1,841 (f<sub>c</sub> = 176 GHz·mm / d); das ergibt etwa 32 dB je Durchmesser Tiefe. Für ein quadratisches Loch der Seite w ist λ<sub>c</sub> = 2w, etwa 27 dB je Seitenlänge. Ein Sechseck zählt wie das runde Loch gleicher Fläche, ein Schlitz wie ein Rechteck seiner Länge, daher gewinnt ein Schlitz durch Tiefe wenig. Die Regel des Buchs t/w ≥ 4 für Waben ergibt allein aus der Tiefe über 100 dB.", // For a round hole of diameter d the cut-off wavelength is λ<sub>c</sub> = πd/1.841 (f<sub>c</sub> = 176 GHz·mm / d), which gives about 32 dB for every diameter of depth; for a square hole of side w, λ<sub>c</sub> = 2w and about 27 dB per side. A hexagon counts as the round hole of the same area, and a slot as a rectangle of its length, so a slot gains little from depth. The book's rule t/w ≥ 4 for honeycomb gives over 100 dB from depth alone.
  "1rfaywk": "Löcher, die weiter als λ/2 auseinanderliegen, verstärken die Durchlässigkeit der anderen nicht. Hier ist n die Zahl der Löcher in einem Feld von λ/2 × λ/2 des Gitters, oder alle, wenn Sie den ungünstigsten Fall wählen. Bei tiefen Frequenzen deckt das Feld das ganze Gitter ab. Die Schirmwirkung wird nie schlechter angesetzt als die der offenen Öffnung.", // Holes further apart than λ/2 do not add to the leakage of each other. Here n is the number of holes in a λ/2 × λ/2 patch of the grille, or all of them if you choose the worst case. At low frequencies the patch covers the whole grille. The shielding is never taken as worse than that of the bare opening.
  "sste27": "Offene Fläche und Luftstrom", // Open area and airflow
  "12ccvfk": "v ist der Luftstrom geteilt durch die Fläche des Gitters. Der Widerstandsbeiwert ist der von Idelchik für ein dünnes Lochblech; ein dickeres Blech verliert etwas weniger. Halbiert man die offene Fläche, vervierfacht sich der Druckverlust ungefähr; deshalb sucht man das offenste Lochbild, das das Ziel noch erreicht.", // v is the airflow divided by the area of the grille. The loss coefficient is Idelchik's for a thin perforated plate; a thicker sheet loses somewhat less. Halving the open area roughly quadruples the pressure drop, which is why the most open pattern that still meets the target is the one to look for.
  "18wuiw8": "Die Suche", // The search
  "rnemjn": "Die Suche probiert in jeder Form genormte Lochgrößen von 0,5 bis 10 mm und Teilungen in Schritten von 0,1 mm, von der Lochgröße plus kleinstem Steg bis zur dreifachen Lochgröße. Für jede Form und Größe behält sie die engste Teilung, die das Ziel erreicht, und listet die fünf mit der größten offenen Fläche. Löcher kleiner als die Blechdicke lassen sich schwer stanzen; ändern Sie das Vielfache, wenn Ihr Lieferant mehr kann.", // The search tries standard hole sizes from 0.5 to 10 mm in each shape, and pitches in 0.1 mm steps from the hole size plus the smallest web up to three hole sizes. For each shape and size it keeps the tightest pitch that meets the target, and lists the five with the most open area. Holes smaller than the sheet thickness are hard to punch; change the multiple if your supplier can do better.
  "re1gzx": "Das Gehäuse um das Gitter", // The case around the grille
  "v5n5v1": "Ein Metallgehäuse ist ein Hohlraumresonator. Bei seinen Resonanzen baut sich das Feld innen auf, und die Schirmwirkung jeder Öffnung kann negativ werden: das Feld innen ist größer als außen.", // A metal case is a cavity. At its resonances the field inside builds up, and the shielding of any aperture can become negative: the field inside is larger than outside.
  "d6qmyx": "mit den Abmessungen in Metern und höchstens einem von k, m, n gleich null. Für einen Würfel der Kantenlänge l ist die tiefste 212/l MHz.", // with the dimensions in metres and at most one of k, m, n zero. For a cube of side l the lowest is 212/l MHz.
  "tomiq": "Mit einem Schlitz in der Seite wird das Gehäuse als Robinsons Leitungsmodell beschrieben: der Schlitz als kurze koplanare Streifenleitung, das Gehäuse als hinten kurzgeschlossener Hohlleiter. Das ergibt die Schirmwirkung an einem Punkt innen über der Frequenz und gibt Abb. 14.3(c) des Buchs wieder. Es deckt einen Schlitz ab (ein Anzeigefenster, eine Fuge zwischen Blechen) und eine Hohlleitermode, daher wird es bis zum 2,5-Fachen der tiefsten Resonanz gezeichnet; ein Gitter wird im Gehäuse nicht modelliert, nehmen Sie die Resonanzen also als Warnung, dass der Gitterwert in ihrer Nähe zu optimistisch sein kann.", // With a slot in the face, the case is modelled as Robinson's transmission line: the slot as a short coplanar strip line, the box as a waveguide shorted at the back. This gives the shielding at a point inside against frequency, and reproduces the book's Fig. 14.3(c). It covers one slot (a display window, a seam between panels) and one waveguide mode, so it is drawn up to 2.5 times the lowest resonance; a grille is not modelled inside the box, so use the resonances as a warning that the grille figure can be optimistic near them.
  "1z119ji": "Bei gleicher offener Fläche schirmen kleinere Löcher besser: halbiert man die Lochgröße, gewinnt ein Loch 6 dB, aber viermal so viele Löcher im Feld kosten 6 dB, der Gewinn kommt also aus der Tiefe. Machen Sie das Blech mindestens so dick, wie die Löcher breit sind.", // For the same open area, smaller holes shield better: halving the hole size gains 6 dB for one hole but costs 6 dB for four times as many holes in the patch, so the gain comes from depth. Make the sheet at least as thick as the holes are wide.
  "iz9rtb": "Wenn ein Lochblech das Ziel nicht erreicht, schafft es ein Wabenpaneel: es tauscht Tiefe gegen Schirmwirkung.", // When a perforated sheet cannot reach the target, a honeycomb panel can: it trades depth for shielding.
  "f148q7": "Verbinden Sie das Gitter ringsum mit dem Gehäuse. Ein nur an wenigen Punkten gehaltenes Gitter lässt durch die Fugen um es herum durch, die Schlitze im Schraubenabstand sind.", // Bond the grille to the case all round. A grille held at a few points leaks through the seams around it, which are slots of the screw spacing.
  "fswekp": "Drahtgewebe wirkt wie Lochblech nur, wenn die Drähte an jeder Kreuzung Kontakt haben.", // Wire mesh works like perforated sheet only if the wires make contact at every crossing.
  "1boyjgz": "Halten Sie Kabel von der Lüftung fern und filtern oder verbinden Sie sie an der Einführung: ein Schirm hält keinen Gleichtaktstrom auf einem Kabel auf, das durch ihn hindurchgeht.", // Keep cables away from the vent, and filter or bond them where they enter: a shield does not stop common-mode current on a cable that passes through it.
  "1yxsdx0": "Dies sind Schätzungen für eine ebene Welle bei senkrechtem Einfall auf eine ebene Platte. Reale Gitter in der Nähe von Kabeln, Schlitzen und Fugen können schlechter sein; eine Messung entscheidet.", // These are estimates for a plane wave at normal incidence on a flat panel. Real grilles near cables, slots and seams can do worse; a measurement settles it.
  "vspsg0": "Buch: 14.2.3.2 (Gewebe und Waben, Abb. 14.14), 14.1.3.1 (Gehäuse mit Schlitz, Abb. 14.3), Gl. 14.3–14.4 (Gehäuseresonanz). Gehäusemodell: M. P. Robinson et al., IEEE Trans. EMC 40(3), 1998. Druckverlust: I. E. Idelchik, Handbook of Hydraulic Resistance, Diagramm 8-1.", // Book: 14.2.3.2 (mesh and honeycomb, Fig. 14.14), 14.1.3.1 (box with a slot, Fig. 14.3), eqs. 14.3–14.4 (enclosure resonance). Box model: M. P. Robinson et al., IEEE Trans. EMC 40(3), 1998. Pressure drop: I. E. Idelchik, Handbook of Hydraulic Resistance, diagram 8-1.
  "1alk8s6": "Schirmwirkung [dB]", // Shielding [dB]
  "1qhum6r": "Ein Loch", // One hole
  "arzhnx": "Tiefste Gehäuseresonanz", // Lowest case resonance
  "1l82lv9": "Ziel # dB", // Target # dB
  "1stz3z9": "Offene Fläche [%]", // Open area [%]
  "i5ravm": "Schirmwirkung bei # [dB]", // Shielding at # [dB]
  "p7c792": "Offene Fläche", // Open area
  "fy3zor": "Rund, versetzt", // Round, staggered
  "jknq1q": "Rund, in Reihe", // Round, in line
  "16olggt": "Quadratisch, in Reihe", // Square, in line
  "b9195y": "Sechseckig", // Hexagonal
  "gqolzd": "Ihr Gitter", // Your grille
  "1fn0bdg": "Übernehmen", // Use
  "1arurnb": "Offenste Lochbilder, die das Ziel erreichen", // Most open patterns that meet the target
  "1vuws7d": "Lochbild", // Pattern
  "d0y2y3": "Loch", // Hole
  "xe6ekx": "Teilung", // Pitch
  "1ucdvcr": "Druckverlust", // Pressure drop
  "2nvmex": "Klicken Sie auf die Schaltfläche einer Zeile oder auf einen Punkt im Diagramm, um dieses Lochbild zu laden. Rv und Rg sind runde Löcher versetzt oder in Reihe, Qg quadratische Löcher in Reihe (Bezeichnungen nach DIN 24041: Loch-Teilung in mm).", // Click a row’s button, or a point on the chart, to load that pattern. Rv and Rg are round holes staggered or in line, Qg square holes in line (DIN 24041 names: hole-pitch in mm).
  "13770do": "# × #, # Löcher", // # × #, # holes
  "1nqy4yi": "λ/2 ist größer als das Gitter: jedes Loch zählt", // λ/2 is larger than the grille: every hole counts
  "1qbkx34": "Steg #", // web #
  "1opx71s": "Das Gitter maßstäblich, eine Nahansicht und ein Schnitt durch das Blech", // The grille to scale, a close-up and a cross-section through the sheet
  "47tynt": "Vorderseite: das Gitter (gestrichelt) und der Schlitz; Punkt: der Messpunkt innen", // Front: the grille (dashed) and the slot; dot: the point inside
  "1svvjl4": "Vorderseite: das Gitter (gestrichelt)", // Front: the grille (dashed)
  "11r5qoi": "Elektrisches Feld, von oben gesehen", // Electric field, seen from above
  "lvhqcb": "Elektrisches Feld, von vorn gesehen", // Electric field, seen from the front
  "1vozlc7": "Elektrisches Feld, von der Seite gesehen", // Electric field, seen from the side
  "w5vfgn": "Tiefste Resonanz #, Mode (#, #, #)", // Lowest resonance #, mode (#, #, #)
  "1avq5ez": "Das Gehäuse mit seiner Lüftung und das elektrische Feld seiner tiefsten Resonanz", // The case with its vent, and the electric field of its lowest resonance
  "12o48zr": "Gehäuseresonanzen (Gl. 14.3)", // Case resonances (eq. 14.3)
  "pksa7r": "Mode (k, m, n)", // Mode (k, m, n)
  "6havir": "unter Ihrer höchsten Frequenz", // below your highest frequency
  "12s6xdm": "k, m und n zählen die Halbwellen über Breite, Höhe und Tiefe.", // k, m and n count half-waves across the width, the height and the depth.
  "f28ahi": "offene Fläche", // open area
  "462yi9": "Schirmwirkung des Gitters", // Grille shielding
  "6hmg7w": "bei #; Reserve zum Ziel # dB", // at #; margin to the target # dB
  "l4kov8": "# Löcher, davon # in einem Feld von λ/#", // # holes, # of them in a λ/# patch
  "1nz9bs6": "größte Abmessung #; die Zahl der Löcher kostet # dB", // longest dimension #; the number of holes costs # dB
  "15pa5mf": "Tiefe (Hohlleiter unterhalb der Grenzfrequenz)", // Depth (waveguide below cut-off)
  "1ly3tgz": "t/d = #: ein dünnes Blech bringt wenig; Grenzfrequenz #", // t/d = #: a thin sheet adds little; cut-off #
  "1fmacd": "Anströmgeschwindigkeit #; # % des maximalen Lüfterdrucks", // face velocity #; # % of the fan’s maximum pressure
  "19eukf3": "Offenstes Lochbild, das das Ziel erreicht", // Most open pattern that meets the target
  "4z0lsd": "Mode (#, #, #); # der ersten # unter der höchsten Frequenz", // mode (#, #, #); # of the first # below the highest frequency
  "1v6rkzs": "λ/# bei #", // λ/# at #
  "vqelau": "t/d = #; Grenzfrequenz #", // t/d = #; cut-off #
  "oei0d4": "Im Gehäuse, durch den Schlitz", // Inside the case, through the slot
  "164cdf2": "bei #, # tief; am tiefsten # dB bei #", // at #, # deep; lowest # dB at #
  "1nxio3v": "keines gefunden", // none found
  "v5ae0q": "stärkstes gefundenes", // strongest found
  "1buixrc": "Kein Lochbild in diesem Blech erreicht das Ziel bei dieser Frequenz. Nehmen Sie ein dickeres Blech, kleinere Löcher mit größerer Teilung oder ein Wabenpaneel.", // No pattern in this sheet meets the target at this frequency. Use a thicker sheet, smaller holes on a wider pitch, or a honeycomb panel.
  "nsqqah": "Die Teilung muss größer sein als das Loch.", // The pitch must be larger than the hole.
  "yql6dl": "Löcher zu klein für diesen Maßstab", // Holes too small to draw at this scale
  "16nqwj2": "das Modell gilt bis #; am tiefsten # dB bei #", // the model holds up to #; lowest # dB at #
  "iaeaa2": "Messkette", // Measurement chain
  "12vj743": "Messung", // Measurement
  "1yaeo4r": "Von der Empfängeranzeige zur Feldstärke mit Antennenfaktor, Kabeldämpfung und Vorverstärker; der Abstand zum Grenzwert und ob das Grundrauschen des Systems niedrig genug ist, um ihn zu messen.", // From the receiver reading to the field strength with the antenna factor, cable loss and preamplifier; the margin to the limit, and whether the system noise floor is low enough to measure it.
  "bs39kh": "Eine Feldstärke ist die Empfängeranzeige plus Antennenfaktor und Kabeldämpfung, minus eine Vorverstärkung. Dieselbe Kette bestimmt das kleinste messbare Feld: Prüfen Sie, dass es deutlich unter dem Grenzwert liegt, bevor Sie einem Bestanden trauen.", // A field-strength result is the receiver reading plus the antenna factor and cable loss, minus any preamplifier gain. The same chain sets the lowest field you can measure: check it is well below the limit before you trust a pass.
  "13cynp0": "Empfängeranzeige", // Receiver reading
  "1dyfxmb": "Antennenfaktor", // Antenna factor
  "2h4cja": "Kette", // Chain
  "1yvpmsl": "Kabeldämpfung", // Cable loss
  "11px94q": "Vorverstärkung (0 = keine)", // Preamplifier gain (0 = none)
  "1n7prr5": "Rauschzahl des Vorverstärkers", // Preamplifier noise figure
  "meo6gw": "Rauschzahl des Empfängers oder Analysators", // Receiver or analyser noise figure
  "1hqwxpm": "Auflösebandbreite", // Resolution bandwidth
  "1lqf34h": "1 MHz (über 1 GHz)", // 1 MHz (above 1 GHz)
  "zpyuze": "Buch Abb. 6.7: Analysator allein bei 1 GHz, 10 m, Klasse B", // Book Fig. 6.7: analyser alone at 1 GHz, 10 m, Class B
  "q3uei5": "Ebenso, mit 25 dB Vorverstärker (NF 5 dB)", // Same, with a 25 dB preamplifier (NF 5 dB)
  "azyvfe": "BiLog bei 100 MHz, 3 m, Messempfänger", // BiLog at 100 MHz, 3 m, test receiver
  "14tdwoq": "Horn bei 3 GHz, 3 m, Vorverstärker, 1 MHz Bandbreite", // Horn at 3 GHz, 3 m, preamplifier, 1 MHz bandwidth
  "ipqqgn": "Von der Anzeige zur Feldstärke", // From reading to field strength
  "iewdv5": "Der Antennenfaktor setzt das Feld an der Antenne in die Spannung an ihren Klemmen um (Anh. D.2.1); jede kalibrierte Antenne hat eine Tabelle davon über der Frequenz. Mit dem Gewinn hängt er zusammen über G = 20 log f<sub>MHz</sub> − 29,79 − AF (dBi, 50 Ω).", // The antenna factor converts the field at the antenna into the voltage at its terminals (App. D.2.1); each calibrated antenna comes with a table of it against frequency. It is related to the gain by G = 20 log f<sub>MHz</sub> − 29.79 − AF (dBi, 50 Ω).
  "aj00rg": "Grundrauschen des Systems", // System noise floor
  "17n5yi8": "Die Rauschzahl der Kette folgt Friis: die Dämpfung L<sub>c</sub> des Kabels addiert sich zur Rauschzahl von allem dahinter, und ein Vorverstärker mit genug Verstärkung verdeckt das Rauschen des Empfängers hinter seiner eigenen, niedrigeren Rauschzahl. Auf die Antenne bezogen ist das Grundrauschen als Feldstärke N + AF. Ein Analysator allein (etwa +13 dBµV in 120 kHz) mit 25 dB/m und 3 dB Kabel liegt bei 1 GHz bei 41 dBµV/m, 4 dB über dem Grenzwert Klasse B in 10 m (Abb. 6.7).", // The noise figure of the chain follows Friis: the cable's loss L<sub>c</sub> adds to the noise figure of everything after it, and a preamplifier with enough gain hides the noise of the receiver behind its own, lower noise figure. Referred to the antenna, the noise floor in field strength is N + AF. An analyser alone (about +13 dBµV in 120 kHz) with 25 dB/m and 3 dB of cable sits at 41 dBµV/m at 1 GHz, 4 dB above the Class B limit at 10 m (Fig. 6.7).
  "1pelr4s": "CISPR 16-1-1 verlangt, dass das Rauschen eine konforme Messung um weniger als 1 dB verfälscht; das Grundrauschen sollte daher mindestens 6 dB unter dem gemessenen Pegel liegen und damit unter dem Grenzwert.", // CISPR 16-1-1 asks that the noise affect a compliant measurement by less than 1 dB, so the noise floor should be at least 6 dB below the level you measure, and therefore below the limit.
  "oap2ry": "Praktische Hinweise", // Practical hints
  "1fv5b2v": "Um das in 10 m nötige Grundrauschen zu erreichen: in 3 m messen (der Grenzwert steigt um etwa 10 dB), einen Vorverstärker hinzufügen (er gewinnt seine Verstärkung abzüglich seiner Rauschzahl) oder einen Messempfänger nehmen.", // To reach the floor needed at 10 m: measure at 3 m (the limit rises by about 10 dB), add a preamplifier (it gains its gain less its noise figure), or use a test receiver.
  "ubqg0t": "Setzen Sie den Vorverstärker an das Antennenende eines langen Kabels: die Kabeldämpfung davor addiert sich direkt zur Rauschzahl.", // Put the preamplifier at the antenna end of a long cable: the cable loss in front of it adds directly to the noise figure.
  "fudogu": "Ein Vorverstärker kann bei starken breitbandigen Signalen übersteuern; prüfen Sie seinen Kompressionspunkt oder nehmen Sie eine Vorselektion.", // A preamplifier can overload on strong broadband signals; check its compression point, or use a preselector.
  "1nh77g1": "Nehmen Sie Antennenfaktor und Kabeldämpfung bei jeder Frequenz aus ihren Kalibriertabellen; beide ändern sich mit der Frequenz.", // Use the antenna factor and cable loss at each frequency, from their calibration tables; both change with frequency.
  "1e8jycy": "Die Rauschzahlen gelten für ein 50-Ω-System bei Raumtemperatur. Der Detektor (Quasispitze, Mittelwert) und seine Bewertung ändern das Grundrauschen für Dauerrauschen wenig, wohl aber für impulsartige Signale.", // The noise figures are those of a 50 Ω system at room temperature. The detector (quasi-peak, average) and its weighting do not change the noise floor much for continuous noise, but they matter for impulsive signals.
  "9zdkng": "Buch: 6.1.3 (Empfindlichkeit und Grundrauschen), 6.2 (Antennen, Abb. 6.5–6.7), Anh. D.2.1–D.2.2 (Antennenfaktor und Gewinn). Grenzwerte wie im Modul Emissionsgrenzwerte.", // Book: 6.1.3 (sensitivity and noise floor), 6.2 (antennas, Figs. 6.5–6.7), App. D.2.1–D.2.2 (antenna factor and gain). Limits as in the emission-limits module.
  "dvnnxg": "Feld an der Antenne", // Field at the antenna
  "1su5x8d": "Antennenausgang", // Antenna output
  "5u06tz": "Nach dem Kabel", // After the cable
  "z5i05l": "Pegeldiagramm der Messkette: Signal, Grundrauschen und Grenzwert an jeder Stufe", // Level diagram of the measurement chain: signal, noise floor and limit at each stage
  "1h76xr1": "Balken: Ihr Signal; grüne Linie: das Grundrauschen der Kette, auf jeden Punkt bezogen; gestrichelt: der Grenzwert.", // Bars: your signal; green line: the noise floor of the chain referred to each point; dashed: the limit.
  "19txgvp": "CISPR # B in #", // CISPR # B at #
  "hm24jr": "Feldstärke [dBµV/m]", // Field strength [dBµV/m]
  "1qgj90c": "Grundrauschen des Systems (dieser AF und diese Dämpfung)", // System noise floor (this AF and loss)
  "y6e9c6": "Kleinster auf # dB genau messbarer Pegel", // Lowest level measurable within # dB
  "7bxji8": "Abstand zum Grenzwert", // Margin to the limit
  "8x9vp6": "Grenzwert # dBµV/m in # (QP)", // limit # dBµV/m at # (QP)
  "y3a41f": "# dB unter dem Grenzwert; mindestens # dB nötig (CISPR ###)", // # dB below the limit; at least # dB needed (CISPR ###)
  "16hy35i": "Rauschzahl der Kette", // Noise figure of the chain
  "zvte1w": "der Empfänger allein: # dBµV in #", // the receiver alone: # dBµV in #
  "uh8x84": "Anzeige am Grenzwert", // Reading at the limit
  "7oge94": "was der Empfänger für ein Feld genau am Grenzwert anzeigt", // what the receiver shows for a field exactly at the limit
  "1po4vjn": "Antennengewinn", // Antenna gain
  "qs1vjn": "aus dem Antennenfaktor (Anh. D.#)", // from the antenna factor (App. D.#)
  "r6twen": "# dBi", // # dBi
  "1hq63ug": "Grenzwert # dBµV/m in # (AV)", // limit # dBµV/m at # (AV)
  "y9wr2e": "Nach dem Vorverstärker", // After the preamplifier
  "11b9wdn": "CISPR # in #", // CISPR # at #
  "1ndi6xj": "FCC B in #", // FCC B at #
  "ry58gg": "FCC A in #", // FCC A at #
  "mmts9p": "Kopplung und Übersprechen", // Coupling and crosstalk
  "8cdhnd": "Übersprechen", // Crosstalk
  "spdrqf": "Kapazitive und induktive Kopplung zwischen zwei Leitern über einer Massefläche, Nah- und Fernübersprechen einer schnellen Flanke und die Störspannung über einer gemeinsamen Masseverbindung.", // Capacitive and inductive coupling between two conductors over a ground plane, near-end and far-end crosstalk from a fast edge, and the noise across a shared ground connection.
  "1p9znf6": "Eine schnelle Flanke auf einem Leiter induziert eine Spannung in seinem Nachbarn, über das elektrische Feld (C·dV/dt) und das magnetische Feld (M·dI/dt). Sehen Sie, welches überwiegt, wie sie sich am nahen Ende addieren und am fernen aufheben, und was Abstand bringt.", // A fast edge on one wire induces a voltage on its neighbour, through the electric field (C·dV/dt) and the magnetic field (M·dI/dt). See which one dominates, how they add at the near end and cancel at the far end, and what spacing buys you.
  "111aap2": "Kopplung", // Coupling
  "1kwdhvu": "Leiterdurchmesser (oder Leiterbahnbreite)", // Conductor diameter (or track width)
  "a21os1": "Geometrie", // Geometry
  "1k1s3h5": "Abstand, Mitte zu Mitte", // Spacing, centre to centre
  "oc3d64": "Höhe über der Massefläche", // Height over the ground plane
  "1vidx7n": "Parallel geführte Länge", // Length run side by side
  "jaenzh": "Relative Permittivität der Isolierung", // Relative permittivity of the insulation
  "x3cx60": "Spannungssprung der Quelle", // Source voltage step
  "e9ajfv": "Quellkreis", // Source circuit
  "118j6qe": "Anstiegszeit der Flanke", // Rise time of the edge
  "b4c0oo": "Quellimpedanz", // Source impedance
  "hsujcl": "Lastimpedanz", // Load impedance
  "2w108c": "Gestörter Kreis: Impedanz am nahen Ende", // Victim: impedance at the near end
  "p52xu6": "Gestörter Kreis", // Victim circuit
  "1b0wqb1": "Gestörter Kreis: Impedanz am fernen Ende", // Victim: impedance at the far end
  "1179m11": "Gemeinsame Masseleitung: Länge (0 = getrennte Massen)", // Shared ground track: length (0 = separate grounds)
  "9yfizg": "Gemeinsame Impedanz", // Common impedance
  "w2ik0q": "Gemeinsame Masseleitung: Breite", // Shared ground track: width
  "1gd0y1g": "Buch: zwei isolierte Drähte 0,1 in auseinander (etwa 50 pF/m)", // Book: two insulated wires 0.1 in apart (about 50 pF/m)
  "grcbwg": "Leiterbahnen: 0,2 mm breit, 0,4 mm Abstand, 0,2 mm über der Fläche", // PCB tracks: 0.2 mm wide, 0.4 mm apart, 0.2 mm over the plane
  "1t6ah7a": "Flachbandkabel: Signal neben einer 5-V-Taktleitung", // Ribbon cable: signal next to a 5 V clock line
  "1jryxni": "Niederohmiger gestörter Kreis: induktive Kopplung überwiegt", // Low-impedance victim: inductive coupling dominates
  "xpfk6d": "Hochohmiger Sensoreingang neben einem Schaltknoten", // High-impedance sensor input next to a switching node
  "rj20pw": "Zwei Wege, auf denen ein Leiter seinen Nachbarn koppelt", // Two ways a conductor couples to its neighbour
  "1eft5dm": "Ein sich ändernder Strom in der Quelle erzeugt ein Magnetfeld; es induziert eine Spannung in Reihe mit dem gestörten Kreis (Gl. 10.2). Eine sich ändernde Spannung erzeugt ein elektrisches Feld; es speist einen Strom in die Impedanz des gestörten Kreises gegen Masse (Gl. 10.3). Eine gemeinsame Impedanz, etwa eine gemeinsame Masseleitung, fügt einen dritten Weg hinzu (Gl. 10.1).", // A changing current in the source sets up a magnetic field; it induces a voltage in series with the victim (eq. 10.2). A changing voltage sets up an electric field; it injects a current into the victim's impedance to ground (eq. 10.3). A common impedance, such as a shared ground track, adds a third path (eq. 10.1).
  "bhufqi": "Nahes und fernes Ende", // Near and far end
  "119ollk": "Über eine kurze Länge (viel kleiner als eine Wellenlänge) addieren sich beide Anteile durch Überlagerung. Der kapazitive Strom teilt sich mit gleichem Vorzeichen auf beide Enden auf; die magnetisch induzierte Spannung liegt in Reihe mit dem gestörten Kreis und erscheint daher an beiden Enden mit entgegengesetztem Vorzeichen:", // Over a short length (much less than a wavelength) the two parts add by superposition. The capacitive current divides between both ends with the same sign; the magnetically induced voltage is in series with the victim, so it appears with opposite signs at the two ends:
  "x4jhrs": "Kapazitive Kopplung wächst mit der Impedanz des gestörten Kreises, induktive nicht: hochohmige Kreise fangen elektrische Felder auf, niederohmige magnetische. Ändern Sie die Impedanz des gestörten Kreises und beobachten Sie die Störung, dann wissen Sie, welche Sie haben.", // Capacitive coupling grows with the victim's impedance, inductive coupling does not: high-impedance circuits pick up electric fields, low-impedance circuits magnetic ones. Varying the victim's impedance while watching the noise tells you which one you have.
  "1yq09kb": "Kopplung je Länge", // Coupling per length
  "1vdpl95": "Die Kapazität ist die zweier Drähte im freien Raum, skaliert mit der Permittivität der Isolierung; die Gegeninduktivität ist die zweier Leiter über einer Massefläche, die den Rückstrom führt (Anh. D.5). Das Diagramm gibt Abb. 10.4 wieder: beide fallen steil mit wachsendem Abstand, die Induktivität schneller, wenn die Leiter nahe an der Fläche liegen.", // The capacitance is that of two wires in free space, scaled by the permittivity of the insulation; the mutual inductance is that of two conductors over a ground plane that carries the return current (App. D.5). The chart reproduces Fig. 10.4: both fall steeply as the spacing grows, the inductance faster when the conductors are close to the plane.
  "19y3q4r": "Abstand wirkt am besten, wenn er groß gegenüber der Höhe über der Fläche ist: D von h auf 2h zu verdoppeln senkt M um mehr als die Hälfte.", // Spacing works best when it is large compared with the height over the plane: doubling D from h to 2h cuts M by more than half.
  "mfmska": "Führen Sie jeden Rückleiter nahe an seinem Signal: eine Massefläche unter dem Kabel oder den Leiterbahnen senkt M für alle zugleich.", // Bring every return close to its signal: a ground plane under the cable or tracks lowers M for all of them at once.
  "1m9ljvv": "Verlangsamen Sie die Flanken, wo Sie können. Beide Kopplungsarten skalieren mit dV/dt oder dI/dt.", // Slow the edges where you can. Both kinds of coupling scale with dV/dt or dI/dt.
  "mon3or": "Ein niederohmiger gestörter Kreis (abgeschlossen, gepuffert) ist vor kapazitiver Kopplung sicher; ein hochohmiger (Sensoreingänge, Reset- und Enable-Leitungen) braucht eine Schirmung oder ein Filter am Eingang.", // A low-impedance victim (terminated, buffered) is safe from capacitive coupling; a high-impedance one (sensor inputs, reset and enable lines) needs screening or a filter at the input.
  "yjm6pz": "Halten Sie die Masserückleitungen von störenden und empfindlichen Kreisen getrennt und verbinden Sie sie an einem Punkt: eine gemeinsame Leiterbahn von wenigen cm hat einige zehn nH.", // Keep separate ground returns for noisy and quiet circuits, joined at one point: a shared track of a few cm has tens of nH.
  "rniomm": "Dies ist das Niederfrequenzmodell des Buchs: gültig, solange die gekoppelte Länge deutlich unter einem Zehntel der Wellenlänge im Kabel liegt (das schattierte Band im Frequenzdiagramm). Darüber geraten die Leitungen in Resonanz und die Kopplung erreicht ein Maximum mit Spitzen und Nullstellen (Abb. 10.6); dort hilft ein Leitungssimulator. Das Zeitdiagramm setzt eine lineare Flanke voraus: die gekoppelte Spannung ist ein Impuls für die Dauer der Flanke.", // This is the book's low-frequency model: valid while the coupled length is well below a tenth of a wavelength in the cable (the shaded band in the frequency chart). Above that the lines resonate and the coupling reaches a maximum with peaks and nulls (Fig. 10.6); use a transmission-line solver there. The time chart assumes a linear edge: the coupled voltage is a pulse for the duration of the edge.
  "37h33i": "Buch: 10.1.1 (leitungsgebundene, magnetische und elektrische Kopplung, Gl. 10.1–10.3), 10.1.1.5 (Abstand, Abb. 10.4), 10.1.2.1 (verteilte Kopplung, Gl. 10.4–10.8), Anh. D.5.1–D.5.2 (Kapazität und Induktivität).", // Book: 10.1.1 (conducted, magnetic and electric coupling, eqs. 10.1–10.3), 10.1.1.5 (spacing, Fig. 10.4), 10.1.2.1 (distributed coupling, eqs. 10.4–10.8), App. D.5.1–D.5.2 (capacitance and inductance).
  "11a2jeb": "Querschnitt der Quell- und Störleiter über der Massefläche", // Cross-section of the source and victim conductors over the ground plane
  "19bof44": "Massefläche (Rückweg)", // Ground plane (return path)
  "5mm7rp": "Gestört", // Victim
  "x111g2": "Der Querschnitt der beiden Leiter (bei extremen Verhältnissen nicht maßstäblich)", // The cross-section of the two conductors (not to scale when the ratios are extreme)
  "a1dhes": "Quellflanke (skaliert; # auf der Leitung)", // Source edge (scaled; # on the line)
  "1yj16i5": "Nahübersprechen", // Near-end crosstalk
  "11j9xac": "Fernübersprechen", // Far-end crosstalk
  "5yhb4o": "Übersprechen bezogen auf die Quellleitung [dB]", // Crosstalk relative to the source line [dB]
  "1hl912a": "Nahes Ende", // Near end
  "188ea3b": "Fernes Ende", // Far end
  "1sioh65": "Kapazitiver Anteil", // Capacitive part
  "lhd57h": "Induktiver Anteil (nahes Ende)", // Inductive part (near end)
  "4pwyg1": "Abstand D [m]", // Spacing D [m]
  "3gmnyx": "Je cm: C [pF] · M [nH]", // Per cm: C [pF] · M [nH]
  "1xvsd9s": "Gegenkapazität [pF/cm]", // Mutual capacitance [pF/cm]
  "9dz0ek": "Gegeninduktivität [nH/cm]", // Mutual inductance [nH/cm]
  "uao2vo": "# % der Flanke, für #; kapazitiv # + induktiv #", // # % of the edge, for #; capacitive # + inductive #
  "1x7hue1": "# % der Flanke; der induktive Anteil zieht hier ab", // # % of the edge; the inductive part subtracts here
  "wfld64": "Koppelkapazität", // Coupling capacitance
  "1a2qabu": "# pF/m; I = C·dV/dt = #", // # pF/m; I = C·dV/dt = #
  "vk0a47": "Gegeninduktivität", // Mutual inductance
  "1rvwwet": "# nH/cm; V = M·dI/dt = #", // # nH/cm; V = M·dI/dt = #
  "ed00xo": "Überwiegende Kopplung", // Dominant coupling
  "1jc36wd": "Impedanz des gestörten Kreises senken, ihn schirmen oder den Abstand vergrößern", // lower the victim impedance, screen it, or increase the spacing
  "1g93juw": "kapazitiv", // capacitive
  "ox029d": "Gemeinsame Masseverbindung", // Shared ground connection
  "15qvjqr": "L = # nH, V = L·dI/dt mit # in #", // L = # nH, V = L·dI/dt with # in #
  "1h2kcqb": "Niederfrequenzmodell gilt bis", // Low-frequency model holds up to
  "ojf2u5": "die gekoppelte Länge ist dort λ/#; der Flankeninhalt reicht bis etwa #", // the coupled length is λ/# there; edge content reaches about #
  "y3lzlk": "Rückwege näher heranführen (eine Massefläche) oder den Abstand vergrößern", // bring the return paths closer (a ground plane), or increase the spacing
  "bmznl8": "induktiv", // inductive
  "nn1yn4": "Ferrite und Gleichtaktdrosseln", // Ferrites and common-mode chokes
  "1b6f5ld": "Ferrite", // Ferrites
  "18622z1": "Dämpfung eines Klappferrits oder einer Gleichtaktdrossel als Impedanzteiler zwischen Quell- und Lastimpedanz des Kabels, über der Frequenz.", // Attenuation of a clip-on ferrite or a common-mode choke as an impedance divider between the source and load impedances of the cable, against frequency.
  "xnoig8": "Ein Ferrit wirkt nur gegen etwas: er fügt einige hundert Ohm in Reihe ein, dämpft also gut in einem niederohmigen Kreis und kaum in einem hochohmigen.", // A ferrite only works against something: it adds a few hundred ohms in series, so it attenuates well in a low-impedance circuit and hardly at all in a high-impedance one.
  "bvqo3k": "Bauteil", // Component
  "1ygzi5f": "Ferrithülse oder -perle", // Ferrite sleeve or bead
  "19vbxzw": "Gleichtaktdrossel", // Common-mode choke
  "bfkwcj": "Ferrit: Impedanz im Maximum (Datenblatt, eine Windung)", // Ferrite: impedance at its peak (datasheet, one turn)
  "m0v68f": "Ferrit: Windungen durch den Kern", // Ferrite: turns through the core
  "8cyug0": "Drossel: Gleichtaktinduktivität", // Choke: common-mode inductance
  "tdwlqa": "Drossel: Güte Q bei ihrer Eigenresonanz", // Choke: Q at its self-resonance
  "9eqali": "Frequenz des Maximums (Eigenresonanz)", // Frequency of the peak (self-resonance)
  "181amv": "Quellimpedanz (Gleichtakt)", // Source impedance (common mode)
  "hj7a76": "Lastimpedanz (Gleichtakt)", // Load impedance (common mode)
  "1mia31c": "Buch Gl. 13.2: 100 Ω zwischen 10 Ω", // Book eq. 13.2: 100 Ω between 10 Ω
  "1o8e6b7": "Buch Gl. 13.3: 100 Ω an einem 150-Ω-Kabel", // Book eq. 13.3: 100 Ω on a 150 Ω cable
  "1fflrh1": "Klappferrit, zwei Windungen, an einem Kabel", // Clip-on ferrite, two turns, on a cable
  "1c8r151": "Ferrit neben einem Filterkondensator (niedrige Quellimpedanz)", // Ferrite next to a filter capacitor (low source impedance)
  "elpc5z": "Netz-Gleichtaktdrossel 2 × 4,7 mH", // Mains common-mode choke 2 × 4.7 mH
  "dr9ncn": "Ein Impedanzteiler", // An impedance divider
  "203l4a": "Für Gleichtaktstrom auf einem Kabel ist ein Ferrit eine Impedanz in Reihe zwischen der Quellimpedanz Z<sub>S</sub> und der Lastimpedanz Z<sub>L</sub>. Er bewirkt das Verhältnis des Stroms mit und ohne ihn:", // For common-mode current on a cable, a ferrite is an impedance in series between the source impedance Z<sub>S</sub> and the load impedance Z<sub>L</sub>. What it does is the ratio of the current with and without it:
  "108oyc2": "100 Ω zwischen zwei Impedanzen von 10 Ω ergeben 15,6 dB, zwischen zwei von 150 Ω nur 2,5 dB. Für ein Kabel, dessen fernes Ende Sie nicht kennen, sind 150 Ω der übliche Mittelwert seiner Gleichtaktimpedanz; eine Viertelwellenlänge vor einem offenen Ende kann sie auf wenige Ohm fallen, und dort wirkt der Ferrit viel besser.", // 100 Ω between two 10 Ω impedances gives 15.6 dB; between two 150 Ω impedances only 2.5 dB. For a cable whose far end you do not know, 150 Ω is the usual average for its common-mode impedance; a quarter wavelength from an open end it can drop to a few ohms, and the ferrite works much better there.
  "dskc2b": "Das Bauteil", // The component
  "1xcvc8h": "Beide werden als paralleles R, L und C modelliert. Eine Ferrithülse ist verlustreich (Q = 0,5): ihre Impedanz steigt mit der Frequenz, ist in ihrem breiten Maximum ohmsch und fällt darüber langsam. N Windungen vervielfachen ihre Impedanz mit N² und verschieben das Maximum etwa um N nach unten, weil die Wicklungskapazität bleibt. Eine Gleichtaktdrossel hat eine viel größere Induktivität, eine schärfere Eigenresonanz und ist darüber ein Kondensator: sie wirkt bei tiefen Frequenzen und hört über ihrer Resonanz auf zu wirken.", // Both are modelled as a parallel R, L and C. A ferrite sleeve is lossy (Q = 0.5): its impedance rises with frequency, is resistive at its broad peak, and falls slowly above it. N turns multiply its impedance by N² and move the peak down by about N, because the winding capacitance stays. A common-mode choke has a much larger inductance, a sharper self-resonance and above it is a capacitor: it works at low frequency and stops working above its resonance.
  "19kfyhy": "Setzen Sie den Ferrit dorthin, wo die Impedanz niedrig ist: direkt neben einen Filterkondensator gegen Masse oder neben die Verbindung des Schirms mit dem Gehäuse.", // Put the ferrite where the impedance is low: right next to a filter capacitor to ground, or next to the screen's bond to the case.
  "1lowmz7": "Erwarten Sie von einem Klappferrit an einem offenen Kabel 6–10 dB, bis zu 20 dB bei den Frequenzen, bei denen das Kabel niederohmig ist.", // Expect 6–10 dB from a clip-on ferrite on an open cable, up to 20 dB at the frequencies where the cable is a low impedance.
  "9m7ouv": "Wählen Sie das Material nach dem Frequenzband: das Impedanzmaximum sollte auf Ihrer Problemfrequenz liegen.", // Choose the material by the frequency band: the impedance peak should sit on your problem frequency.
  "ye0k4p": "Große Gleichströme oder niederfrequente Ströme sättigen den Kern; eine Gleichtaktdrossel vermeidet das für den Nutzstrom, weil sich der Fluss von Hin- und Rückleiter aufhebt.", // Large DC or low-frequency currents saturate the core; a common-mode choke avoids this for the wanted current, because its go and return flux cancel.
  "1x4sv7b": "Über ihrer Eigenresonanz ist eine Drossel ein Kondensator: fügen Sie für den UKW-Bereich einen Ferrit oder eine zweite, kleinere Drossel hinzu.", // Above its self-resonance a choke is a capacitor: add a ferrite or a second, smaller choke for the VHF range.
  "vw0t60": "Reale Ferritkurven folgen aus der komplexen Permeabilität des Materials; das parallele RLC ist eine Näherung, die das Maximum und die allgemeine Steigung trifft. Nehmen Sie die Datenblattkurve, wo es darauf ankommt. Quell- und Lastimpedanz sind hier ohmsch; die Gleichtaktimpedanz eines realen Kabels ändert sich mit Frequenz und Länge.", // Real ferrite curves are set by the material's complex permeability; the parallel RLC is an approximation that matches the peak and the general slope. Use the datasheet curve where it matters. The source and load impedances here are resistive; a real cable's common-mode impedance varies with frequency and length.
  "13jun26": "Buch: 13.1.3.2 (Ferrite, Abb. 13.20, Gl. 13.2–13.3, Abb. 13.21), 13.2.3 (Netzfilter, Gleichtaktdrossel).", // Book: 13.1.3.2 (ferrites, Fig. 13.20, eqs. 13.2–13.3, Fig. 13.21), 13.2.3 (mains filter, common-mode choke).
  "2tas5x": "Ersatzschaltung: die Gleichtaktquelle mit ihrer Impedanz, der Ferrit in Reihe und die Lastimpedanz", // Equivalent circuit: the common-mode source with its impedance, the ferrite in series, and the load impedance
  "18hcdvc": "Ferrit", // Ferrite
  "1pttncg": "Impedanz [Ω]", // Impedance [Ω]
  "1hsa9k9": "R (Verlust)", // R (loss)
  "1icffs4": "|X| (Blindwiderstand)", // |X| (reactance)
  "1y128h4": "Ihr Kreis: # und #", // Your circuit: # and #
  "1g4pjr1": "# auf beiden Seiten", // # both sides
  "1qy75ab": "# auf beiden Seiten (offenes Kabel)", // # both sides (open cable)
  "12n8srb": "Dämpfung", // Attenuation
  "6se3yq": "bei #, zwischen # und #", // at #, between # and #
  "1v12f4": "Impedanz des Bauteils", // Impedance of the component
  "gwwqzf": "R #, X # bei #", // R #, X # at #
  "4yvjju": "Maximale Impedanz", // Peak impedance
  "129yvqb": "bei #; # Windungen: × #", // at #; # turns: × #
  "coefgj": "In einem #-Kreis", // In a # circuit
  "1hwvkl7": "neben einem Filterkondensator oder einer Schirmverbindung", // next to a filter capacitor or a screen bond
  "wsofzs": "An einem offenen Kabel (#)", // On an open cable (#)
  "oqir1i": "die übliche mittlere Gleichtaktimpedanz", // the usual average common-mode impedance
  "1y80ae4": "bei #; darüber ein Kondensator von # pF", // at #; a capacitor of # pF above it
  "1gii5um": "bei #; darüber ein Kondensator von # fF", // at #; a capacitor of # fF above it
  "vhbyx5": "Netzanschluss: Ableitstrom und Flicker", // Mains port: leakage and flicker
  "11mijt8": "Netzanschluss", // Mains port
  "23fik": "Erdableitstrom der Y-Kondensatoren eines Netzfilters gegenüber den Sicherheitsgrenzwerten und der größte zulässige Y-Kondensator; die Spannungsänderung durch einen Einschaltstrom gegenüber den Flickergrenzwerten der EN 61000-3-3.", // Earth leakage current of the Y capacitors in a mains filter against the safety limits and the largest Y capacitor allowed; the voltage change of an inrush current against the flicker limits of EN 61000-3-3.
  "1qjiufp": "Zwei Grenzwerte am Netzeingang, die sich früh prüfen lassen: die Y-Kondensatoren, die ein Filter braucht, leiten Strom in den Schutzleiter ab, und ein großer Einschaltstrom senkt die Netzspannung so weit, dass der Flickertest scheitert.", // Two limits at the mains inlet that are easy to check early: the Y capacitors that a filter needs leak current into the protective earth, and a large inrush current dips the supply voltage enough to fail the flicker test.
  "13oz29t": "Netz", // Mains
  "11xa6g0": "Höchste Netzspannung", // Highest supply voltage
  "yyggip": "Erdableitstrom", // Earth leakage
  "tshywr": "Netzfrequenz", // Mains frequency
  "1t96u47": "Y-Kondensator, Außenleiter gegen Erde", // Y capacitor, line to earth
  "x69xxq": "Gemeinsam ableitende Kondensatoren", // Capacitors that leak together
  "2szhxr": "Einer (normal: der Neutralleiter liegt nahe Erde)", // One (normal: the neutral is near earth)
  "1loekme": "Beide parallel (Fehler: Neutralleiter offen)", // Both in parallel (fault: neutral open)
  "1914rlc": "Weiterer Ableitstrom (Überspannungsschutz, Streukapazität)", // Other leakage (suppressors, stray capacitance)
  "1bb23n5": "Schutzklasse II (EN 60335-1): 0,25 mA", // Class II (EN 60335-1): 0.25 mA
  "1er2hyb": "EN 61010-1, Normalzustand: 0,5 mA", // EN 61010-1, normal condition: 0.5 mA
  "qg7x9q": "Schutzklasse I, ortsveränderlich (EN 60335-1): 0,75 mA", // Class I portable (EN 60335-1): 0.75 mA
  "m8fpae": "Schutzklasse I, ortsfest: 3,5 mA", // Class I stationary: 3.5 mA
  "1595n5r": "Medizinisch, typisch: 0,1 mA", // Medical, typical: 0.1 mA
  "1oy2zwu": "Versorgung", // Supply
  "1g43yo1": "Einschaltstrom und Flicker", // Inrush and flicker
  "9zzcap": "Einphasig: 0,4 + j0,25 Ω", // Single phase: 0.4 + j0.25 Ω
  "1tfyjeu": "Dreiphasig: 0,24 + j0,15 Ω je Phase", // Three phase: 0.24 + j0.15 Ω per phase
  "p86hu": "Nennspannung (Außenleiter gegen Neutralleiter)", // Nominal voltage (line to neutral)
  "ap6tg1": "Einschaltstrom, erste Halbperiode (Effektivwert)", // Inrush current, first half-period (rms)
  "kla4o9": "Dauerstrom nach dem Einschalten (Effektivwert)", // Steady current after the inrush (rms)
  "1e6behl": "Abklingzeitkonstante des Einschaltstroms", // Decay time constant of the inrush
  "18y82r7": "Leistungsfaktor des Einschaltstroms", // Power factor of the inrush current
  "1l5hjxb": "Grenzwert für dmax", // Limit for dmax
  "124lf24": "Allgemein: dmax 4 %", // General: dmax 4 %
  "meivom": "Von Hand geschaltet oder seltener als zweimal am Tag: 6 %", // Switched manually or less than twice a day: 6 %
  "1sx4ewl": "Beaufsichtigt während des Betriebs: 7 %", // Attended while in use: 7 %
  "js1gf3": "Buch: Grenzwert 0,75 mA, 250 V, 50 Hz", // Book: 0.75 mA limit, 250 V, 50 Hz
  "b6tlf9": "Buch Gl. 8.1: 23 A Einschaltstrom an einer Phase", // Book eq. 8.1: 23 A inrush on a single phase
  "wfdjsi": "Schaltnetzteil mit NTC: 40 A Spitze, schnelles Abklingen", // Switch-mode supply with an NTC: 40 A peak, fast decay
  "4ilpfp": "Motoranlauf: 30 A, langsames Abklingen, cos φ 0,5", // Motor start: 30 A, slow decay, cos φ 0.5
  "1o68o6e": "Medizinisch: zwei Y-Kondensatoren von 1 nF, Neutralleiter offen", // Medical: two 1 nF Y capacitors, neutral open
  "1sri14b": "Erdableitstrom der Y-Kondensatoren", // Earth leakage of the Y capacitors
  "9t8cod": "Die Gleichtaktkondensatoren C<sub>Y</sub> eines Netzfilters verbinden die Netzleiter mit dem Schutzleiter, also fließt dort ständig ein Strom mit Netzfrequenz. Mit der höchsten Netzspannung und der Kondensatortoleranz von 20 %:", // The common-mode capacitors C<sub>Y</sub> of a mains filter connect the supply lines to the protective earth, so mains-frequency current flows in the earth conductor continuously. With the maximum supply voltage and the 20 % capacitor tolerance:
  "1fvd7f0": "Im Normalbetrieb sieht nur der Kondensator am Außenleiter die volle Spannung; bei offenem Neutralleiter leiten beide parallel ab. Jeder weitere Weg zur Erde, etwa Überspannungsschutz, kommt hinzu. Die Grenzwerte hängen von der Sicherheitsnorm, der Schutzklasse und der Verwendung des Geräts ab; die Liste enthält die Werte des Buchs, prüfen Sie also die für Sie gültige Ausgabe der Norm.", // In normal use only the capacitor on the line conductor sees the full voltage; with the neutral open, both leak in parallel. Any other path to earth, such as transient suppressors, adds to the total. The limits depend on the safety standard, the protection class and the use of the apparatus; the list holds the book's values, so check the edition of the standard that applies to you.
  "1qlux8a": "Spannungsänderung durch Einschaltstrom", // Voltage change from inrush
  "ftir4n": "EN 61000-3-3 misst die relative Änderung d(t) der Effektivspannung Halbperiode für Halbperiode an einer Referenzimpedanz (0,4 + j0,25 Ω einphasig, Abb. 8.3). Grenzwerte: bleibende Änderung d<sub>c</sub> ≤ 3,3 %, größte Änderung d<sub>max</sub> ≤ 4 % (in manchen Fällen 6 % oder 7 %) und d(t) über 3,3 % höchstens 500 ms lang.", // EN 61000-3-3 measures the relative change d(t) of the rms voltage, half-period by half-period, across a reference impedance (0.4 + j0.25 Ω for a single phase, Fig. 8.3). Limits: steady change d<sub>c</sub> ≤ 3.3 %, maximum change d<sub>max</sub> ≤ 4 % (6 % or 7 % in some cases), and d(t) above 3.3 % for no more than 500 ms.
  "1c2s2fd": "Der Einschaltstrom wird als exponentiell abklingend vom Wert der ersten Halbperiode bis zum Dauerstrom modelliert. Die grobe Prüfung des Buchs (Gl. 8.1) vernachlässigt den Blindanteil: liegt Ihr Einschaltstrom weit unter 23 A, brauchen Sie sich um d<sub>max</sub> nicht zu sorgen.", // The inrush is modelled as decaying exponentially from its first half-period value to the steady current. The book's rough check (eq. 8.1) ignores the reactance: if your inrush is nowhere near 23 A you need not worry about d<sub>max</sub>.
  "1ddpscp": "Der größte Teil der Gleichtaktdämpfung sollte von der Drossel kommen, nicht von C<sub>Y</sub>: der Ableitstromgrenzwert begrenzt C<sub>Y</sub> auf wenige nF, was nur 15–20 dB bringt.", // Most of the common-mode attenuation should come from the choke, not from C<sub>Y</sub>: the leakage limit caps C<sub>Y</sub> at a few nF, which gives only 15–20 dB.
  "xrm3nr": "Medizinische Geräte und Schutzklasse II haben die engsten Grenzwerte; dort ist eine zweite Drosselstufe oft günstiger als mehr C<sub>Y</sub>.", // Medical and Class II equipment have the tightest limits; there a second choke stage is often cheaper than more C<sub>Y</sub>.
  "1njsas9": "Ein NTC-Thermistor, ein von einem Relais überbrückter Widerstand oder ein aktiver Sanftanlauf hält den Einschaltstrom unter dem Flickergrenzwert.", // An NTC thermistor, a resistor shorted by a relay, or an active soft start keeps the inrush below the flicker limit.
  "1qkucdb": "dmax wird von der ersten Halbperiode bestimmt: schnelles Abklingen hilft nicht, nur eine niedrigere Spitze.", // dmax is set by the first half-period: a fast decay does not help it, only a lower peak does.
  "19wmkep": "Geprüft werden d<sub>c</sub>, d<sub>max</sub> und die Zeit über 3,3 %. Der Kurzzeit-Flickerwert P<sub>st</sub> wiederholter Änderungen braucht ein Flickermeter (IEC 61000-4-15) und wird hier nicht berechnet. Die Ableitstromgrenzwerte sind typische Werte; der Berührungsstrom wird mit dem Netzwerk der IEC 60990 gemessen, nicht als reiner Kondensatorstrom.", // This checks d<sub>c</sub>, d<sub>max</sub> and the time above 3.3 %. The short-term flicker P<sub>st</sub> of repeated changes needs a flickermeter (IEC 61000-4-15) and is not calculated here. Leakage limits are typical values; touch current is measured with the network of IEC 60990, not as a plain capacitor current.
  "w3soay": "Buch: 13.2.3.3 (Sicherheitsaspekte, Gl. 13.4, Tab. 13.1), 8.1.4 (Flicker, Abb. 8.3, Gl. 8.1). Normen: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.", // Book: 13.2.3.3 (safety considerations, eq. 13.4, Table 13.1), 8.1.4 (flicker, Fig. 8.3, eq. 8.1). Standards: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.
  "ser81o": "Ableitstrom bei #, #", // Leakage at #, #
  "1e1nhxp": "Grenzwert #", // limit #
  "vyf66h": "Y-Kondensator, je [F]", // Y capacitor, each [F]
  "52en3f": "Erdableitstrom [A]", // Earth leakage current [A]
  "3qm3x6": "Grenzwert dmax # %", // dmax limit # %
  "9g9fkn": "Relative Spannungsänderung d(t) [%]", // Relative voltage change d(t) [%]
  "rv76r8": "d(t), je Halbperiode", // d(t), per half-period
  "azp30": "Erdableitstrom", // Earth leakage current
  "72szub": "Grenzwert #; eingehalten", // limit #; meets it
  "9rhf44": "Größter zulässiger Y-Kondensator", // Largest Y capacitor allowed
  "1gnw3om": "nächster Normwert darunter: # nF", // nearest standard value below: # nF
  "1yc9udl": "Größte Spannungsänderung dmax", // Maximum voltage change dmax
  "r440uo": "Grenzwert # %; der größte Einschaltstrom, der ihn einhält, ist #", // limit # %; the largest inrush that meets it is #
  "14ttqd6": "Bleibende Änderung dc", // Steady change dc
  "11c5yly": "Grenzwert # %", // limit # %
  "143t7az": "Zeit über # %", // Time above # %
  "1s9d2ep": "Wirksame Netzimpedanz", // Effective supply impedance
  "6rtear": "R cos φ + X sin φ bei Leistungsfaktor #", // R cos φ + X sin φ at power factor #
  "1s8kjfc": "Grenzwert #; zu hoch", // limit #; too high
  "8ab0wg": "nächster Normwert darunter: # pF", // nearest standard value below: # pF
  "c130n9": "Koax: Innendurchmesser des Schirms", // Coax: inner diameter of the screen
  "1vkh3fh": "Kugel: Radius (grob ein Kühlkörper oder ein Knopf)", // Sphere: radius (a heat sink or a knob, roughly)
  "1dh00u6": "Buch: 11.2.1 (Leiterbahnimpedanz, Gl. 11.2), 11.2.2 (Massefläche, Gl. 11.3, 11.4), Anh. D.5.1 (Kapazität), D.5.2 (Induktivität), D.5.3 (Laufzeit und Impedanz). Eigeninduktivität der Leiterbahn: F. W. Grover, Inductance Calculations.", // Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.1 (capacitance), D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.
  "r1ojlo": "Kapazität (Anh. D.#)", // Capacitance (App. D.#)
  "6fskui": "Zwei Drähte, d und D Abstand", // Two wires, d and D apart
  "yjulvq": "Leiterbahn über der Fläche (Platten, ohne Streufeld)", // Track over the plane (plates, no fringing)
  "1akuom": "Koax, innen d, Schirm", // Coax, inner d, screen
  "7bwqrs": "Kugel, allein im Raum", // Sphere, alone in space
  "1hnpg3": "Über die Leiterlänge, mit εr = #. ε₀ = # pF/cm; eine Kugel mit dem Radius r cm hat etwa #·r pF.", // Over the conductor length, with εr = #. ε₀ = # pF/cm; a sphere of radius r cm has about #·r pF.
  "1p1jfdc": "ESD, Burst und Surge", // ESD, burst and surge
  "g5yaqy": "Transienten", // Transients
  "xt2f49": "Die Prüfimpulse für ESD, schnelle Transienten (Burst) und Stoßspannung (Surge) der IEC 61000-4-2, -4-4 und -4-5: Spitzenstrom, Anstiegszeit, di/dt, Energie und Spektrum, und die Spannung, die sie in einer Schleife neben ihrem Strompfad induzieren.", // The ESD, fast-transient burst and surge test pulses of IEC 61000-4-2, -4-4 and -4-5: peak current, rise time, di/dt, energy and spectrum, and the voltage they induce in a loop next to their current path.
  "k6m0tr": "Eine Störfestigkeitsprüfung speist irgendwo in oder an Ihrem Produkt einen schnellen, großen Strom ein. Seine Änderungsgeschwindigkeit, nicht seine Größe, bestimmt, wie viel Spannung in den Schaltungsschleifen neben seinem Pfad entsteht.", // An immunity test injects a fast, large current somewhere in or on your product. Its rate of change, not its size, decides how much voltage appears in the circuit loops next to its path.
  "rb3lpz": "Störfestigkeit", // Immunity
  "zzjq3s": "Prüfimpuls", // Test pulse
  "sdftxm": "ESD (IEC 61000-4-2)", // ESD (IEC 61000-4-2)
  "nxku1": "Burst, EFT (IEC 61000-4-4)", // Burst, EFT (IEC 61000-4-4)
  "7halbj": "Surge (IEC 61000-4-5)", // Surge (IEC 61000-4-5)
  "132ufwv": "Prüfpegel (Lade- oder Leerlaufspannung)", // Test level (charge or open-circuit voltage)
  "1wshdw4": "Surge: Einkopplung", // Surge: coupling
  "4uvhxp": "Leiter gegen Leiter: 2 Ω", // Line to line: 2 Ω
  "6epkj2": "Leiter gegen Erde: 12 Ω", // Line to earth: 12 Ω
  "or4n21": "Signalleitungen: 42 Ω", // Signal lines: 42 Ω
  "bru1yz": "Abstand vom Strompfad zur Schleife", // Distance from the current path to the loop
  "1psiocl": "Gestörte Schleife", // Victim loop
  "17n1oaj": "Schleifenbreite (vom Strompfad weg)", // Loop width (away from the current path)
  "1exv8hq": "Schleifenlänge (entlang des Strompfads)", // Loop length (along the current path)
  "1em0fwx": "ESD Kontakt, 4 kV (Stufe 2), 5 cm von einer Schleife 2 × 5 cm", // ESD contact, 4 kV (level 2), 5 cm from a 2 × 5 cm loop
  "bbtesd": "ESD Kontakt, 8 kV (Stufe 4), 1 cm von einer Leiterbahnschleife", // ESD contact, 8 kV (level 4), 1 cm from a PCB trace loop
  "117ahqe": "Burst auf einem Netzanschluss, 2 kV (Stufe 3)", // Burst on a power port, 2 kV (level 3)
  "1iz70r0": "Surge Leiter gegen Erde, 2 kV über 12 Ω", // Surge line to earth, 2 kV through 12 Ω
  "emwxic": "Surge Leiter gegen Leiter, 1 kV über 2 Ω", // Surge line to line, 1 kV through 2 Ω
  "18ymhyt": "Die genormten Impulse", // The standard pulses
  "yqt6tz": "<b>ESD</b> (IEC 61000-4-2): ein auf die Prüfspannung geladener Kondensator von 150 pF entlädt sich über 330 Ω in das Produkt. Der Kontaktentladestrom in das 2-Ω-Target ist durch die Formel der Norm festgelegt: 3,75 A je kV im Maximum, Anstieg in 0,8 ns, 2 A je kV bei 30 ns und 1 A je kV bei 60 ns.", // <b>ESD</b> (IEC 61000-4-2): a 150 pF capacitor charged to the test voltage discharges through 330 Ω into the product. The contact-discharge current into the 2 Ω target is defined by the standard's formula: 3.75 A per kV at the peak, rising in 0.8 ns, 2 A per kV at 30 ns and 1 A per kV at 60 ns.
  "xg2ar6": "mit τ₁ = 1,1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16,6 A, I₂ = 9,3 A, n = 1,8.", // with τ₁ = 1.1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16.6 A, I₂ = 9.3 A, n = 1.8.
  "oa46u8": "<b>Burst</b> (IEC 61000-4-4): Impulse von 5 ns Anstieg und 50 ns Dauer aus einem 50-Ω-Generator, in Paketen von 15 ms (75 Impulse mit 5 kHz) alle 300 ms. An einer 50-Ω-Last ist die Spitze halb so groß wie die Leerlauf-Prüfspannung.", // <b>Burst</b> (IEC 61000-4-4): pulses of 5 ns rise and 50 ns duration from a 50 Ω generator, in bursts of 15 ms (75 pulses at 5 kHz) every 300 ms. Into a 50 Ω load the peak is half the open-circuit test voltage.
  "tvx0xr": "<b>Surge</b> (IEC 61000-4-5): der Hybridgenerator liefert 1,2/50 µs im Leerlauf und 8/20 µs im Kurzschluss aus wirksamen 2 Ω. Die Einkopplung Leiter gegen Erde fügt 10 Ω hinzu (12 Ω insgesamt), Signalleitungen 40 Ω (42 Ω). Die Form 8/20 µs wird für die höheren Impedanzen beibehalten, was eine Näherung ist.", // <b>Surge</b> (IEC 61000-4-5): the combination wave generator gives 1.2/50 µs open circuit and 8/20 µs short circuit from an effective 2 Ω. Line-to-earth coupling adds 10 Ω (12 Ω in all), signal lines 40 Ω (42 Ω). The 8/20 µs shape is kept for the higher impedances, which is approximate.
  "yjc4bq": "Die Formen von Burst und Surge sind hier an die Stirn- und Rückenhalbwertszeiten der Normen angepasst; die Konstanten der Surge-Spannung ergeben sich dabei genau wie die der Norm (τ₁ = 0,407 µs, τ₂ = 68,2 µs).", // Burst and surge shapes here are fitted to the standards' front and half-value times; the surge voltage constants come out as the standard's own (τ₁ = 0.407 µs, τ₂ = 68.2 µs).
  "6fa7xx": "Energie", // Energy
  "qh1pe0": "Wie in Abb. 10.22 ist die Energie die an eine Referenzlast abgegebene: das 2-Ω-Target bei ESD, 50 Ω beim Burst und eine angepasste Last beim Surge, die die halbe Leerlaufspannung und den halben Kurzschlussstrom erhält. Die reale Energie in Ihrem Produkt hängt von seiner Impedanz ab.", // As in Fig. 10.22, the energy is that delivered into a reference load: the 2 Ω target for ESD, 50 Ω for the burst, and a matched load for the surge, which receives half the open-circuit voltage and half the short-circuit current. The real energy in your product depends on its impedance.
  "1pdpyth": "Induzierte Spannung", // Induced voltage
  "1lym64g": "Der Strompfad ist ein langer gerader Leiter (ein Masseband, die Gehäusekante, ein Kabel) und der gestörte Kreis eine rechteckige Schleife in derselben Ebene. Die Spannung folgt der Ableitung des Stroms: ein ESD-Impuls von wenigen Ampere induziert mehr als ein Surge von tausend, weil er tausendmal schneller ansteigt.", // The current path is a long straight conductor (a ground strap, the chassis edge, a cable) and the victim a rectangular loop in the same plane. The voltage follows the derivative of the current: an ESD pulse of a few amps induces more than a surge of a thousand, because it rises a thousand times faster.
  "8yrri7": "Halten Sie empfindliche Schleifen (Reset, Takt, Analogeingänge) klein und fern von den Wegen der Prüfströme: Steckergehäuse, Gehäusekanten, Massebänder.", // Keep sensitive loops (reset, clock, analogue inputs) small and away from the paths that test currents take: connector shells, chassis edges, ground straps.
  "1jx6h5y": "Geben Sie dem ESD-Strom am Eintrittspunkt einen vorgesehenen Weg zum Gehäuse, damit er die Schaltung nicht durchquert.", // Give the ESD current an intended path to chassis at the point of entry, so it does not cross the circuit.
  "1q27xlb": "Eine Massefläche unter der Schleife verkleinert ihre Fläche auf die Höhe der Leiterbahnen über der Fläche.", // A ground plane under the loop shrinks its area to the height of the tracks over the plane.
  "1yuiip7": "Surge-Energie braucht einen Überspannungsschutz am Anschluss; Burst und ESD brauchen Filterung und Layout, weil ihre Energie klein, ihre Flanken aber schnell sind.", // Surge energy needs a suppressor at the port; burst and ESD need filtering and layout, because their energy is small but their edges are fast.
  "s4i4if": "Die Luftentladung bei ESD ist in der Norm durch keine Kurvenform festgelegt; die Kontaktformel beim Luftentladepegel überschätzt ihre Anstiegsgeschwindigkeit. Reale Strompfade sind nicht unendlich lang und die Schleife liegt vielleicht nicht in ihrer Ebene; nehmen Sie das Ergebnis als obere Abschätzung für die gegebene Geometrie.", // ESD air discharge is not defined by a waveform in the standard; using the contact formula at the air-discharge level overstates its rise rate. Real current paths are not infinitely long and the loop may not lie in their plane; take the result as an upper estimate for the given geometry.
  "ntfbvz": "Buch: 10.3.2 (Transienten, Abb. 10.22), 10.3.3 (ESD, Abb. 10.24), 10.3.4 (NF-Magnetfelder, Gl. 10.14–10.15), Gl. 10.2. Kurvenformen: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.", // Book: 10.3.2 (transients, Fig. 10.22), 10.3.3 (ESD, Fig. 10.24), 10.3.4 (LF magnetic fields, eqs. 10.14–10.15), eq. 10.2. Waveforms: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.
  "7ofd2e": "Draufsicht: der Entlade- oder Surge-Strompfad und die gestörte Schleife daneben", // Plan view: the discharge or surge current path and the victim loop beside it
  "nkw189": "Prüfstrompfad (i)", // Test current path (i)
  "8bofyt": "Strom [A]", // Current [A]
  "4srmjr": "In der Schleife induzierte Spannung [V]", // Voltage induced in the loop [V]
  "1ci1vu2": "V = M·di/dt", // V = M·di/dt
  "1196skh": "Spektrale Dichte [dBµA/MHz]", // Spectral density [dBµA/MHz]
  "1tuh6zb": "ESD", // ESD
  "1m6b875": "Burst", // Burst
  "o7v34p": "Surge", // Surge
  "icaxsf": "Spitzenstrom", // Peak current
  "1lxmyae": "bei #, in das #-Target", // at #, into the # target
  "1mk2bsn": "Anstiegszeit, #–# %", // Rise time, #–# %
  "1epgqqz": "steilstes di/dt #/s", // steepest di/dt #/s
  "2b6heb": "In der Schleife induzierte Spannung", // Voltage induced in the loop
  "bt1zpm": "M = # nH; V = M·di/dt an der steilsten Stelle", // M = # nH; V = M·di/dt at the steepest point
  "1g6gt5f": "Magnetfeld an der Schleife", // Magnetic field at the loop
  "4t5j6r": "in #: H = #/m (Gl. #)", // at #: H = #/m (eq. #)
  "jaob92": "Energie in der Referenzlast", // Energy in the reference load
  "150tb34": "gespeichert in den # pF: # mJ", // stored in the # pF: # mJ
  "yzx926": "bei #, in #", // at #, into #
  "1yix6c2": "je Impuls; # Impulse je Burst", // per pulse; # pulses per burst
  "bcx7d1": "Leerlaufspannung", // Open-circuit voltage
  "zr6aio": "#/#; die Hälfte davon an #", // #/#; half of it across #
  "3mvo97": "bei #, Kurzschluss über die Koppelimpedanz", // at #, short circuit through the coupling impedance
  "1e8hq5a": "in eine angepasste Last (halbe Spannung, halber Strom)", // into a matched load (half voltage, half current)
  "rghpd4": "#/#; Kurzschlussstrom #, #/#", // #/#; short-circuit current #, #/#
  "vgsum4": "# mJ", // # mJ
  "kpwd0n": "Ebene Welle auf eine Zweidrahtleitung", // Plane wave onto a two-wire line
  "1r2ngzh": "Feld auf Kabel", // Field to cable
  "18vhftf": "Die Spannung, die ein einfallendes Feld in die Last am Ende einer Zweidrahtleitung oder eines Adernpaars treibt, für drei Richtungen der Welle, über der Frequenz: die Prüfung der gestrahlten Störfestigkeit aus Sicht des Kabels.", // The voltage an incident field drives into the load at the end of a two-wire line or a pair, for three directions of the wave, against frequency: the radiated immunity test seen from the cable.
  "1qeddy3": "Das Feld einer Störfestigkeitsprüfung erreicht Ihre Schaltung vor allem über ihre Kabel. Bei niedriger Frequenz ist die Leitung eine Schleife und nimmt das Magnetfeld auf; bei ihren Resonanzen kann die Spannung die Feldstärke mal den Leiterabstand erreichen, oder mehr.", // An immunity test field reaches your circuit mainly along its cables. At low frequency the line is a loop and picks up the magnetic field; at its resonances the voltage can reach the field strength times the wire separation, or more.
  "tqw31x": "Leitungslänge", // Line length
  "166mv5z": "Leitung", // Line
  "nf74t4": "Abstand der beiden Leiter", // Spacing of the two wires
  "rq6915": "Impedanz am Quellende Z1", // Source-end impedance Z1
  "1gmkrla": "Abschlüsse", // Terminations
  "1f4fps3": "Impedanz am Lastende Z2 (Ihr Eingang)", // Load-end impedance Z2 (your input)
  "gu7234": "Einfallende Feldstärke", // Incident field strength
  "5j379z": "1-m-Adernpaar in einer 10-V/m-Prüfung, 50 Ω an beiden Enden", // 1 m pair in a 10 V/m test, 50 Ω both ends
  "1mqvdm": "2-m-Sensorkabel an einem hochohmigen Eingang, 3 V/m", // 2 m sensor cable into a high-impedance input, 3 V/m
  "jo5w4i": "Adernpaar eines Flachbandkabels, 30 cm, 10 V/m", // Ribbon cable pair, 30 cm, 10 V/m
  "oo8rcf": "Fahrzeugkabelbaum 1,5 m, 100 V/m", // Vehicle harness 1.5 m, 100 V/m
  "1gc4uiv": "Smiths drei Fälle", // Smith's three cases
  "p9g19a": "Eine Zweidrahtleitung der Länge s und mit dem Abstand b, abgeschlossen mit Z<sub>1</sub> und Z<sub>2</sub>, hat den Wellenwiderstand Z<sub>0</sub> = 276·log₁₀(2b/a). Eine ebene Welle mit dem Feld E treibt die Spannung V<sub>2</sub> = X·E über die Last, mit (Anh. D.5.4):", // A two-wire line of length s and spacing b, terminated by Z<sub>1</sub> and Z<sub>2</sub>, has the characteristic impedance Z<sub>0</sub> = 276·log₁₀(2b/a). A plane wave of field E drives a voltage V<sub>2</sub> = X·E across the load, where (App. D.5.4):
  "14hnml1": "(a) Das elektrische Feld liegt in der Ebene der Leiter, und die Welle kommt von der Seite, quer zur Leitung; (b) dasselbe Feld, aber die Welle läuft entlang der Leitung, von Z<sub>1</sub> nach Z<sub>2</sub>; (c) das elektrische Feld liegt längs der Leiter, und die Welle kommt von oben, in der Ebene der Leiter.", // (a) the electric field is in the plane of the wires, and the wave arrives from the side, broadside to the line; (b) the same field, but the wave travels along the line, from Z<sub>1</sub> towards Z<sub>2</sub>; (c) the electric field lies along the wires, and the wave arrives from above, in the plane of the wires.
  "itf259": "Was die Kurven zeigen", // What the curves show
  "12v7hqp": "Im Fall (c) durchsetzt das Magnetfeld die Schleife, die die Leitung bildet. Bei niedriger Frequenz ist die Leitung dann eine Schleife der Fläche s·b, und V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): sie steigt mit 20 dB je Dekade. Fall (b) ist null bei angepasstem Quellende, weil die Welle und die von ihr induzierte Spannung zusammen laufen. Ist die Leitung ein Vielfaches von λ/2 lang, geben fehlangepasste Enden Resonanzen; dazwischen pendelt sich die Kopplung bei etwa E·b ein.", // In case (c) the magnetic field threads the loop formed by the line. At low frequency the line is then a loop of area s·b, and V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): it rises 20 dB per decade. Case (b) is zero with a matched source end, because the wave and the voltage it induces travel together. When the line is a multiple of λ/2 long, mismatched ends give resonances; between them the coupling levels off at about E·b.
  "1r5ui4o": "Das Verdrillen des Paars macht aus der Schleife viele kleine Schleifen mit wechselndem Vorzeichen: die Kopplung in den Gegentakt sinkt durch die Verdrillung, die in den Gleichtakt nicht.", // Twisting the pair turns the loop into many small loops of opposite sign: the coupling to the differential mode falls by the twist, but not the common mode.
  "end3e6": "Halten Sie die Leiter eines Paars zusammen: die Kopplung ist proportional zu ihrem Abstand.", // Keep the wires of a pair together: the coupling is proportional to their spacing.
  "ihd1q8": "Ein hochohmiger Eingang am Ende einer langen Leitung sieht die größte Spannung bei den Resonanzen der Leitung. Filtern Sie ihn am Stecker und begrenzen Sie die Bandbreite der folgenden Stufe.", // A high-impedance input at the end of a long line sees the largest voltage at the line's resonances. Filter it at the connector, and bandwidth-limit what follows.
  "nb8kmq": "Der Gleichtakt, das Kabel gegen die Massefläche, koppelt meist weit stärker als dieser Gegentakt; behandeln Sie ihn mit der Abschätzung Feld-auf-Kabel für das Kabel als Antenne.", // The common mode, the cable against the ground plane, usually couples far more than this differential mode; treat it with the field-to-cable estimate of the cable as an antenna.
  "1k4usu1": "Das ist der Gegentakt einer freien Leitung im freien Raum, mit ohmschen Abschlüssen. Der Gleichtakt des Kabels gegen eine Massefläche, den eine Störfestigkeitsprüfung vor allem anregt, braucht dasselbe Modell mit der Höhe über der Fläche anstelle von b.", // This is the differential mode of an isolated line in free space, with resistive terminations. The common mode of the cable against a ground plane, which is what an immunity test mostly excites, needs the same model with the height above the plane in place of b.
  "qd1xbl": "Buch: Anh. D.5.4 (verteilte Kopplung, nach A. A. Smith, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (Kopplung Feld auf Kabel).", // Book: App. D.5.4 (distributed coupling, after A. A. Smith, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (field to cable coupling).
  "1n24nqt": "Seitenansicht der Zweidrahtleitung, ihrer Abschlüsse und der drei Richtungen der einfallenden Welle", // Side view of the two-wire line, its terminations and the three directions of the incident wave
  "e2zxj": "dünne Pfeile: Richtung von E", // thin arrows: direction of E
  "1ocuaui": "Spannung an der Last [dBµV]", // Voltage at the load [dBµV]
  "jc6xjb": "(a) E senkrecht, Welle von der Seite", // (a) E vertical, wave from the side
  "qb19u4": "(b) E senkrecht, Welle entlang der Leitung", // (b) E vertical, wave along the line
  "1vpl5ie": "(c) E längs der Leiter, Welle von oben", // (c) E along the wires, wave from above
  "kz6vlf": "Kleine Schleife, β·E·s·b", // Small loop, β·E·s·b
  "z8tdnr": "Spannung an der Last im ungünstigsten Fall", // Worst-case voltage at the load
  "cwikhh": "# dBµV, Fall (a), bei # in #/m", // # dBµV, case (a), at # in #/m
  "15e9q3v": "Wellenwiderstand Z₀", // Line impedance Z₀
  "1go25wy": "#·log₁₀(#b/a); erste Resonanz λ/# bei #", // #·log₁₀(#b/a); first resonance λ/# at #
  "174iwqq": "Abschätzung als Schleife bei niedriger Frequenz", // Low-frequency loop estimate
  "qacw2u": "nicht gültig: die Leitung ist nicht kurz gegen λ", // not valid: the line is not short against λ
  "ug4km5": "Felder von Leitern, Schleifen und resonanten Kabeln", // Fields of wires, loops and resonant cables
  "m6e0o7": "Nah- und Fernfeld", // Near and far field
  "7gamnd": "Elektrisches und magnetisches Feld eines kurzen Leiters und einer kleinen Schleife über der Entfernung mit den vollständigen Feldgleichungen, der Feldwellenwiderstand durch Nah- und Fernfeld und die Keulen eines Kabels, das eine Wellenlänge oder länger ist.", // Electric and magnetic field of a short wire and a small loop against distance with the full field equations, the wave impedance through the near and far field, and the lobes of a cable that is a wavelength or more long.
  "1lvalnb": "Nahe an einer Quelle hängt das Feld von der Art der Quelle ab: ein Leiter erzeugt ein hochohmiges, vorwiegend elektrisches Feld, eine Schleife ein niederohmiges, vorwiegend magnetisches. Jenseits von λ/2π werden beide zu einer ebenen Welle von 377 Ω.", // Close to a source, the field depends on what kind of source it is: a wire makes a high-impedance, mostly electric field, a loop a low-impedance, mostly magnetic one. Beyond λ/2π both become a plane wave of 377 Ω.
  "osj821": "Kurzer Leiter (elektrischer Dipol)", // Short wire (electric dipole)
  "zhro4c": "Kleine Schleife (magnetischer Dipol)", // Small loop (magnetic dipole)
  "bfsqh9": "Strom (der größte auf dem Leiter)", // Current (the largest on the wire)
  "n5wj6g": "Länge des Leiters oder Kabels", // Wire or cable length
  "10kw94": "Schleifenfläche", // Loop area
  "ho0sjb": "Beobachter", // Observer
  "n1ubf3": "Winkel zum Leiter oder zur Schleifenachse", // Angle from the wire, or from the loop axis
  "1u63cak": "Buch D.3.5: Schleife von 10 cm² mit 10 mA bei 30 MHz, 10 m", // Book D.3.5: loop of 10 cm² with 10 mA at 30 MHz, 10 m
  "1t9gg59": "10-cm-Leiterbahn mit 10 mA bei 30 MHz, in 3 m gesehen", // 10 cm track with 10 mA at 30 MHz, seen at 3 m
  "14p2yuv": "Nahfeldsonde: Schleife 1 cm² in 1 cm, 100 MHz", // Near-field probe: loop 1 cm² at 1 cm, 100 MHz
  "1kjx6h0": "1-m-Kabel mit 1 mA bei 150 MHz (Halbwelle)", // 1 m cable with 1 mA at 150 MHz (half wave)
  "1wtkgfr": "2-m-Kabel bei 300 MHz: zwei Wellenlängen, vier Keulen", // 2 m cable at 300 MHz: two wavelengths, four lobes
  "1dhopfb": "Die Feldgleichungen", // The field equations
  "1ujdr47": "Für einen kurzen Leiter der Länge dl mit dem Strom I (einen elektrischen Dipol) ist das Feld in der Entfernung r und unter dem Winkel θ zum Leiter, mit β = 2π/λ:", // For a short wire of length dl carrying a current I (an electric dipole) the field at a distance r and an angle θ from the wire is, with β = 2π/λ:
  "193yfyg": "und ein radiales E<sub>r</sub>, das mit 1/r² und 1/r³ abfällt. Eine kleine Schleife der Fläche A (ein magnetischer Dipol) hat dieselben Gleichungen mit vertauschtem E und H:", // and a radial E<sub>r</sub> that falls as 1/r² and 1/r³. A small loop of area A (a magnetic dipole) has the same equations with E and H exchanged:
  "1a63uum": "Weit weg bleiben nur die 1/r-Terme: das Feld fällt mit 1/r und E/H = Z<sub>0</sub> = 377 Ω. Nahe dran überwiegen die 1/r³-Terme: das E-Feld des Leiters und das H-Feld der Schleife fallen mit 1/r³, das andere Feld mit 1/r². Die Terme sind gleich bei βr = 1, der Grenze r = λ/2π zwischen Nah- und Fernfeld.", // Far away only the 1/r terms are left: the field falls as 1/r and E/H = Z<sub>0</sub> = 377 Ω. Close in, the 1/r³ terms win: the wire's E field and the loop's H field fall as 1/r³, the other field as 1/r². The terms are equal at βr = 1, which is the boundary r = λ/2π between near and far field.
  "1c8roos": "Feldwellenwiderstand", // Wave impedance
  "rsmrap": "Das Verhältnis der Querfelder, E<sub>θ</sub>/H<sub>φ</sub> oder E<sub>φ</sub>/H<sub>θ</sub>, ist der Feldwellenwiderstand. Im Nahfeld ist er etwa 1/(2πf ε₀ r) für einen Leiter und 2πf µ₀ r für eine Schleife (Anh. D.3.2). Deshalb schirmt ein dünnes Blech das Nahfeld eines Leiters weit besser als das einer Schleife: die Reflexionsdämpfung hängt von der Fehlanpassung zwischen Feldwellenwiderstand und Metall ab.", // The ratio of the transverse fields, E<sub>θ</sub>/H<sub>φ</sub> or E<sub>φ</sub>/H<sub>θ</sub>, is the wave impedance. In the near field it is about 1/(2πf ε₀ r) for a wire and 2πf µ₀ r for a loop (App. D.3.2). This is why a thin sheet of metal shields a wire's near field far better than a loop's: the reflection loss depends on the mismatch between the wave impedance and the metal.
  "1e4dfrk": "Im Diagramm über der Entfernung ist das Magnetfeld als Z<sub>0</sub>·H gezeichnet, damit sich beide Kurven im Fernfeld treffen: wo die H-Kurve über der E-Kurve liegt, ist das Feld magnetisch.", // In the plot of distance the magnetic field is drawn as Z<sub>0</sub>·H, so that both curves meet in the far field: where the H curve lies above the E curve, the field is magnetic.
  "1g9f0nt": "Ein Kabel länger als λ/2", // A cable longer than λ/2
  "1cnyhm2": "Die Gleichungen des kurzen Leiters setzen auf der ganzen Länge denselben Strom voraus. Auf einem Kabel in der Größenordnung der Wellenlänge ist der Strom eine stehende Welle, und das Fernfeld ist (Anh. D.3.6):", // The short-wire equations assume the same current all along the wire. On a cable that is comparable to the wavelength the current is a standing wave, and the far field is (App. D.3.6):
  "vgrns6": "I<sub>m</sub> ist der Strom in den Bäuchen der stehenden Welle; auf einem Kabel kürzer als λ/2 ist der größte Strom, in seiner Mitte, I<sub>m</sub>·sin(βL/2), und das ist der Strom, den Sie hier eingeben. Das Feld ist am größten, wenn das Kabel eine halbe Wellenlänge lang ist, 60·I/R. Längere Kabel strahlen nicht mehr, aber ihr Feld teilt sich in mehrere Keulen, sodass die stärkste Richtung von der Querrichtung abwandert.", // I<sub>m</sub> is the current at the antinodes of the standing wave; on a cable shorter than λ/2 the largest current, at its centre, is I<sub>m</sub>·sin(βL/2), and that is the current you enter here. The field is greatest when the cable is half a wavelength long, 60·I/R. Longer cables do not radiate more, but their field splits into several lobes, so the strongest direction moves away from broadside.
  "1jx069z": "Messen Sie das Nahfeld einer Schleife (Schaltschleife, Transformator) mit einer kleinen Schleifensonde und das eines Leiters oder Kühlkörpers mit einer Stabsonde: jede Sonde nimmt vor allem ihre eigene Feldart auf.", // Measure the near field of a loop (switching loop, transformer) with a small loop probe and of a wire or a heatsink with a stub probe: each probe picks up mainly its own kind of field.
  "q1ss94": "Unterhalb von etwa λ/2π lässt sich ein in 3 m gemessenes Feld nicht mit 1/r auf 10 m umrechnen: die Nahfeldterme fallen schneller.", // Below about λ/2π a field measured at 3 m does not scale to 10 m by 1/r: the near-field terms fall faster.
  "1lmhm8p": "Bei den Frequenzen, bei denen ein Kabel eine halbe Wellenlänge lang ist (150 MHz für 1 m), ist es eine gute Antenne; dort haben die Gleichtaktemissionen meist ihr Maximum.", // At the frequencies where a cable is half a wavelength long (150 MHz for 1 m), it is a good antenna; this is where common-mode emissions usually peak.
  "39kslu": "Das sind Felder im freien Raum; eine Massefläche, die Reflexionen eines Messplatzes und die wirkliche Form des Kabels verändern sie. Die Gleichung des resonanten Kabels ist eine Fernfeldgleichung für einen geraden, dünnen Leiter mit sinusförmigem Strom.", // These are free-space fields; a ground plane, a test site's reflections and the cable's real shape change them. The resonant-cable equation is a far-field equation for a straight, thin wire with a sinusoidal current.
  "1w0o0e1": "Buch: Anh. D.3.2 (Nah- und Fernfeld), D.3.5 (Schleife und Monopol), D.3.6 (resonantes Kabel), D.3.8 (Feldgleichungen), 10.1.4 (Abb. 10.9).", // Book: App. D.3.2 (near and far field), D.3.5 (loop and monopole), D.3.6 (resonant cable), D.3.8 (field equations), 10.1.4 (Fig. 10.9).
  "aswdvp": "Der Leiter als resonantes Kabel", // The wire as a resonant cable
  "1085g7t": "Entfernung [m]", // Distance [m]
  "s04qoy": "Feld [dBµV/m]", // Field [dBµV/m]
  "zxlum5": "Entfernung in Wellenlängen, r/λ", // Distance in wavelengths, r/λ
  "n8o6gy": "Leiter (E-Feld)", // Wire (E field)
  "1rez68k": "Schleife (H-Feld)", // Loop (H field)
  "5ahj3m": "Richtdiagramm des Kabels in der Ebene des Leiters", // Radiation pattern of the cable in the plane of the wire
  "1cq05i6": "Stärkstes Fernfeld [dBµV/m]", // Strongest far field [dBµV/m]
  "e2ygty": "Resonantes Kabel (D.#)", // Resonant cable (D.#)
  "vhpowt": "Kurzer Leiter, gleicher Strom", // Short wire, same current
  "maxrji": "Elektrisches Feld", // Electric field
  "71lit6": "#/m in #", // #/m at #
  "xu6137": "Magnetfeld", // Magnetic field
  "481icz": "#/m, B = # pT", // #/m, B = # pT
  "a46faq": "nahe an einer ebenen Welle", // close to a plane wave
  "1cqllo0": "Sie sind im Fernfeld (r = # × λ/#π)", // you are in the far field (r = # × λ/#π)
  "10a82cr": "Fernfeldformel (D.#)", // Far-field formula (D.#)
  "15hk67w": "stimmt auf # dB überein", // agrees within # dB
  "dafis3": "Als resonantes Kabel", // As a resonant cable
  "kg4dxl": "L = # λ; am stärksten bei θ = #°", // L = # λ; strongest at θ = #°
  "1mjpex1": "#/m, B = # fT", // #/m, B = # fT
  "9qh019": "#/m, B = # nT", // #/m, B = # nT
  "otvj8v": "niederohmig: vorwiegend magnetisch", // low impedance: mostly magnetic
  "13e82ft": "Sie sind im Nahfeld (r = # × λ/#π)", // you are in the near field (r = # × λ/#π)
  "63vn4h": "so nah ist die #/r-Formel falsch", // the #/r formula is wrong this close
  "2f2b9h": "Netzoberschwingungen gegen EN 61000-3-2", // Mains harmonics against EN 61000-3-2
  "1bzh1dr": "Oberschwingungen", // Harmonics
  "djdb4z": "Die Oberschwingungsströme eines Gleichrichters mit Ladekondensator oder einer Phasenanschnittsteuerung, aus Stromflusswinkel oder Zündwinkel und Leistung, gegen die Grenzwerte der EN 61000-3-2 für Klasse A, B, C oder D.", // The harmonic currents of a capacitor-input rectifier or a phase-angle controlled load, from its conduction or firing angle and power, against the limits of EN 61000-3-2 for Class A, B, C or D.
  "1bwq6c5": "Ein Gleichrichter mit Ladekondensator zieht nur nahe dem Scheitel der Netzspannung Strom, in kurzen Pulsen voller ungerader Oberschwingungen. Über 75 W begrenzt die Oberschwingungsnorm sie, und für einen PC oder Fernseher wachsen die Grenzwerte mit der Leistung.", // A rectifier with a reservoir capacitor draws current only near the peak of the mains voltage, in short pulses rich in odd harmonics. Above 75 W the harmonics standard limits them, and for a PC or a TV the limits scale with the power.
  "mgtyu7": "Klasse", // Class
  "1xtq0ev": "Gerät", // Equipment
  "1ych77w": "Klasse A: Haushaltsgeräte, Werkzeuge, Dimmer, Audio und alles, was nicht in B, C oder D fällt", // Class A: appliances, tools, dimmers, audio and everything not in B, C or D
  "198k35y": "Klasse B: tragbare Elektrowerkzeuge, nicht professionelle Lichtbogenschweißgeräte", // Class B: portable tools, non-professional arc welders
  "1g6exy4": "Klasse C: Beleuchtungseinrichtungen", // Class C: lighting equipment
  "cy4ui2": "Klasse D: PCs und Monitore, Fernsehempfänger, Kühlgeräte mit drehzahlveränderbarem Antrieb (bis 600 W)", // Class D: PCs and monitors, TV receivers, fridges with variable-speed drives (up to 600 W)
  "199jurc": "Eingangsschaltung", // Input circuit
  "jtca1t": "Gleichrichter mit Ladekondensator", // Rectifier with reservoir capacitor
  "y8kdk9": "Phasenanschnitt einer ohmschen Last", // Phase-angle control of a resistive load
  "1uk5vr6": "Eingangsleistung", // Input power
  "1elkskb": "Netzspannung", // Mains voltage
  "11f71jp": "Gleichrichter: Stromflusswinkel jedes Strompulses", // Rectifier: conduction angle of each current pulse
  "9rba91": "Phasenanschnitt: Zündwinkel", // Phase-angle control: firing angle
  "18rry9c": "PC-Netzteil, 200 W, ohne PFC (Klasse D)", // PC power supply, 200 W, no PFC (Class D)
  "1yn9a5b": "Dasselbe Netzteil mit passiver PFC-Drossel (breitere Pulse)", // Same supply with a passive PFC choke (wider pulses)
  "1bdzh98": "Aktive PFC, nahe am Sinus (Klasse D)", // Active PFC, close to a sine (Class D)
  "1r8u522": "Eigenständiger Lampendimmer, 1 kW bei 90° (Klasse A)", // Independent lamp dimmer, 1 kW at 90° (Class A)
  "cv3l8w": "LED-Treiber, 60 W, mit aktiver PFC (Klasse C)", // LED driver, 60 W, with active PFC (Class C)
  "1urikx1": "Elektrowerkzeug, 800 W, Triac-Drehzahlsteuerung (Klasse B)", // Power tool, 800 W, triac speed control (Class B)
  "lmckap": "Haushaltsgerät, 600-W-Gleichrichter (Klasse A)", // Household appliance, 600 W rectifier (Class A)
  "tooouj": "Woher die Oberschwingungen kommen", // Where the harmonics come from
  "wjosx8": "Ein Gleichrichter mit Ladekondensator leitet nur, solange die Netzspannung über der Kondensatorspannung liegt, mit einem Stromflusswinkel von typisch 40–70° um jeden Scheitel (§10.4). Der Strom wird hier als Halbkosinuspuls dieser Breite modelliert, etwas vor dem Scheitel; bei 180° wird er zum Sinus, wie ihn eine aktive Leistungsfaktorkorrektur zieht. Eine Phasenanschnittsteuerung (Triac-Dimmer, Motordrehzahlsteuerung) schaltet eine ohmsche Last in jeder Halbwelle beim Zündwinkel ein. Beide Ströme werden auf die Eingangsleistung skaliert und mit einer Fourierreihe in Oberschwingungen zerlegt.", // A rectifier with a reservoir capacitor conducts only while the mains voltage is above the capacitor's voltage, for a conduction angle of typically 40–70° around each peak (§10.4). The current is modelled here as a half-cosine pulse of that width, slightly ahead of the peak; at 180° it becomes a sine, which is what an active power factor corrector draws. A phase-angle controller (triac dimmer, motor speed control) switches a resistive load on at the firing angle in each half cycle. Both currents are scaled to the input power and split into harmonics by a Fourier series.
  "64b0nw": "Die Grenzwerte", // The limits
  "ratkfi": "EN 61000-3-2 gilt für Geräte bis 16 A je Phase an öffentlichen Niederspannungsnetzen. Die Grenzwerte der Klasse A sind absolute Ströme, zum Beispiel 2,30 A bei der 3. und 1,14 A bei der 5. Oberschwingung, und 0,15·15/n A für die ungeraden Oberschwingungen von 15 bis 39. Klasse B ist Klasse A mal 1,5. Klasse C (Beleuchtung über 25 W) ist ein Prozentsatz der Grundschwingung: 30·λ % bei der 3. (λ der Leistungsfaktor der Schaltung), 10 % bei der 5., 7 %, 5 % und 3 %. Klasse D, für 75–600 W, gilt je Watt: 3,4 mA/W bei der 3., 1,9 bei der 5., 1,0, 0,5, 0,35 und 3,85/n mA/W, nie mehr als der Strom der Klasse A.", // EN 61000-3-2 applies to equipment up to 16 A per phase on public low-voltage networks. Class A limits are absolute currents, for example 2.30 A at the 3rd and 1.14 A at the 5th harmonic, and 0.15·15/n A for the odd harmonics from 15 to 39. Class B is Class A times 1.5. Class C (lighting above 25 W) is a percentage of the fundamental: 30·λ % at the 3rd (λ the circuit power factor), 10 % at the 5th, 7 %, 5 % and 3 %. Class D, for 75–600 W, is per watt: 3.4 mA/W at the 3rd, 1.9 at the 5th, 1.0, 0.5, 0.35 and 3.85/n mA/W, never more than the Class A current.
  "833al2": "Geräte außer Beleuchtung unter 75 W haben keine Grenzwerte; Klasse C unter 25 W hat eigene, einfachere Grenzwerte, die diese Seite nicht prüft.", // Equipment other than lighting below 75 W has no limits; Class C below 25 W has its own simpler limits that this page does not check.
  "3yufw9": "Ein größerer Stromflusswinkel senkt jede Oberschwingung. Eine Längsdrossel vor dem Ladekondensator (passive PFC) verbreitert den Puls; eine aktive PFC-Stufe zieht einen fast sinusförmigen Strom und besteht Klasse D mit großer Reserve.", // A wider conduction angle lowers every harmonic. A series choke before the reservoir (passive PFC) widens the pulse; an active PFC stage draws an almost sinusoidal current and passes Class D with a large margin.
  "ipgh3b": "Die Grenzwerte je Watt der Klasse D sind etwa ein Drittel der 3. Oberschwingung eines einfachen Gleichrichters: über 75 W fällt ein PC-Netzteil ohne PFC durch.", // Class D's per-watt limits are about a third of a plain rectifier's 3rd harmonic: above 75 W a PC-type supply without PFC fails.
  "1mzhz5r": "Phasenanschnitt ist bei einem Zündwinkel von 90° am ungünstigsten; volle oder keine Leitung hat keine Oberschwingungen. Schwingungspaketsteuerung (ganze Perioden ein und aus) vermeidet Oberschwingungen, verursacht aber Flicker.", // Phase-angle control is worst at a firing angle of 90°; full or zero conduction has no harmonics. Burst-fire control (whole cycles on and off) avoids harmonics but causes flicker.
  "i1tyda": "Die 3. Oberschwingungen einphasiger Lasten addieren sich im Neutralleiter eines Drehstromnetzes.", // The 3rd harmonics of single-phase loads add in the neutral of a three-phase supply.
  "nbxqmw": "Die Stromformen sind Modelle. Echte Gleichrichterpulse hängen von der Quellimpedanz des Netzes (die Prüfquelle der Norm hat dafür Grenzen), vom Kondensator und von der Last ab. Prüfen Sie die Werte in der aktuellen Ausgabe der Norm; die Prüfung hat auch Regeln für schwankende Oberschwingungen und für die Mittelung, die hier nicht modelliert sind.", // The current shapes are models. Real rectifier pulses depend on the source impedance of the mains (the standard's test supply has limits on it), on the capacitor and on the load. Check the values in the current edition of the standard; the test also has rules for fluctuating harmonics and for averaging that are not modelled here.
  "aal13s": "Buch: 8.1 (Netzoberschwingungen und Flicker), 10.4 (Oberschwingungen von Netzteilen). Grenzwerte: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), Tabellen 1–4.", // Book: 8.1 (mains harmonics and flicker), 10.4 (power supply harmonics). Limits: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), Tables 1–4.
  "8ywwu": "Zeit [s] (eine Periode bei #)", // Time [s] (one cycle at #)
  "ktvr9g": "Netzspannung (skaliert)", // Mains voltage (scaled)
  "1qsgtlq": "Eingangsstrom", // Input current
  "1hdsenk": "Grenzwert Klasse D", // Class D limit
  "1gmn4cv": "Ordnung der Oberschwingung", // Harmonic number
  "1f2pqyw": "Oberschwingungsstrom [A]", // Harmonic current [A]
  "qzjzey": "Unter dem Grenzwert", // Within the limit
  "irmdy7": "Über dem Grenzwert", // Over the limit
  "c75exd": "Ungünstigste Oberschwingung gegen ihren Grenzwert", // Worst harmonic against its limit
  "12gxl0": "Oberschwingung #: # gegen #", // harmonic #: # against #
  "1pspiqt": "Strom der Grundschwingung", // Fundamental current
  "dnqd82": "Effektivwert #, Spitze #", // rms #, peak #
  "1ob15h3": "#. und #. Oberschwingung", // #rd and #th harmonic
  "e3q0qv": "# % und # % der Grundschwingung", // # % and # % of the fundamental
  "1drlldb": "Gesamte harmonische Verzerrung", // Total harmonic distortion
  "utn1o1": "des Stroms, Oberschwingungen # bis #", // of the current, harmonics # to #
  "qjnc0l": "Leistungsfaktor", // Power factor
  "lhprk5": "# VA Scheinleistung für #", // # VA apparent for #
  "1v5xuq7": "Grenzwert Klasse A", // Class A limit
  "1sh6os8": "# kVA Scheinleistung für #", // # kVA apparent for #
  "1wki0ml": "Grenzwert Klasse C", // Class C limit
  "gz1gle": "Grenzwert Klasse B", // Class B limit
  "1755jeb": "Netzfilter: Gegentakt und Gleichtakt", // Mains filter: differential and common mode
  "1e71wjh": "Netzfilter", // Mains filter
  "bc0av6": "Einfügungsdämpfung eines Netzfilters im Gegentakt und Gleichtakt zwischen der CISPR-16-Netznachbildung und den wirklichen Impedanzen des Geräts, und die leitungsgebundenen Störungen, die übrig bleiben, gegen die Grenzwerte.", // Insertion loss of a mains filter in differential and common mode between the CISPR 16 LISN and the real impedances of the equipment, and the conducted emissions it leaves against the limits.
  "haponx": "Ein zwischen 50 Ω auf beiden Seiten spezifiziertes Filter verhält sich im Produkt anders: die Netznachbildung ist 50 Ω mit 50 µH, das Gerät einige Ohm im Gegentakt und einige hundert Pikofarad im Gleichtakt.", // A filter specified between 50 Ω on both sides behaves differently in the product: the LISN is 50 Ω with 50 µH, the equipment a few ohms in differential mode and a few hundred picofarads in common mode.
  "fokewx": "C<sub>X1</sub>, Netzseite", // C<sub>X1</sub>, mains side
  "1vvvdef": "Filter", // Filter
  "w9b9wu": "C<sub>X2</sub>, Geräteseite", // C<sub>X2</sub>, equipment side
  "1ilizni": "C<sub>Y</sub>, jede Leitung gegen Erde", // C<sub>Y</sub>, each line to earth
  "1uxklt0": "Stromkompensierte Drossel, Induktivität", // Common-mode choke, inductance
  "1buxiln": "Gegentaktinduktivität in jeder Leitung (Streuinduktivität der Drossel)", // Differential inductance in each line (choke leakage)
  "m5o3mn": "Wicklungskapazität der Drossel", // Choke winding capacitance
  "4cqq3e": "Serieninduktivität jedes Kondensators", // Series inductance of each capacitor
  "16iyqs6": "Gegentaktimpedanz des Geräts", // Differential-mode impedance of the equipment
  "xvduvo": "Streukapazität gegen Erde (Gleichtaktquelle)", // Stray capacitance to earth (common-mode source)
  "1rxllnr": "Ungefilterter Gegentakt bei 150 kHz", // Unfiltered differential mode at 150 kHz
  "1ipb4d5": "Störungen ohne Filter (an der Netznachbildung)", // Emissions without the filter (at the LISN)
  "wz4i4a": "ihre Steigung", // its slope
  "15e3b6f": "Ungefilterter Gleichtakt bei 150 kHz", // Unfiltered common mode at 150 kHz
  "1ltomw3": "Entwurfsreserve", // Design margin
  "184uw8w": "Typisches einstufiges Filter, 100-W-Wandler", // Typical one-stage filter, 100 W converter
  "1rw5uqg": "Medizin: Y-Kondensatoren auf 470 pF begrenzt", // Medical: Y capacitors limited to 470 pF
  "18c97t1": "Kleine X-Kondensatoren und nur die Streuinduktivität", // Small X capacitors and only the leakage inductance
  "1oxjjbw": "Industrieantrieb Klasse A, 1 kW", // Class A industrial drive, 1 kW
  "1msqx5i": "Zwei Schaltungen in einer", // Two circuits in one
  "1x8qtmt": "Das Filter wirkt auf zwei Arten von Störungen (Abb. 13.25). Gegentaktstörungen fließen auf L hin und auf N zurück; sie sehen C<sub>X1</sub>, C<sub>X2</sub> und die Streuinduktivität der Drossel, deren Hauptinduktivität sich für sie aufhebt. Gleichtaktstörungen fließen auf L und N gemeinsam hin und über Erde zurück; sie sehen die volle Induktivität der Drossel und die beiden Y-Kondensatoren parallel.", // The filter works on two kinds of noise (Fig. 13.25). Differential-mode noise flows out on L and back on N; it sees C<sub>X1</sub>, C<sub>X2</sub> and the leakage inductance of the choke, whose main inductance cancels for it. Common-mode noise flows out on L and N together and back through earth; it sees the full inductance of the choke and the two Y capacitors in parallel.
  "1464emz": "Die Abschlüsse sind die einer Konformitätsprüfung (Abb. 13.27): auf der Netzseite die beiden Zweige 50 Ω // 50 µH der CISPR-16-Netznachbildung, im Gegentakt in Reihe (100 Ω // 100 µH) und im Gleichtakt parallel (25 Ω // 25 µH). Auf der Geräteseite eine Gegentaktquelle von einigen Ohm (Ladekondensator und Gleichrichter) und eine Gleichtaktquelle hinter der Streukapazität gegen Erde, typisch 100–1000 pF.", // The terminations are those of a compliance test (Fig. 13.27): on the mains side, the two 50 Ω // 50 µH arms of the CISPR 16 LISN, in series for differential mode (100 Ω // 100 µH) and in parallel for common mode (25 Ω // 25 µH). On the equipment side, a differential-mode source of a few ohms (the reservoir capacitor and the rectifier) and a common-mode source behind the stray capacitance to earth, typically 100–1000 pF.
  "1mp3hoz": "Jede Schaltung wird als Kette von Längs- und Querimpedanzen gelöst. Die Drossel hat ihre Wicklungskapazität parallel und jeder Kondensator eine Serieninduktivität, sodass die Dämpfung bei hoher Frequenz abflacht und fällt, wie bei einem echten Filter.", // Each circuit is solved as a chain of series and shunt impedances. The choke has its winding capacitance across it, and each capacitor a series inductance, so the loss levels off and falls at high frequency as it does in a real filter.
  "sb6ehw": "Störungen nach dem Filter", // Emissions after the filter
  "tbvc9l": "Sie geben die ungefilterten Gegentakt- und Gleichtaktpegel an der Netznachbildung ein, aus einer Messung mit einem Modentrenner oder einer Schätzung, als Pegel bei 150 kHz und eine Steigung. Die Dämpfung des Filters wird von jedem abgezogen, und die beiden werden in der Amplitude addiert, was der ungünstigste Fall für die Spannung ist, die ein Zweig der Netznachbildung sieht.", // You enter the unfiltered differential- and common-mode levels at the LISN, from a measurement with a mode separator or an estimate, as a level at 150 kHz and a slope. The filter's loss is subtracted from each, and the two are added in amplitude, which is the worst case for the voltage one LISN arm sees.
  "1fvbri9": "C<sub>Y</sub> ist durch den Ableitstrom begrenzt (siehe die Seite Netzanschluss); einige Nanofarad bringen nur 15–20 dB. Holen Sie die Gleichtaktdämpfung aus der Drossel, oder aus zwei Drosseln in Reihe, wenn C<sub>Y</sub> klein sein muss.", // C<sub>Y</sub> is limited by the earth leakage current (see the mains-port page); a few nanofarads give only 15–20 dB. Get the common-mode loss from the choke, or from two chokes in series if C<sub>Y</sub> must be small.
  "18j0zcj": "Ein C<sub>X</sub> von 0,1 µF hat bei 150 kHz etwa 10 Ω, nicht weniger als die Quellimpedanz eines größeren Netzteils: die Gegentaktdämpfung am unteren Bandende braucht Mikrofarad oder mehr Streuinduktivität.", // A 0.1 µF C<sub>X</sub> is about 10 Ω at 150 kHz, no lower than the source impedance of a larger supply: the differential loss at the bottom of the band needs microfarads or more leakage inductance.
  "ucivp4": "Die Wicklungskapazität legt die Eigenresonanz der Drossel fest; darüber ist die Drossel ein Kondensator. Kammerwicklungen oder eine kleine zweite Drossel helfen über 10 MHz.", // The winding capacitance sets the choke's self-resonance; above it the choke is a capacitor. Sectioned windings or a small second choke help above 10 MHz.
  "1mv5xuu": "Die Filterwirkung über 1 MHz ist vor allem Aufbau: setzen Sie das Filter dorthin, wo das Kabel eintritt, verbinden Sie sein Gehäuse mit dem Chassis und halten Sie Eingangs- und Ausgangsverdrahtung getrennt.", // Filter performance above 1 MHz is mostly layout: mount the filter where the cable enters, bond its case to the chassis, and keep the input and output wiring apart.
  "8n98gu": "Um die Eckfrequenz aus einer geforderten Dämpfung A bei der Frequenz F zu bestimmen: ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (Anh. D.6.1); die Filterseite macht das für ein LC.", // To design the corner frequency from a required attenuation A at frequency F, ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (App. D.6.1); the filter page does this for an LC.
  "12n2rl7": "Das Modell ist linear: der Kern einer echten Drossel verliert Induktivität mit Gleichstrom oder Netzstrom durch eine unsymmetrische Wicklung und mit der Temperatur. Die Zweige der Netznachbildung gelten als ideale 50 Ω // 50 µH; die Geräteimpedanzen sind feste Werte und ändern sich in Wirklichkeit mit Last und Frequenz.", // The model is linear: the core of a real choke loses inductance with DC or mains current through an unbalanced winding, and with temperature. The LISN arms are taken as ideal 50 Ω // 50 µH; the equipment impedances are fixed values, and in reality vary with load and frequency.
  "1qnlwry": "Netzfilter: X-Kondensatoren über der Leitung, eine stromkompensierte Drossel und Y-Kondensatoren gegen Erde", // Mains filter: X capacitors across the line, a common-mode choke, and Y capacitors to earth
  "vo1282": "Netzseite", // LISN side
  "xf0uxa": "Geräteseite", // Equipment side
  "fb4y7h": "Erforderlich, Gegentakt", // Needed, differential
  "1t9yext": "Erforderlich, Gleichtakt", // Needed, common
  "6440zk": "Pegel an der Netznachbildung [dBµV]", // Level at the LISN [dBµV]
  "1dbu010": "Mit dem Filter", // With the filter
  "116sgw3": "Ohne", // Without
  "yepgxx": "Quasi-Spitzenwert-Grenzwert", // Quasi-peak limit
  "17vfris": "Ungünstigste Reserve zum Mittelwert-Grenzwert", // Worst margin to the average limit
  "gu7kb4": "bei #; die Entwurfsreserve ist # dB", // at #; the design margin is # dB
  "wx25g6": "Dämpfung bei #", // Loss at #
  "79w51x": "Gegentakt / Gleichtakt", // differential / common mode
  "1t6bj6q": "Eigenresonanz der Drossel", // Choke self-resonance
  "rw5w97": "darüber ist die Drossel ein Kondensator", // above it the choke is a capacitor
  "126pvot": "Ableitstrom von C<sub>Y</sub>", // Earth leakage of C<sub>Y</sub>
  "171919x": "#, #, +# % Toleranz (Gl. #)", // #, #, +# % tolerance (eq. #)
  "yaxz7p": "bei #; erfüllt die Entwurfsreserve", // at #; meets the design margin
  "1pe788t": "Serienprüfung: die 80/80-Regel", // Production sampling: the 80/80 rule
  "y83qro": "80/80-Regel", // 80/80 rule
  "1vdwfg8": "Ob eine Stichprobe von 3 bis 12 Geräten mit 80 % Vertrauen zeigt, dass 80 % der Produktion den Emissionsgrenzwert einhalten: L ≥ X + k·S aus ihrem Mittelwert und ihrer Standardabweichung, und die in einer Stichprobe zulässigen Ausfälle.", // Whether a sample of 3 to 12 units shows, with 80 % confidence, that 80 % of production meets the emission limit: L ≥ X + k·S from their mean and standard deviation, and the failures allowed in a sample.
  "1srjlye": "Dass ein Gerät die Prüfung besteht, sagt wenig über die nächsten tausend. Das Stichprobenverfahren der CISPR verlangt eine Reserve, die mit der Streuung zwischen den Geräten wächst und mit der Zahl der gemessenen sinkt.", // One unit passing the test says little about the next thousand. The CISPR sampling scheme asks for a margin that grows with the spread between units and shrinks with the number you measured.
  "1sgbyg8": "Gemessene Geräte", // Units measured
  "1ua1sp5": "Gemessene Stichprobe", // Measured sample
  "10whte2": "Mittelwert ihrer Emissionspegel bei der kritischen Frequenz", // Mean of their emission levels at the worst frequency
  "bka8tz": "Standardabweichung zwischen den Geräten", // Standard deviation between the units
  "ngakog": "Grenzwert bei dieser Frequenz", // Limit at that frequency
  "ws0wua": "Geprüfte Geräte (bestanden oder nicht)", // Units tested (pass or fail)
  "1eha2rz": "Ausfälle zählen", // Counting failures
  "1pfmuj6": "Ausgefallene Geräte", // Units that failed
  "1ck3ubf": "5 Geräte, Mittelwert 4 dB unter dem Grenzwert, Streuung 2 dB", // 5 units, mean 4 dB under the limit, spread 2 dB
  "15tfxha": "Gleicher Mittelwert, Streuung 4 dB: durchgefallen", // Same mean, spread 4 dB: fails
  "1496k9y": "Nur 3 Geräte (k = 2,04)", // 3 units only (k = 2.04)
  "1xymh79": "12 Geräte (k = 1,20)", // 12 units (k = 1.20)
  "h6iki8": "Gemessene Pegel", // Measured levels
  "12sg2lz": "Die CISPR-Emissionsnormen zielen darauf, dass mindestens 80 % der Serienproduktion den Grenzwert einhalten, mit 80 % Vertrauen. Mit den Emissionspegeln von n gleichen Geräten, 3 ≤ n ≤ 12, bei der kritischen Frequenz ist das Produkt konform, wenn (Gl. 2.1)", // The CISPR emission standards aim for at least 80 % of series production to meet the limit, with 80 % confidence. With the emission levels of n identical units, 3 ≤ n ≤ 12, at the critical frequency, the product complies if (eq. 2.1)
  "1elcgnh": "k stammt aus der nichtzentralen t-Verteilung und fällt von 2,04 für drei Geräte auf 1,20 für zwölf:", // k comes from the non-central t-distribution and falls from 2.04 for three units to 1.20 for twelve:
  "1vmzzm3": "Geräte, die wenig streuen, brauchen wenig Reserve; Geräte, die stark streuen, brauchen viel. In der Praxis bedeutet die 80/80-Regel, etwa 95 % der Produkte unter dem Grenzwert anzustreben.", // Units that vary little need little margin; units that vary a lot need a lot. In practice, meeting the 80/80 rule means aiming for about 95 % of products within the limit.
  "lprlmi": "Das zweite Verfahren, für Emission und Störfestigkeit gleichermaßen, zählt Geräte, die durchfallen: in einer Stichprobe von n dürfen höchstens c durchfallen (Tabelle 2.1, Binomialverteilung):", // The second scheme, for emissions and immunity alike, counts units that fail: in a sample of n, no more than c may fail (Table 2.1, binomial distribution):
  "qh4wi9": "Die Streuung zwischen Geräten entsteht durch das, was in der Fertigung variiert: Kabelführung, der Kontakt von Schirmen und Dichtungen, Bauteiltoleranzen, die Lage eines Flachbandkabels. Legen Sie diese im Entwurf fest, und die nötige Reserve sinkt.", // The spread between units is set by things that vary in production: cable routing, the contact of screens and gaskets, component tolerances, the lay of a ribbon cable. Fix them in the design, and the margin you need falls.
  "1w3x0a4": "Mehr Geräte zu messen senkt k, aber der eigentliche Gewinn ist eine bessere Schätzung der Streuung.", // Measuring more units lowers k, but the real gain is a better estimate of the spread.
  "14vcotj": "Das Stichprobenverfahren funktioniert nur für Emissionen, die als Pegel gemessen werden; Störfestigkeit wird durch Zählen der Ausfälle beurteilt.", // The sampling scheme only works for emissions measured as levels; immunity is judged by counting failures.
  "12psgkq": "Die Seite zeigt auch den Anteil der Produktion über dem Grenzwert, wenn die Pegel mit dem gemessenen Mittelwert und der gemessenen Streuung normalverteilt sind: eine Schätzung, keine Garantie.", // The page also shows the share of production above the limit if the levels are normally distributed with the measured mean and spread: an estimate, not a guarantee.
  "41ibrz": "Buch: 2.2.4.1 (Fertigungskontrolle, CISPR-Stichprobenverfahren, Gl. 2.1, Tabelle 2.1). Norm: CISPR 16-4-3 (statistische Betrachtungen zur Konformität von Serienprodukten).", // Book: 2.2.4.1 (production control, CISPR sampling schemes, eq. 2.1, Table 2.1). Standard: CISPR 16-4-3 (statistical considerations for compliance of mass-produced products).
  "1cycgiq": "Emissionspegel [dBµV(/m)]", // Emission level [dBµV(/m)]
  "1ebesrb": "Anteil der Produktion je dB", // Share of production per dB
  "176990d": "Pegel", // level
  "1chg6kw": "Geschätzte Streuung der Produktion", // Estimated spread of production
  "1rty8kq": "Über dem Grenzwert", // Above the limit
  "1tuwo9g": "X + kS", // X + kS
  "183lcrz": "k·S mit S = # dB", // k·S with S = # dB
  "15b3egl": "Ihre Reserve # dB", // your margin # dB
  "764yxq": "Gemessene Geräte, n", // Units measured, n
  "2tgckh": "Nötige Reserve unter dem Grenzwert [dB]", // Margin needed below the limit [dB]
  "11i5g05": "erfüllt die #/#-Regel: # dB unter dem Grenzwert", // meets the #/# rule: # dB below the limit
  "gc2id7": "Faktor k", // Factor k
  "9g5l12": "für # Geräte", // for # units
  "1p6h79c": "Nötige Reserve", // Margin needed
  "1ljl1g3": "Ihr Mittelwert liegt # dB unter dem Grenzwert", // your mean is # dB below the limit
  "cpqet6": "Höchster Mittelwert, der besteht", // Highest mean that passes
  "1cgxvpd": "mit dieser Streuung und # Geräten", // with this spread and # units
  "ykglol": "Anteil der Produktion über dem Grenzwert", // Share of production above the limit
  "1eswivb": "wenn die Pegel normalverteilt sind", // if the levels are normally distributed
  "4r9t0m": "# ausgefallen; Tabelle # erlaubt # von #", // # failed; Table # allows # in #
  "r99n4s": "bestanden", // passes
  "djmr5o": "überschreitet den Grenzwert um # dB", // exceeds the limit by # dB
  "1xpjr3w": "Messbandbreite, Detektor und Messzeit", // Receiver bandwidth, detector and scan time
  "d8alld": "Messzeit", // Scan time
  "1bxtibi": "Wie sich das Grundrauschen und die Anzeige schmalbandiger und breitbandiger Signale mit der Messbandbreite ändern und wie lange eine schrittweise Messung mit jedem Detektor dauert, aus den Bandbreiten und Detektorzeitkonstanten der CISPR 16.", // How the noise floor and the reading of narrowband and broadband signals change with the measuring bandwidth, and how long a stepped scan takes with each detector, from the CISPR 16 bandwidths and detector time constants.
  "1lrrevd": "Ein schmalbandiges Signal zeigt in jeder Bandbreite denselben Wert; Rauschen und Impulse zeigen in einer breiteren mehr. Und eine Quasi-Spitzenwert-Messung, die in halben Bandbreiten schreitet und lange genug für den Detektor verweilt, dauert allein über das leitungsgebundene Band fast eine Stunde.", // A narrowband signal reads the same in any bandwidth; noise and impulses read higher in a wider one. And a quasi-peak scan, stepping at half the bandwidth and dwelling long enough for the detector, takes close to an hour over the conducted band alone.
  "4uxrcp": "Startfrequenz", // Start frequency
  "u9kkco": "Messung", // Scan
  "1bs6yfb": "Stoppfrequenz", // Stop frequency
  "1f63eg8": "Messbandbreite (6 dB)", // Measuring bandwidth (6 dB)
  "14xj8og": "200 Hz (Band A)", // 200 Hz (band A)
  "b6k511": "9 kHz (Band B)", // 9 kHz (band B)
  "1ffjcxe": "120 kHz (Bänder C und D)", // 120 kHz (bands C and D)
  "d8xany": "Schrittweite als Anteil der Bandbreite", // Step size, as a fraction of the bandwidth
  "8bmotu": "Spitzenwert", // Peak
  "38tski": "Quasi-Spitzenwert", // Quasi-peak
  "jzhdjc": "Mittelwert", // Average
  "l2ty4s": "Verweilzeit je Frequenz", // Dwell time at each frequency
  "1dj0fi0": "Zahl der Positionen (Höhen × Winkel × Polarisationen)", // Number of positions (heights × angles × polarisations)
  "jziar6": "Rauschmaß des Empfängers", // Receiver noise figure
  "177ed2m": "Signale", // Signals
  "n8pmp": "Pegel des schmalbandigen Signals", // Narrowband signal level
  "g0om8z": "Breitbandiges Signal, Anzeige in der gewählten Bandbreite", // Broadband signal, reading in the chosen bandwidth
  "f9y3pl": "Buch: Quasi-Spitzenwert 150 kHz – 30 MHz, 3 Zeitkonstanten (53 min)", // Book: quasi-peak 150 kHz – 30 MHz, 3 time constants (53 min)
  "1dwwkzb": "Spitzenwert-Vormessung 30 MHz – 1 GHz, 4 Höhen × 8 Winkel × 2 Polarisationen", // Peak prescan 30 MHz – 1 GHz, 4 heights × 8 angles × 2 polarisations
  "1obs28d": "Quasi-Spitzenwert 30 MHz – 1 GHz, 1 s bei unbekannten Signalen", // Quasi-peak 30 MHz – 1 GHz, 1 s on unknown signals
  "1g15zdv": "Mittelwert 150 kHz – 30 MHz, 1 ms Verweilzeit", // Average 150 kHz – 30 MHz, 1 ms dwell
  "12tygm4": "Spitzenwert 1 – 6 GHz, 1 MHz Bandbreite", // Peak 1 – 6 GHz, 1 MHz bandwidth
  "pqecft": "Bandbreite und Rauschen", // Bandwidth and noise
  "oeiz2q": "Die Rauschleistung in einem Empfänger wächst mit seiner Bandbreite (Gl. 6.1); sein Grundrauschen an einem 50-Ω-Eingang ist", // The noise power in a receiver grows with its bandwidth (eq. 6.1); its floor in a 50 Ω input is
  "1b2wvc2": "von 10 kHz auf 120 kHz hebt es also um 10,8 dB an, und von 9 kHz um 11,2 dB. Ein schmalbandiges Signal (eine Taktoberschwingung) passt in die Bandbreite und zeigt in jeder Bandbreite denselben Wert. Ein breitbandiges Signal ist breiter als die Bandbreite: zufälliges Rauschen zeigt je Dekade Bandbreite 10 dB mehr, Impulse mit einer Folgefrequenz unter der Bandbreite 20 dB mehr, weil das Filter des Empfängers jeden Impuls in einen Puls verwandelt, dessen Höhe mit der Bandbreite wächst.", // so going from 10 kHz to 120 kHz raises it by 10.8 dB, and from 9 kHz by 11.2 dB. A narrowband signal (a clock harmonic) fits inside the bandwidth and reads the same in any bandwidth. A broadband signal spreads wider than the bandwidth: random noise reads 10 dB higher per decade of bandwidth, and impulses with a repetition rate below the bandwidth 20 dB higher, because the receiver's filter turns each impulse into a pulse whose height grows with the bandwidth.
  "160umau": "Band", // Band
  "198uyr6": "Bereich", // Range
  "5lc0i": "Bandbreite", // Bandwidth
  "n11lt4": "QP-Ladezeit", // QP charge
  "1n43ny4": "QP-Entladezeit", // QP discharge
  "1m4qnl2": "Überlastfaktor", // Overload factor
  "13e9kb7": "Tabelle 6.1, Quasi-Spitzenwert-Detektor nach CISPR 16-1-1. Über 1 GHz werden nur Spitzen- und Mittelwertdetektoren verwendet, mit 1 MHz Bandbreite.", // Table 6.1, CISPR 16-1-1 quasi-peak detector. Above 1 GHz only peak and average detectors are used, with a 1 MHz bandwidth.
  "10lbhbx": "Schritte von etwa der halben Bandbreite (0,6 ist das Optimum für die CISPR-Filterform) decken das Band lückenlos ab. Ein Quasi-Spitzenwert-Detektor braucht etwa drei Entladezeitkonstanten zum Einschwingen, was über 150 kHz – 30 MHz in Schritten von 4,5 kHz 53 Minuten ergibt; bei unbekannten Signalen empfiehlt das Buch mindestens 1 s. Ein Mittelwertdetektor braucht nur etwa 1 ms, wo es darauf ankommt, oberhalb einer Folgefrequenz von 1,8 kHz.", // Stepping at about half the bandwidth (0.6 is the optimum for the CISPR filter shape) covers the band without gaps. A quasi-peak detector needs about three discharge time constants to settle, which over 150 kHz – 30 MHz in 4.5 kHz steps gives 53 minutes; for unknown signals the book recommends at least 1 s. An average detector needs only about 1 ms where it matters, above a repetition rate of 1.8 kHz.
  "1gf55of": "Messen Sie schnell mit dem Spitzenwertdetektor und dann nur die Frequenzen nahe am Grenzwert mit Quasi-Spitzen- und Mittelwert: die Spitzenwertanzeige ist nie kleiner als beide.", // Scan fast with the peak detector, then measure only the frequencies close to the limit with quasi-peak and average: the peak reading is never lower than either.
  "1qxx447": "Bei einer Strahlungsmessung wird die Messzeit mit jeder Antennenhöhe, jedem Drehtischwinkel und jeder Polarisation multipliziert; eine Spitzenwert-Vormessung macht das praktikabel.", // On a radiated test the scan time is multiplied by every antenna height, turntable angle and polarisation; a peak prescan makes that practical.
  "1ql5zlz": "Eine schmalere Bandbreite senkt das Grundrauschen, aber nicht ein schmalbandiges Signal: nutzen Sie das, um zu unterscheiden, ob ein Signal echt oder Rauschen ist. Die Konformitätsmessung muss die Bandbreite der Norm verwenden.", // A narrower bandwidth lowers the noise floor but does not lower a narrowband signal: use it to tell whether a signal is real or noise. The compliance measurement must use the standard's bandwidth.
  "6s3ph4": "Signale, die kommen und gehen (ein Burst alle paar Sekunden), brauchen eine Verweilzeit, die mindestens so lang ist wie ihre Wiederholperiode, sonst verpasst eine langsame Messung sie.", // Signals that come and go (a burst every few seconds) need a dwell time at least as long as their repetition period, or a slow scan will miss them.
  "u24cy5": "Die breitbandigen Anzeigen folgen den idealen Steigungen für zufälliges Rauschen und für Impulse mit einer Folgefrequenz weit unter der Bandbreite. Echte Signale liegen dazwischen, und Quasi-Spitzen- und Mittelwertdetektor gewichten impulsartige Signale nach ihrer Folgefrequenz (Abb. 6.3).", // The broadband readings follow the ideal slopes for random noise and for impulses with a repetition rate well below the bandwidth. Real signals lie in between, and the quasi-peak and average detectors weight impulsive signals by their repetition rate (Fig. 6.3).
  "1e4umov": "Buch: 6.1.3.1 (Bandbreite, Gl. 6.1, Tabelle 6.1), 6.1.3.2 (Detektoren, Abb. 6.3), 6.1.3.4 (Messzeit, Gl. 6.2). Empfänger: CISPR 16-1-1.", // Book: 6.1.3.1 (bandwidth, eq. 6.1, Table 6.1), 6.1.3.2 (detectors, Fig. 6.3), 6.1.3.4 (measurement time, eq. 6.2). Receiver: CISPR 16-1-1.
  "7oz141": "Messbandbreite [Hz]", // Measuring bandwidth [Hz]
  "a2oiva": "Anzeige [dBµV]", // Reading [dBµV]
  "vds2b7": "Schmalbandiges Signal", // Narrowband signal
  "z4uoz5": "Zufälliges Rauschen (# dB/Dekade)", // Random noise (# dB/decade)
  "l4in7w": "Impulse (# dB/Dekade)", // Impulses (# dB/decade)
  "7exxa0": "Grundrauschen des Empfängers", // Receiver noise floor
  "j9s4qh": "Verweilzeit [s]", // Dwell time [s]
  "hpv3mc": "Messzeit [s]", // Scan time [s]
  "14pf2i3": "Verweilzeit", // dwell
  "1xw3q0w": "Dieser Bereich und Schritt", // This span and step
  "m2k5fc": "# Frequenzen × #", // # frequencies × #
  "1mxszis": "Schritte", // Steps
  "d7715q": "je # über #", // # each over #
  "114cafj": "Grundrauschen", // Noise floor
  "1nrig7u": "in # mit NF # dB; # → # bringt # dB (Gl. #)", // in # with NF # dB; # → # adds # dB (eq. #)
  "1l4s7sj": "CISPR-Band am Start", // CISPR band at the start
  "1tno274": "Bandbreite #; Quasi-Spitzenwert-Entladung #, # Zeitkonstanten #", // bandwidth #; quasi-peak discharge #, # time constants #
  "1ypg3ss": "dieses Band verlangt #", // this band asks for #
  "l6s4bn": "wie die Norm verlangt", // as the standard asks
  "1b08ako": "# je Position × # Positionen", // # per position × # positions
  "11pz3md": "Bandbreite #; nur Spitzen- und Mittelwert", // bandwidth #; peak and average only
  "1w7po8r": "nicht die Bandbreite der Norm", // not the standard bandwidth
  "mui74f": "Transientenschutz: Varistor, TVS-Diode, Gasableiter", // Transient suppressors: varistor, TVS diode, gas tube
  "3602g8": "Überspannungsschutz", // Suppressors
  "1wpb3wi": "Strom, Begrenzungsspannung und Energie eines Varistors, einer TVS-Diode oder eines Gasableiters bei einem Surge oder einer Ringwelle, gegen die Quellimpedanz gelöst, mit den Prüfungen von Betriebsspannung, Nennwerten und dem, was die geschützte Schaltung verträgt.", // The current, clamping voltage and energy of a varistor, a TVS diode or a gas discharge tube in a surge or ring wave, solved against the source impedance, with the checks on working voltage, ratings and what the protected circuit can withstand.
  "5xhnbz": "Ein Schutzelement muss bei der höchsten Betriebsspannung unauffällig bleiben, dann den Transienten unter das begrenzen, was die Schaltung verträgt, und die aufgenommene Energie überstehen. Die Quellimpedanz des Transienten bestimmt den Strom.", // A suppressor must stay out of the way at the highest working voltage, then clamp the transient below what the circuit can take, and survive the energy it absorbs. The source impedance of the transient decides the current.
  "bq9bz1": "Transient", // Transient
  "13u0pc": "Surge 1,2/50 µs – 8/20 µs (IEC 61000-4-5)", // Surge 1.2/50 µs – 8/20 µs (IEC 61000-4-5)
  "18t9bn7": "Ringwelle 0,5 µs – 100 kHz (IEEE C62.41)", // Ring wave 0.5 µs – 100 kHz (IEEE C62.41)
  "gbmer0": "Leerlauf-Scheitelspannung", // Open-circuit peak voltage
  "6uxaor": "Quellimpedanz (2, 12 oder 42 Ω für IEC; 30 Ω oder 12 Ω für die Ringwelle)", // Source impedance (2, 12 or 42 Ω for IEC; 30 Ω or 12 Ω for the ring wave)
  "13o5dor": "Schutzelement", // Suppressor
  "sioclm": "Metalloxid-Varistor", // Metal-oxide varistor
  "cuzf6e": "TVS-(Z-)Diode", // TVS (zener) diode
  "1mxzmg4": "Gasableiter", // Gas discharge tube
  "s9fcsi": "Varistorspannung bei 1 mA oder Durchbruchspannung der TVS-Diode", // Varistor voltage at 1 mA, or TVS breakdown voltage
  "1ofav8n": "Begrenzungsspannung beim Prüfstrom (Datenblatt)", // Clamping voltage at the test current (datasheet)
  "qxfycf": "Prüfstrom für die Begrenzungsspannung", // Test current for the clamping voltage
  "17r88bw": "Gasableiter: Ansprechstoßspannung", // Gas tube: impulse sparkover voltage
  "1cxdpbw": "Gasableiter: Bogenspannung", // Gas tube: arc voltage
  "abtala": "Nennstoßstrom, 8/20 µs", // Rated peak current, 8/20 µs
  "1blhszr": "Nennenergie", // Rated energy
  "26j8y6": "Die Betriebsspannung ist", // Working voltage is
  "2387oz": "Netzwechselspannung, effektiv", // AC mains, rms
  "1tfy21g": "Gleichspannung oder Signal, Scheitelwert", // DC or signal, peak
  "dmckg6": "Höchste Betriebsspannung", // Highest working voltage
  "1xcxz5g": "Spannung, die die geschützte Schaltung verträgt", // Voltage the protected circuit withstands
  "ivgsw5": "Induktivität der Anschlüsse und Leiterbahnen des Schutzelements", // Inductance of the suppressor leads and tracks
  "1gjgkvf": "Netz, 2 kV Leitung gegen Leitung (2 Ω), 275-V-Varistor", // Mains, 2 kV line to line (2 Ω), 275 V varistor
  "lys2ms": "Netz, 4 kV Leitung gegen Erde (12 Ω), 275-V-Varistor", // Mains, 4 kV line to earth (12 Ω), 275 V varistor
  "6wydyw": "Buch Tabelle 13.3: langer Abzweigstromkreis, 6 kV / 200 A Ringwelle, 500 V Begrenzung", // Book Table 13.3: long branch circuit, 6 kV / 200 A ring wave, 500 V clamp
  "1ioyn8r": "Buch Tabelle 13.3: Hauptzuleitung, 6 kV / 3 kA, 8/20 µs, 500 V Begrenzung", // Book Table 13.3: major feeder, 6 kV / 3 kA, 8/20 µs, 500 V clamp
  "z6woy9": "24-V-DC-Eingang, 1 kV über 42 Ω, 33-V-TVS-Diode", // 24 V DC input, 1 kV over 42 Ω, 33 V TVS diode
  "1rzx66n": "Signalleitung im Freien, 4 kV über 42 Ω, 230-V-Gasableiter", // Outdoor signal line, 4 kV over 42 Ω, 230 V gas tube
  "1rn3fyr": "Lastgerade und Begrenzung", // Load line and clamp
  "fmmol1": "Das Schutzelement liegt quer über der Leitung (Abb. 13.33). Der Transientengenerator ist eine Leerlaufspannung v(t) hinter einer Quellimpedanz Z<sub>S</sub>, sodass der Strom in jedem Augenblick gelöst wird", // The suppressor sits across the line (Fig. 13.33). The transient generator is an open-circuit voltage v(t) behind a source impedance Z<sub>S</sub>, so at every instant the current solves
  "wjhh9n": "mit der Kennlinie des Bauteils: ein Varistor ist ein Potenzgesetz durch seine zwei Datenblattpunkte, eine TVS-Diode eine Durchbruchspannung plus ein differentieller Widerstand, und ein Gasableiter ist offen, bis die Spannung seine Ansprechspannung erreicht, dann ein Lichtbogen von etwa 20 V.", // with the device's characteristic: a varistor is a power law through its two datasheet points, a TVS diode a breakdown voltage plus a dynamic resistance, and a gas tube is open until the voltage reaches its sparkover voltage, then an arc of about 20 V.
  "1vn79ar": "Die vom Bauteil aufgenommene Energie ist ∫ V<sub>clamp</sub>·i dt. Der Surge ist die Hybridwelle der IEC 61000-4-5: ihr Kurzschlussstrom, 8/20 µs, treibt das Bauteil, und ihre Leerlaufspannung, 1,2/50 µs, ist das, was die Schaltung sieht, bevor das Bauteil leitet. Die Ringwelle ist die 0,5 µs – 100 kHz-Welle der IEEE C62.41 für Netzinstallationen in Gebäuden.", // The energy the device absorbs is ∫ V<sub>clamp</sub>·i dt. The surge is the IEC 61000-4-5 combination wave: its short-circuit current, 8/20 µs, drives the device, and its open-circuit voltage, 1.2/50 µs, is what the circuit sees before the device conducts. The ring wave is the 0.5 µs – 100 kHz wave of IEEE C62.41 for indoor mains wiring.
  "b5bdpp": "Die drei Prüfungen", // The three checks
  "1rdo06v": "1. Bei der höchsten Betriebsspannung darf das Bauteil nicht leiten: der Leckstrom des Varistors im Scheitel sollte weit unter 1 mA liegen, der Durchbruch der TVS-Diode über dem Scheitel. 2. Die Begrenzungsspannung plus L·di/dt über den Anschlüssen muss unter dem bleiben, was die geschützte Schaltung verträgt. 3. Spitzenstrom und Energie müssen innerhalb der Nennwerte des Bauteils liegen, mit Reserve für wiederholte Surges.", // 1. At the highest working voltage the device must not conduct: the varistor's leakage at the crest should be well below 1 mA, the TVS's breakdown above the crest. 2. The clamping voltage, plus L·di/dt across the leads, must stay below what the protected circuit withstands. 3. The peak current and energy must be within the device's ratings, with margin for repeated surges.
  "1m2zofh": "Typ", // Type
  "149rxdd": "Leckstrom", // Leakage
  "i4rped": "Folgestrom", // Follow current
  "17on9oi": "Begrenzungsspannung", // Clamp voltage
  "nrnldq": "Ansprechzeit", // Response
  "1uco6eo": "ZnO-Varistor", // ZnO varistor
  "1fzsi68": "mäßig", // moderate
  "r90oai": "nein", // no
  "ew9h86": "mittel", // medium
  "h5yol9": "hoch", // high
  "6lgzr": "Z-Diode (TVS)", // Zener (TVS)
  "m0aa9t": "niedrig", // low
  "12ztmh": "niedrig bis mittel", // low to medium
  "pr3cf": "schnell", // fast
  "rvgw7n": "Funkenstrecke, Gasableiter", // Spark gap, GDT
  "12osqxv": "null", // zero
  "ltbyq8": "ja", // yes
  "y1b0r5": "hohe Zündung, niedrige Begrenzung", // high ignition, low clamp
  "zxftdv": "sehr niedrig", // very low
  "ueleig": "langsam", // slow
  "18mrwwj": "Tabelle 13.4 des Buchs. Tabelle 13.3 empfiehlt, für 0,8 J (lange Abzweigstromkreise, 6 kV / 200 A Ringwelle, 500 V Begrenzung) und 40 J (Hauptzuleitungen, 6 kV / 3 kA, 8/20 µs) auszulegen: mehr, als dieses Wellenformmodell für dieselbe Begrenzung ergibt, die Werte des Buchs enthalten also Reserve.", // Table 13.4 of the book. Table 13.3 suggests designing for 0.8 J (long branch circuits, 6 kV / 200 A ring wave, 500 V clamp) and 40 J (major feeders, 6 kV / 3 kA, 8/20 µs): more than this waveform model gives for the same clamp, so the book's figures include margin.
  "1yaxibl": "Setzen Sie das Schutzelement dorthin, wo der Transient eintritt, mit kurzen, direkten Verbindungen zur Leitung und zur Masse, auf die es ableitet: 1 cm Anschlussdraht sind etwa 10 nH.", // Put the suppressor where the transient enters, with short, direct connections to the line and to the ground it diverts to: 1 cm of lead is about 10 nH.
  "1dp6evs": "Kombinieren Sie Typen für Leitungen, die Blitzeinwirkungen sehen: einen Gasableiter für die Energie, einen Längswiderstand oder eine Induktivität, dann eine TVS-Diode, die begrenzt, was an der langsamen Zündung des Ableiters vorbeikommt.", // Combine types for lines that see lightning: a gas tube to take the energy, a series resistor or inductor, then a TVS diode to clamp what gets past the tube's slow ignition.
  "1yyztxv": "Ein Gasableiter über einer Netz- oder einer gespeisten Gleichstromleitung leitet nach dem Surge weiter, weil seine Bogenspannung unter der Versorgung liegt: schalten Sie einen Varistor in Reihe.", // A gas tube across a mains or a powered DC line keeps conducting after the surge, because its arc voltage is below the supply: put a varistor in series with it.
  "1a69xgd": "Ein Varistor altert mit jedem großen Surge, und sein Leckstrom steigt. Wählen Sie einen, der für weit mehr Surges ausgelegt ist, als die Prüfung anlegt, und sichern Sie ihn ab, damit ein Ausfall nicht zum Brand wird.", // A varistor ages with every large surge and its leakage rises. Choose one rated for many more surges than the test applies, and fuse it so that a failure does not become a fire.
  "7k4bka": "Schutzelemente gegen Erde am Netz erhöhen den Ableitstrom und brauchen eventuell die Zulassung nach der Sicherheitsnorm.", // Earthed suppressors on the mains add to the leakage current and may need the safety standard's approval.
  "2l85mf": "Der Generator wird als seine Leerlaufspannung und sein Kurzschlussstrom hinter einem Widerstand modelliert; der echte Hybridgenerator ist ein RLC-Netzwerk, und seine Wellenformen ändern sich mit der Last. Die Bauteilmodelle sind an zwei Datenblattpunkte angepasst und vernachlässigen Temperatur, Alterung und das Überschwingen der Ansprechzeit eines Varistors. Prüfen Sie das Ergebnis mit den Auswahldaten des Herstellers.", // The generator is modelled as its open-circuit voltage and short-circuit current behind a resistance; the real hybrid generator is an RLC network and its waveforms change with the load. The device models are fitted to two datasheet points and ignore temperature, ageing and the overshoot of a varistor's response. Check the result with the device maker's selection data.
  "mu3di4": "Buch: 13.2.5 (Transientenschutz, Abb. 13.32–13.33, Tabellen 13.3–13.4), 13.2.5.1 (Aufbau, Abb. 13.34), 10.3.2 (Transienten). Wellenformen: IEC 61000-4-5:2014, IEEE C62.41.2-2002.", // Book: 13.2.5 (transient suppression, Figs. 13.32–13.33, Tables 13.3–13.4), 13.2.5.1 (layout, Fig. 13.34), 10.3.2 (transients). Waveforms: IEC 61000-4-5:2014, IEEE C62.41.2-2002.
  "1isg3m": "verträgt #", // withstand #
  "1h2sxt6": "Ohne Schutzelement", // Without the suppressor
  "1p4s9r2": "Über der geschützten Schaltung", // Across the protected circuit
  "1he9zbi": "Strom im Schutzelement", // Suppressor current
  "v5omew": "Kennlinie des Bauteils", // Device characteristic
  "16l8ik7": "Lastgerade der Quelle im Scheitel", // Source load line at the peak
  "7k2vv9": "Spitze über der geschützten Schaltung", // Peak across the protected circuit
  "jeuphh": "Begrenzung # + L·di/dt #; verträgt #", // clamp # + L·di/dt #; withstands #
  "1k2feh8": "Nennwert #; Kurzschluss #", // rated #; short-circuit #
  "okrwnj": "Aufgenommene Energie", // Energy absorbed
  "1ecinml": "Nennwert # J", // rated # J
  "a3kybe": "Bei der Betriebsspannung", // At the working voltage
  "11yjdlz": "Leckstrom im Betriebsscheitel #; halten Sie ihn unter #", // leakage at the working peak #; keep it below #
  "9c7pnc": "Steilstes di/dt", // Steepest di/dt
  "dx5bxq": "# über # nH Anschlüssen", // # across # nH of leads
  "1iscze4": "Durchbruch # gegen # × den Betriebsscheitel #", // breakdown # against # × the working peak #
  "115f9rj": "OK", // OK
  "1do0dss": "Bogen des Gasableiters", // Gas tube arc
  "19pdux2": "die Bogenspannung liegt über der Betriebsspannung, also erlischt der Bogen", // the arc voltage is above the working voltage, so the arc goes out
  "1p5ask9": "der Bogen (#) liegt unter dem Betriebsscheitel #: schalten Sie einen Varistor oder eine Strombegrenzung in Reihe", // the arc (#) is below the working peak #: put a varistor or a current limit in series
  "ezra9h": "Folgestrom", // follow current
  "1belcez": "Spektrum einer gemessenen Wellenform", // Spectrum of a measured waveform
  "qyz9ht": "Wellenformspektrum", // Waveform spectrum
  "6vjjze": "Fügen Sie eine Periode einer Wellenform von einem Oszilloskop ein oder laden Sie sie (CSV) und erhalten Sie ihr Oberschwingungsspektrum, verglichen mit der Hüllkurve des passenden Trapezes: was Nachschwingen und Überschwingen zu den Emissionen beitragen.", // Paste or load one period of a waveform from an oscilloscope (CSV) and get its harmonic spectrum, compared with the envelope of the trapezoid that fits it: what ringing and overshoot add to the emissions.
  "1o1pqjw": "Das Trapezmodell liefert die Hüllkurve einer idealen Flanke. Eine echte Wellenform schwingt nach, überschwingt und hat einen langsamen Ausläufer, und das zeigt sich als Spitzen über der Hüllkurve bei der Nachschwingfrequenz.", // The trapezoid model gives the envelope of an ideal edge. A real waveform rings, overshoots and has a slow tail, and these show up as peaks above the envelope at the ringing frequency.
  "hki9qd": "Daten", // Data
  "e5so1x": "Eingefügte oder geladene Abtastwerte", // Pasted or loaded samples
  "1r68w0j": "Beispiel: Takt mit Nachschwingen", // Example: clock with ringing
  "auuzp5": "Beispiel: Schaltknoten eines Wandlers", // Example: converter switch node
  "1bi2j44": "Beispiel: ideales Trapez", // Example: ideal trapezoid
  "1m8wyo9": "Abtastabstand, wenn es nur eine Spalte gibt", // Sample spacing, if there is only one column
  "5y7py5": "Die Abtastwerte sind", // The samples are
  "ihq7ju": "Multiplizieren mit (Tastkopfverhältnis, Shunt 1/R)", // Multiply by (probe ratio, shunt 1/R)
  "y3nm7b": "Die Aufzeichnung ist", // The record is
  "prbm3g": "Genau eine Periode (kein Fenster)", // Exactly one period (no window)
  "ygd7": "Nicht genau eine Periode (Hann-Fenster)", // Not exactly one period (Hann window)
  "1cge0hu": "Abzulesende Frequenz", // Frequency to read
  "16kzus1": "Beispiel: 25-MHz-Takt mit Nachschwingen bei 600 MHz", // Example: 25 MHz clock with ringing at 600 MHz
  "1oyrsvb": "Beispiel: Schaltknoten eines 100-kHz-Wandlers, 48 V", // Example: switch node of a 100 kHz converter, 48 V
  "19hsl4": "Beispiel: ideales Trapez, 10 MHz, 5-ns-Flanken", // Example: ideal trapezoid, 10 MHz, 5 ns edges
  "ss6w08": "Eigene Abtastwerte, von einem 10:1-Tastkopf", // Your own samples, from a probe 10:1
  "1f23npf": "Von Abtastwerten zu Oberschwingungen", // From samples to harmonics
  "h6dom9": "Ist die Aufzeichnung eine Periode T einer sich wiederholenden Wellenform, liefert die diskrete Fouriertransformation ihrer N Abtastwerte direkt die Fourierreihe aus Anh. D.7: Oberschwingung n liegt bei n/T, und ihre Scheitelamplitude ist", // If the record is one period T of a repetitive waveform, the discrete Fourier transform of its N samples gives the Fourier series of App. D.7 directly: harmonic n lies at n/T, and its peak amplitude is
  "11hhndo": "Die Abtastwerte werden auf eine Zweierpotenz umgetastet und mit einer FFT transformiert. Die höchste Frequenz ist die halbe Abtastrate; für eine Flanke mit der Anstiegszeit t<sub>r</sub> tasten Sie mindestens alle t<sub>r</sub>/5 ab, um das Spektrum bis 1/πt<sub>r</sub> und darüber zu sehen.", // The samples are resampled to a power of two and transformed with an FFT. The highest frequency is half the sample rate; for an edge of rise time t<sub>r</sub>, sample at least every t<sub>r</sub>/5 to see the spectrum to 1/πt<sub>r</sub> and beyond.
  "1e8rfj8": "Das angepasste Trapez", // The fitted trapezoid
  "xyyz3p": "Aus den Abtastwerten misst die Seite die Spitze-Spitze-Amplitude, die 10–90-%-Anstiegs- und Abfallzeiten und die Breite bei halber Amplitude und zeichnet die Hüllkurve des Trapezes mit diesen Werten (§12.1.1): flach bis 1/(πτ), −20 dB/Dekade bis 1/(πt<sub>r</sub>), dann −40 dB/Dekade. Wo die echten Oberschwingungen darüber steigen, erzeugt etwas in der Wellenform, das das Trapez nicht hat, meist Nachschwingen, die Emissionen.", // From the samples, the page measures the peak-to-peak amplitude, the 10–90 % rise and fall times and the width at half amplitude, and draws the envelope of the trapezoid with those values (§12.1.1): flat to 1/(πτ), −20 dB/decade to 1/(πt<sub>r</sub>), then −40 dB/decade. Where the real harmonics rise above it, something in the waveform that the trapezoid does not have, usually ringing, is making the emissions.
  "1j6xi6k": "Eine Periode oder nicht", // One period or not
  "1o4o3ab": "Ist die Aufzeichnung nicht genau eine Periode, fügt der Sprung zwischen ihrem Ende und ihrem Anfang eine falsche Flanke hinzu, und die Oberschwingungen verschmieren. Ein Hann-Fenster läuft an beiden Enden auf null aus und verbirgt den Sprung, auf Kosten breiterer Spitzen; die Amplituden sind um den Verlust des Fensters korrigiert.", // If the record is not exactly one period, the jump between its end and its start adds a false edge, and the harmonics smear. A Hann window tapers both ends to zero and hides the jump, at the cost of wider peaks; the amplitudes are corrected for the window's loss.
  "44v2an": "Messen Sie mit einer kurzen Massefeder am Tastkopf, nicht mit der langen Masseleitung: deren Induktivität schwingt mit der Kapazität des Tastkopfs bei einigen hundert MHz und fügt eine Spitze hinzu, die nicht in der Schaltung ist.", // Measure with a short ground spring on the probe, not the long ground lead: the lead's inductance rings with the probe's capacitance at a few hundred MHz and adds a peak that is not in the circuit.
  "e9h1zi": "Nachschwingen an einem Schaltknoten zeigt sich als Spitze bei der Nachschwingfrequenz, weit über der Hüllkurve des Trapezes. Ein Snubber oder ein Gatewiderstand, der es dämpft, senkt die Emissionen dort stärker als eine langsamere Flanke.", // Ringing at a switch node shows as a peak at the ringing frequency, well above the trapezoid's envelope. A snubber or a gate resistor that damps it lowers the emissions there more than a slower edge would.
  "16zzqf1": "Für einen Strom messen Sie über einem bekannten Shunt oder mit einer Stromzange und geben ihren Übertragungsfaktor als Multiplikator ein.", // For a current, measure across a known shunt or with a current probe, and enter its transfer factor as the multiplier.
  "1ntqdki": "Die Pegel sind die Amplituden der Oberschwingungen der Wellenform selbst, in dBµV (oder dBµA). Was an einer Netznachbildung oder einer Antenne erscheint, hängt vom Kopplungspfad ab; nutzen Sie dafür die Emissionsabschätzung oder das Modell der Netznachbildung. Ein Empfänger mit 9 oder 120 kHz Bandbreite addiert die Oberschwingungen, die in seine Bandbreite fallen.", // The levels are the amplitudes of the harmonics of the waveform itself, in dBµV (or dBµA). What appears at a LISN or an antenna depends on the coupling path; use the emissions estimate or the LISN model for that. A receiver with a 9 or 120 kHz bandwidth adds harmonics that fall in its bandwidth.
  "18n7tcs": "Buch: Anh. D.7 (Fourierreihe), 12.1.1 (das Trapezspektrum, Abb. 12.1).", // Book: App. D.7 (Fourier series), 12.1.1 (the trapezoid spectrum, Fig. 12.1).
  "110bbeh": "Ein Beispiel wird gezeigt; tippen oder fügen Sie in das Feld ein, um eigene Daten zu verwenden.", // Showing an example; type or paste into the box to use your own.
  "1gqbz4y": "Wert [V]", // Value [V]
  "15s7j2r": "Hüllkurve des angepassten Trapezes", // Envelope of the fitted trapezoid
  "yx9tlm": "Oberschwingung nächst der abzulesenden Frequenz", // Harmonic nearest the frequency to read
  "1gkle8k": "Oberschwingung # bei #: #", // harmonic # at #: #
  "u7dqkv": "Periode #, # Abtastwerte alle #; bis #", // period #, # samples every #; up to #
  "1400ty1": "Angepasstes Trapez", // Fitted trapezoid
  "vmjiwa": "Dach bis Basis (Spitze-Spitze #); Anstieg #, Abfall #, Tastgrad # %", // top to base (peak to peak #); rise #, fall #, duty # %
  "311zvc": "Am weitesten über der Hüllkurve", // Most above the envelope
  "nxymfl": "bei #: Nachschwingen oder Überschwingen", // at #: ringing or overshoot
  "18rwzao": "Abtastung", // Sampling
  "91zn5b": "# Abtastwerte auf der steigenden Flanke; # oder mehr sind nötig", // # samples on the rising edge; # or more are needed
  "jah40q": "Fügen Sie mindestens 8 Abtastwerte ein oder wählen Sie ein Beispiel.", // Paste at least 8 samples, or choose an example.
  "y1y3f2": "Keine Daten", // No data
  "13ra6vw": "Abtastwerte", // Samples
  "fcp9vz": "Wellenform einfügen oder laden", // paste or load a waveform
  "1gsctfp": "Wert [A]", // Value [A]
  "1dw4k8q": "Strom", // Current
  // v1.4
  "yxhccj": "In einem Satz", // In one sentence
  "pcl1hg": "Weiter mit", // Continue with
  "1yc7mn1": "Erst schätzen, dann prüfen", // Predict, then check
  "1c7r8bb": "Ausprobieren", // Try it
  "ootbe7": "Nochmal", // Again
  "1fydf1y": "Beispielwerte sind geladen.", // Example values are loaded.
  "qb37dg": "Meine Eingaben zurückholen", // Put my inputs back
  "18fqem7": "Diese behalten", // Keep these
  "1e30p3g": "Durchgerechnetes Beispiel, Schritt # von #", // Worked example, step # of #
  "1hzmxtu": "Zurück", // Back
  "1bhqoze": "Nächster Schritt", // Next step
  "1bnyhn9": "Beispiel verlassen", // Leave the example
  "185ucaa": "Fertig", // Finish
  "1esoh6h": "Tour starten", // Take the tour
  "1rrxv6z": "<b>Neu hier?</b> Eine einminütige Tour zeigt, wo alles ist.", // <b>New here?</b> A one-minute tour shows where everything is.
  "13g1wjf": "Nein danke", // No thanks
  "1nccmit": "Tour überspringen", // Skip the tour
  "1padbm0": "Weiter", // Next
  "13cn9g1": "Fertig", // Done
  "134v75m": "Schritt # von #", // Step # of #
  "168ocb5": "Einen Rechner wählen", // Pick a calculator
  "1x5tdqd": "Eingaben und Voreinstellungen", // Inputs and presets
  "65ww37": "Ändern Sie jeden Wert im Feld oder mit dem Schieberegler. Voreinstellungen laden durchgerechnete Beispiele aus dem Buch. Ihre Eingaben werden in diesem Browser gespeichert, auch nach dem Neuladen.", // Change any value with the field or the slider. Presets load worked examples from the book.
  "17jx85x": "Ergebnisse", // Results
  "x9hkye": "Die wichtigsten Ergebnisse aktualisieren sich während der Eingabe. Ein roter Wert verletzt eine Anforderung oder eine Entwurfsregel; der kleine Text unter jedem Wert sagt, wie er ermittelt wurde.", // The key results update as you type. A red value breaks a requirement or a design rule; the
  "mp0vu5": "Kleine Experimente: Schätzen Sie zuerst die Antwort und drücken Sie dann den Knopf. Die Beispielwerte werden geladen, und Sie können Ihre eigenen Eingaben jederzeit zurückholen.", // Small experiments: guess the answer first, then press the button. The example values are l
  "1cs0rdv": "Diagramme", // Plots
  "x1iw4z": "Fahren Sie über ein Diagramm oder tippen Sie darauf, um Werte abzulesen. Die Schaltfläche in der Ecke lädt die dargestellten Daten als CSV herunter.", // Hover over a plot, or touch it, to read values. The button in the corner downloads the plo
  "jr4rd6": "Animationen", // Animations
  "b1zmjl": "Viele Module zeigen die Physik in Bewegung, berechnet aus Ihren Eingaben. Abspielen, pausieren, den Zeitregler ziehen oder die Geschwindigkeit ändern. Sie laufen nur, solange sie zu sehen sind.", // Many modules show the physics in motion, computed from your inputs. Play, pause, drag the 
  "8kq6dd": "Vergleichen, teilen und drucken", // Compare, share and print
  "1lsenh5": "Behalten Sie einen Entwurf als Referenz, um ihn neben Ihren Änderungen zu sehen. Ein geteilter Link enthält alle Eingaben des Moduls, und Drucken liefert einen sauberen Bericht mit den Eingaben.", // Keep a design as a reference to see it next to your changes. A share link carries all inpu
  "e8giz8": "Die Physik dahinter", // The physics behind it
  "4td0ca": "Unter dem Rechner erklärt jedes Modul sein Modell, die Gleichungen und die Entwurfsregeln des Buchs, mit den Abschnittsnummern zum Nachschlagen.", // Below the calculator, each module explains its model, the equations and the book's design 
  "iec1b4": "Sprache, Hilfe und Design", // Language, help and theme
  "15gjhiy": "Wechseln Sie hier die Sprache oder zwischen hell und dunkel. Über enthält Hintergründe und startet diese Tour erneut. Die Entwurfsdatei auf der Übersichtsseite speichert alle Module auf einmal.", // Switch the language or between light and dark here. About has background and starts this t
  "1lrfcr9": "Alle Rechner", // All calculators
  "1yi8ahg": "Eine Flanke läuft am Nachbarn vorbei", // An edge passes the neighbour
  "co2gt6": "Kopplung entsteht nur, solange sich Spannung und Strom ändern. Der kapazitive Strom teilt sich auf beide Enden auf, die induktive Spannung treibt den Strom in eine Richtung. Am nahen Ende addieren sich beide, am fernen Ende subtrahieren sie sich.", // Coupling happens only while the voltage and current change. The capacitive current splits 
  "f53a9x": "Quellenleitung: Spannung und Strom steigen an", // source line: voltage and current step up
  "1gpn3rn": "kapazitiv: in beide Richtungen", // capacitive: both ways
  "1xli6z5": "induktiv: in eine Richtung", // inductive: one way
  "1qpspw8": "Ein Spannungssprung auf einem Leiter drückt einen Impuls in den Nachbarleiter, sichtbar an beiden Enden", // A voltage step on one conductor pushes a pulse into its neighbour, seen at both ends
  "525crr": "stationär: keine Kopplung", // steady: nothing couples
  "1ye7sta": "während der Flanke fließt Strom in den Nachbarn", // during the edge, current flows into the neighbour
  "1er96wo": "wieder stationär: das Übersprechen ist vorbei", // steady again: the crosstalk is over
  "9hmlu8": "Eine Welle läuft über die Leitung", // A wave rolls over the line
  "1o2e89": "Die Pfeile zeigen das elektrische Feld in einem Augenblick, der Balken die Spannung an der Last für die gewählte Richtung. Die Balkenhöhe vergleicht die drei Richtungen.", // Arrows show the electric field at one moment, the bar the voltage at the load for the dire
  "vxfwar": "Lastspannung", // load voltage
  "o4zyv5": "Leitung # = # λ", // line # = # λ
  "ongs5q": "die ganze Leitung wird gleichzeitig angeregt", // the whole line is pushed at the same moment
  "1ysrwuf": "Feldpfeile einer Welle über einer Zweidrahtleitung und die Spannung, die sie an der Last hinterlässt", // Field arrows of a passing wave over a two-wire line, and the voltage they leave at the loa
  "mpg6fe": "# bei #/m", // # at #/m
  "1m8ue79": "E vertikal, Welle von der Seite", // E vertical, wave from the side
  "1n1os6t": "E vertikal, Welle entlang der Leitung", // E vertical, wave along the line
  "11fxg0u": "E entlang der Drähte, Welle von oben", // E along the wires, wave from above
  "5bwa8": "die Welle läuft die Leitung entlang: das ferne Ende wird später angeregt", // the wave runs along the line: the push arrives later at the far end
  "1gw9i0p": "E entlang der Drähte: beide Drähte werden fast gleich angeregt, nur die Differenz zählt", // E along the wires: both wires get nearly the same push, only the difference counts
  "1dlvtrx": "Der Draht als Antenne", // The wire as an antenna
  "ben3b9": "Die Frequenz steigt, bis der Draht statt einer zehntel Wellenlänge zweieinhalb Wellenlängen lang ist. Bei einer halben Wellenlänge passt der Strom genau auf das Kabel: Es ist in Resonanz, und eine kleine Störspannung treibt einen großen Strom. Weit darüber teilt sich das Diagramm in mehrere Keulen. Die Feldkurve nimmt bei jeder Frequenz denselben größten Strom an.", // The frequency rises from a tenth of a wavelength to two and a half. At half a wavelength t
  "1qavoqx": "Strom entlang des Kabels", // current along the cable
  "1ygi7gy": "Strahlungsdiagramm", // radiation pattern
  "12uc04q": "stärkstes Feld", // strongest field
  "a3qjjq": "# bis #", // # to #
  "1b1aq83": "Kabellänge #", // cable length #
  "1uebgf8": "Der Strom entlang eines Kabels, sein Strahlungsdiagramm und das stärkste Feld bei steigender Frequenz", // The current along a cable, its radiation pattern and the strongest field while the frequen
  "m5b0ig": "L = # λ bei #", // L = # λ at #
  "rxruod": "kurz: eine schwache Antenne mit einer breiten Keule", // short: a weak antenna, one broad lobe
  "wbq9fa": "eine halbe Welle: das Kabel ist in Resonanz", // half a wave: the cable resonates
  "vanz7a": "lang: mehrere Keulen in verschiedene Richtungen", // long: several lobes in different directions
  "1aiakov": "Eine Welle trifft auf den Schirm", // A wave meets the shield
  "1sjsbxf": "Das Metall reflektiert fast die ganze Welle, und was eindringt, klingt innerhalb weniger Eindringtiefen ab. Dem Schlitz ist das Metall gleichgültig: Er lässt das Feld durch, umso mehr, je näher seine Länge an die halbe Wellenlänge kommt. Schematisch gezeichnet; die Zahlen stammen aus Ihren Eingaben.", // The metal reflects nearly all of the wave, and what enters dies out within a few skin dept
  "1xi9x22": "einfallende Welle", // incoming wave
  "o3fn60": "reflektierte Welle", // reflected wave
  "1rmi2oc": "hinter dem Schirm: # dB", // behind the shield: # dB
  "p0xylt": "Schlitz #, λ/# = #", // slot #, λ/# = #
  "pxago6": "im Metall, die ersten # von # Eindringtiefen: # dB über die ganze Dicke", // inside the metal, first # of # skin depths: # dB over the whole thickness
  "7qfxqd": "Eine Welle kommt von links, wird am Schirm reflektiert und dringt durch den Schlitz", // A wave comes in from the left, is reflected by the shield and leaks through the slot
  "ikxz5c": "der Schlitz lässt mehr durch als das Metall", // the slot leaks more than the metal
  "1mivy5h": "Vom Impuls zu den Oberschwingungen", // From pulse to harmonics
  "1c0roos": "Jede Oberschwingung fügt eine Sinuswelle hinzu. Schon wenige geben dem Impuls seine Form, die hohen machen nur die Flanken steiler. Deshalb entfernt eine langsamere Flanke hohe Oberschwingungen, und das Signal bleibt brauchbar.", // Each harmonic adds one sine wave. A few of them already give the pulse its shape; the high
  "4uhusd": "Summe der bisherigen Oberschwingungen", // Sum of the harmonics so far
  "dbf6f4": "Oberschwingungen, 60 dB Bereich", // Harmonics, 60 dB range
  "11d1y7p": "Ein Taktimpuls, aus seinen Oberschwingungen aufgebaut, neben den Balken seines Spektrums", // A clock pulse built up from its harmonics, next to the bars of its spectrum
  "1yevaem": "Oberschwingungen # bis #", // harmonics # to #
  "1q4hh85": "Ein Stoßimpuls trifft auf den Überspannungsschutz", // A surge meets the suppressor
  "1nvn1q5": "Die Zeit läuft anfangs langsam, damit die Front des Stoßimpulses zu sehen ist. Das Schutzelement führt den Strom. Ihre Schaltung sieht die Klemmspannung plus den Spannungsabfall an den Zuleitungen, den der Ergebniswert mitrechnet.", // Time runs slowly at first, so that the front of the surge can be seen. The suppressor carr
  "1b4qhjs": "Quellenimpedanz", // source impedance
  "68swob": "Schutzelement", // suppressor
  "1ku2whd": "Ihre Schaltung", // your circuit
  "6nrccr": "Spannung ohne und mit Schutzelement", // voltage without and with the suppressor
  "1uxf60d": "Spannungsfestigkeit", // withstand level
  "lnh11t": "Der Stoßstrom fließt durch das Schutzelement, während die Spannung an der geschützten Schaltung niedrig bleibt", // The surge current flows through the suppressor while the voltage across the protected circ
  "1avt4o8": "Quellen und Emissionen", // Sources and emissions
  "1g79vwa": "Von der Taktflanke zum Feld an der Messantenne.", // From a clock edge to the field at the test antenna.
  "1vlw5t7": "Schleifen, Leiterbahnen und Kondensatoren: Hier lässt sich ein Problem am günstigsten lösen.", // Loops, tracks and capacitors: the cheapest place to solve a problem.
  "pkpjc7": "Filter und Netz", // Filters and mains
  "s8ddv6": "Störungen von den Kabeln fernhalten und die Regeln für den Netzanschluss einhalten.", // Keep noise off the cables, and stay within the rules of the mains port.
  "ym4zz5": "Schirmung und Störfestigkeit", // Shielding and immunity
  "1n6rc7v": "Felder drinnen oder draußen halten und Entladungen und Stoßimpulse überstehen.", // Keep fields in or out, and survive discharges and surges.
  "23mddo": "Grenzwerte und Messung", // Limits and measurement
  "16lj1l1": "Was die Normen verlangen und was ein Messempfänger wirklich anzeigt.", // What the standards ask, and what a test receiver really shows.
  "hfg14j": "Die Taktfrequenz legt fest, wo die Oberschwingungen liegen, aber die Flanken entscheiden, wie weit hinauf sie stark bleiben.", // The clock frequency sets where the harmonics are, but the edges decide how far up they sta
  "1814kg6": "Machen Sie die Flanken dreimal langsamer, 6 ns statt 2 ns. Um wie viel schwächer wird die 11. Oberschwingung?", // Make the edges three times slower, 6 ns instead of 2 ns. How much weaker is the 11th harmo
  "63znbp": "Etwa 10 dB schwächer, während sich die Grundschwingung kaum ändert. Langsamere Flanken sind oft die günstigste EMV-Maßnahme.", // About 10 dB weaker, while the fundamental hardly changes. Slower edges are often the cheap
  "4xkctv": "Verdoppeln Sie den Schaltstrom. Was geschieht mit jeder Oberschwingung?", // Double the switching current. What happens to every harmonic?
  "e990ko": "Jede steigt um 6 dB. Der Strom zählt einfach, die Frequenz mehr: Das Feld einer Schleife wächst zusätzlich mit dem Quadrat der Frequenz.", // Each one rises by 6 dB. Current counts once, frequency counts more: the field of a loop al
  "15mtzn9": "Überschwingen auf einer Flanke bringt die Oberschwingungen zurück, die eine sanfte Flanke entfernt hatte.", // Ringing on an edge puts back the harmonics that a gentle edge had removed.
  "1e4z9ti": "Laden Sie das saubere Trapez statt des überschwingenden Takts. Wie weit ragen seine Oberschwingungen über die Hüllkurve?", // Load the clean trapezoid instead of the ringing clock. How far do its harmonics stick out 
  "rz88r0": "Viel weniger. Der überschwingende Takt liegt bei der Frequenz, mit der er schwingt, fast 11 dB über der Hüllkurve einer sauberen Flanke.", // Much less. The ringing clock stands almost 11 dB above the envelope of a clean edge, at th
  "1e5dpmo": "Mikroampere auf einem Kabel strahlen so stark wie Milliampere in einer Schleife auf der Platine.", // Microamps on a cable radiate as much as milliamps in a loop on the board.
  "1hwxm9j": "Setzen Sie die Platine in ein Gehäuse mit 20 dB Schirmung, aber lassen Sie das Kabel, wie es ist. Um wie viel bessert sich der kleinste Abstand?", // Put the board in a case with 20 dB of shielding, but leave the cable as it is. How much do
  "nzhz0u": "Weniger als 1 dB. Das Kabel verlässt den Schirm und strahlt weiter. Behandeln Sie zuerst den stärkeren Weg.", // Less than 1 dB. The cable leaves the shield and keeps radiating. Treat the stronger path f
  "wxk20a": "Halbieren Sie die Schleifenfläche. Wie viel gewinnt der Abstand im Gegentakt?", // Halve the loop area. How much does the differential mode margin gain?
  "w83hyr": "Die halbe Fläche bringt 6 dB, bei jeder Frequenz und ohne Kosten. Eine Massefläche unter der Leiterbahn bringt noch weit mehr.", // Half the area is 6 dB, at every frequency and at no cost. A ground plane under the track d
  "183iqy9": "Nahe an einer Quelle gehen elektrisches und magnetisches Feld eigene Wege; ab etwa einem Sechstel der Wellenlänge laufen sie gemeinsam als eine Welle.", // Close to a source the electric and magnetic fields go their own way; from about a sixth of
  "bwfozg": "Gehen Sie zehnmal näher an den Draht, von 3 m auf 0,3 m. Steigt das Feld um 20 dB?", // Move ten times closer to the wire, from 3 m to 0.3 m. Does the field rise by 20 dB?
  "11ex2hh": "Es steigt um etwa 50 dB. Im Nahfeld eines kurzen Drahts fällt das elektrische Feld mit der dritten Potenz des Abstands, die 1/r-Regel gilt dort nicht.", // It rises by about 50 dB. In the near field of a short wire the electric field falls with t
  "e2lzmw": "Gehen Sie nun zehnmal weiter weg, auf 30 m. Wie groß wird der Wellenwiderstand?", // Now go ten times further away, to 30 m. What does the wave impedance become?
  "x49i9h": "376 Ω, fast genau die 377 Ω des freien Raums: In diesem Abstand ist es eine ebene Welle.", // 376 Ω, almost exactly the 377 Ω of free space: at this distance it is a plane wave.
  "1efodqj": "Eine schnellere Logikfamilie verkleinert die erlaubte Schleifenfläche und Masseleiterbahn, auch bei gleicher Taktfrequenz.", // A faster logic family shrinks the loop area and ground track you may use, even at the same
  "okdyam": "Ersetzen Sie HC-Logik durch die schnellere AC-Familie bei denselben 10 MHz. Wie viel Schleifenfläche bleibt?", // Replace HC logic with the faster AC family at the same 10 MHz. How much loop area is left?
  "1j5s5k8": "Ein Achtel. Der Takt ist gleich; die schnelleren Flanken und der höhere Strom verbrauchen den Rest des Budgets.", // One eighth. The clock is the same; the faster edges and the higher current take the rest o
  "jh0b7e": "Messen Sie in 3 m statt 10 m Abstand. Die Antenne steht näher: Muss die Schleife kleiner werden?", // Test at 3 m instead of 10 m. The antenna is closer: must the loop get smaller?
  "1a49dw1": "Kaum: um etwa 5 %. In 3 m Abstand ist das Feld 10,5 dB höher, und der Grenzwert liegt um fast ebenso viel höher, 10 dB.", // Barely: by about 5 %. At 3 m the field is 10.5 dB higher, and the limit is raised by almost as much, 10 dB.
  "17008pp": "Oberhalb einiger Kilohertz ist eine Leiterbahn eine Induktivität, und klein wird sie, wenn der Rückstrom nahe daran fließt.", // Above a few kilohertz a track is an inductor, and bringing the return current close is the
  "1ownvhs": "Machen Sie die Leiterbahn doppelt so breit. Halbiert sich ihre Induktivität?", // Make the track twice as wide. Does its inductance halve?
  "1gvb3qx": "Sie sinkt nur um 10 %. Die Breite geht logarithmisch ein: Ein naher Rückweg hilft weit mehr.", // It falls by only 10 %. Width enters through a logarithm: a close return path helps far mor
  "u32y4w": "Rücken Sie die Massefläche näher heran, 0,4 mm statt 1,6 mm unter den Draht. Was geschieht mit der Induktivität über der Fläche?", // Move the ground plane closer, 0.4 mm below the wire instead of 1.6 mm. What happens to the
  "1nueua0": "Sie sinkt auf weniger als die Hälfte, weil der Rückstrom jetzt direkt neben dem Draht fließt.", // It more than halves, because the return current now flows right next to the wire.
  "iuqk1": "Bei hohen Frequenzen ist ein Abblockkondensator nur so gut wie die Induktivität seiner Anschlüsse.", // At high frequency a decoupling capacitor is only as good as the inductance of its connecti
  "un6nje": "Nehmen Sie zehnmal größere lokale Kondensatoren. Wirken sie bis zu einer höheren Frequenz?", // Use local capacitors that are ten times larger. Do they work up to a higher frequency?
  "m9k0c": "Nein, die Resonanz wandert nach unten. Darüber bestimmt die Induktivität, und die hat sich nicht geändert.", // No, the resonance moves down. Above it the inductance rules, and that has not changed.
  "u5th9z": "Verkürzen Sie stattdessen die Anschlüsse: 0,5 nH statt 1,5 nH. Wohin wandert die Eigenresonanz?", // Shorten the connections instead: 0.5 nH rather than 1.5 nH. Where does the self-resonance 
  "1tk4jhb": "Sie steigt um den Faktor 1,4, und die Impedanz bleibt bis fast zur doppelten Frequenz unter dem Zielwert.", // It rises by a factor of 1.4, and the impedance stays below the target up to almost twice t
  "dbs6sa": "Übersprechen entsteht durch Änderung: Es dauert so lange wie die Flanke und wächst, je schneller sie ist.", // Crosstalk is made by change: it lasts as long as the edge and grows as the edge gets faste
  "e841ip": "Machen Sie die Flanke doppelt so schnell. Was geschieht mit dem Übersprechen am nahen Ende?", // Make the edge twice as fast. What happens to the near-end crosstalk?
  "c3ukxm": "Es verdoppelt sich: Der kapazitive Strom und die induktive Spannung folgen beide der Änderungsrate.", // It doubles: both the capacitive current and the inductive voltage follow the rate of chang
  "1oyg91a": "Senken Sie den Widerstand am nahen Ende der ruhigen Leitung von 100 Ω auf 10 Ω. Was bleibt am nahen Ende?", // Lower the near-end resistor of the quiet line from 100 Ω to 10 Ω. What is left at the near
  "deoq0c": "Ein Zehntel. Aber sehen Sie sich das ferne Ende an: Dort überwiegt nun der induktive Teil, und der Impuls ist größer als zuvor.", // A tenth. But look at the far end: there the inductive part now dominates, and the pulse is
  "1smczhr": "Ein Filter hat keine eigene Dämpfung: Sie hängt von den Impedanzen auf beiden Seiten ab.", // A filter has no attenuation of its own: it depends on the impedances on both sides.
  "199dpnb": "Ein Katalog verspricht 40 dB. Setzen Sie das Filter zwischen 50 Ω und 50 Ω statt zwischen 1 Ω und 1000 Ω. Wie viel gewinnen Sie?", // A catalogue promises 40 dB. Put the filter between 50 Ω and 50 Ω instead of 1 Ω and 1000 Ω
  "eo51t9": "Erst jetzt erhalten Sie die 40 dB. Zwischen 1 Ω und 1000 Ω bringt dasselbe Filter 14 dB.", // Only now do you get the 40 dB. Between 1 Ω and 1000 Ω the same filter gives 14 dB.
  "r2ktkw": "Ein Ferrit fügt etwa hundert Ohm hinzu, und das zählt nur, wo die Schaltungsimpedanz niedrig ist.", // A ferrite adds a hundred ohms or so, which matters only where the circuit impedance is low
  "3z22ld": "Führen Sie das Kabel zweimal durch den Ferrit. Was geschieht mit seiner Impedanz?", // Loop the cable through the ferrite twice. What happens to its impedance?
  "96ggh6": "Etwa viermal höher, denn sie wächst mit dem Quadrat der Windungszahl. Zugleich wandert das Maximum zu einer niedrigeren Frequenz.", // About four times higher, since it grows with the square of the turns. The peak moves to a 
  "e2ac7u": "Setzen Sie den Ferrit zwischen 5 Ω und 5 Ω ein statt auf einem offenen 150-Ω-Kabel. Wie viel stärker dämpft er?", // Use the ferrite between 5 Ω and 5 Ω instead of on an open 150 Ω cable. How much more does 
  "16jgun4": "Etwa 20 dB mehr. Setzen Sie einen Ferrit neben einen Filterkondensator oder eine Schirmanbindung, wo die Impedanz niedrig ist.", // About 20 dB more. Place a ferrite next to a filter capacitor or a screen bond, where the i
  "fapgv6": "Ein Netzfilter ist zwei Filter in einem, denn Gegentakt- und Gleichtaktstörungen nehmen verschiedene Wege.", // A mains filter is two filters in one, because differential and common mode noise take diff
  "1no6fax": "Halbieren Sie die Y-Kondensatoren, etwa um den Ableitstrom zu senken. Wie viel Abstand verlieren Sie?", // Halve the Y capacitors, for example to lower the earth leakage. How much margin do you los
  "11s9f52": "Etwa 3,5 dB, hier genug, um über den Grenzwert zu kommen. Die Drossel muss kleine Y-Kondensatoren ausgleichen.", // About 3.5 dB, enough to go over the limit here. The choke has to make up for small Y capac
  "19t0hfz": "Die Y-Kondensatoren, die Störungen filtern, führen auch Ableitstrom, und die Sicherheit begrenzt ihre Größe.", // The Y capacitors that filter noise also carry earth leakage, and safety limits how large t
  "1uaxsj5": "Verkaufen Sie dasselbe Gerät in einem Land mit 60 Hz bei gleicher Spannung. Was geschieht mit dem Ableitstrom?", // Sell the same product in a 60 Hz country at the same voltage. What happens to the earth le
  "5z0icw": "Er steigt um 16 %: Der Anteil durch den Kondensator folgt der Frequenz.", // It rises by 16 %: the part through the capacitor follows the frequency.
  "1tnnvw0": "Halbieren Sie den Einschaltstrom. Hält der Spannungseinbruch die Grenze von 4 % ein?", // Halve the inrush current. Does the voltage dip pass the 4 % limit?
  "1kep6rb": "Ja, mit 2,2 %. Der Einbruch folgt dem Einschaltstrom direkt, deshalb hilft meist ein Einschaltstrombegrenzer.", // Yes, at 2.2 %. The dip follows the inrush current directly, so an inrush limiter is the us
  "9pdhuh": "Ein Gleichrichter nimmt seinen Strom in kurzen Spitzen auf, und je kürzer die Spitze, desto stärker die Oberschwingungen.", // A rectifier draws its current in short peaks, and the shorter the peak, the stronger the h
  "267pbd": "Lassen Sie den Gleichrichter 90° statt 60° lang leiten. Was geschieht mit der gesamten harmonischen Verzerrung?", // Let the rectifier conduct for 90° instead of 60°. What happens to the total harmonic disto
  "130duxd": "Sie sinkt von 97 % auf 62 %, und dieses Netzteil hält nun den Grenzwert ein.", // It falls from 97 % to 62 %, and this supply now meets the limit.
  "1ts9f4g": "Ein Schirm ist so gut wie sein größtes Loch; das Metall ist fast nie die Schwachstelle.", // A shield is as good as its largest hole; the metal is almost never the weak point.
  "kuzjqf": "Nehmen Sie dreimal dickeres Aluminium. Um wie viel besser ist das Gehäuse?", // Use aluminium that is three times thicker. How much better is the case?
  "w2thf0": "Gar nicht. Das Blech war schon weit besser als nötig: Der Schlitz entscheidet.", // Not at all. The sheet was already far better than needed: the slot decides.
  "1afxjee": "Behalten Sie das Blech und halbieren Sie den Schlitz, von 50 mm auf 25 mm. Und jetzt?", // Keep the sheet and halve the slot, from 50 mm to 25 mm. What now?
  "w4fqo2": "6 dB besser. Jede Halbierung des längsten Schlitzes bringt weitere 6 dB.", // 6 dB better. Every halving of the longest slot gives another 6 dB.
  "x632c5": "Viele kleine Löcher lassen gleich viel Luft durch und halten mehr Feld zurück als wenige große.", // Many small holes let the same air through and hold back more field than a few large ones.
  "1oq0pib": "Halbieren Sie Lochgröße und Teilung, sodass die offene Fläche gleich bleibt. Wie viel Schirmung bringt das?", // Halve the hole size and the pitch, so that the open area stays the same. How much shieldin
  "hhdy3f": "8 dB mehr bei gleicher offener Fläche. Die kleineren Löcher sind im Verhältnis zu ihrer Größe auch tiefer, und das erhöht die Dämpfung.", // 8 dB more with the same open area. Relative to their size the smaller holes are also deepe
  "15z37cn": "Nehmen Sie ein 3 mm dickes Gitter statt 1 mm. Was bringt die Tiefe?", // Use a 3 mm thick grille instead of 1 mm. What does the depth add?
  "mqoxe8": "16 dB. Jedes Loch wirkt als kurzer Hohlleiter unterhalb seiner Grenzfrequenz. Deshalb funktionieren Wabengitter.", // 16 dB. Each hole acts as a short waveguide below its cut-off, which is why honeycomb panel
  "znv286": "Ein Kabel nimmt ein Feld am besten auf, wenn es etwa eine halbe Wellenlänge lang ist; noch länger bringt es kaum mehr.", // A cable picks up a field best when its length is near half a wavelength; making it longer 
  "fyri63": "Machen Sie die Leitung bei 100 MHz doppelt so lang. Verdoppelt sich die Spannung im ungünstigsten Fall?", // Make the line twice as long at 100 MHz. Does the worst-case voltage double?
  "ebbh4u": "Sie bleibt gleich. Die Leitung ist nicht mehr kurz gegen die Wellenlänge, deshalb wirken ihre Abschnitte gegeneinander.", // It stays the same. The line is no longer short against the wavelength, so its parts work a
  "1hxqlfo": "Halbieren Sie den Abstand der beiden Drähte. Wie viel Spannung bleibt?", // Halve the spacing of the two wires. How much voltage is left?
  "4acb96": "Hier etwa zwei Drittel. Ein verdrilltes Paar geht weiter, weil sich die Schleifen gegenseitig aufheben.", // About two thirds here. A twisted pair goes further, because the loops cancel each other.
  "a0s4ee": "Eine Entladung ist in Nanosekunden vorbei, und genau dieses Tempo induziert Spannungen in nahen Schleifen.", // A discharge is over in nanoseconds, and that speed is what induces voltages in loops nearb
  "13etfgh": "Ein Stoßimpuls führt mehr als das 20-Fache des Entladestroms. Induziert er mehr Spannung in derselben Schleife?", // A surge carries over 20 times the current of the discharge. Does it induce more voltage in
  "hviyw6": "Nein, viel weniger: 0,17 V gegen 63 V. Der Stoßimpuls steigt tausendfach langsamer an. Er zerstört durch Energie, die Entladung stört durch Tempo.", // No, far less: 0.17 V against 63 V. The surge rises thousands of times more slowly. It dest
  "mzu27w": "Rücken Sie die Schleife doppelt so weit vom Strompfad weg. Wie viel Spannung bleibt?", // Move the loop twice as far from the current path. How much voltage is left?
  "1357rf9": "Etwa die Hälfte. Abstand hilft, aber eine kleinere Schleife hilft im direkten Verhältnis.", // Roughly half. Distance helps, but a smaller loop helps in direct proportion.
  "wc0k0f": "Ein Schutzelement nimmt nicht den ganzen Stoßimpuls auf: Die Quellenimpedanz begrenzt den Strom und nimmt den größten Teil der Energie auf.", // A suppressor does not absorb the whole surge: the source impedance limits the current and 
  "wcqh1d": "Derselbe Stoßimpuls mit 2 kV kommt über 12 Ω statt 2 Ω. Wie viel Energie muss der Varistor aufnehmen?", // The same 2 kV surge arrives through 12 Ω instead of 2 Ω. How much energy must the varistor
  "1bjxzo2": "Etwa ein Sechstel: Um so viel kleiner ist der Strom, während sich die Klemmspannung kaum ändert.", // About one sixth: the current is that much smaller, while the clamping voltage changes litt
  "1g5tb34": "Die Grenze zwischen Nah- und Fernfeld wandert mit der Frequenz: halbe Wellenlänge, halber Abstand.", // The boundary between near and far field moves with frequency: half the wavelength, half th
  "m709wj": "Gehen Sie von 100 MHz auf 200 MHz. Wo beginnt nun das Fernfeld?", // Go from 100 MHz to 200 MHz. Where does the far field begin now?
  "d2maz1": "Im halben Abstand, bei 24 cm.", // At half the distance, 24 cm.
  "fmf5qv": "Ein Grenzwert sagt nichts ohne seinen Abstand, seinen Detektor und seine Bandbreite.", // A limit means nothing without its distance, its detector and its bandwidth.
  "wbgyfa": "Messen Sie in 3 m statt 10 m. Um wie viel ändert sich der Grenzwert der Klasse B?", // Measure at 3 m instead of 10 m. How much does the Class B limit change?
  "8eoqqx": "Er steigt um 10 dB. Das Feld fällt mit 1/Abstand, das wären 20·log(10/3) = 10,5 dB, und CISPR 32 rundet seine Grenzwerte bei 3 m auf 40 und 47 dBµV/m.", // It rises by 10 dB. The field falls as 1/distance, which would be 20·log(10/3) = 10.5 dB, and CISPR 32 rounds its 3 m lim
  "16brhry": "Konformität lässt sich nur nachweisen, wenn das Grundrauschen der ganzen Kette deutlich unter dem Grenzwert liegt.", // You can only prove compliance if the noise floor of the whole chain is well below the limi
  "gfpnom": "Setzen Sie einen Vorverstärker mit 20 dB an die Antenne. Um wie viel sinkt das Grundrauschen des Systems?", // Add a 20 dB preamplifier at the antenna. How far does the noise floor of the system drop?
  "1mh1hu2": "Um fast 19 dB. Der erste Verstärker bestimmt das Rauschen der Kette, deshalb gehört er vor die Kabeldämpfung. Das Feld ist nun 20 dB niedriger, weil die Anzeige gleich blieb und die Verstärkung abgezogen wird.", // Almost 19 dB. The first amplifier sets the noise of the chain, so it belongs before the ca
  "cyrsbq": "Ein Quasi-Peak-Durchlauf ist langsam, weil der Detektor bei jedem Schritt Zeit braucht. Messen Sie deshalb zuerst mit Peak.", // A quasi-peak scan is slow because the detector needs time at every step, so scan with peak
  "13gevjn": "Messen Sie mit einem Peak-Detektor und 20 ms statt 480 ms mit Quasi-Peak. Wie lange dauert es?", // Scan with a 20 ms peak detector instead of 480 ms of quasi-peak. How long does it take?
  "zwmynx": "Etwa 2 Minuten statt 53. Peak zeigt nie weniger an als Quasi-Peak, deshalb brauchen nur die wenigen kritischen Frequenzen den langsamen Detektor.", // About 2 minutes instead of 53. Peak never reads lower than quasi-peak, so only the few cri
  "1m1rhn": "Ein bestandenes Muster beweist wenig über eine Serie: Auch die Streuung zwischen den Geräten braucht Abstand.", // One sample that passes proves little about a series: the spread between units needs margin
  "v2aloc": "Messen Sie 3 Geräte statt 5, mit gleichem Mittelwert und gleicher Streuung. Wie viel mehr Abstand brauchen Sie?", // Measure 3 units instead of 5, with the same mean and spread. How much more margin do you n
  "e7whds": "Ein Drittel mehr. Mit weniger Mustern wissen Sie weniger über die Streuung, und der Faktor k gleicht das aus.", // A third more. With fewer samples you know less about the spread, and the factor k makes up
  "1lqkble": "Wie stark sind die Oberschwingungen?", // How strong are the harmonics?
  "1xgj6kd": "Ein 25-MHz-Takt mit 2-ns-Flanken schaltet 30 mA. Die 11. Oberschwingung hat noch etwa ein Zwanzigstel der Grundschwingung.", // A 25 MHz clock with 2 ns edges switches 30 mA. The 11th harmonic is still about a twentiet
  "1lycfrb": "Was erreicht die Messantenne?", // What reaches the test antenna?
  "9v2tq2": "Das erste Layout hat eine Schleife von 4 cm², 2 cm Masseleiterbahn und ein 1 m langes Kabel. Es liegt auf beiden Wegen über dem Grenzwert der Klasse B.", // The first layout has a 4 cm² loop, 2 cm of ground track and a 1 m cable. It is over the Cl
  "1we6iv6": "Welches Layout ist erlaubt?", // What layout is allowed?
  "16q8tua": "Drehen Sie die Frage um: Wie groß dürfen Schleife und Masseleiterbahn bei diesem Takt sein?", // Turn the question around: how large may the loop and the ground track be for this clock?
  "1hdjngl": "Was bringt ein Ferrit auf dem Kabel?", // What does a ferrite on the cable add?
  "girovk": "Das Kabel ist um 75 MHz am schlechtesten. Zwei Windungen durch eine Hülse dämpfen dort brauchbar.", // The cable is worst near 75 MHz. Two turns through a sleeve give useful attenuation there.
  "y8d4xz": "Besteht die neue Platine?", // Does the new board pass?
  "1i0p3om": "Mit einer 0,5-cm²-Schleife über einer Massefläche, 3 mm Masseleiterbahn und dem Ferrit liegt die Schätzung etwa 10 dB unter dem Grenzwert. Das ist so viel wie ihre Unsicherheit, messen Sie also früh.", // With a 0.5 cm² loop over a plane, 3 mm of ground track and the ferrite, the estimate is about 10 dB below the limit. Tha
  "p5dv07": "Kann der Messaufbau das sehen?", // Can the test see it?
  "6k2u6i": "Prüfen Sie den Messaufbau: Mit einem Vorverstärker liegt das Grundrauschen weit genug unter dem Grenzwert, um der Anzeige zu trauen.", // Check the test setup: with a preamplifier the noise floor lies far enough below the limit 
  "y8ztz": "Besteht auch die Serie?", // Will the series pass too?
  "yn84pl": "Fünf Geräte aus der Produktion streuen um 2 dB. Die 80/80-Regel gibt für diese Streuung einen Zuschlag, und es bleibt noch Luft.", // Five units from production spread by 2 dB. The 80/80 rule adds a margin for that spread, a
  "s5um74": "Abstand zum Grenzwert", // margin to the limit
  "k32v0n": "Oberschwingungen über dem Grenzwert", // harmonics over the limit
  "1uj294q": "Rechnerisch über dem Grenzwert: Die schnellen Flanken tragen ihre Energie zu weit im Spektrum hinauf.", // Over the limit on paper: the fast edges carry their energy too far up the spectrum.
  "1ljtao3": "Eine Platine mit einem Kabel strahlt zu einer Messantenne, und ein Empfänger vergleicht die Oberschwingungen des Takts mit dem Grenzwert", // A circuit board with a cable radiates towards a test antenna, and a receiver sweeps the ha
  "1e4v4vs": "Platine mit 25-MHz-Takt", // board with a 25 MHz clock
  "1tnnkwa": "1 m Kabel", // 1 m cable
  "umc09h": "Antenne in 10 m", // antenna at 10 m
  "1vp6n2p": "Feld gegen den Grenzwert Klasse B [dBµV/m]", // Field against the Class B limit [dBµV/m]
  "16pukv8": "Empfänger bei #", // receiver at #
  "1gczd1z": "am nächsten am Grenzwert bei #", // closest to the limit at #
  "zj1abq": "Auf dem Papier unter dem Grenzwert, aber mit weniger Abstand als die Unsicherheit der Schätzung.", // Under the limit on paper, but with less margin than the uncertainty of the estimate.
  "nmbpvr": "Sehr leise, aber die Flanken belegen nun einen großen Teil der Taktperiode.", // Very quiet, but the edges now take up a large part of the clock period.
  "zi0zc5": "Ändern Sie eine Zahl und sehen Sie, was mit dem Feld an der Messantenne geschieht. Jeder Rechner steht neben der Physik, aus der er stammt, mit Animationen, kleinen Experimenten und den Entwurfsregeln.", // Change a number and see what it does to the field at the test antenna. Each calculator sit
  "2ow9c8": "In 7 Schritten vom Takt zur Konformität", // From clock to compliance in 7 steps
  "jxk3kl": "Probieren Sie es aus: Wie schnell dürfen die Taktflanken sein?", // Try it: how fast may the clock edges be?
  "w74hj3": "Anstiegs- und Abfallzeit", // Rise and fall time
  "5du32": "Ein 25-MHz-Takt auf einer kleinen Platine mit 1 m Kabel, ungünstigster Fall in 10 m. Eine Schätzung zum Vergleich von Entwürfen, kein Messergebnis. <a href=\"#emission\">Die eigene Platine abschätzen</a>", // A 25 MHz clock on a small board with a 1 m cable, worst case at 10 m. An estimate to compa
  "5cymcc": "Beispiel: in 7 Schritten vom Takt zur Konformität", // Worked example: from clock to compliance in 7 steps
  "whttzz": "Eine Steuerplatine, von den Taktflanken bis zur Serie. Jeder Schritt öffnet einen Rechner mit den Beispielwerten, und Ihre eigenen Eingaben bleiben erhalten.", // One controller board, from its clock edges to series production. Each step opens a calcula
  "15cxpvp": "Version 1.4 · von E. Tozlu", // Version 1.4 · by E. Tozlu
  "mqwbb6": "Dieses Menü listet alle Rechner nach Thema auf, und die Zeile unter der Kopfleiste zeigt die Rechner des aktuellen Themas. Die Tour geht beim Spektrum-Rechner weiter.", // This menu lists every calculator by topic, and the row below the top bar shows the calculators of the current topic. The
  // v1.5
  "5u6df4": "Externe Kabel", // External cables
  "3ho55k": "Netzversorgung", // Mains supply
  "1pzb34n": "Gehäuse aus Metall oder mit Beschichtung", // Metal or coated case
  "9d9ios": "Analoge Eingänge", // Analogue inputs
  "1xmzasb": "Serienfertigung", // Series production
  "nhl5tt": "Planung und Aufteilung", // Plan and partition
  "10hjhng": "Schaltungen und Bauteile", // Circuits and components
  "jdnk33": "Kabel", // Cables
  "1wsh9u": "Masse und Erdung", // Grounding
  "w15tyo": "Filter und Schutz", // Filters and protection
  "1qoykkz": "Gehäuse und Schirmung", // Case and shielding
  "njfxf": "Prüfung und Fertigung", // Test and production
  "rlfw1j": "Ihr Ergebnis", // Your result
  "o6bvql": "Rechner", // Calculator
  "5mau71": "Notiz", // Note
  "n6hn1l": "Offen", // Open
  "3bddjj": "Nicht nötig", // Not needed
  "1welm89": "Keine offenen Punkte.", // No open points.
  "yx8up9": "Alles Zutreffende ist erledigt.", // Everything that applies is done.
  "11tqqpk": "Alle Markierungen und Notizen der Checkliste löschen?", // Clear all marks and notes of the checklist?
  "1ryh8xf": "Auf der Entwurfs-Checkliste:", // On the design checklist:
  "2ed3hr": "Checkliste", // Checklist
  "1mb42im": "# von # erledigt", // # of # done
  "15i747n": "Das EMV-Ziel vor dem Entwurf festlegen", // Set the EMC target before the design starts
  "1yuygam": "Schreiben Sie auf, welche Normen, welche Klasse und welche Störfestigkeitspegel das Produkt einhalten muss. Daran wird jede spätere Entscheidung gemessen.", // Write down the standards, the class and the immunity levels the product must meet. Every l
  "ot24nq": "Die Emissionen vor dem Layout abschätzen", // Estimate the emissions before the layout
  "wpuwig": "Eine frühe Schätzung zeigt, ob Takte, Schleifen oder Kabel das Problem sind, solange eine Änderung noch wenig kostet.", // An early estimate shows whether clocks, loops or cables are the problem, while a change is
  "ogulms": "Störende, empfindliche und Schnittstellenschaltungen trennen", // Separate noisy, sensitive and interface circuits
  "w39tc9": "Markieren Sie, welche Schaltungen schnell schalten und welche leicht zu stören sind, und geben Sie jeder Gruppe einen eigenen Bereich auf der Platine.", // Mark which circuits switch fast and which are easily disturbed, and give each group its ow
  "xr377z": "Die Steckverbinder an einer Stelle zusammenfassen", // Group the connectors in one place
  "bwoiz8": "Wenn alle Kabel an einer Seite herausführen, muss kein Störstrom die Platine von einem Kabel zum anderen überqueren.", // When all cables leave at one side, no noise current has to cross the board from one cable 
  "h1eyxi": "Die langsamsten Flanken verwenden, die noch genügen", // Use the slowest edges that still work
  "1cs3pe6": "Wählen Sie langsame Logikfamilien und begrenzen Sie die Flankensteilheit von Datenleitungen. Die Flanke entscheidet, wie weit die Oberschwingungen hinaufreichen.", // Choose slow logic families and limit the slew rate of data lines. The edge decides how far
  "1hv3w2q": "Serienwiderstände in schnelle Takt- und Datenleitungen setzen", // Put series resistors in fast clock and data lines
  "xxn5up": "Ein kleiner Widerstand am Treiber macht die Flanke langsamer und dämpft das Überschwingen, das die Oberschwingungen zurückbringt.", // A small resistor at the driver slows the edge and damps the ringing that brings the harmon
  "1klg3kd": "Jeden IC an seinen Versorgungsanschlüssen abblocken", // Decouple every IC at its power pins
  "gh07xh": "Nehmen Sie kleine Kondensatoren mit kurzen Anschlüssen, damit die Versorgungsimpedanz unter dem Zielwert bleibt.", // Use small capacitors with short connections, so that the supply impedance stays below the 
  "14p9b5p": "Die analoge Bandbreite nicht größer als nötig wählen", // Keep analogue bandwidth no higher than needed
  "10ml1f8": "Eine Schaltung, die auf Hochfrequenz nicht reagiert, lässt sich damit kaum stören. Prüfen Sie Breitbandverstärker auch auf Stabilität.", // A circuit that does not respond to radio frequencies is hard to upset with them. Check wid
  "1h5huqs": "Empfindliche analoge Eingänge filtern", // Filter sensitive analogue inputs
  "d3rfan": "Ein Widerstand, ein Ferrit oder ein kleiner Kondensator hält Hochfrequenz vom ersten Halbleiter fern, der sie sonst gleichrichten würde.", // A resistor, a ferrite or a small capacitor keeps radio frequencies away from the first sem
  "1cabbsu": "Keinen Eingang offen lassen", // Leave no input pin floating
  "10dbzlg": "Legen Sie unbenutzte Eingänge auf 0 V oder an die Versorgung. Ein offener Anschluss fängt Felder ein und kann von selbst schalten.", // Tie unused inputs to 0 V or to the supply. A floating pin picks up fields and can switch b
  "1633akv": "Jedem Prozessor einen Watchdog geben", // Give every processor a watchdog
  "6hvai9": "Nach einer Entladung oder einem Burst kann das Programm hängen bleiben. Ein Watchdog startet das Produkt ohne Hilfe des Benutzers neu.", // After a discharge or a burst the program may hang. A watchdog restarts the product without
  "lg0jro": "Flankengesteuerte Eingänge vermeiden oder schützen", // Avoid edge-triggered inputs, or protect them
  "1v4nr6n": "Ein einziger kurzer Impuls genügt, um sie auszulösen. Lesen Sie den Pegel mehrmals oder filtern Sie die Leitung.", // One short pulse is enough to trigger them. Read the level more than once, or filter the li
  "s7r6d0": "Eine Massefläche ohne Unterbrechung verwenden", // Use an unbroken ground plane
  "pm9zgk": "Der Rückstrom fließt dann direkt unter seiner Leiterbahn. Lässt sich eine Lücke nicht vermeiden, darf keine schnelle Leiterbahn sie kreuzen.", // The return current then flows right under its track. If a gap cannot be avoided, no fast t
  "duj05w": "Schnelle Schleifen innerhalb der erlaubten Fläche halten", // Keep fast loops within the allowed area
  "fqlrta": "Die Schleifenfläche bestimmt das Feld im Gegentakt. Das Layout-Budget sagt, wie groß sie bei Ihrer Logik und Ihrem Takt sein darf.", // The loop area sets the differential mode field. The layout budget says how large it may be
  "fyiicc": "Kritische Leiterbahnen über einer Fläche führen, fern von deren Rand", // Keep critical tracks over one plane, away from its edge
  "10ybw5z": "Eine Leiterbahn, die zu einer anderen Fläche wechselt, verliert ihren Rückweg. Halten Sie zum Rand der Fläche mindestens das Zehnfache der Leiterbahnhöhe Abstand.", // A track that changes to another plane loses its return path. Stay at least ten times the t
  "15iyzy5": "Empfindliche Leiterbahnen von schnellen fernhalten", // Keep sensitive tracks away from fast ones
  "1tpmu3w": "Abstand, geringe Höhe über der Fläche und kurze Parallelführung verringern alle das Übersprechen.", // Distance, a low height over the plane and a short parallel run all lower the crosstalk.
  "1b9sw4l": "Lange Leitungen abschließen", // Terminate long lines
  "1t4a3pj": "Eine Leiterbahn, die länger als die kritische Länge ist, reflektiert ihre Flanken. Passen Sie sie an den Wellenwiderstand an.", // A track longer than the critical length reflects its edges. Match it to the line impedance
  "pxxeg2": "Schaltknoten klein halten", // Keep switching nodes small
  "1c8jvny": "Ein Knoten mit schnellem Spannungshub treibt Strom durch jede Streukapazität. Geben Sie ihm nicht mehr Kupfer als nötig.", // A node with a fast voltage swing drives current through every stray capacitance. Give it n
  "1n2ge5n": "Jede Kupferfüllung mit 0 V verbinden", // Connect every copper fill to 0 V
  "17yur2j": "Eine nicht angeschlossene Kupferfläche gibt Störungen weiter, statt sie abzuhalten.", // A floating copper area passes noise on instead of blocking it.
  "1ttutki": "Massekontakte über die Platinensteckverbinder verteilen", // Spread ground pins along board connectors
  "s3pdan": "Setzen Sie sie neben die schnellen und die empfindlichen Signale, damit jedes einen Rückweg in der Nähe hat.", // Place them next to the fast and the sensitive signals, so that each has a return path clos
  "pguymg": "Signal- und Leistungskabel getrennt führen", // Keep signal and power cables apart
  "19pagjq": "Eine lange Parallelführung koppelt Störungen vom einen ins andere.", // A long parallel run couples noise from one into the other.
  "u5bnmk": "Kabelschirme rundum und an beiden Enden anschließen", // Connect cable screens all the way round, at both ends
  "igp9js": "Ein Pigtail fügt Induktivität hinzu, und ein nur an einem Ende angeschlossener Schirm wirkt bei Hochfrequenz kaum.", // A pigtail adds inductance, and a screen connected at one end only does little at radio fre
  "eq8ayj": "Paare mit schnellen oder symmetrischen Signalen verdrillen", // Twist pairs that carry fast or balanced signals
  "up9gm3": "Benachbarte Windungen nehmen entgegengesetzte Spannungen auf, die sich aufheben.", // Neighbouring twists pick up opposite voltages, which cancel.
  "c66nfb": "Ferrite dort einsetzen, wo Gleichtaktstrom fließt", // Fit ferrites where common mode current flows
  "14ftyqq": "Sie dämpfen die Resonanz des Kabels und verringern den Strom, der am stärksten strahlt.", // They damp the resonance of the cable and lower the current that radiates most.
  "a6mboj": "Interne Kabel von Schlitzen fern und nahe am Metall führen", // Keep internal cables away from slots and close to metal
  "j4n7ao": "Ein Kabel nahe einer Öffnung trägt das Feld hindurch.", // A cable near an opening carries the field through it.
  "kynt7y": "Das Massesystem als Rückwege zeichnen", // Draw the ground system as return paths
  "70ifq0": "Masse ist der Ort, an dem der Strom zurückfließt, nicht nur ein 0-V-Symbol. Entscheiden Sie früh, welcher Strom welchen Weg nimmt.", // Ground is where the current flows back, not just a 0 V symbol. Decide early which current 
  "1ol9zyf": "Keine gemeinsame Masseverbindung für störende und empfindliche Schaltungen", // Share no ground connection between noisy and sensitive circuits
  "a2r1um": "Der Strom der einen Schaltung erzeugt am gemeinsamen Teil eine Spannung, und die andere sieht sie als Signal.", // The current of one circuit makes a voltage across the shared part, and the other circuit s
  "1cybi4g": "Den Schnittstellen einen eigenen sauberen Massebereich geben", // Give the interfaces their own clean ground area
  "46qm9r": "Filter und Kabelschirme werden dort angeschlossen, und kein Logikstrom fließt hindurch.", // Filters and cable screens connect there, and no logic current flows through it.
  "pgrh4o": "Erdungsbänder kurz und breit ausführen", // Make earth straps short and wide
  "1wdgj3i": "Bei hoher Frequenz zählt ihre Induktivität, nicht ihr Widerstand.", // At high frequency their inductance counts, not their resistance.
  "1wnq4nw": "Für Metallkontakte sorgen, die gut bleiben", // Make metal contacts that stay good
  "j273d2": "Halten Sie Kontaktflächen frei von Lack, geben Sie ihnen eine leitfähige Oberfläche und kombinieren Sie Metalle, die einander nicht korrodieren.", // Keep paint off the contact surfaces, give them a conductive finish, and pair metals that d
  "1e14n2b": "Für dieses Produkt ein Netzfilter einplanen", // Plan a mains filter for this product
  "ha65c": "Gehen Sie davon aus, dass Sie eines brauchen, und legen Sie es für die Impedanzen Ihres Geräts aus, nicht für 50 Ω.", // Assume that you need one, and design it for the impedances of your equipment, not for 50 Ω
  "1ijdgq0": "Den Ableitstrom der Y-Kondensatoren prüfen", // Check the earth leakage of the Y capacitors
  "1r9qca7": "Größere Kondensatoren filtern besser, aber die Sicherheit begrenzt den Strom durch sie.", // Larger capacitors filter better, but safety limits the current through them.
  "1dz3ytx": "Die Oberschwingungsströme des Netzeingangs prüfen", // Check the harmonic currents of the mains input
  "1uwzz08": "Ein Gleichrichter ohne Korrektur kann die Grenzwerte der EN 61000-3-2 überschreiten.", // A rectifier without correction can exceed the limits of EN 61000-3-2.
  "1pt21c": "Jede Eingangs- und Ausgangsleitung filtern", // Filter every input and output line
  "18xrhhq": "Verwenden Sie Kondensatoren zur Schnittstellenmasse, Gleichtaktdrosseln oder beides.", // Use capacitors to the interface ground, common mode chokes, or both.
  "10peja2": "Filter direkt am Steckverbinder platzieren", // Place filters right at the connector
  "1675gef": "Eine Leiterbahn zwischen Filter und Steckverbinder nimmt wieder Störungen auf. Halten Sie die Leitungen vor und nach dem Filter getrennt.", // A track between the filter and the connector picks up noise again. Keep the wires before a
  "1p9wk1p": "Jedem Filter einen kurzen Weg zur Masse geben", // Give every filter a short path to ground
  "175l13o": "Die Kondensatoren können Störungen nur ableiten, wenn ihre Masseverbindung wenig Induktivität hat.", // The capacitors can only divert noise if their ground connection has a low inductance.
  "1aiooi7": "Schalter, Relais und Motoren an ihren Anschlüssen entstören", // Suppress switches, relays and motors at their terminals
  "ilo4f0": "Stoppen Sie die Störung an der Quelle, bevor die Leitungen sie verteilen.", // Stop the noise at its source, before the wires spread it.
  "5kf1zr": "Die Anschlüsse gegen Stoßspannungen und Entladungen schützen", // Protect the ports against surges and discharges
  "32k2s9": "Wählen Sie ein Schutzelement, das unterhalb der Spannungsfestigkeit Ihrer Schaltung klemmt, und schließen Sie es kurz an.", // Choose a suppressor that clamps below what your circuit withstands, and connect it with sh
  "awnv5q": "Den größten Schlitz oder die größte Fuge finden", // Find the largest slot or seam
  "pxs2l3": "Die längste Öffnung bestimmt die Schirmung, nicht das Metall. Halten Sie sie weit unter der halben Wellenlänge.", // The longest opening decides the shielding, not the metal. Keep it far below half a wavelen
  "1jv0c78": "Viele kleine Lüftungslöcher verwenden", // Use many small ventilation holes
  "1ywp5pf": "Sie lassen gleich viel Luft durch wie wenige große und halten mehr Feld zurück.", // They let the same air through as a few large ones and hold back more field.
  "1b3y7e9": "Bleche entlang der ganzen Fuge verbinden", // Join panels along the whole seam
  "1yhym44": "Verwenden Sie leitfähige Dichtungen oder eng gesetzte Schrauben. Jede Lücke zwischen zwei Kontakten ist ein Schlitz.", // Use conductive gaskets or closely spaced screws. Every gap between two contacts is a slot.
  "1xff490": "Das Gehäuse auf Resonanzen prüfen", // Check the case for resonances
  "mwkfjk": "Bei seinen Resonanzen kann ein Gehäuse das Feld im Inneren verstärken. Mehrere Verbindungen zwischen Platine und Gehäuse helfen.", // At its resonances a case can strengthen the field inside. Several connections between boar
  "wpff5l": "Entscheiden, wo 0 V mit dem Gehäuse verbunden wird", // Decide where 0 V connects to the case
  "19o402q": "Wählen Sie die Punkte bewusst und entscheiden Sie, ob sie für Gleichstrom oder nur für Hochfrequenz verbinden.", // Choose the points on purpose, and decide whether they connect for DC or only for radio fre
  "1lnxtzk": "Ein Kunststoffgehäuse für eine leitfähige Beschichtung vorbereiten", // Prepare a plastic case for a conductive coating
  "199qtpb": "Entscheiden Sie das, bevor das Werkzeug gebaut wird, falls die Prüfungen zeigen, dass Sie einen Schirm brauchen.", // Decide this before the mould is made, in case the tests show that you need a shield.
  "1pyqhs3": "Früh und oft prüfen", // Test early and often
  "1i80hys": "Prüfen Sie jeden Prototyp mit einfachen Mitteln, etwa einer Nahfeldsonde oder einer Stromzange, statt auf das Prüflabor zu warten.", // Check each prototype with simple means, such as a near-field probe or a current clamp, ins
  "e50qwp": "Prüfen, ob Ihr Messaufbau den Grenzwert sehen kann", // Check that your test setup can see the limit
  "pt03uc": "Das Grundrauschen von Empfänger, Kabel und Antenne muss deutlich darunter liegen.", // The noise floor of receiver, cable and antenna must lie well below it.
  "14l7oxs": "Entladungen, Bursts und Stoßspannungen an einem Prototyp ausprobieren", // Try discharges, bursts and surges on a prototype
  "wrezmy": "Achten Sie auf Neustarts und falsche Daten, nicht nur auf Schäden.", // Look for resets and wrong data, not only for damage.
  "9lslq": "Einen Zuschlag für die Serienfertigung einplanen", // Plan a margin for series production
  "1udqmx1": "Die Geräte unterscheiden sich. Die 80/80-Regel sagt, wie viel Abstand diese Streuung braucht.", // Units differ from each other. The 80/80 rule says how much margin that spread needs.
  "cuwdda": "Festhalten, warum es jede EMV-Maßnahme gibt", // Record why each EMC measure is there
  "1vn35sq": "Sonst entfernt sie vielleicht eine spätere Kostensenkung.", // Otherwise a later cost reduction may remove it.
  "11eyg47": "Entwurfs-Checkliste", // Design checklist
  "70sa5h": "Checkliste leeren", // Clear the checklist
  "zxdw3n": "Checkliste drucken", // Print the checklist
  "12eesr8": "Gehen Sie diese Punkte durch, bevor das Layout eingefroren wird. Markieren Sie, was erledigt ist, notieren Sie den Grund und sehen Sie Ihre eigenen Ergebnisse aus den Rechnern neben den passenden Punkten.", // Go through these points before the layout is frozen. Mark what is done, note why, and see 
  "1f0rhm5": "Ihr Produkt hat", // Your product has
  "y8csbi": "Projekt", // Project
  "1qcg6mb": "Nur offene Punkte zeigen", // Show open points only
  "17mub94": "Ihre Markierungen und Notizen bleiben in diesem Browser und werden in der Entwurfsdatei gespeichert. Die Punkte sind nach Anhang A und Abschnitt 11.2.4 von <i>EMC for Product Designers</i> umschrieben, ergänzt um einige Punkte guter Praxis. Eine fertige Liste ersetzt keine Konformitätsprüfung.", // Your marks and notes stay in this browser and are saved in the design file. The points are
  "1s16lak": "Vom ersten Plan bis zur Serie: was zu entscheiden ist, was zu prüfen ist und welcher Rechner hilft.", // From the first plan to series production: what to decide, what to check, and which calcula
  // v1.6
  "eeikfo": "Produktnormen für andere Geräte (CISPR 11, CISPR 14-1, CISPR 25) haben eigene Grenzwerte. Die militärischen Grenzwerte der MIL-STD-461H haben eine eigene Seite. Prüfen Sie die Ausgabe, die für Ihr Produkt gilt.", // Product standards for other equipment (CISPR 11, CISPR 14-1, CISPR 25) have their own limi
  "1nj4uof": "Niedrigste Störfrequenz", // Lowest noise frequency
  "7jo24i": "Meist die Schaltfrequenz. Der Abstand wird ab hier geprüft; CISPR-Grenzwerte beginnen bei 150 kHz, CE102 bei 10 kHz.", // Usually the switching frequency. The margin is checked from here up; CISPR limits start at
  "p88izp": "MIL-STD-461H CE102, Versorgung 28 V", // MIL-STD-461H CE102, 28 V supply
  "18c84s0": "MIL-STD-461H CE102, Versorgung 115 V", // MIL-STD-461H CE102, 115 V supply
  "qnc75f": "MIL-STD-461H CE102, Versorgung 220 V", // MIL-STD-461H CE102, 220 V supply
  "f23h8o": "MIL-STD-461H CE102, Versorgung 270 V", // MIL-STD-461H CE102, 270 V supply
  "17er09j": "MIL-STD-461H CE102, Versorgung 440 V", // MIL-STD-461H CE102, 440 V supply
  "kj7jep": "Militärische 28-V-Versorgung, 100 kHz, gegen CE102", // 28 V military supply, 100 kHz, against CE102
  "k9ncj9": "Buch: 13.2.3.2 (typisches Netzfilter, Abb. 13.25, Abb. 13.26), 13.2.3.4 (Einfügungsdämpfung und Impedanz, Abb. 13.27), Anh. D.6 (Filter). Netznachbildung: CISPR 16-1-2. CE102: MIL-STD-461H, Bild CE102-1.", // Book: 13.2.3.2 (typical mains filter, Fig. 13.25, Fig. 13.26), 13.2.3.4 (insertion loss ag
  "7iy4yt": "CE#-Grenzwert", // CE# limit
  "cte07u": "Ungünstigste Reserve zum CE#-Grenzwert", // Worst margin to the CE# limit
  "10y56f6": "Militärische Grenzwerte: MIL-STD-461H", // Military limits: MIL-STD-461H
  "1d4blzv": "MIL-STD-461H", // MIL-STD-461H
  "lfit8y": "Die Emissionsgrenzwerte RE102 und CE102 und die Prüfpegel RS103 und CS114 der MIL-STD-461H für Geräte in Flugzeugen, Schiffen, U-Booten, am Boden und im Weltraum, und die Schirmung und Filterung, die sie verlangen.", // Emission limits RE102 and CE102 and test levels RS103 and CS114 of MIL-STD-461H for aircra
  "kbj6nl": "Militärische Geräte werden in 1 m Abstand, mit Spitzenwertdetektor und gegen nahe Funksender geprüft. Wählen Sie die Plattform und sehen Sie, wie streng das ist und wie viel Schirmung Ihre Schaltung braucht.", // Military equipment is tested at 1 m, with a peak detector, and against radio transmitters 
  "ye3aoi": "Plattform", // Platform
  "1vvgpzw": "Einsatzort", // Where it is used
  "ri64k4": "Flächenflugzeug, außen", // Fixed-wing aircraft, external
  "1364aaq": "Flächenflugzeug, innen, 25 m oder länger", // Fixed-wing aircraft, internal, 25 m or longer
  "co5ro0": "Flächenflugzeug, innen, kürzer als 25 m", // Fixed-wing aircraft, internal, shorter than 25 m
  "tqtuz": "Hubschrauber, außen", // Helicopter, external
  "1p8a345": "Hubschrauber, innen", // Helicopter, internal
  "ssn6uk": "Schiff, an Deck oder ungeschützt unter Deck", // Ship, above deck or exposed below deck
  "15aqerk": "Metallschiff, unter Deck", // Metal ship, below deck
  "lnjl3m": "Nichtmetallisches Schiff, unter Deck", // Non-metallic ship, below deck
  "1g4ijdj": "U-Boot, außerhalb des Druckkörpers", // Submarine, outside the pressure hull
  "1vg9hkq": "U-Boot, innerhalb des Druckkörpers", // Submarine, inside the pressure hull
  "r54v5g": "Boden, mobil", // Ground, mobile
  "j5fr4c": "Boden, ortsfest", // Ground, fixed
  "1hrh82t": "Weltraum", // Space
  "1eklb0k": "Teilstreitkraft", // Service
  "afx16s": "Heer", // Army
  "9w638x": "Marine", // Navy
  "1b3cx78": "Luftwaffe", // Air Force
  "lg83d4": "Versorgungsspannung", // Supply voltage
  "1nnrmap": "Für eine Spannung zwischen zwei Zeilen ist die niedrigere Zeile die sichere Wahl.", // For a voltage between two rows, the lower row is the safe choice.
  "4yup1y": "Ihr Gerät", // Your equipment
  "1r04nux": "Sein Feld in 1 m, Spitzenwert", // Its field at 1 m, peak
  "14jl3uc": "Feld, das die Schaltung ohne Schirm aushält", // Field the circuit withstands without a shield
  "1ii1cwf": "Kabelstrom, den die Schaltung ohne Filter aushält", // Cable current the circuit withstands without a filter
  "1rxpmcg": "Heeresfahrzeug, 28 V", // Army vehicle, 28 V
  "4mj9i3": "Hubschrauber, Gerät außen", // Helicopter, external equipment
  "12v2ye0": "Großes Transportflugzeug, innen, Luftwaffe", // Large transport aircraft, inside, Air Force
  "dhay3a": "Metallschiff, unter Deck, 440 V", // Metal ship, below deck, 440 V
  "8ed11t": "Raumfahrtgerät, 28 V", // Spacecraft unit, 28 V
  "80t7m0": "Vier Anforderungen, die den Entwurf prägen", // Four requirements that shape the design
  "12eyreu": "<b>RE102</b> begrenzt das elektrische Feld, das das Gerät und seine Kabel abstrahlen. Die Antenne steht 1 m entfernt, weil auf einem Fahrzeug oder Flugzeug eine Funkantenne genauso nah sein kann. Der Grenzwert hängt von der Plattform ab: Er ist dort am niedrigsten, wo Antennen das Gerät direkt sehen.", // <b>RE102</b> limits the electric field the equipment and its cables radiate. The antenna s
  "1ygw34y": "<b>CE102</b> begrenzt die Störspannung auf den Versorgungsleitungen von 10 kHz bis 10 MHz, gemessen an einer 50-µH-Netznachbildung. Die Grundkurve gilt für 28 V; höhere Versorgungsspannungen erhalten 6 bis 12 dB mehr. Laut der Begründung in der Norm erzeugt eine Versorgungsleitung mit x dBµV bis 10 MHz etwa x − 40 dBµV/m an der Stabantenne, sodass ein schlechtes Filter auch RE102 verletzen kann.", // <b>CE102</b> limits the noise voltage on the power leads from 10 kHz to 10 MHz, measured a
  "1w5a6td": "<b>RS103</b> ist das Feld, das das Gerät aushalten muss, <b>CS114</b> der Hochfrequenzstrom, der in seine Kabel eingespeist wird. Beide sind mit 1 kHz und 50 % Tastverhältnis pulsmoduliert.", // <b>RS103</b> is the field the equipment must withstand, <b>CS114</b> the radio-frequency c
  "xa5wo3": "Die gezeigte Schirmung und Filterung ist das reine Verhältnis zwischen dem Prüfpegel und dem, was Ihre Schaltung aushält. Fügen Sie eine Reserve für Toleranzen hinzu. Der in der CS114-Vorrichtung kalibrierte Strom ist nicht genau der Strom in Ihrem Kabel.", // The shielding and filtering shown are the plain ratio between the test level and what your
  "c20k5y": "Vergleich mit CISPR", // Comparing with CISPR
  "164vauj": "Die gestrichelte CISPR-32-Linie ist mit der 1/d-Regel auf 1 m umgerechnet. Das ist nur ein grober Vergleich: Detektoren und Bandbreiten sind verschieden, und in 1 m steht die Antenne bei niedrigen Frequenzen im Nahfeld. Aus demselben Grund sollte eine Fernfeld-Abschätzung der Emission nicht direkt mit RE102 verglichen werden.", // The dashed CISPR 32 line is converted to 1 m with the 1/d rule. That is only a rough compa
  "1rpl4y9": "Woher die Zahlen stammen", // Where the numbers come from
  "1tz3b3f": "RE102: Bilder RE102-1 bis RE102-4. Der Knick der U-Boot-Kurve bei etwa 0,8 MHz ist aus dem Bild abgelesen.", // RE102: Figures RE102-1 to RE102-4. The corner of the submarine curve near 0.8 MHz is read 
  "mbd0hr": "CE102: Bild CE102-1.", // CE102: Figure CE102-1.
  "m9krg7": "RS103: Tabelle XI. CS114: Tabelle VI und Bild CS114-1.", // RS103: Table XI. CS114: Table VI and Figure CS114-1.
  "1lsfdm5": "Messbandbreite: Tabelle II.", // Receiver bandwidth: Table II.
  "pltxnw": "Der Vertrag legt fest, welche Anforderungen gelten, und kann die Grenzwerte ändern. Diese Seite behandelt 4 der 19 Anforderungen. Für Geräte im Aufbau eines U-Boots und auf dem Hangardeck eines Flugzeugträgers gelten eigene Regeln, die unter den Tabellen der Norm stehen.", // The contract decides which requirements apply and may change the limits. This page covers 
  "dwpvm3": "Quelle: MIL-STD-461H, 17. April 2026, Abschnitte 4.3.10, 5.5, 5.12, 5.18, 5.21 und Anhang A.", // Source: MIL-STD-461H, 17 April 2026, sections 4.3.10, 5.5, 5.12, 5.18, 5.21 and Appendix A
  "6jakvx": "RE#: abgestrahlte Emissionen", // RE#: radiated emissions
  "spvgqo": "Feld in # [dBµV/m]", // Field at # [dBµV/m]
  "lbsr9y": "RE#-Grenzwert", // RE# limit
  "c7wyt5": "CISPR # Klasse B in #", // CISPR # Class B at #
  "aloawr": "Ihres", // Yours
  "1h3lj3i": "CE#: Störungen auf den Versorgungsleitungen", // CE#: noise on the power leads
  "7bn7ug": "Spannung an der Netznachbildung [dBµV]", // Voltage at the LISN [dBµV]
  "p18188": "CISPR # Klasse B, Quasi-Spitzenwert", // CISPR # Class B, quasi-peak
  "1nes5tk": "RS#: Feld, das auszuhalten ist", // RS#: field to withstand
  "bgwaik": "Feldstärke [V/m]", // Field strength [V/m]
  "1u19ya9": "RS#-Pegel", // RS# level
  "u92bx7": "Ihre Schaltung ohne Schirm", // Your circuit without a shield
  "hxemw1": "CS#: in Kabel eingespeister Strom", // CS#: current injected into cables
  "112baza": "Strom [dBµA]", // Current [dBµA]
  "x61sqe": "CS#-Pegel", // CS# level
  "1i0w1bk": "Ihre Schaltung ohne Filter", // Your circuit without a filter
  "131xnm0": "Anforderung", // Requirement
  "17uumi7": "Pegel bei #", // Level at #
  "7ni5db": "RE#, abgestrahlte Emissionen", // RE#, radiated emissions
  "ljcjrn": "CE#, leitungsgebundene Emissionen", // CE#, conducted emissions
  "qq7jiu": "RS#, Störfestigkeit gegen Felder", // RS#, radiated susceptibility
  "fkymx8": "CS#, Einspeisung in Kabel", // CS#, cable injection
  "1l84irv": "RS# ist oberhalb von # optional, für die Luftwaffe auch unterhalb von #: Dort gilt es nur, wenn der Vertrag es verlangt.", // RS# is optional above #, and for the Air Force also below #: it applies there only if the 
  "1oze7n1": "in #, #, Spitzenwert", // at #, #, peak
  "yqpjdj": "Abstand Ihres Geräts", // Margin of your equipment
  "ui0ws4": "unter dem RE#-Grenzwert", // below the RE# limit
  "1o6orle": "RS#: #/m", // RS#: #/m
  "ya9ek9": "Nötige Kabelfilterung", // Cable filtering needed
  "1pj9vkr": "CS#: #", // CS#: #
  "j9nzwx": "Messbandbreite", // Receiver bandwidth
  "1uqla2c": "#-dB-Bandbreite, Spitzenwertdetektor", // # dB bandwidth, peak detector
  "pgpkm7": "CS# gilt für #–#", // CS# covers #–#
  "w9gh38": "Ganzes Versorgungskabel, Gleichtakt", // Whole power cable, common mode
  "wnkh18": "RS# beginnt bei #", // RS# starts at #
  "11lf2ri": "Versorgung #, Spitzenwert", // # supply, peak
  "bfv5vk": "gilt von # bis #", // applies from # to #
  "1ux34ak": "RS#: #/m, hier optional", // RS#: #/m, optional here
  "1wgwzzx": "über dem RE#-Grenzwert", // over the RE# limit
  "wfmxqm": "für diese Teilstreitkraft und Plattform nicht festgelegt", // not specified for this service and platform
  "1qkzx4h": "Dasselbe Gerät kann den Grenzwert auf einer Plattform einhalten und auf einer anderen um 20 dB verfehlen. Klären Sie also zuerst die Plattform.", // The same equipment can meet the limit on one platform and miss it by 20 dB on another, so 
  "1liii2m": "Das Gerät wechselt von einem Heeresfahrzeug an einen Bodenstandort der Luftwaffe. Wie stark ändert sich der RE102-Grenzwert?", // The unit moves from an Army vehicle to an Air Force ground site. How much does the RE102 l
  "1tz8unq": "Er steigt um 20 dB. Heeresgeräte arbeiten neben den eigenen Funkantennen, deshalb ist ihr Grenzwert viel niedriger.", // It rises by 20 dB. Army equipment works next to its own radio antennas, so its limit is fa
  "qnre0q": "Montieren Sie es stattdessen außen an einem Hubschrauber, in 200 V/m. Wie viel mehr Schirmung braucht die Schaltung?", // Mount it outside a helicopter instead, in 200 V/m. How much more shielding does the circui
  "m4de5c": "12 dB mehr: Das Feld ist viermal so hoch wie die 50 V/m für Bodengeräte.", // 12 dB more: the field is four times higher than the 50 V/m for ground equipment.
  "1tf4f6e": "Version 1.9 · von E. Tozlu", // Version 1.9 · by E. Tozlu
  "86m6ow": "Ein kostenloser, browserbasierter Satz von Designrechnern für elektromagnetische Verträglichkeit, für Ingenieure, Konstrukteure und Studierende: dB- und Feldumrechnungen, zivile und militärische Emissionsgrenzwerte, das Spektrum von Takt- und Schaltflanken, Abschätzungen der Abstrahlung von Leiterplattenschleifen und Kabeln, die Störungen von DC/DC-Wandlern, zulässige Schleifenfläche und Leiterbahnlänge, Leiterplatten-Induktivität und Leitungsimpedanz, Abblockung, Übersprechen, LC-Filter, Ferrite, Schirmung, Lüftungsgitter mit den Resonanzen des Gehäuses, Nah- und Fernfelder, Feldeinkopplung in Kabel, das Spektrum einer gemessenen Wellenform, Netzfilter, Überspannungsschutz, Netzoberschwingungen, Ableitstrom und Flicker am Netz, ESD-, Burst- und Surge-Impulse, die Messkette, die Messzeit des Empfängers und die 80/80-Regel für die Serie. Alle Berechnungen laufen in Ihrem Browser, und jeder Rechner zeigt seine Gleichungen. Entwürfe lassen sich in einer Datei speichern und daraus öffnen. Jeder Rechner hat einen Teilen-Link und einen druckbaren Bericht, und die Oberfläche gibt es auf Englisch, Deutsch, Niederländisch, Türkisch und Spanisch.", // A free, browser-based set of design calculators for electromagnetic compatibility, for engineers, designers and students
  "8cu8ky": "Die Modelle folgen der öffentlichen Literatur zum EMV-Entwurf, hauptsächlich <i>EMC for Product Designers</i>, 4. Auflage, von Tim Williams (Newnes/Elsevier, 2007). Abschnittsnummern beziehen sich auf dieses Buch. Die Grenzwertlinien stammen aus den aktuellen Ausgaben von CISPR 32 / EN 55032, FCC Part 15 und MIL-STD-461H. Abbildungen sind neu gezeichnet und der Text ist sinngemäß wiedergegeben. Nicht mit dem Autor, dem Verlag oder den Normungsgremien verbunden oder von ihnen unterstützt.", // The models follow the public literature on EMC design, mainly <i>EMC for Product Designers
  "yr0bru": "Wahrscheinlich über dem Grenzwert: Die Überschreitung ist größer als die Unsicherheit von ±# dB.", // Likely over the limit: the excess is larger than the ±# dB uncertainty.
  "lxynct": "Wahrscheinlich unter dem Grenzwert: Der Abstand ist größer als die Unsicherheit von ±# dB.", // Likely under the limit: the margin is larger than the ±# dB uncertainty.
  "weei2r": "Zu knapp für eine Aussage: Die Schätzung ist um ±# dB oder mehr unsicher.", // Too close to call: the estimate is uncertain by ±# dB or more.
  "nr3cmq": "Weniger Eingaben anzeigen", // Show fewer inputs
  "adlsh1": "Alle Eingaben anzeigen (+#)", // Show all inputs (+#)
  "8pjvv": "Diagramm", // Chart
  "yq877z": "Höchstwert", // highest
  "1ska4zf": "Tiefstwert", // lowest
  "1dr8mv5": "Markiert", // Marked
  "il8y6e": "Rechner dieses Themas", // Calculators of this topic
  "u9hmxx": "Zum Inhalt springen", // Skip to the content
  "1ynk7kh": "DC/DC-Wandler: Abwärts- und Aufwärtswandler", // DC-DC converter: buck and boost
  "1tt3q6a": "DC/DC-Wandler", // DC-DC converter
  "31g6lh": "Ein Abwärts- oder Aufwärtswandler im Vergleich mit den Grenzwerten: die Welligkeit, die durch das Eingangsfilter austritt, das Feld der heißen Schleife und des Schaltknotens, das Nachschwingen und sein Snubber und ob der Wandler mit dem Filter stabil bleibt.", // A buck or boost converter against the limits: the ripple that leaves through the input filter, the field of the hot loop
  "1wg6oiw": "Ein Schaltwandler ist oft die stärkste Störquelle auf einer Leiterplatte. Sehen Sie, welcher Weg entscheidet und was Eingangsfilter, Layout, Flanken und Snubber jeweils bewirken.", // A switching converter is often the strongest noise source on a board. See which path decides, and what the input filter,
  "1uc6cz9": "Wandlertyp", // Converter type
  "1oeppf3": "Wandler", // Converter
  "4s26si": "Abwärtswandler (Buck)", // Buck (step-down)
  "101rfuf": "Aufwärtswandler (Boost)", // Boost (step-up)
  "15exjop": "Eingangsspannung", // Input voltage
  "huxg96": "Ausgangsspannung", // Output voltage
  "1yjhxrd": "Ausgangsstrom", // Output current
  "1cb3r49": "Schaltfrequenz", // Switching frequency
  "pjggq5": "Anstiegs- und Abfallzeit des Schalters", // Rise and fall time of the switch
  "16opslv": "Speicherdrossel des Wandlers", // Converter inductor
  "48ep2w": "Wirkungsgrad", // Efficiency
  "wmkpts": "Keramische Eingangskondensatoren, Nennwert", // Ceramic input capacitors, nominal
  "1g09148": "Eingangskondensatoren", // Input capacitors
  "efhuud": "Verbleibende Kapazität bei Betriebsspannung", // Capacitance left at the working voltage
  "10c8mlv": "X5R- und X7R-Keramik verliert unter Gleichspannung Kapazität, kleine Bauformen am meisten. Lesen Sie den Wert aus der DC-Bias-Kurve des Bauteils ab. Er gilt für C<sub>in</sub> und für den Filterkondensator.", // X5R and X7R ceramics lose capacitance under DC voltage, small sizes the most. Read it from the DC-bias curve of the part
  "cy9ok5": "ihr Serienwiderstand", // their series resistance
  "c6p8hw": "ihre Serieninduktivität", // their series inductance
  "uko2gj": "Eingangsfilter", // Input filter
  "1am47c9": "Vorhanden", // Fitted
  "deku7v": "Keiner", // None
  "b1jq8r": "Filterdrossel", // Filter inductor
  "158sgux": "Keramischer Filterkondensator, Nennwert", // Ceramic filter capacitor, nominal
  "bxu5jz": "Dämpfungskondensator (Elko)", // Damping capacitor (electrolytic)
  "cgf2zr": "sein Serienwiderstand", // its series resistance
  "1ls5c5y": "Widerstand der Filterdrossel", // Resistance of the filter inductor
  "1iozt6f": "Wicklungskapazität der Filterdrossel", // Winding capacitance of the filter inductor
  "11lusu3": "Heiße Schleife, Fläche", // Hot loop, area
  "1woj3tr": "Layout", // Layout
  "g21jxe": "Heiße Schleife, Induktivität", // Hot loop, inductance
  "1xp5y6l": "Kapazität am Schaltknoten", // Capacitance at the switch node
  "1wo1iz3": "Heiße Schleife, Widerstand", // Hot loop, resistance
  "15gutqr": "Streukapazität des Schaltknotens zur Umgebung", // Stray capacitance of the switch node to the surroundings
  "2ykcht": "RC-Snubber", // RC snubber
  "4jcen2": "Snubber am Schaltknoten", // Snubber at the switch node
  "kb2p84": "Snubber-Kondensator", // Snubber capacitor
  "1jebwxr": "Snubber-Widerstand", // Snubber resistor
  "18j5iqy": "12 V auf 3.3 V, 3 A, 500 kHz mit Eingangsfilter", // 12 V to 3.3 V, 3 A, 500 kHz with an input filter
  "1tsjipi": "Derselbe Wandler ohne Filter", // Same converter without the filter
  "1nx4j0p": "Schlechtes Layout: Eingangskondensator weit vom Schalter", // Poor layout: input capacitor far from the switch
  "1aoizcz": "24 V auf 5 V, 2 A, 400 kHz", // 24 V to 5 V, 2 A, 400 kHz
  "jauuoc": "Aufwärtswandler: 5 V auf 12 V, 1 A, 600 kHz", // Boost: 5 V to 12 V, 1 A, 600 kHz
  "1t208rh": "Drei Wege aus dem Wandler", // Three ways out of a converter
  "170frz2": "<b>Durch den Eingang.</b> Ein Abwärtswandler entnimmt den Eingangskondensatoren seinen Strom in Pulsen. Die Harmonischen dieser Pulse erzeugen an den Kondensatoren eine Welligkeitsspannung, und diese treibt Strom in die Versorgungsleitung. Beim Aufwärtswandler liegt die Drossel am Eingang, daher zieht er einen glatten Strom mit einer kleinen dreieckförmigen Welligkeit.", // <b>Through the input.</b> A buck converter takes its current from the input capacitors in pulses. The harmonics of these
  "fy3vqx": "<b>Von der heißen Schleife.</b> Das ist die Schleife, in der der Strom bei jeder Flanke springt: Eingangskondensator, Schalter und Diode beim Abwärtswandler, Ausgangskondensator, Diode und Schalter beim Aufwärtswandler. Sie strahlt als kleine Schleife, proportional zu ihrer Fläche.", // <b>From the hot loop.</b> This is the loop in which the current jumps at every edge: input capacitor, switch and diode i
  "mkhifi": "<b>Vom Schaltknoten.</b> Seine Spannung springt um die volle Eingangsspannung (Abwärtswandler) oder Ausgangsspannung (Aufwärtswandler). Eine Streukapazität von einem Zehntel Pikofarad reicht, um Gleichtaktstrom über die Kabel zu treiben.", // <b>From the switch node.</b> Its voltage jumps by the full input (buck) or output (boost) voltage. A stray capacitance o
  "8s4urx": "Nachschwingen", // Ringing
  "10uq54w": "Die Induktivität L<sub>p</sub> der heißen Schleife und die Kapazität C<sub>sw</sub> des Schaltknotens bilden einen Schwingkreis. Jede Flanke regt ihn an, und die Harmonischen nahe dieser Frequenz werden angehoben:", // The inductance L<sub>p</sub> of the hot loop and the capacitance C<sub>sw</sub> of the switch node form a resonant circu
  "60ldo0": "Y<sub>sw</sub> ist die Admittanz von C<sub>sw</sub> mit dem Snubber parallel. Der Schleifenstrom ist (V·Y<sub>sw</sub> + I)·H, mit den Trapezen der geschalteten Spannung V und des geschalteten Stroms I. Die beiden Anteile werden in der Amplitude addiert, das ist der ungünstigste Fall.", // Y<sub>sw</sub> is the admittance of C<sub>sw</sub> with the snubber in parallel. The loop current is (V·Y<sub>sw</sub> +
  "fmjky9": "Stört das Filter den Wandler?", // Will the filter upset the converter?
  "33ylha": "Ein Wandler mit geregeltem Ausgang zieht weniger Strom, wenn seine Eingangsspannung steigt. Für das Filter wirkt er wie ein negativer Widerstand. Kommt die Ausgangsimpedanz Z<sub>o</sub> des Filters in dessen Nähe, schwingen beide:", // A converter with a regulated output draws less current when its input voltage rises. To the filter it looks like a negat
  "1wb2czf": "Streben Sie mindestens 6 dB Abstand an, bei niedrigster Eingangsspannung und voller Last. Die Spitze von Z<sub>o</sub> liegt dort, wo die Filterdrossel mit den Eingangskondensatoren in Resonanz ist. Ein Dämpfungskondensator mit etwas Serienwiderstand senkt sie.", // Aim for at least 6 dB between them at the lowest input voltage and full load. The peak of Z<sub>o</sub> is where the fil
  "1l4i13": "Setzen Sie den Eingangskondensator (Abwärtswandler) oder den Ausgangskondensator (Aufwärtswandler) direkt neben Schalter und Diode, über eine durchgehende Massefläche. Das verkleinert Fläche und Induktivität der heißen Schleife.", // Place the input capacitor (buck) or the output capacitor (boost) right next to the switch and the diode, over an unbroke
  "1dc653i": "Wählen Sie Keramikkondensatoren nach der Kapazität, die bei Betriebsspannung übrig bleibt. Die halbe Kapazität kostet 6 dB in jeder Filterstufe.", // Choose ceramic capacitors by the capacitance that is left at the working voltage. Half the capacitance costs 6 dB in eac
  "2ji1of": "Beginnen Sie bei der Dämpfung mit C<sub>d</sub> von mindestens dem Vierfachen der keramischen Eingangskapazität und einem Serienwiderstand nahe √(L<sub>f</sub>/C<sub>in</sub>). Ein gewöhnlicher Elko bringt diesen Widerstand oft schon mit.", // For damping, start with C<sub>d</sub> at least four times the ceramic input capacitance and a series resistance near √(L
  "13ks284": "Beginnen Sie beim Snubber mit R = √(L<sub>p</sub>/C<sub>sw</sub>) und einem Kondensator vom Drei- bis Vierfachen von C<sub>sw</sub>. Er kostet die Leistung C·V²·f.", // For a snubber, start with R = √(L<sub>p</sub>/C<sub>sw</sub>) and a capacitor of three to four times C<sub>sw</sub>. It 
  "8m8x0k": "Halten Sie die Kupferfläche des Schaltknotens klein, und schließen Sie das innere Wicklungsende der Drossel an ihn an, nicht das äußere.", // Keep the copper of the switch node small, and connect the inner end of the inductor winding to it, not the outer end.
  "1exoikv": "Dies ist eine Abschätzung mit einer Unsicherheit von ±10 dB oder mehr. Der Strompuls des Abwärtswandlers wird als flach angenommen. Nicht berücksichtigt sind das Feld, das von der heißen Schleife oder der Speicherdrossel direkt in das Filter einkoppelt, die Sperrverzögerung der Diode, Spread-Spectrum-Taktung und Betriebsarten bei kleiner Last. Jede Harmonische zählt mit ihrem Effektivwert, wie ein Empfänger ihn anzeigt; die Seite zur Emissionsabschätzung verwendet wie das Buch Spitzenwerte, das ergibt 3 dB mehr.", // This is an estimate, uncertain by ±10 dB or more. The current pulse of the buck converter is taken as flat. The estimate
  "1nhqkyx": "CISPR 32 und FCC Part 15 legen leitungsgebundene Grenzwerte für den Netzanschluss fest. An einem Gleichspannungseingang dienen sie hier als Maßstab. Für Fahrzeuge gelten eigene Grenzwerte (CISPR 25), die nicht enthalten sind. Die beiden Zweige der Netznachbildung haben 50 Ω // 50 µH, einer in jeder Versorgungsleitung.", // CISPR 32 and FCC Part 15 set conducted limits for the mains port. On a DC input they serve here as a yardstick. Vehicles
  "17se59x": "Buch: 12.1.5 (Schaltnetzteile, Schleife mit hohem di/dt), 10.2.1 (Schleife und Kabel, Gl. 10.12, 10.13), Anh. D.7 (Trapez). Nachschwingen, Filter und Dämpfung: Schaltungsanalyse; das Stabilitätskriterium stammt von Middlebrook.", // Book: 12.1.5 (switching supplies, high di/dt loop), 10.2.1 (loop and cable, eqs. 10.12, 10.13), App. D.7 (trapezoid). Ri
  "1hubysr": "Wandler mit Eingangsfilter, heißer Schleife und Schaltknoten", // Converter with its input filter, the hot loop and the switch node
  "12cbb4y": "heiße Schleife", // hot loop
  "crqh77": "Schaltknoten", // switch node
  "1tpvi0w": "Snubber", // snubber
  "1rxh2u9": "Leitungsgebunden, # bis #", // Conducted, # to #
  "dolv7c": "Gestrahlt, # bis #", // Radiated, # to #
  "10mmf5u": "Heiße Schleife", // Hot loop
  "1fpkpff": "Schaltknoten und Kabel", // Switch node and cable
  "k349p0": "Grenzwert, gestrahlt", // Radiated limit
  "sw1jjq": "Steigende Flanke am Schaltknoten", // Rising edge at the switch node
  "78i57z": "Filter gegen den Wandlereingang", // Filter against the converter input
  "hzse7s": "Ausgangsimpedanz des Filters", // Output impedance of the filter
  "czlxio": "Eingangswiderstand des Wandlers (negativ)", // Input resistance of the converter (negative)
  "1ebwd51": "Mit Snubber", // With the snubber
  "1b49frh": "bestimmt durch die Abstrahlung", // set by the radiated noise
  "1niuyxc": "bestimmt durch die leitungsgebundene Störung", // set by the conducted noise
  "n0f8uk": "Abstand, leitungsgebunden", // Conducted margin
  "18f2acb": "Abstand, gestrahlt", // Radiated margin
  "1y9dpa8": "bei # (Harmonische #), vor allem Eingangswelligkeit", // at # (harmonic #), mostly input ripple
  "w40mwm": "bei # (Harmonische #), vor allem Gleichtakt", // at # (harmonic #), mostly common mode
  "1j01i8c": "bei # (Harmonische #), vor allem von der heißen Schleife", // at # (harmonic #), mostly from the hot loop
  "co2t7d": "bei # (Harmonische #), vor allem vom Schaltknoten", // at # (harmonic #), mostly from the switch node
  "19rueqw": "der Schaltknoten erreicht #", // the switch node peaks at #
  "gi7ajc": "Stabilität mit Filter", // Filter stability
  "1j070we": "R_in # zur Spitze von Z_o, #; Ziel: # dB", // R_in # over the peak of Z_o, #; aim for # dB
  "18ar1mo": "kein Filter vorhanden", // no filter fitted
  "n7ilce": "Strom im Eingangskondensator", // Input capacitor current
  "1utkkzb": "Effektivwert; Welligkeit #", // r.m.s.; ripple #
  "1hc6xr0": "Snubber zum Ausprobieren", // Snubber to try
  "9mqvk2": "würde # kosten", // would cost #
  "1grmnnz": "Verlust im Snubber", // Snubber loss
  "fan5hq": "ein guter Startwert für R: #", // a good resistor to start with: #
  "1fmupqv": "Ein Abwärtswandler braucht eine Ausgangsspannung unter der Eingangsspannung", // A buck converter needs an output below its input voltage
  "r80apb": "Ein Aufwärtswandler braucht eine Ausgangsspannung über der Eingangsspannung", // A boost converter needs an output above its input voltage
  "xyf3g": "Die Flanken passen nicht in die Schaltperiode", // The edges do not fit in the switching period
  "1sos7jv": "Das Eingangsfilter hält nur auf, was durch den Eingang kommt: Die heiße Schleife und der Schaltknoten strahlen an ihm vorbei.", // The input filter only stops what comes through the input: the hot loop and the switch node radiate past it.
  "1gwrpav": "Bei 12 V behalten diese Keramikkondensatoren nur die Hälfte ihrer Kapazität. Wie viel leitungsgebundenen Abstand sähen Sie, wenn Sie dem Nennwert vertrauten?", // At 12 V these ceramic capacitors keep only half of their capacitance. How much conducted margin would you see if you tru
  "lpp0eu": "Etwa 8 dB mehr, und nichts davon ist echt. Nehmen Sie die Kapazität aus der DC-Bias-Kurve des Bauteils.", // About 8 dB more, and none of it real. Take the capacitance from the DC-bias curve of the part.
  "5mwmdi": "Setzen Sie einen RC-Snubber an den Schaltknoten. Wie viel gewinnt der Abstand bei der Abstrahlung?", // Fit an RC snubber at the switch node. How much does the radiated margin gain?
  "9kzdbw": "Etwa 10 dB, denn die schlimmsten Harmonischen liegen bei der Frequenz des Nachschwingens. Der Preis sind 72 mW.", // About 10 dB, because the worst harmonics sit at the ringing frequency. The price is 72 mW.
  "1sxlus8": "Lassen Sie den Dämpfungskondensator weg, um Geld zu sparen. Die Emissionen ändern sich kaum, aber passt das Filter noch zum Wandler?", // Leave out the damping capacitor to save money. The emissions hardly change, but does the filter still suit the converter
  "1pjdi12": "Nein. Die Resonanz des Filters steigt nun über den Eingangswiderstand des Wandlers, und die Versorgung kann anfangen zu schwingen.", // No. The resonance of the filter now rises above the input resistance of the converter, and the supply can start to oscil
};
