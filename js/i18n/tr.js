/* Türkçe interface strings. Keys are TK.key(English); the English is in the comment.
 * List the strings with: node tools/i18n-strings.js tr */
window.TK_I18N = window.TK_I18N || {};
TK_I18N.tr = {
  "1jsxhz2": "Hazır ayar", // Preset
  "ndei90": "Hazır ayar seçin…", // Choose a preset…
  "kqoxa5": "Varsayılanlara dön", // Reset to defaults
  "51i0on": "Tüm modüllerin girdilerini tek bir JSON dosyası olarak indir", // Download the inputs of every module as one JSON file
  "1k42zny": "Tasarımı kaydet", // Save design
  "101b115": "Daha önce kaydedilmiş bir tasarım dosyasını yükle", // Load a design file saved earlier
  "2xofo9": "Tasarım aç", // Open design
  "thnxru": "Genel bakış", // Overview
  "cms19o": "Bölüm", // Section
  "9zccf0": "Bağlantıyı kopyala", // Copy link
  "uwo24i": "Raporu yazdır", // Print report
  "p4774m": "Bu bağlantıyı kopyalayın:", // Copy this link:
  "foo2qb": "Bağlantı kopyalandı", // Link copied
  "jka5fv": "Rapor", // Report
  "17s6ks8": "Girdiler", // Inputs
  "1s3nrrb": "Bu girdileri yeniden açın:", // Open these inputs again:
  "1l0xxoj": "Kapat", // Close
  "16us7mj": "Dil", // Language
  "1n8cxuc": "Karşılaştır", // Compare
  "clqlz2": "Mevcut tasarımı referans olarak ekle", // Add the current design as a reference
  "mh796d": "Bir tasarım dosyasından referans ekle…", // Add a reference from a design file…
  "w4nn9": "Referansları temizle", // Clear the references
  "1ndknwo": "En fazla üç referans. Dördüncüsü en eskisinin yerine geçer.", // Up to three references. Adding a fourth replaces the oldest.
  "1c7vrcq": "Referans", // Reference
  "eumzzr": "Referans #", // Reference #
  "6cub1w": "Bu girdileri referans olarak sakla: grafikler ve sonuçlar değişikliklerinizin yanında onları gösterir", // Keep these inputs as a reference: plots and results then show it next to your changes
  "7vkoqj": "Bu bir EMI/EMC Tasarım Hesaplayıcıları dosyası değil.", // This is not an EMI/EMC Design Calculators file.
  "10yndjw": "Bu dosyada bu modül için girdi yok.", // This file has no inputs for this module.
  "1524bs3": "Dosya açılamadı.", // Could not open this file.
  "iswzke": "En az bir modül seçin.", // Choose at least one module.
  "14f44q1": "Noktalı eğriler ve „Referans” satırları referans tasarımı gösterir.", // Dotted curves and the “Reference” lines show the reference design.
  "gykjr6": "Çizilen verileri CSV olarak indir", // Download the plotted data as CSV
  "bk85tv": "Oynat", // Play
  "j4z771": "Duraklat", // Pause
  "6k4ohi": "Animasyon zamanı", // Animation time
  "gbxw42": "Animasyon hızı", // Animation speed
  "17305b4": "Animasyonun gösterdiği", // What the animation shows
  "qctlas": "Yerleşim bütçesi: döngü alanı ve toprak yolu", // Layout budget: loop area and ground track
  "1yox5n4": "Yerleşim bütçesi", // Layout budget
  "1i3048b": "Bir lojik ailesinin belirli bir saat frekansında sınırı aşmadan sahip olabileceği en büyük sinyal döngüsü ve en uzun toprak yolu. Kitaptaki Tablo 12.1 ve 12.2'yi bugünkü sınırlarla yeniden üretir.", // The largest signal loop and the longest ground track a logic family can have at a given clock before it exceeds the limit. Reproduces the book's Tables 12.1 and 12.2 with today's limits.
  "5jl211": "Emisyon tahminini tersten çalıştırın: bir lojik ailesi ve saat frekansı için bir döngü ne kadar büyük, bir kabloya giden toprak yolu ne kadar uzun olabilir?", // Run the emission estimate backwards: for a logic family and a clock frequency, how big may a loop be, and how long may the ground path to a cable be?
  "5o0ey8": "Baskı devre yerleşimi", // PCB layout
  "13nnq0z": "Lojik ailesi", // Logic family
  "drn7as": "Devre", // Circuit
  "pg31b3": "Özel kenar ve akım", // Custom edge and current
  "86amvy": "Özel: yükselme ve düşme süresi", // Custom: rise and fall time
  "1r71328": "Özel: anahtarlama akımı ΔI", // Custom: switching current ΔI
  "9jq44f": "Saat frekansı", // Clock frequency
  "1o3fems": "Sınır", // Limit
  "dbbxmt": "Test", // Test
  "cfqnda": "CISPR 32 / EN 55032 Sınıf B", // CISPR 32 / EN 55032 Class B
  "c5r1ob": "CISPR 32 / EN 55032 Sınıf A", // CISPR 32 / EN 55032 Class A
  "i7yjzw": "FCC Part 15 Sınıf B", // FCC Part 15 Class B
  "j1xd2t": "FCC Part 15 Sınıf A", // FCC Part 15 Class A
  "fuwmj7": "Ölçüm mesafesi", // Measuring distance
  "df9j0m": "Kablo uzunluğu", // Cable length
  "17sgoop": "Ortak mod modeli", // Common-mode model
  "1x8zkl3": "Toprak yolunun endüktansı", // Ground track inductance
  "cskbzw": "Kabloya kuplaj kaybı", // Coupling loss to the cable
  "37l3lv": "Kablonun ortak mod empedansı", // Common-mode impedance of the cable
  "lyhuag": "λ/4'ten uzun kablo", // Cable longer than λ/4
  "1m66rnn": "λ/4 olarak say (rezonant kablo)", // Count it as λ/4 (resonant cable)
  "13zje28": "Kısa kablo formülünü koru (kitap Tablo 12.2)", // Keep the short-cable formula (book Table 12.2)
  "1sbhbf0": "Kitap Tablo 12.1 ve 12.2 (kısa kablo formülü)", // Book Tables 12.1 and 12.2 (short-cable formula)
  "6p9nrb": "10 MHz'de 74HC (Tablo 12.2 hesap örneği)", // 74HC at 10 MHz (Table 12.2 working)
  "9runyu": "Hızlı MCU G/Ç: 1 ns, 50 MHz'de 40 mA", // Fast MCU I/O: 1 ns, 40 mA at 50 MHz
  "103t6kt": "Endüstriyel ürün, 10 m'de Sınıf A", // Industrial product, Class A at 10 m
  "ia6c6h": "Bütçe nasıl bulunur", // How the budget is found
  "1chg272": "Saatin 30 MHz ile 1 GHz arasındaki her harmoniği için emisyon formülleri, sınıra tam ulaşan döngü alanı ya da toprak endüktansı için çözülür. Tüm harmonikler üzerindeki en küçük sonuç bütçedir ve onu belirleyen harmonik gösterilir. Saat; %50 doluluk oranlı, ailenin kenar süresine ve dinamik anahtarlama akımı ΔI'ye (statik çıkış akımı değil, yük kapasitansını dolduran akım) sahip bir yamuktur.", // For each harmonic of the clock between 30 MHz and 1 GHz, the emission formulas are solved for the loop area, or for the ground inductance, that would just reach the limit. The smallest answer over all harmonics is the budget, and the harmonic that sets it is shown. The clock is a trapezoid with 50 % duty cycle, the family's edge time and its dynamic switching current ΔI (the current that charges the load capacitance, not the static output current).
  "x6kcw1": "L′, toprak yolunun birim uzunluk başına endüktansıdır: kitaptaki gibi, sinyal yolundan 0,5 mm uzaktaki 0,5 mm'lik bir yol için 2,8 nH/cm. Bir toprak düzlemi çok daha azını verir (PCB modülüne bakın).", // L′ is the inductance per length of the ground track: 2.8 nH/cm for a 0.5 mm track 0.5 mm from its signal track, as in the book. A ground plane gives far less (see the PCB module).
  "1uj7brq": "Kitabın tabloları her frekansta kısa kablo formülünü kullanır. Kablonun çeyrek dalga frekansının (1 m için 75 MHz) üzerinde bu formül artmaya devam eder, gerçek bir kablo ise artmaz; burada varsayılan \"λ/4 olarak say\"dır. Diferansiyel mod tablosu tek bir döngü içindir; n benzer döngü √n olarak toplanır.", // The book's tables use the short-cable formula at every frequency. Above the cable's quarter-wave frequency (75 MHz for 1 m), that formula keeps rising while a real cable does not; "Count it as λ/4" is the default here. The differential-mode table holds for one loop; n similar loops add as √n.
  "1pwew6x": "Sonucu okumak", // Reading the result
  "1912ez6": "Yerleşiminiz döngü alanını karşılayamıyorsa bir toprak düzlemi gerekir. Yaklaşık 30 MHz'in üzerindeki hızlı lojikte kılıfın kendi döngüsü bile çok büyüktür ve ekranlama kaçınılmaz olur.", // If your layout cannot meet the loop area, a ground plane is needed. With fast logic above about 30 MHz even the package's own loop is too large, and shielding becomes unavoidable.
  "1xoj4p7": "Yol uzunluğu genellikle daha zor bütçedir: normalde döngüler değil, kablolardan gelen ortak mod emisyonu baskındır. Lojik dönüş akımlarını devre ile kablo konnektörleri arasındaki topraktan uzak tutun ya da kabloları konnektörde temiz bir toprağa karşı filtreleyin.", // The track length is usually the harder budget: common-mode emission from cables, not the loops, normally dominates. Keep logic return currents out of the ground between the circuit and the cable connectors, or filter the cables to a clean ground at the connector.
  "z1y3k7": "Bu bütçeleri karşılamak gereklidir ama yeterli değildir: başka yollar yine de ışıma yapabilir.", // Passing these budgets is necessary, not sufficient: other paths can still radiate.
  "1t8lu4w": "Kitap: 12.1.2.1 (diferansiyel mod ışıması, Tablo 12.1), 12.1.2.2 (ortak mod ışıması, Tablo 12.2), 11.2 (baskı devre yerleşimi).", // Book: 12.1.2.1 (differential mode radiation, Table 12.1), 12.1.2.2 (common mode radiation, Table 12.2), 11.2 (PCB layout).
  "1jnf5xb": "Diferansiyel mod", // Differential mode
  "xkwz0j": "Saat frekansı [Hz]", // Clock frequency [Hz]
  "1m4zwgg": "İzin verilen döngü alanı [cm²]", // Allowed loop area [cm²]
  "xzrkfz": "Ortak mod", // Common mode
  "1qyi39b": "İzin verilen toprak yolu [cm]", // Allowed ground track [cm]
  "9r0das": "Saat frekansında döngü alanı [cm²]", // Loop area [cm²] at the clock
  "768bdh": "Saat frekansında toprak yolu [cm]", // Ground track [cm] at the clock
  "1wqx223": "Solda seçilen sınır, mesafe ve kablo modeliyle. \"—\": kenarlar saat periyoduna sığmıyor.", // With the limit, distance and cable model chosen on the left. "—": the edges do not fit in the clock period.
  "10szlmc": "İzin verilen döngü alanı", // Allowed loop area
  "7ll8se": "# harmoniği tarafından, # frekansında belirlenir", // set by harmonic # at #
  "vr9xn1": "İzin verilen toprak yolu", // Allowed ground track
  "s2xuh0": "O harmonikte", // At that harmonic
  "3m6yaa": "Kritik hat uzunluğu", // Critical line length
  "zi1brb": "#/cm'de (FR# stripline, Tablo #)", // at #/cm (FR# stripline, Table #)
  "15dsham": "Özel", // Custom
  "1eyqfee": "Dekuplaj kondansatörleri", // Decoupling capacitors
  "16nc89": "Dekuplaj", // Decoupling
  "1l07kdh": "Bir besleme düşüşü için gereken en küçük kapasitans, yerel ve toplu kondansatörlerin ESR, ESL ve montaj endüktanslarıyla hedef empedansa karşı empedansı ve aralarındaki rezonanslar.", // Minimum capacitance for a supply droop, the impedance of local and bulk capacitors with their ESR, ESL and mounting inductance against the target impedance, and the resonances between them.
  "9tahwk": "Bir dekuplaj kondansatörü yalnızca kendi endüktansının ve bağlantılarının endüktansının baskın geldiği frekansa kadar çalışır. Kapasitansı boyutlandırın, sonra entegrenin gerçekten gördüğü empedansı kontrol edin.", // A decoupling capacitor only works up to the frequency where its own inductance and that of its connections takes over. Size the capacitance, then check the impedance the IC really sees.
  "sluomj": "Akım basamağı ΔI", // Current step ΔI
  "t1oh6x": "Yük", // Load
  "1fuba8n": "Basamağın süresi Δt", // Duration of the step Δt
  "192voks": "İzin verilen besleme düşüşü ΔV", // Allowed supply droop ΔV
  "1qp16l": "Kapasitans", // Capacitance
  "1vyh53x": "Yerel kondansatörler", // Local capacitors
  "oouyc8": "Parçanın ESL'i", // ESL of the part
  "1d55pkb": "Montaj endüktansı (yollar ve via'lar)", // Mounting inductance (tracks and vias)
  "18usssq": "Paralel adet", // Number in parallel
  "ph6iky": "Toplu kondansatörler", // Bulk capacitors
  "1x2c132": "74 serisi veri yolu sürücüsü: 3 ns'de 1 A, 0,25 V düşüş", // 74-series bus driver: 1 A in 3 ns, 0.25 V droop
  "x7qx07": "4 katmanlı kartta mikrodenetleyici", // Microcontroller on a 4-layer board
  "tc1p9s": "FPGA çekirdeği: kılıfın altında çok sayıda küçük kondansatör", // FPGA core: many small capacitors under the package
  "1ylm044": "İki soru", // Two questions
  "15kdyb3": "<b>Ne kadar kapasitans?</b> Δt süren bir ΔI akım basamağı boyunca kondansatörler, gerilim ΔV'den fazla düşmeden yükü sağlamalıdır:", // <b>How much capacitance?</b> During a current step ΔI lasting Δt, the capacitors must supply the charge while the voltage drops by no more than ΔV:
  "hzxhig": "<b>Hangi frekansa kadar çalışır?</b> Gerçek bir kondansatör seri bir R-L-C'dir. Empedansı öz rezonansına kadar 1/(ωC) olarak düşer, sonra ωL olarak yükselir. L, parçanın kendi ESL'i ile onu bağlayan yolların ve via'ların endüktansının toplamıdır ve bu ikincisi genellikle daha büyüktür:", // <b>Up to what frequency does it work?</b> A real capacitor is a series R-L-C. Its impedance falls as 1/(ωC) down to its self-resonance, then rises as ωL. The L is the part's own ESL plus the inductance of the tracks and vias that connect it, which is usually larger:
  "omppty": "Paralel bağlı iki farklı kondansatör aralarında bir paralel rezonans oluşturur; burada toplu parçanın endüktansı yerel parçanın kapasitansıyla karşılaşır: empedansın orada bir tepesi vardır. Düşük ESR tepeyi daha keskin yapar.", // Two different capacitors in parallel form a parallel resonance between them, where the inductance of the bulk part meets the capacitance of the local part: the impedance has a peak there. Low ESR makes the peak sharper.
  "qidsmh": "Tasarım ipuçları", // Design hints
  "18tnohy": "Her kondansatörü entegrenin besleme bacaklarının hemen yanına, düzlemlere en kısa ve en geniş bağlantılarla yerleştirin. Montaj endüktansını yarıya indirmek, kapasitansı iki katına çıkarmaktan daha değerlidir.", // Place each capacitor right at the IC's supply pins, with the shortest and widest connections to the planes. Halving the mounting inductance is worth more than doubling the capacitance.
  "uyj5tu": "Paralel bağlı birkaç eş kondansatör, paralel rezonans eklemeden hem kapasitansın hem de endüktansın empedansını düşürür.", // Several equal capacitors in parallel lower both the capacitance's and the inductance's impedance, without adding a parallel resonance.
  "8z9jjp": "Besleme ve toprak düzlemleri birbirine yakın olduğunda düzlem çiftinin kendisi en yüksek frekanslarda düşük endüktanslı bir kondansatördür.", // With power and ground planes close together, the plane pair itself is a low-inductance capacitor at the highest frequencies.
  "1o46wpk": "Gürültülü bir entegrenin beslemesine, yerel kondansatöründen sonra seri bağlanan bir ferrit boncuk, anahtarlama akımını kartın beslemesinden uzak tutar.", // A ferrite bead in series with the supply of a noisy IC, after its local capacitor, keeps its switching current off the board's supply.
  "ni18ra": "Kitap: 12.1.3 (dijital devre dekuplajı, denk. 12.3; kondansatör yerleşimi, rezonans, ferritler), 11.2.2 (besleme ve toprak düzlemleri).", // Book: 12.1.3 (digital circuit decoupling, eq. 12.3; capacitor placement, resonance, ferrites), 11.2.2 (power and ground planes).
  "iscrvd": "Frekans [Hz]", // Frequency [Hz]
  "eumt0n": "Entegrenin gördüğü empedans [Ω]", // Impedance seen by the IC [Ω]
  "1rkmtmp": "Tüm kondansatörler", // All capacitors
  "c17rbw": "Yerel: # × # nF", // Local: # × # nF
  "wdrc6i": "Toplu: # × # µF", // Bulk: # × # µF
  "3zy9s1": "hedef #", // target #
  "3ralu5": "En küçük kapasitans", // Minimum capacitance
  "7islrm": "takılı: # µF", // fitted: # µF
  "tthrrc": "Hedef empedans", // Target impedance
  "1o8n0sq": "Hedefin altında", // Below the target
  "13h4wfb": "basamak bunu yaklaşık #/πΔt = # değerine kadar gerektirir", // the step needs it up to about #/πΔt = #
  "abah2t": "Öz rezonans, yerel", // Self-resonance, local
  "1t0s3fb": "Kondansatör başına L = # nH", // L = # nH per capacitor
  "eyxxct": "Paralel rezonans tepesi", // Parallel resonance peak
  "t38uo1": "# frekansında", // at #
  "126sq6p": "Kondansatör başına L = # pH", // L = # pH per capacitor
  "1uqtn6c": "Işınım emisyonu tahmini", // Radiated emission estimate
  "15l08us": "Emisyon tahmini", // Emission estimate
  "onpo8z": "Bir PCB döngüsünden (diferansiyel mod) ve toprak gürültüsü üzerinden bir kabloya (ortak mod) giden saat ya da anahtarlama akımı: 3 veya 10 m'deki alanın harmonik harmonik sınırla karşılaştırması ve çözümler.", // A clock or switching current through a PCB loop (differential mode) and through ground noise onto a cable (common mode): the field at 3 or 10 m against the limit, harmonic by harmonic, and the fixes.
  "tjwymq": "Bir saati kenarlarından test antenindeki alana kadar izleyin. Döngü alanını, toprak yolunu ya da kabloyu değiştirin, bir ekran veya ortak mod bobini ekleyin ve sınıra olan payı izleyin.", // Follow a clock from its edges to the field at the test antenna. Change the loop area, the ground track or the cable, add a shield or a common-mode choke, and watch the margin to the limit.
  "1ji98iv": "Emisyonlar", // Emissions
  "r5qyuw": "Kaynak", // Source
  "eh3rt7": "Doluluk oranı", // Duty cycle
  "d6dj4p": "Yükselme süresi", // Rise time
  "1iyq93t": "Düşme süresi", // Fall time
  "1aikpbr": "Anahtarlama akımı ΔI (tepeden tepeye)", // Switching current ΔI (peak-to-peak)
  "16lwlnc": "Sinyal ve dönüş döngü alanı", // Loop area of signal and return
  "wa8q71": "Diferansiyel mod (PCB döngüsü)", // Differential mode (PCB loop)
  "1xtnwyo": "Bu frekansta benzer döngüler", // Similar loops at this frequency
  "1ra8zm6": "Devre ile kablo arasındaki toprak yolu", // Ground track between the circuit and the cable
  "k0b1wf": "Ortak mod (kablo)", // Common mode (cable)
  "r8nzd1": "O toprak yolunun endüktansı", // Inductance of that ground path
  "7gqn73": "Kutu ekranlaması (diferansiyel mod)", // Enclosure shielding (differential mode)
  "uagl7g": "Çözümler", // Fixes
  "14g8oi1": "Kablo filtresi veya ferrit (ortak mod)", // Cable filter or ferrite (common mode)
  "1ly7msp": "Mikrodenetleyici kartı: 25 MHz, 2 ns, 1 m kablo", // Microcontroller board: 25 MHz, 2 ns, 1 m cable
  "1qpzgz": "Tablo 12.1 hesap örneği: 30 MHz'de 74ALS, döngü sınırda", // Table 12.1 working: 74ALS at 30 MHz, loop at the limit
  "vwtgx3": "Tablo 12.2 hesap örneği: 10 MHz'de 74HC, toprak yolu sınırda", // Table 12.2 working: 74HC at 10 MHz, ground track at the limit
  "1lcf08m": "Hızlı lojik: 100 MHz, 1 ns, 50 mA", // Fast logic: 100 MHz, 1 ns, 50 mA
  "r6gg13": "Aynı kart, düzeltilmiş: düzlem, kısa toprak, ferrit", // Same board, fixed: plane, short ground, ferrite
  "1q5jl6a": "Bir devrenin ışıma yapmasının iki yolu", // Two ways a circuit radiates
  "u11932": "<b>Diferansiyel mod.</b> Sinyal akımı ve dönüşü PCB üzerinde bir döngü oluşturur. Çeyrek dalga boyundan çok küçük bir döngü; alanı, akımı ve frekansın karesiyle orantılı bir alan yayar. 10 m'de, yer yansıması ve en kötü yönelimle:", // <b>Differential mode.</b> The signal current and its return form a loop on the PCB. A loop much smaller than a quarter wavelength radiates a field proportional to its area, the current and the square of the frequency. At 10 m, with ground reflection and the worst orientation:
  "16bklev": "<b>Ortak mod.</b> Dönüş akımı ayrıca, devrenin referansı ile kablonun bağlandığı nokta arasındaki toprak yolunun endüktansı üzerinde küçük bir V<sub>N</sub> gerilimi oluşturur. Bu gerilim kablo boyunca bir ortak mod akımı sürer ve kablo bir monopol anten gibi ışıma yapar:", // <b>Common mode.</b> The return current also develops a small voltage V<sub>N</sub> across the inductance of the ground track between the circuit's reference and the point where the cable connects. That voltage drives a common-mode current along the cable, which radiates like a monopole antenna:
  "p0ul7m": "Burada f MHz, kablo uzunluğu L m ve I<sub>CM</sub> mA cinsindendir, 10 m'de. Kuplaj kaybı k (kitapta 20 dB), kaçak kapasitans üzerinden toprak referansına giden belirsiz yolu temsil eder. Z<sub>CM</sub> yaklaşık 150 Ω'luk ortalama bir kablo empedansıdır. Her iki alan da 1/d ile azalır. Her I<sub>n</sub> harmoniği yamuk spektrumundan gelir ve iki alan güç toplamı olarak toplanır.", // Here f is in MHz, the cable length L in m and I<sub>CM</sub> in mA, at 10 m. The coupling loss k (20 dB in the book) stands for the uncertain path through stray capacitance to the ground reference. Z<sub>CM</sub> is an average cable impedance of about 150 Ω. Both fields fall as 1/d. Each harmonic I<sub>n</sub> comes from the trapezoid spectrum, and the two fields are added as a power sum.
  "1ddo9mv": "Bunlar plastik kutudaki çıplak bir kart için en kötü durum tahminleridir ve kitabın modelinin belirsizliklerini taşır: kablo rezonansları, kaçak kuplaj yolu ve gerçek kablo empedansı sonucu ±10 dB veya daha fazla kaydırabilir. Hangi harmoniklerin ve hangi mekanizmanın dikkat gerektirdiğini bulmak ve çözümleri karşılaştırmak için kullanın. Bir test sonucunu tahmin etmek için kullanmayın.", // These are worst-case estimates for a bare board in a plastic enclosure, with the uncertainties of the book's model: cable resonances, the stray coupling path and the real cable impedance can move the result by ±10 dB or more. Use them to find which harmonics and which mechanism will need attention, and to compare fixes. Do not use them to predict a test result.
  "1vxcfux": "sinyal döngüsü", // signal loop
  "1wtmsre": "kablo, I_CM", // cable, I_CM
  "cdgu4s": "anten, 3 veya 10 m", // antenna, 3 or 10 m
  "1lpx9qq": "PCB", // PCB
  "7258v0": "Çözümler ne yapar", // What the fixes do
  "13prbnv": "<b>Daha küçük döngüler</b> (her hızlı yolun altında bir toprak düzlemi) diferansiyel modu doğrudan düşürür: alanın yarısı 6 dB'dir.", // <b>Smaller loops</b> (a ground plane under every fast track) lower the differential mode directly: half the area is 6 dB.
  "vyz06r": "Devre ile kablo konnektörü arasında <b>daha az toprak endüktansı</b> ya da konnektörde temiz bir toprak, kabloyu süren gerilimi ortadan kaldırır.", // <b>Less ground inductance</b> between the circuit and the cable connector, or a clean ground at the connector, removes the voltage that drives the cable.
  "ftwka7": "<b>Ekran</b> yalnızca diferansiyel moda karşı yardımcı olur. Ekrandan çıkan bir kablo, filtrelenmedikçe ya da ekranı girişte bağlanmadıkça ışıma yapmaya devam eder.", // <b>A shield</b> helps against the differential mode only. A cable that leaves the shield still radiates unless it is filtered or its screen is bonded at the entry.
  "1j5qf2e": "Kablo üzerindeki <b>bir ferrit veya filtre</b> ortak mod akımını düşürür. Gerçek zayıflatması etrafındaki empedanslara bağlıdır.", // <b>A ferrite or a filter</b> on the cable lowers the common-mode current. Its real attenuation depends on the impedances around it.
  "1vujnvr": "<b>Daha yavaş bir kenar</b> her ikisinin de yüksek harmoniklerini düşürür.", // <b>A slower edge</b> lowers the high harmonics of both.
  "15cjegp": "Kitap: 10.2.1 (ışınım emisyonları, denk. 10.12, 10.13), 12.1.2 (lojik devrelerden ışıma, denk. 12.1, Tablo 12.1 ve 12.2), Ek D.3.5–D.3.6 (küçük döngü, monopol, rezonant kablo).", // Book: 10.2.1 (radiated emissions, eqs. 10.12, 10.13), 12.1.2 (radiation from logic circuits, eq. 12.1, Tables 12.1 and 12.2), App. D.3.5–D.3.6 (small loop, monopole, resonant cable).
  "28l6wz": "#'de E [dBµV/m]", // E at # [dBµV/m]
  "1l5nk": "CISPR # B sınırı", // CISPR # B limit
  "9a0rvx": "en kötü #", // worst #
  "1y2esly": "Harmonik", // Harmonic
  "13a3v6p": "Frekans", // Frequency
  "t57sb": "Pay [dB]", // Margin [dB]
  "vjj11f": "Sınıra en yakın (ya da sınırı en çok aşan) sekiz harmonik, #–#. Pay = sınır − toplam alan; negatif değer sınırın üzerinde demektir.", // The eight harmonics closest to (or furthest over) the limit, #–#. Margin = limit − total field; negative means over the limit.
  "1kzunqb": "Sınıra en kötü pay", // Worst margin to the limit
  "1bsfcrc": "# frekansında (harmonik #) · # harmonik sınırın üzerinde", // at # (harmonic #) · # harmonics over the limit
  "1iq067n": "Diferansiyel mod payı", // Differential mode margin
  "5yowjm": "# frekansında (harmonik #); döngü # değerine kadar küçük sayılır", // at # (harmonic #); the loop counts as small up to #
  "ra6ewj": "Ortak mod payı", // Common mode margin
  "b6zaax": "# frekansında (harmonik #), I_CM = #; kablo λ/# değeri # frekansında", // at # (harmonic #), I_CM = #; cable λ/# at #
  "bqiojx": "Gereken ekranlama", // Shielding needed
  "122p02y": "diferansiyel mod için, herhangi bir güvenlik payından önce", // for the differential mode, before any safety margin
  "11nv0fz": "Gereken kablo zayıflatması", // Cable attenuation needed
  "1vgi7mq": "ortak mod için, herhangi bir güvenlik payından önce", // for the common mode, before any safety margin
  "tw8e1l": "devre ile kablo arasında toprak yolu yok", // no ground track between circuit and cable
  "au9kfa": "CISPR # sınırı", // CISPR # limit
  "95w9y2": "FCC B sınırı", // FCC B limit
  "lyg6f": "FCC A sınırı", // FCC A limit
  "1x6iw2y": "Filtre tasarımı ve araya girme kaybı", // Filter design and insertion loss
  "345x4c": "Filtreler", // Filters
  "rifmtj": "Gereken zayıflatmadan ikinci dereceden bir LC alçak geçiren filtre ve onun gerçek kaynak ile yük arasındaki yanıtı; ayrıca 50 Ω arasında derecelendirilmiş bir katalog filtresinin sizin devrenizde ne verdiği.", // A second-order LC low-pass filter from the attenuation you need, with its response between the real source and load; and what a catalogue filter rated between 50 Ω gives in your circuit.
  "1798zd1": "Bir filtre, etrafındaki empedansların izin verdiği kadar zayıflatır. Gereken bir zayıflatma için bir LC filtre tasarlayın, gerçek devredeki sönümünü kontrol edin ve 50 Ω'luk bir katalog değerini kendi empedanslarınıza çevirin.", // A filter attenuates only as much as the impedances around it let it. Design an LC filter for a required attenuation, check its damping in the real circuit, and translate a catalogue 50 Ω figure to your impedances.
  "107mwgx": "Filtreleme", // Filtering
  "ke41ag": "Gereken zayıflatma", // Required attenuation
  "qbodcu": "LC alçak geçiren tasarımı", // LC low-pass design
  "mjofd2": "Frekansta", // At frequency
  "zvb91u": "Tasarım yük direnci", // Design load resistance
  "1vt4zb6": "Sönüm oranı ζ", // Damping factor ζ
  "1pcs6ao": "Yuvarla", // Round to
  "dbgqde": "Tam değerler", // Exact values
  "1a5fiyn": "E6 serisi", // E6 series
  "uea7j8": "E12 serisi", // E12 series
  "1g44iuj": "E24 serisi", // E24 series
  "zycqa5": "Kaynak direnci", // Source resistance
  "8dilqu": "Gerçek devre", // Real circuit
  "h8lswa": "Yük direnci", // Load resistance
  "hz3agw": "Katalog araya girme kaybı (50 Ω / 50 Ω)", // Catalogue insertion loss (50 Ω / 50 Ω)
  "u207vg": "Katalog filtresi", // Catalogue filter
  "1d0qj93": "Kaynak empedansınız", // Your source impedance
  "17xd6by": "Yük empedansınız", // Your load impedance
  "1hlo86h": "Anahtarlamalı güç kaynağının DC girişi: 150 kHz'de 40 dB", // DC input of a switching supply: 40 dB at 150 kHz
  "ffsmm2": "Sinyal hattı: 1 kΩ'a 100 MHz'de 30 dB", // Signal line: 30 dB at 100 MHz into 1 kΩ
  "g5w1vx": "Hafif sönüm: köşe frekansı yakınında araya girme kazancı", // Light damping: insertion gain near the corner
  "1y85g38": "Şebeke filtresi: 1 Ω besleme empedansına karşı 50 Ω derecelendirme", // Mains filter: 50 Ω rating against 1 Ω supply impedance
  "1ixida9": "LC alçak geçirenin tasarımı", // Designing the LC low-pass
  "1wyxrll": "İkinci dereceden bir filtre köşe frekansının üzerinde dekad başına 40 dB düşer; dolayısıyla F frekansında A zayıflatması köşeyi şuraya koyar", // A second-order filter falls at 40 dB per decade above its corner, so an attenuation A at frequency F puts the corner at
  "7bwi2i": "Yük biliniyorsa ζ için 0,7 ile 1 arası iyi bir seçimdir. 0,7'den çok küçük değerler filtrenin salınmasına ve köşe frekansı civarında araya girme <i>kazancına</i> yol açar; 1'den çok büyük değerler köşenin altında zayıflatmaya mal olur. \"Gerçek devre\" eğrisi, girdiğiniz kaynak ve yük dirençleriyle yuvarlatılmış bileşen değerlerini kullanır:", // ζ between 0.7 and 1 is a good choice when the load is known. Much less than 0.7 makes the filter ring and gives insertion <i>gain</i> around the corner frequency; much more than 1 costs attenuation below the corner. The curve "real circuit" uses the rounded component values with the source and load resistances you enter:
  "1pcrn9b": "Aynı yöntem bir şebeke filtresinin diferansiyel mod ve ortak mod kısımlarını tasarlar; ortak mod devresi toprağa göre simetriktir ve iki ayrı yarım olarak ele alınabilir.", // The same procedure designs the differential-mode and the common-mode parts of a mains filter; the common-mode circuit is symmetrical about earth and can be treated as two separate halves.
  "16dlurw": "Devrenizde katalog filtreleri", // Catalogue filters in your circuit
  "u9ok02": "Filtreler 50 Ω kaynak ve yük arasında derecelendirilir. Empedanslarınız dirençsel ama farklıysa, filtrenin transfer empedansı Z<sub>T</sub> 50 Ω değerinden, ondan da Z<sub>S</sub> ile Z<sub>L</sub> arasındaki araya girme kaybı bulunur:", // Filters are rated between 50 Ω source and load. If your impedances are resistive but different, the filter's transfer impedance Z<sub>T</sub> follows from the 50 Ω figure, and from it the insertion loss between Z<sub>S</sub> and Z<sub>L</sub>:
  "vcxmzj": "Düşük empedanslı bir kaynak ya da yük (şebeke, düşük frekanslarda çoğu zaman 1 Ω'un altındadır) katalog değerinden onlarca dB götürebilir. Reaktif empedanslar onu yine, iki yönde de değiştirir; o zaman yalnızca gerçek devrede yapılan bir ölçüm sonucu gösterir.", // A low-impedance source or load (a mains supply is often below 1 Ω at the lower frequencies) can take tens of dB off the catalogue figure. Reactive impedances change it again, in either direction; then only a measurement in the real circuit tells.
  "1qmp3mb": "Kitap: Ek D.6.1 (ikinci dereceden alçak geçiren filtre), D.6.2 (empedansa göre araya girme kaybı), 13.2.1 (filtre yapısı), 13.2.3 (şebeke filtreleri).", // Book: App. D.6.1 (second-order low-pass filter), D.6.2 (insertion loss against impedance), 13.2.1 (filter configuration), 13.2.3 (mains filters).
  "ffxcc2": "Filtresiz duruma göre aktarım [dB]", // Transfer relative to no filter [dB]
  "2rua5t": "Tasarım, ζ = #", // Design, ζ = #
  "1n4zpl5": "Gerçek devre: # µH, # nF", // Real circuit: # µH, # nF
  "15v2d9": "# dB gerekli", // # dB required
  "1tq2yzn": "# dB derecelendirilmiş katalog filtresi (# sistemde)", // Catalogue filter rated # dB in #
  "19f25av": "Kaynak empedansı Z_S [Ω]", // Source impedance Z_S [Ω]
  "w4lfip": "Araya girme kaybı [dB]", // Insertion loss [dB]
  "1e2cy6f": "# derecelendirmesi", // # rating
  "nddc4b": "sizinki", // yours
  "9uhohz": "Bobin L", // Inductor L
  "nlqlvp": "E# değeri; tam # µH", // E# value; exact # µH
  "1yxf7qa": "Kondansatör C", // Capacitor C
  "neufs4": "E# değeri; tam # nF", // E# value; exact # nF
  "aiha5q": "Köşe frekansı", // Corner frequency
  "i53yi3": "tasarlanan #", // designed #
  "11dskhq": "Gerçek devrede sönüm", // Damping in the real circuit
  "uktxvq": "R_S = #, R_L = # ile", // with R_S = #, R_L = #
  "3os2ws": "Gereksinimdeki zayıflatma", // Attenuation at the requirement
  "1x6buu1": "# frekansında; tepe kazanç # dB", // at #; peak gain # dB
  "1704sj1": "Devrenizde katalog filtresi", // Catalogue filter in your circuit
  "1mp47oo": "derecelendirme # dB; Z_T = #", // rated # dB; Z_T = #
  "1d5qvie": "Gerçek devre: # µH, # µF", // Real circuit: # µH, # µF
  "o5pt9n": "E# değeri; tam # µF", // E# value; exact # µF
  "1intiaf": "Gerçek devre: # µH, # pF", // Real circuit: # µH, # pF
  "19m4y9u": "E# değeri; tam # pF", // E# value; exact # pF
  "156et9g": "tam", // exact
  "14tj4yr": "az sönümlü: araya girme kazancı ve salınım", // underdamped: insertion gain and ringing
  "9e6ce6": "Emisyon sınırları", // Emission limits
  "1765wbp": "Sınırlar", // Limits
  "1t3ub16": "CISPR 32 / EN 55032 ve FCC Part 15'in Sınıf A ve B ışınım sınırları, herhangi bir ölçüm mesafesinde, ve şebeke girişindeki iletim sınırları.", // Radiated limits of CISPR 32 / EN 55032 and FCC Part 15, Class A and B, at any measuring distance, and the conducted limits on the mains port.
  "1udvs5b": "Her ürünün karşısında ölçüldüğü sınır çizgileri. Işınım sınırları ölçüm mesafenize göre gösterilir: 3 m ve 10 m için standartlardaki değerler, diğer mesafeler için çevrilmiş değerler.", // The limit lines every product is measured against. Radiated limits are shown for your measuring distance: the values in 
  "he556p": "Standartlar", // Standards
  "1sbajif": "Işınım", // Radiated
  "gmo3ls": "Şuraya kadar çiz", // Plot up to
  "1649hbs": "İlgilenilen frekans", // Frequency of interest
  "17b2vz": "Bak", // Look up
  "15vepc6": "1 GHz üzeri", // Above 1 GHz
  "1xgy8ob": "Ortalama sınırı", // Average limit
  "1pqo2lx": "Tepe sınırı", // Peak limit
  "mkdb5h": "Sınırlar ne anlama gelir", // What the limits mean
  "4fw0i2": "Işınım emisyonları, üründen belirli bir mesafede (3 m veya 10 m) bir antenle, yansıtıcı bir zemin düzlemine sahip bir alanda ölçülür; en yüksek değeri bulmak için anten yüksekliği taranır ve ürün döndürülür. 1 GHz'in altında yarı tepe dedektörü, 1 GHz'in üzerinde ortalama ve tepe dedektörleri kullanılır.", // Radiated emissions are measured with an antenna at a set distance from the product (3 m or 10 m), on a site with a reflecting ground plane, scanning the antenna height and turning the product to find the maximum. Below 1 GHz the quasi-peak detector is used; above 1 GHz the average and peak detectors.
  "qm6veq": "Şebeke girişindeki iletim emisyonları, 150 kHz ile 30 MHz arasında 50 Ω / 50 µH'lik bir hat empedansı dengeleme şebekesi (LISN) üzerindeki gerilim olarak, bir yarı tepe ve bir ortalama sınırıyla ölçülür. 150 ile 500 kHz arasındaki Sınıf B sınırı frekansın logaritmasıyla doğrusal olarak düşer.", // Conducted emissions on the mains port are measured as a voltage across a 50 Ω / 50 µH line impedance stabilisation network (LISN) between 150 kHz and 30 MHz, with a quasi-peak and an average limit. The Class B limit between 150 and 500 kHz falls linearly with the logarithm of frequency.
  "142ch6m": "CISPR 32, 1 GHz altındaki sınırlarını hem 10 m hem 3 m için verir; 3 m değerleri formülün verdiği 10,5 dB değil, tam 10 dB daha yüksektir. Bu sayfa 3 m ve 10 m için tablodaki değerleri, ikisinin arasında düz bir çizgiyi, diğer mesafeler ve FCC sınırları için ise 1/d formülünü kullanır. Formül uzak alanı varsayar, bu yüzden düşük frekanslarda büyük bir ürüne yakınken iyimserdir.", // CISPR 32 lists its limits below 1 GHz for both 10 m and 3 m, and the 3 m values are a round 10 dB higher, not the 10.5 d
  "1ywxmxn": "Sınıf A ve Sınıf B", // Class A and Class B
  "1koa619": "Sınıf B, evlerde, radyo ve TV alıcılarına yakın kullanılabilecek cihazlar içindir; Sınıf A yalnızca ticari ve endüstriyel yerler içindir ve yaklaşık 10 dB daha gevşektir. FCC sınıfları ABD'de aynı rolü oynar.", // Class B is for equipment that may be used in homes, close to radio and TV receivers; Class A is for commercial and industrial places only, and is about 10 dB more relaxed. The FCC classes play the same role in the USA.
  "195ydw1": "Kaynaklar", // Sources
  "oc7qxc": "CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Ek A: 30 MHz–6 GHz ışınım sınırları, AC şebeke girişindeki iletim sınırları.", // CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Annex A: radiated limits 30 MHz–6 GHz, conducted limits on the AC mains port.
  "shs6e7": "FCC 47 CFR Part 15: §15.109 ışınım, §15.107 iletim, §15.35 1 GHz üzerinde ortalama sınırının 20 dB üzerinde tepe sınırı.", // FCC 47 CFR Part 15: §15.109 radiated, §15.107 conducted, §15.35 peak limit 20 dB above the average limit above 1 GHz.
  "6caj0": "Kitap: 4.8 (RF emisyon sınırları), 6.4 (test yöntemleri), 6.4.3 (1 GHz üzeri testler).", // Book: 4.8 (RF emissions limits), 6.4 (test methods), 6.4.3 (tests above 1 GHz).
  "1iurf27": "#'de ışınım sınırı [dBµV/m]", // Radiated limit at # [dBµV/m]
  "yq720e": "İletim, şebeke girişi (CISPR # ve FCC #)", // Conducted, mains port (CISPR # and FCC #)
  "5ld74k": "İletim sınırı [dBµV]", // Conducted limit [dBµV]
  "12e4sf0": "Sınıf B yarı tepe", // Class B quasi-peak
  "1hdpi4q": "Sınıf B ortalama", // Class B average
  "h7rygv": "Sınıf A yarı tepe", // Class A quasi-peak
  "22fosr": "Sınıf A ortalama", // Class A average
  "vuco": "Standart", // Standard
  "exlx5t": "#'de ışınım", // Radiated at #
  "sm7czz": "Dedektör", // Detector
  "14zyber": "İletim QP", // Conducted QP
  "1p2plt5": "İletim ortalama", // Conducted average
  "fjn6iq": "yarı tepe", // quasi-peak
  "fjasoy": "# frekansında. Sınırın basamak yaptığı bir frekansta düşük olan sınır geçerlidir.", // At #. At a frequency where the limit steps, the lower limit applies.
  "1xbd7et": "Sınıf B ışınım", // Class B radiated
  "9qtgd0": "CISPR #, #'de, #", // CISPR # at #, #
  "23fmie": "Sınıf A ışınım", // Class A radiated
  "smzfx": "Sınıf B iletim QP", // Class B conducted QP
  "2hk4xu": "yalnızca #–#", // #–# only
  "iuv52a": "Mesafe düzeltmesi", // Distance correction
  "1tkfao0": "CISPR #, # altında, #'den ölçüm mesafesine", // CISPR # below #, from # to the measuring distance
  "gyg2gp": "Işınım (# üzerinde: ortalama)", // Radiated (above #: average)
  "zz60yb": "PCB endüktansı ve hat empedansı", // PCB inductance and line impedance
  "k2prt2": "PCB L & Z₀", // PCB L & Z₀
  "crwd0j": "Bir telin, bir yolun, bir gidiş-dönüş çiftinin ve bir toprak düzlemi üzerindeki iletkenin endüktansı; microstrip ve stripline empedansı ve gecikmesi, cihaz kapasitansıyla yüklendiğinde de.", // Inductance of a wire, a track, a go-and-return pair and a conductor over a ground plane; microstrip and stripline impedance and delay, also when loaded with device capacitance.
  "1k08civ": "Birkaç kHz'in üzerinde bir toprak bağlantısı bir direnç değil, bir endüktanstır. Uzunluğun, dönüşe olan mesafenin ve bir toprak düzleminin onu nasıl değiştirdiğini ve bir yolun empedansını ve gecikmesini görün.", // Above a few kHz a ground connection is an inductor, not a resistor. See how length, spacing to the return and a ground plane change it, and what impedance and delay a track has.
  "1kpdcfp": "Uzunluk", // Length
  "11t7v1y": "İletken", // Conductor
  "14lzgtf": "Tel çapı", // Wire diameter
  "1cla13k": "Yol genişliği", // Track width
  "1f3g9q": "Bakır kalınlığı", // Copper thickness
  "16dljf": "Dönüş iletkenine uzaklık", // Distance to the return conductor
  "1chux38": "Toprak düzlemi üzerindeki yükseklik", // Height over a ground plane
  "1vnje9p": "Empedans için frekans", // Frequency for the impedance
  "1p85nlc": "Microstrip: dielektrik yüksekliği h", // Microstrip: dielectric height h
  "1lc55el": "İletim hattı", // Transmission line
  "r2bxf5": "Stripline: düzlemler arası mesafe b", // Stripline: plane-to-plane spacing b
  "gkuyhl": "Bağıl geçirgenlik", // Relative permittivity
  "75ad0b": "Cihaz yük kapasitansı", // Device load capacitance
  "1ww9vfc": "Yüklü hattın uzunluğu", // Length of the loaded line
  "lm56mb": "Kitap D.5.3: 1,6 mm kart, 0,3 mm yol", // Book D.5.3: 1.6 mm board, 0.3 mm track
  "1phi027": "Dört katmanlı kart: düzleme 0,2 mm", // Four-layer board: 0.2 mm to the plane
  "101ad1t": "Toprak teli 10 cm, 1 mm, dönüşünden 2 cm uzakta", // Ground wire 10 cm, 1 mm, 2 cm from its return
  "1fmrisw": "İletkenlerin endüktansı", // Inductance of conductors
  "10dfq97": "L µH cinsinden, uzunluk l metre cinsinden; oranlar için yalnızca l, d, D, w ve t aynı birimde olmalıdır:", // L in µH with the length l in metres; the ratios only need l, d, D, w and t in the same unit:
  "1vm1lzl": "Bir iletkenin endüktansı esas olarak uzunluğuna, genişliğine ise yalnızca zayıf (logaritmik) olarak bağlıdır. İşe yarayan, dönüş akımını yaklaştırmaktır: gidiş ve dönüş yollarının karşılıklı endüktansı M, öz endüktanslarının çoğunu iptal eder. Bir toprak düzlemi bunu her yol için aynı anda yapar, çünkü dönüş akımı düzlemde yolun hemen altından akar.", // A conductor's inductance depends mostly on its length and only weakly (logarithmically) on its width. What helps is bringing the return current close: the mutual inductance M of the go and return paths cancels most of their self inductance. A ground plane does this for every track at once, because the return current flows in the plane right under the track.
  "wa0igj": "PCB üzerindeki hatlar", // Lines on a PCB
  "1ba0tis": "Microstrip formülü yaygın kullanılır ama geniş yollarda (w/h yaklaşık 2'nin üzerinde) ve düşük empedanslarda doğruluğunu yitirir; kontrollü empedans çalışmaları için bir alan çözücü kullanın. Stripline formülü Wheeler'ındır (1978) ve düzlemlerin tam ortasındaki yol içindir; w′, kalınlık için küçük bir düzeltme eklenmiş yol genişliğidir. Dar ve geniş yollarda yaklaşık % 0,5 içinde kalır; kitaptaki daha kısa formül ise yalnızca dar yollar içindir. Yol formülü Grover'ındır; diğerleri kitabın D ekinden alınmıştır.", // The microstrip formula is widely used but loses accuracy for wide tracks (w/h above about 2) and low impedances; use a f
  "3ukosz": "microstrip", // microstrip
  "mvj93f": "stripline", // stripline
  "1txhqye": "Pratik kural: yalıtılmış bir tel veya yol için yaklaşık 8 nH/cm (inç başına 20 nH). 100 MHz'de bu cm başına 5 Ω demektir; dolayısıyla 10 mA harmonik akım, toprak yolunun her cm'sinde 50 mV gürültü verir.", // Rule of thumb: about 8 nH/cm (20 nH per inch) for an isolated wire or track. At 100 MHz that is 5 Ω per cm, so 10 mA of harmonic current gives 50 mV of noise per cm of ground track.
  "2iqt89": "Her hızlı sinyali kesintisiz bir düzlemin üzerinden geçirin ve düzleme olan dielektriği ince tutun. Bir yolun altındaki düzlemde bulunan bir yarık, dönüş akımını etrafından dolaşmaya zorlar ve büyük bir döngü oluşturur.", // Run every fast signal over an unbroken plane, and keep the dielectric to the plane thin. A slot in the plane under a track forces the return current around it and makes a large loop.
  "xcd0g9": "Besleme ve toprak düzlemlerini bitişik ve birbirine yakın, kritik yolları ise kart kenarından uzak tutun.", // Keep power and ground planes adjacent and close together, and critical tracks away from the board edge.
  "1mbmo2n": "Kitap: 11.2.1 (yol empedansı, denk. 11.2), 11.2.2 (toprak düzlemi, denk. 11.3, 11.4), Ek D.5.2 (endüktans), D.5.3 (yayılım gecikmesi ve empedans). Yol öz endüktansı: F. W. Grover, Inductance Calculations.", // Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.
  "y0yh6o": "Tek iletken", // Single conductor
  "w1zzqw": "Tel", // Wire
  "12mkiah": "Tel, birim uzunluk başına", // Wire, per length
  "95ckws": "Yol", // Track
  "1m0swxk": "DC direnç, yol", // DC resistance, track
  "19z63h0": "#'de yolun reaktansı", // Reactance of the track at #
  "lde24g": "Dönüş yolu uzakta: bu en kötü durumdur.", // The return path is far away: this is the worst case.
  "1gkjumj": "Gidiş-dönüş çifti (iki tel)", // Go-and-return pair (two wires)
  "lo9kdh": "Döngü endüktansı", // Loop inductance
  "12eza3s": "Karşılıklı endüktans M", // Mutual inductance M
  "vw34rq": "Dönüşü yaklaştırarak kazanılan", // Saved by bringing the return close
  "15ms2sd": "Bir toprak düzlemi üzerinde", // Over a ground plane
  "1vt66lr": "Düzlem üzerindeki tel", // Wire over the plane
  "19m2ow": "Birim uzunluk başına", // Per length
  "1vqpioc": "Düzlemdeki dönüş yolu ≈ #·h/w", // Plane return path ≈ #·h/w
  "18g1dwh": "#'de reaktans", // Reactance at #
  "gsvcdk": "Dönüş akımı düzlemde iletkenin hemen altından akar.", // The return current flows in the plane right under the conductor.
  "62ml16": "Microstrip ve stripline", // Microstrip and stripline
  "1m3sxnv": "Microstrip Z₀", // Microstrip Z₀
  "1p6m570": "Microstrip gecikmesi", // Microstrip delay
  "c5fn7n": "Stripline Z₀", // Stripline Z₀
  "1ewvmh0": "Stripline gecikmesi", // Stripline delay
  "14ewohm": "Yüklü microstrip Z₀ · gecikme", // Loaded microstrip Z₀ · delay
  "gcqng8": "Yüklü stripline Z₀ · gecikme", // Loaded stripline Z₀ · delay
  "rdlztr": "w/h = #. Formülün olağan aralığında. Hat kapasitansı C₀ = # pF/cm (microstrip).", // w/h = #. Within the usual range of the formula. Line capacitance C₀ = # pF/cm (microstrip).
  "1dgnnky": "Bağlantının empedansı [Ω]", // Impedance of the connection [Ω]
  "8cslqr": "Yol, dönüş uzakta", // Track, return far away
  "1qeeoxc": "Gidiş-dönüş çifti", // Go-and-return pair
  "drgw4y": "Toprak düzlemi üzerinde tel", // Wire over a ground plane
  "p49gvc": "Yol endüktansı", // Track inductance
  "8542gf": "# uzunluk, #, # frekansında", // # long, # at #
  "gsvd12": "yalnız yoldan % # daha az", // # % less than the track alone
  "17cwjz6": "gecikme #/cm", // delay #/cm
  "c746nu": "Ekranlama etkinliği", // Shielding effectiveness
  "102na0o": "Ekranlama", // Shielding
  "11hv3yk": "Bir metal levhanın elektrik, manyetik ve düzlem dalga alanları için deri kalınlığı, yansıma ve soğurma kaybı, yarıkların ve delik dizilerinin sızıntısı ve uygulamada ekrandan geriye ne kaldığı.", // Skin depth, reflection and absorption loss of a metal sheet for electric, magnetic and plane-wave fields, the leakage of slots and hole arrays, and what is left of the shield in practice.
  "oui6j8": "Bir metal levha 100 dB'in çok üzerinde zayıflatabilir; gerçekte ne elde edeceğinize yarıkları ve ek yerleri karar verir. Malzemeyi açıklıklarıyla birlikte frekans boyunca karşılaştırın.", // A sheet of metal can attenuate by well over 100 dB; its slots and seams decide what you actually get. Compare the material with its apertures over frequency.
  "1kk17cw": "Malzeme", // Material
  "1bq4xu0": "Levha", // Sheet
  "3pkg6o": "Bakır · σr 1 · µr 1", // Copper · σr 1 · µr 1
  "1qpuxqy": "Alüminyum · σr 0.61 · µr 1", // Aluminium · σr 0.61 · µr 1
  "nuomig": "Gümüş · σr 1.08 · µr 1", // Silver · σr 1.08 · µr 1
  "14vy5ub": "Altın · σr 0.7 · µr 1", // Gold · σr 0.7 · µr 1
  "8k8xw9": "Pirinç · σr 0.26 · µr 1", // Brass · σr 0.26 · µr 1
  "17den4r": "Çinko · σr 0.3 · µr 1", // Zinc · σr 0.3 · µr 1
  "12jm8q1": "Kalay · σr 0.15 · µr 1", // Tin · σr 0.15 · µr 1
  "qwna49": "Nikel · σr 0.22 · µr 55", // Nickel · σr 0.22 · µr 55
  "159ohtw": "Yumuşak çelik · σr 0.1 · µr 450", // Mild steel · σr 0.1 · µr 450
  "li0jk0": "Paslanmaz çelik 304 · σr 0.024 · µr 1", // Stainless steel 304 · σr 0.024 · µr 1
  "og3q5i": "Mu-metal · σr 0.03 · µr 20000", // Mu-metal · σr 0.03 · µr 20000
  "w064a2": "Özel: iletkenlik σr (bakır = 1)", // Custom: conductivity σr (copper = 1)
  "1w7unxk": "Özel: bağıl geçirgenlik µr", // Custom: relative permeability µr
  "gav0s6": "Frekansla geçirgenlik", // Permeability with frequency
  "1ygmwoo": "100 kHz üzerinde 1'e doğru düşer (tipik)", // Falls towards 1 above 100 kHz (typical)
  "smk3p": "Sabit", // Constant
  "1l8hu45": "Kalınlık", // Thickness
  "4d0paf": "Alan", // Field
  "k0t1iw": "Elektrik (yüksek empedans: teller, dv/dt)", // Electric (high impedance: wires, dv/dt)
  "1yst5uf": "Manyetik (düşük empedans: döngüler, di/dt)", // Magnetic (low impedance: loops, di/dt)
  "wkbqgm": "Düzlem dalga (uzak alan)", // Plane wave (far field)
  "1rol2u1": "Kaynaktan ekrana uzaklık", // Distance from the source to the shield
  "11vdmw6": "En uzun açıklık veya ek yeri boşluğu", // Longest aperture or seam gap
  "gbgjqm": "Açıklıklar", // Apertures
  "14vi9gz": "Birbirine yakın bu tür deliklerin sayısı", // Number of such holes close together
  "1udwbxe": "Şuradan başlayarak çiz", // Plot from
  "1c650m6": "Kitap Şekil 14.2: 0,25 mm bakır levha", // Book Fig. 14.2: copper sheet 0.25 mm
  "1k5b7dk": "10 cm yarıklı çelik kutu", // Steel case with a 10 cm slot
  "1qivrh5": "Havalandırma: 4 mm'lik 100 delik", // Vent: 100 holes of 4 mm
  "19er8rk": "Düşük frekanslı manyetik alan: alüminyuma karşı mu-metal", // Low-frequency magnetic field: aluminium against mu-metal
  "1a97xbb": "İletken kaplama: plastik üzerinde 2 µm bakır", // Conductive coating: 2 µm of copper on plastic
  "1ctmm4o": "Sonsuz genişlikte bir levha", // A sheet of infinite extent
  "lxqks2": "Gelen bir dalga bir iletkenin yüzeyinde kısmen yansır, içeri giren kısım ise kalınlık boyunca ilerlerken soğurulur. Ekranlama etkinliği, yansıma kaybı R, soğurma kaybı A ve ince levhalardaki tekrar yansımalar için (negatif) bir düzeltme B'nin toplamıdır:", // An incoming wave is partly reflected at the surface of a conductor, and what enters is absorbed as it travels through the thickness. Shielding effectiveness is the sum of the reflection loss R, the absorption loss A and a (negative) correction B for re-reflections inside thin sheets:
  "108kgd8": "f Hz, r m cinsinden; σ<sub>r</sub> ve µ<sub>r</sub> bakıra ve boşluğa göre. Yansıma dalga empedansına bağlıdır: elektrik alan (yüksek empedans) iyi, manyetik alan (düşük empedans) kötü yansır ve λ/2π'nin ötesinde ikisi de düzlem dalgaya dönüşür. Soğurma yalnızca deri kalınlığı cinsinden kalınlığa bağlıdır. Bu yüzden düşük frekanslı manyetik alanlar ekranlanması en zor olanlardır: kalın, geçirgen malzeme gerektirirler.", // f in Hz, r in m, σ<sub>r</sub> and µ<sub>r</sub> relative to copper and to free space. Reflection depends on the wave impedance: an electric field (high impedance) is reflected well, a magnetic field (low impedance) badly, and both become a plane wave beyond λ/2π. Absorption depends only on the thickness in skin depths. Low-frequency magnetic fields are therefore the hardest to shield: they need thick, permeable material.
  "15i9k1k": "L uzunluğunda bir yarık L = λ/2'de kayda değer hiçbir şeyi durdurmaz; bunun altında frekansın her yarıya inişinde 6 dB daha az sızdırır. Birbirine yakın delikler √n olarak toplanır. Malzeme ve açıklık paralel sızdırır, bu yüzden ikisinden kötü olanı belirler.", // A slot of length L leaks nothing useful to stop at L = λ/2, and 6 dB less per halving of frequency below that. Close-together holes add as √n. The material and the aperture leak in parallel, so the worse of the two decides.
  "103g9y0": "Paneller arasındaki ek yerleri, bağlantı elemanı aralığı uzunluğunda yarıklar gibi davranır: sık bağlantı aralığı, bindirmeli birleşimler veya iletken contalar onları kısa tutar.", // Seams between panels act as slots of the fastener spacing: close fastener spacing, overlapping joints or conductive gaskets keep them short.
  "8pxlwg": "Havalandırma için aynı açık alana sahip birkaç büyük delikten çok sayıda küçük delik daha iyidir. Bal peteği (kesim frekansının altındaki bir dalga kılavuzu) derinlik pahasına daha fazlasını verir.", // For ventilation, many small holes are better than a few large ones with the same open area. Honeycomb (a waveguide below cut-off) gives more, at the cost of depth.
  "14mug28": "Plastik üzerinde ince bir iletken kaplama, birkaç µm'deki soğurmanın zaten büyük olduğu yaklaşık 30 MHz'in üzerinde yeterlidir.", // A thin conductive coating on plastic is enough above about 30 MHz, where absorption in a few µm is already large.
  "1ndt13k": "Bir ekran, içinden geçen kablolardaki ortak mod akımlarını durdurmaz: onları filtreleyin ya da ekranlarını girişte bağlayın.", // A shield does not stop common-mode currents on cables that pass through it: filter them or bond their screens at the entry.
  "1195vqm": "\"1'e doğru düşer\" seçeneği kaba bir modeldir: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Malzemeniz ve kalınlığınız için gerçek veriler çok farklı olabilir ve güçlü alanlardaki doyma µr'yi daha da düşürür.", // The "falls towards 1" option is a rough model: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Real data for your material and thickness may differ a lot, and saturation in strong fields lowers µr further.
  "1hzrght": "Kitap: 14.1.1 (sonsuz bir engel için ekranlama teorisi, denk. 14.1), 14.1.2 (AF manyetik alanlar), 14.1.3 (açıklıklar, ek yerleri), 14.2.3 (pencereler ve havalandırma, Şekil 14.14), Ek D.4 (formüller), D.5.1 (iletken özellikleri).", // Book: 14.1.1 (shielding theory for an infinite barrier, eq. 14.1), 14.1.2 (LF magnetic fields), 14.1.3 (apertures, seams), 14.2.3 (windows and ventilation, Fig. 14.14), App. D.4 (formulas), D.5.1 (conductor properties).
  "clydrz": "Zayıflatma [dB]", // Attenuation [dB]
  "tpnifb": "Pratik SE (açıklıklı levha)", // Practical SE (sheet with apertures)
  "rfnu7g": "Levha, elektrik kaynak", // Sheet, electric source
  "1peq71l": "Yansıma kaybı R", // Reflection loss R
  "1jcdpxg": "Soğurma kaybı A", // Absorption loss A
  "jnxnpz": "Pratik ekranlama", // Practical shielding
  "1c1y24k": "# frekansında; açıklıklar belirler", // at #; the apertures decide
  "1n11avz": "Yalnız levha", // Sheet alone
  "1rjujal": "Deri kalınlığı", // Skin depth
  "1au244c": "kalınlık = # deri kalınlığı; µr = #", // thickness = # skin depths; µr = #
  "j221zl": "L = λ/# değeri # frekansında", // L = λ/# at #
  "m3wst2": "Ekrandaki alan bölgesi", // Field region at the shield
  "1niqc8y": "sınır # frekansında (r = # için)", // boundary at # for r = #
  "k0louo": "uzak alan (düzlem dalga)", // far field (plane wave)
  "cjc938": "Levha, düzlem dalga", // Sheet, plane wave source
  "1lvf2rv": "düzlem dalga (seçildiği gibi)", // plane wave (as chosen)
  "1oukx2j": "Levha, manyetik kaynak", // Sheet, magnetic source
  "17h8tyl": "yakın alan, manyetik", // near field, magnetic
  "1cuar0j": "Saat ve anahtarlama spektrumu", // Clock and switching spectrum
  "vwifbe": "Spektrum", // Spectrum
  "mhwvm": "Herhangi bir doluluk oranına ve eşit olmayan kenarlara sahip yamuk bir saat ya da anahtarlama dalgasının tam harmonikleri, dekad başına 20/40 dB'lik zarf ve daha yavaş bir kenarın etkisi.", // Exact harmonics of a trapezoidal clock or switching wave with any duty cycle and unequal edges, the 20/40 dB-per-decade envelope, and the effect of a slower edge.
  "127arwz": "Her saat ve anahtarlama kenarı bir harmonik tarağıdır. Kabloların ve yarıkların ışıma yaptığı frekanslardaki seviyelerini saat frekansı değil, kenar süresi belirler.", // Every clock and switching edge is a comb of harmonics. Their level at the frequencies where cables and slots radiate is set by the edge time, not by the clock frequency.
  "xmk21q": "Temel frekans", // Fundamental frequency
  "tjavw2": "Dalga biçimi", // Waveform
  "1occjl": "Doluluk oranı (yarı genlikte)", // Duty cycle (at half amplitude)
  "1x8srmh": "Tepeden tepeye genlik", // Peak-to-peak amplitude
  "fhdsxc": "Genlik birimi", // Amplitude unit
  "pa971j": "mA (akım)", // mA (current)
  "1x0bpqg": "V (gerilim)", // V (voltage)
  "jnj69x": "Başka bir kenar süresiyle karşılaştır", // Compare with another edge time
  "1tvj71g": "Karşılaştırma", // Comparison
  "1dudzcg": "Evet", // Yes
  "r5wqai": "Hayır", // No
  "mfssh3": "Karşılaştırılacak kenar süresi (iki kenar)", // Edge time to compare (both edges)
  "yl7avs": "PCB bağıl geçirgenliği", // PCB relative permittivity
  "plr5t5": "İletim hattı kontrolü", // Transmission line check
  "fumnlq": "Yüzey microstrip", // Surface microstrip
  "1igm22r": "Gömülü stripline", // Embedded stripline
  "g8x7bg": "Kitap Şekil 12.1: 15 MHz saat, 1 ns'ye karşı 7 ns", // Book Fig. 12.1: 15 MHz clock, 1 ns against 7 ns
  "5wzkjt": "Tablo 12.1 hesap örneği: 30 MHz'de 74ALS, 50 mA", // Table 12.1 working: 74ALS at 30 MHz, 50 mA
  "dzhp02": "Tablo 12.2 hesap örneği: 10 MHz'de 74HC, 20 mA", // Table 12.2 working: 74HC at 10 MHz, 20 mA
  "ducr43": "Doluluk oranı %33: üçüncü harmonik yok", // Duty cycle 33 %: no third harmonic
  "1nwm2jr": "Eşit olmayan kenarlar: çift harmonikler ortaya çıkar", // Unequal edges: even harmonics appear
  "1m5mbvn": "Anahtarlamalı güç kaynağı: 200 kHz, 20 ns, 1 A", // Switching power supply: 200 kHz, 20 ns, 1 A
  "1go1xac": "Kenarlardan harmoniklere", // From edges to harmonics
  "vv7d9i": "Periyodik bir dalga, temel frekansının tam katlarındaki sinüs dalgalarının toplamıdır. Eşit yükselme ve düşme süreleri t<sub>r</sub>, yarı genlikte darbe genişliği τ = d·T ve tepeden tepeye genliği I olan bir yamuk için n'inci harmoniğin genliği", // A periodic wave is a sum of sine waves at whole multiples of its fundamental frequency. For a trapezoid with equal rise and fall times t<sub>r</sub>, pulse width τ = d·T at half amplitude and peak-to-peak amplitude I, the n-th harmonic has the amplitude
  "168sfp8": "Zarf 1/(πτ)'ya kadar düzdür, 1/(πt<sub>r</sub>)'ye kadar dekad başına 20 dB, ötesinde dekad başına 40 dB düşer. Bu yüzden yüzlerce MHz'de ne kadar kaldığına kenar süresi karar verir.", // The envelope is flat up to 1/(πτ), falls at 20 dB per decade up to 1/(πt<sub>r</sub>) and at 40 dB per decade beyond. The edge time therefore decides how much is left at hundreds of MHz.
  "1rzbb42": "Bu hesaplayıcı yukarıdaki formülü değil, parçalı doğrusal dalganın tam Fourier katsayılarını kullanır; böylece eşit olmayan kenarlar ve her doluluk oranı ele alınır. Eşit kenarlarla tam olarak yukarıdaki formülü verir. İkinci türevi, t<sub>k</sub> köşelerinde, ağırlıkları eğim değişimi Δs<sub>k</sub>'ya eşit olan bir dürtü dizisidir:", // This calculator does not use the formula above but the exact Fourier coefficients of the piecewise-linear wave, so unequal edges and any duty cycle are handled. With equal edges it gives exactly the formula above. Its second derivative is a row of impulses at the corners t<sub>k</sub>, with weights equal to the change of slope Δs<sub>k</sub>:
  "gw9okq": "İletim hatları", // Transmission lines
  "15imh87": "Yansıma kenar tamamlandıktan sonra geri dönüyorsa bir yol iletim hattı (eşlenmiş empedans, sonlandırma) olarak tasarlanmalıdır:", // A track needs to be designed as a transmission line (matched impedance, termination) when the reflection returns after the edge is complete:
  "zj9h4k": "−20 dB/dekad", // −20 dB/decade
  "10grfnu": "−40 dB/dekad", // −40 dB/decade
  "1ie8ti7": "log f", // log f
  "1m2sh7o": "Zamanlamayı karşılayan en yavaş lojik ailesini ve kenar hızını kullanın. 1 ns ile 7 ns kenarlar arasında, 15 MHz'lik bir saatin zarfı 400 MHz'de yaklaşık 17 dB düşer (kitap: \"20 dB'e yaklaşan\").", // Use the slowest logic family and edge rate that meets the timing. Between 1 ns and 7 ns edges, the envelope of a 15 MHz clock drops by about 17 dB at 400 MHz (the book: &ldquo;approaching 20 dB&rdquo;).
  "ovtpw5": "%50'den farklı bir doluluk oranı ve eşit olmayan yükselme ve düşme süreleri çift harmonikler ekler. Tam 1/3'lük bir doluluk oranı her üçüncü harmoniği yok eder.", // A duty cycle away from 50 % and unequal rise and fall times add even harmonics. A duty cycle of exactly 1/3 removes every third harmonic.
  "1su8wuw": "Sürücüde 22–47 Ω'luk bir seri direnç ya da bir ferrit, sürücüyü yüklemeden hattaki kenarı yavaşlatır.", // A series resistor of 22–47 Ω or a ferrite at the driver slows the edge on the line without loading the driver.
  "4tg856": "Yayılı spektrumlu saat, 120 kHz'lik bir ölçüm bant genişliğindeki seviyeyi düşürür ama toplam enerjiyi düşürmez.", // Spread-spectrum clocking lowers the level in a 120 kHz measuring bandwidth, but not the total energy.
  "mbv9r5": "Kitap: 12.1.1 (Fourier spektrumu, lojik aileleri), Ek D.7 (Fourier serileri), 12.1.2.4 (iletim hatlarında salınım, denk. 12.2, Tablo 12.3), Ek D.5.3 (yayılım gecikmesi).", // Book: 12.1.1 (the Fourier spectrum, logic families), App. D.7 (Fourier series), 12.1.2.4 (ringing on transmission lines, eq. 12.2, Table 12.3), App. D.5.3 (propagation delay).
  "9w25pd": "Harmonik genliği [dBµA]", // Harmonic amplitude [dBµA]
  "pb5nje": "Harmonikler, kenarlar #", // Harmonics, edges #
  "p2r8c4": "Harmonikler, kenarlar #/#", // Harmonics, edges #/#
  "kbmtmd": "Zarf", // Envelope
  "11y9how": "Zarf, karşılaştırma", // Envelope, comparison
  "n8zedf": "#/πtr", // #/πtr
  "1o46ljx": "Zaman [s]", // Time [s]
  "kg37l4": "Akım [mA]", // Current [mA]
  "ijmkv4": "Temel bileşen", // Fundamental
  "kbiw6y": "# dBµA, # frekansında", // # dBµA at #
  "105095b": "Zarf köşeleri", // Envelope corners
  "1vw2mjz": "#/πτ · #/πtr (daha hızlı kenar)", // #/πτ · #/πtr (faster edge)
  "10fmwwt": "# harmoniği, # frekansında", // Harmonic # at #
  "1fq5l92": "Karşılaştırma şu kadar daha düşük", // Comparison is lower by
  "1u4kxli": "# harmoniğinde; kenarlar #, karşılaştırılan #", // at harmonic #, edges of # instead of #
  "1u4gc04": "t_pd = #/cm; daha uzun yollar eşlenmiş bir hat gerektirir", // t_pd = #/cm; longer tracks need a matched line
  "1r7q6l2": "Harmonik genliği [dBµV]", // Harmonic amplitude [dBµV]
  "e35d61": "Gerilim [V]", // Voltage [V]
  "s65d41": "# dBµV, # frekansında", // # dBµV at #
  "n0d3f8": "karşılaştırmayı açın", // switch the comparison on
  "19kk365": "sıfır: doluluk oranının bir sıfırı", // zero: a null of the duty cycle
  "10ohy1": "sıfır: eşit kenarlarla % # doluluk oranında çift harmonikler kaybolur", // zero: even harmonics vanish at # % duty with equal edges
  "1we84sb": "Birimler, alanlar ve hatlar", // Units, fields and lines
  "hd0z9r": "Birimler ve alanlar", // Units & fields
  "q1nbcw": "Herhangi bir empedansta dBµV, dBm ve volt; alan şiddeti birimleri, dalga boyu, yakın ve uzak alan, dalga empedansı, VSWR ve uyumsuzluk belirsizliği.", // dBµV, dBm and volts in any impedance, field strength units, wavelength, near and far field, wave impedance, VSWR and mismatch uncertainty.
  "hwmut4": "EMC çalışmasında her gün ihtiyaç duyduğunuz dönüşümler. Herhangi bir birimde bir seviye girin ve diğer tüm birimlerde okuyun.", // The conversions you need every day in EMC work. Type a level in any unit and read it in all the others.
  "ugswyy": "Temeller", // Basics
  "i4lhtp": "Seviye", // Level
  "tneesx": "Gerilim ve güç", // Voltage and power
  "t3mdrb": "Birim", // Unit
  "mzjpw": "dBmV", // dBmV
  "1wpbtin": "dBV", // dBV
  "1wfc7to": "dBW", // dBW
  "xwfgu5": "mW", // mW
  "y8f2pf": "Empedans", // Impedance
  "1rt1xsg": "Alan şiddeti", // Field strength
  "1costy5": "dBµA/m (uzak alan)", // dBµA/m (far field)
  "db1t9g": "W/m² (uzak alan)", // W/m² (far field)
  "1x7dkjj": "Dalga boyu ve alan bölgesi", // Wavelength and field region
  "1nuu3f0": "Kaynağın en büyük boyutu", // Largest dimension of the source
  "1ms3o1u": "Uzaklık", // Distance
  "n1q32s": "Ortamın bağıl geçirgenliği", // Relative permittivity of the medium
  "1v5ruq0": "Kaynaktaki VSWR", // VSWR at the source
  "1h8ef8x": "Uyumsuzluk", // Mismatch
  "e0p7zt": "Yükteki VSWR", // VSWR at the load
  "1bk65oa": "Kullanılan bağıntılar", // The relations used
  "l3h1si": "H alanı ve güç yoğunluğu dönüşümleri yalnızca E/H = 377 Ω olan uzak alanda geçerlidir. Yakın alanda E ve H ayrı ayrı ölçülmeli veya hesaplanmalıdır.", // The H-field and power-density conversions hold only in the far field, where E/H = 377 Ω. In the near field, E and H must be measured or calculated separately.
  "1cumyfb": "Yakın alan ve uzak alan", // Near field and far field
  "dybwu9": "Bir kaynağa yakınken alan, kaynağın ne olduğuna bağlıdır. Yüksek gerilimli, düşük akımlı bir kaynak (kısa bir tel, bir dipol) esas olarak yüksek dalga empedanslı bir elektrik alan oluşturur. Yüksek akımlı, düşük gerilimli bir kaynak (bir döngü) esas olarak düşük dalga empedanslı bir manyetik alan oluşturur. Yaklaşık λ/2π'nin ötesinde ikisi de E/H = 377 Ω olan bir düzlem dalgaya oturur.", // Close to a source the field depends on what the source is. A high-voltage, low-current source (a short wire, a dipole) makes mainly an electric field with a high wave impedance. A high-current, low-voltage source (a loop) makes mainly a magnetic field with a low wave impedance. Beyond about λ/2π both settle to a plane wave with E/H = 377 Ω.
  "1krb9pb": "Rayleigh mesafesi 2D²/λ ikinci bir ölçüttür. Dalga boyuna göre büyük olan kaynaklar (ve antenler) için geçerlidir: bundan daha yakında ışıma deseni henüz oluşmamıştır.", // The Rayleigh distance 2D²/λ is a second criterion. It applies to sources (and antennas) that are large compared with the wavelength: closer than that, the radiation pattern is not yet formed.
  "k4rtsr": "Bir kablonun tam olarak 50 Ω olmayan bir antene veya alıcıya bağlandığı yerde sinyalin bir kısmı yansır. Kalibrasyon ortalama etkiyi giderir ama faza bağlı kısmı gidermez; bu kısım ölçümün belirsizliği olarak kalır.", // Where a cable meets an antenna or a receiver that is not exactly 50 Ω, part of the signal is reflected. Calibration removes the average effect but not the phase-dependent part, which stays as an uncertainty of the measurement.
  "7eeery": "Kitap: Ek D.1 (desibel), D.2.4 (VSWR), D.3 (alanlar), 10.1.4 (dalga empedansı, Rayleigh ölçütü), 6.5 (uyumsuzluk belirsizliği).", // Book: App. D.1 (the deciBel), D.2.4 (VSWR), D.3 (fields), 10.1.4 (wave impedance, Rayleigh criterion), 6.5 (mismatch uncertainty).
  "525amd": "Gerilim", // Voltage
  "bmcb9l": "dBmV · dBV", // dBmV · dBV
  "1jamndy": "Güç", // Power
  "zziqow": "dBm · dBW", // dBm · dBW
  "15bphvi": "Z'ye akım", // Current into Z
  "1ns6h98": "#'da: # dBm = # dBµV.", // In #: # dBm = # dBµV.
  "1omxskj": "H (uzak alan)", // H (far field)
  "el8wcl": "B (uzak alan)", // B (far field)
  "3zltbg": "# fT", // # fT
  "14caauu": "Güç yoğunluğu", // Power density
  "12otlhv": "E ve H yalnızca uzak alanda # ile bağlıdır.", // E and H are linked by # only in the far field.
  "59kxvl": "Boşlukta dalga boyu", // Wavelength in free space
  "tyj723": "Ortamda dalga boyu", // Wavelength in the medium
  "uurp2l": "λ/# (rezonant monopol, yarık λ/# = # dB)", // λ/# (resonant monopole, slot λ/# = # dB)
  "1nxpksq": "Yakın/uzak alan sınırı λ/#π", // Near/far boundary λ/#π
  "driu6m": "Rayleigh mesafesi #D²/λ", // Rayleigh distance #D²/λ
  "biob9i": "Uzaklıkta", // At the distance
  "t57rpa": "uzak alan", // far field
  "14oifmw": "Dalga empedansı, elektrik kaynak", // Wave impedance, electric source
  "ywiwin": "Dalga empedansı, manyetik kaynak", // Wave impedance, magnetic source
  "uyrrpt": "Γ kaynak · Γ yük", // Γ source · Γ load
  "1odlndw": "Yükte geri dönüş kaybı", // Return loss at the load
  "1fqjnle": "Yükte uyumsuzluk kaybı", // Mismatch loss at the load
  "15hsbpn": "Belirsizlik", // Uncertainty
  "1t4too3": "Belirsizlik, kalibrasyonun gideremediği kısımdır: iki yansıma arasındaki faza bağlıdır.", // The uncertainty is what calibration cannot remove: it depends on the phase between the two reflections.
  "1s0ijnd": "Kaynaktan uzaklık [m]", // Distance from the source [m]
  "1v78ngz": "Dalga empedansı [Ω]", // Wave impedance [Ω]
  "j4m89y": "Elektrik kaynak (tel, dipol)", // Electric source (wire, dipole)
  "1myhs29": "Manyetik kaynak (döngü)", // Magnetic source (loop)
  "ndmy4s": "# dBµV · # dBm (#)", // # dBµV · # dBm in #
  "18j0oqt": "Yakın/uzak alan sınırı", // Near/far boundary
  "630fb0": "λ = #, # frekansında", // λ = # at #
  "1i0846d": "Uyumsuzluk belirsizliği", // Mismatch uncertainty
  "1pq2l78": "# nT", // # nT
  "52mhhu": "# pT", // # pT
  "onrqou": "Hakkında", // About
  "1cizito": "Birleşik rapor", // Combined report
  "13n0icz": "Dahil edilecek modülleri seçin. Her biri mevcut girdileriyle çalışır ve girdileri, sonuçları ve grafikleriyle art arda yazdırılır. Kendi girdileriniz olan modüller başlangıçta seçilidir.", // Choose the modules to include. Each one runs with its current inputs and is printed with its inputs, results and plots, one after the other. Modules with inputs of your own are selected at the start.
  "1m7skbo": "Açıklamaları dahil et", // Include the explanations
  "to8z8y": "Tümünü seç", // Select all
  "mobjyh": "Hiçbirini seçme", // Select none
  "auazde": "Raporu oluştur", // Build the report
  "1b3jy34": "<b>EMC for Product Designers</b>, 4. baskı temel alınarak, güncel sınırlarla", // Built on <b>EMC for Product Designers</b>, 4th ed., with current limits
  "qpbscj": "Elektromanyetik uyumluluk için tasarım hesaplayıcıları", // Design calculators for electromagnetic compatibility
  "hvc9kw": "Emisyonları ilk testten önce tahmin edin: saat kenarından 10 m'deki alana ve sınıra olan paya, ardından çözümlere. Her hesaplayıcı modelini ve arkasındaki denklemleri gösterir. Girdiler bu tarayıcıda hatırlanır. Değerleri okumak için fareyi herhangi bir grafiğin üzerine getirin.", // Estimate emissions before the first test: from the clock edge to the field at 10 m and the margin to the limit, then the fixes. Each calculator shows its model and the equations behind it. Inputs are remembered in this browser. Hover over any plot to read values.
  "bqgxho": "Girdileriniz bu tarayıcıda saklanır. Bir tasarımı arşivlemek, bir meslektaşınızla paylaşmak ya da başka bir bilgisayara taşımak için onları tek bir tasarım dosyası olarak kaydedin.", // Your inputs are kept in this browser. Save them as one design file to archive a design, share it with a colleague or move to another computer.
  "t19zw8": "Temel EMC tasarım kuralları", // Main EMC design rules
  "v64x14": "<i>EMC for Product Designers</i> kitabının tasarım bölümlerinden ve kontrol listesinden yeniden ifade edilmiştir.", // Paraphrased from the design chapters and the checklist of <i>EMC for Product Designers</i>.
  "1lbfp3j": "<b>Erken tahmin edin</b>Saatlerinizin ve döngülerinizin emisyonlarını yerleşimden önce hesaplayın. Bir ekrana ihtiyacınız olup olmadığı test laboratuvarında değil, ilk haftada verilecek bir karardır.", // <b>Estimate early</b>Work out the emissions of your clocks and loops before layout. Whether you need a shield is a decision for the first week, not the test lab.
  "1o8obti": "<b>Ortak mod kazanır</b>Bir kablodaki mikroamperlik ortak mod akımı, bir PCB döngüsündeki miliamperler kadar ışıma yapar. Gürültülü dönüş akımlarını kabloların bağlandığı yerden uzak tutun.", // <b>Common mode wins</b>Microamps of common-mode current on a cable radiate as much as milliamps in a PCB loop. Keep noisy return currents away from the place where cables connect.
  "wfkxyr": "<b>Küçük döngüler, kesintisiz düzlemler</b>Her hızlı sinyali kesintisiz bir toprak düzleminin üzerinden geçirin, böylece dönüş akımı hemen altından akar.", // <b>Small loops, solid planes</b>Route every fast signal over an unbroken ground plane, so its return current flows right under it.
  "g1z2kl": "<b>Yavaş kenarlar</b>İşi gören en yavaş lojiği ve kenar hızını kullanın. Daha yavaş bir kenar, kabloların ve yarıkların en iyi ışıma yaptığı harmonikleri ortadan kaldırır.", // <b>Slow edges</b>Use the slowest logic and edge rate that does the job. A slower edge removes the harmonics where cables and slots radiate best.
  "1281sof": "<b>Sınırda filtreleyin</b>Her kabloyu kutudan çıktığı yerde, temiz bir toprağa karşı filtreleyin veya ekranlayın; içeride bir yerde değil.", // <b>Filter at the boundary</b>Filter or shield every cable where it leaves the enclosure, against a clean ground, not somewhere inside.
  "1c8btv9": "<b>Yakından dekuplaj yapın</b>Her entegre, mümkün olan en kısa bağlantılarla kendi kondansatörüne ihtiyaç duyar: yüksek frekans empedansına bacakların ve via'ların endüktansı karar verir.", // <b>Decouple close</b>Each IC needs its capacitor with the shortest possible connections: the inductance of the leads and vias decides the high-frequency impedance.
  "10279yf": "<b>Metal değil, delikler</b>Bir ekran en büyük yarığı veya ek yeri kadar iyidir. Çok sayıda küçük delik, aynı alana sahip tek bir büyük delikten daha az sızdırır.", // <b>Holes, not metal</b>A shield is as good as its largest slot or seam. Many small holes leak less than one big one with the same area.
  "1m9vfiv": "<b>Empedansları bilin</b>Bir filtrenin katalog zayıflatması 50 Ω arasında ölçülür. Sizin devrenizde çok daha az olabilir: gerçek kaynak ile yük arasında hesaplayın.", // <b>Know the impedances</b>A filter's catalogue attenuation is measured between 50 Ω. In your circuit it can be much less: work it out between the real source and load.
  "1pzrhoe": "Problemleri erken bulmak ve çözümleri karşılaştırmak için basitleştirilmiş modellerden elde edilen tasarım tahminleri. Bir uygunluk testinin yerini tutmazlar. Bölüm numaraları <i>EMC for Product Designers</i>, 4. baskı (2007) kitabına atıfta bulunur; sınır çizgileri her modülde adı geçen güncel standartlardan alınmıştır.", // Design estimates from simplified models, meant to find problems early and compare fixes. They do not replace a compliance test. Section numbers refer to <i>EMC for Product Designers</i>, 4th ed. (2007); limit lines come from the current standards named in each module.
  "2ap0kw": "Daha fazla mühendislik aracı", // More engineering tools
  "dpmjo6": "MIT Lisansı", // MIT License
  "pzb6pw": "Sürüm 1.3 · E. Tozlu", // Version 1.3 · by E. Tozlu
  "vtlv41": "E. Tozlu tarafından yapılmıştır. Daha fazla mühendislik aracı: <a href=\"https://tools.ehcrea.com\" target=\"_blank\" rel=\"noopener\">tools.ehcrea.com</a> ve <a href=\"https://ehcrea.com\" target=\"_blank\" rel=\"noopener\">ehcrea.com</a>.", // Made by E. Tozlu. More engineering tools at <a href="https://tools.ehcrea.com" target="_blank" rel="noopener">tools.ehcrea.com</a> and <a href="https://ehcrea.com" target="_blank" rel="noopener">ehcrea.com</a>.
  "1dbvl7a": "<a href=\"https://github.com/ehcrea/emi-emc-calculators/blob/main/LICENSE\" target=\"_blank\" rel=\"noopener\">MIT Lisansı</a> altında açık kaynak; kaynak kodu <a href=\"https://github.com/ehcrea/emi-emc-calculators\" target=\"_blank\" rel=\"noopener\">GitHub</a> üzerinde.", // Open source under the <a href="https://github.com/ehcrea/emi-emc-calculators/blob/main/LICENSE" target="_blank" rel="noopener">MIT License</a>; the source code is on <a href="https://github.com/ehcrea/emi-emc-calculators" target="_blank" rel="noopener">GitHub</a>.
  "hpuf1r": "<strong>İşinize yaradı mı?</strong> Bu araç herkes için ücretsizdir ve onu boş zamanlarımda geliştiriyorum. Gelişimini Patreon'da destekleyebilirsiniz.", // <strong>Finding it useful?</strong> The tool is free for everyone and I build it in my spare time. You can support its development on Patreon.
  "59qaop": "<span aria-hidden=\"true\">♥</span> Patreon'da destekleyin", // <span aria-hidden="true">♥</span> Support me on Patreon
  "k4ap7z": "Sonuçlar basitleştirilmiş modellerden elde edilen tasarım tahminleridir. Bir tasarımı ölçümler ve bir uygunluk testiyle doğrulayın.", // Results are design estimates from simplified models. Confirm a design with measurements and a compliance test.
  "124xhhi": "düzlem dalga", // plane wave
  "b9tmnj": "yakın alan", // near field
  "k89slz": "Kasa rezonansları (kenarı l m olan bir küp için en düşüğü yaklaşık 212/l MHz, Denk. 14.4) içerideki alanı dışarıdakinden büyük yapabilir. <a href=\"#vent\">Havalandırma ızgarası tasarımı</a> bunları kasanız için listeler.", // Enclosure resonances (the lowest near 212/l MHz for a cube of side l m, eq. 14.4) can make the field inside larger than outside. The <a href="#vent">vent and grille designer</a> lists them for your case.
  "li4vx3": "Havalandırma ızgarası tasarımı", // Vent and grille designer
  "qg79tj": "Havalandırma", // Vents
  "17h2z2l": "Delikli sac, tel örgü ve petek havalandırmaların delik boyutu, adım ve kalınlığa göre ekranlaması, getirdikleri hava direnci, bir hedefi karşılayan en açık delik deseninin aranması ve çevreleyen kasanın rezonansları.", // Shielding of perforated sheet, mesh and honeycomb vents with hole size, pitch and thickness, the airflow they cost, a search for the most open pattern that meets a target, and the resonances of the case around them.
  "1hvkzu2": "Çok sayıda küçük delik birkaç büyük delikten, kalın sac da inceden daha iyi ekranlar. Hedefinizi hâlâ karşılayan en açık ızgarayı bulun ve kasanın kendisinin nerede rezonansa girdiğini görün.", // Many small holes shield better than a few large ones, and a thick sheet better than a thin one. Find the most open grille that still meets your target, and see where the case itself resonates.
  "1z00iq0": "Delikler", // Holes
  "1uh5oxq": "Izgara", // Grille
  "1vx0wyj": "Yuvarlak", // Round
  "1xl1lk6": "Kare", // Square
  "z1nwar": "Altıgen (petek)", // Hexagonal (honeycomb)
  "1qws152": "Yarıklar", // Slots
  "10wd74b": "Dizilim", // Arrangement
  "jli0bk": "Şaşırtmalı (60°)", // Staggered (60°)
  "1s6adi0": "Sıralı", // In line
  "1thy96w": "Delik boyutu: çap, kenar, karşılıklı yüzler arası veya yarık genişliği", // Hole size: diameter, side, across flats or slot width
  "1trgihx": "Yarık uzunluğu (yalnız yarıklar)", // Slot length (slots only)
  "s0gvt2": "Adım, merkezden merkeze", // Pitch, centre to centre
  "1ouzrih": "Sac kalınlığı (petekte hücre derinliği)", // Sheet thickness (cell depth for honeycomb)
  "18ov8li": "Izgara genişliği", // Grille width
  "1r4lkux": "Izgara yüksekliği", // Grille height
  "12ohkdk": "Hedef", // Target
  "gm91ef": "Engellenecek en yüksek frekans", // Highest frequency to block
  "8064lr": "Toplanan delikler", // Holes that add up
  "5xtcor": "Birbirine λ/2 içinde olanlar (kitap)", // Those within λ/2 of each other (book)
  "br3vnr": "Izgaradaki tüm delikler (en kötü durum)", // Every hole in the grille (worst case)
  "tecfji": "Fan hava debisi", // Fan airflow
  "ze8wtv": "Hava akışı", // Airflow
  "12oeacb": "Fanın en yüksek statik basıncı", // Maximum static pressure of the fan
  "eoqghl": "Delikler arası en küçük köprü", // Smallest web between holes
  "1219ydv": "Desen arama", // Pattern search
  "1lwqxld": "En küçük delik, kalınlığın katı olarak", // Smallest hole, as a multiple of the thickness
  "1dukhwl": "Kasa genişliği (ızgaralı yüz)", // Case width (face with the grille)
  "7kvjkh": "Kasa", // Case
  "1l0sa0c": "Kasa yüksekliği", // Case height
  "m13gvg": "Kasa derinliği", // Case depth
  "eqbhrf": "O yüzdeki yarık veya ek yeri: uzunluk (0 = yok)", // Slot or seam in that face: length (0 = none)
  "1igpecs": "Yarık yüksekliği", // Slot height
  "1gz3fff": "Kasa içindeki noktanın derinliği", // Depth of the point inside the case
  "1ypkxr7": "Kitap: 4 mm'lik 100 delik", // Book: 100 holes of 4 mm
  "1ai0jex": "Masaüstü PC: arka 120 mm fan ızgarası, 0,8 mm çelikte Rv 5-6", // Desktop PC: rear 120 mm fan grille, Rv 5-6 in 0.8 mm steel
  "yldz8a": "1U sunucu: 1 mm çelikte 3 mm altıgenli ön panel", // 1U server: front bezel with 3 mm hexagons in 1 mm steel
  "eq7r99": "Petek panel: 3,2 mm hücreler, 12,7 mm derin", // Honeycomb panel: 3.2 mm cells, 12.7 mm deep
  "9hrmk2": "Kitap Şekil 14.3: 480 × 400 × 133 mm kutu, 100 × 20 mm yarık", // Book Fig. 14.3: 480 × 400 × 133 mm box, slot 100 × 20 mm
  "79698v": "Robinson 1998: 300 × 120 × 300 mm kutu, 100 × 5 mm yarık", // Robinson 1998: 300 × 120 × 300 mm box, slot 100 × 5 mm
  "jupy93": "Bir sacdaki delikler", // Holes in a sheet
  "11u8iyi": "Bir delik, en büyük boyutu L olan bir yarık gibi sızdırır: L = λ/2'de işe yarar bir şey yapmaz, bunun altında frekansın her yarıya inişinde 6 dB daha fazla ekranlar. Birbirine yakın delikler birlikte, sayılarının karekökü kadar sızdırır. Kalın bir sac üçüncü bir terim ekler: her delik kısa bir boru, kesim frekansının altındaki bir dalga kılavuzu olur ve alan içinde söner.", // A hole leaks like a slot of its longest dimension L: nothing useful at L = λ/2, and 6 dB more shielding for every halving of frequency below that. Close-together holes leak together, as the square root of their number. A thick sheet adds a third term: each hole is then a short tube, a waveguide below its cut-off frequency, and the field dies away along it.
  "1r22b33": "Çapı d olan yuvarlak bir delik için kesim dalga boyu λ<sub>c</sub> = πd/1,841'dir (f<sub>c</sub> = 176 GHz·mm / d); bu, her çap kadar derinlik için yaklaşık 32 dB verir. Kenarı w olan kare bir delikte λ<sub>c</sub> = 2w ve her kenar boyu için yaklaşık 27 dB'dir. Altıgen, aynı alandaki yuvarlak delik gibi; yarık ise uzunluğundaki bir dikdörtgen gibi sayılır, bu yüzden yarık derinlikten az kazanır. Kitabın petek için t/w ≥ 4 kuralı yalnızca derinlikten 100 dB'in üzerinde verir.", // For a round hole of diameter d the cut-off wavelength is λ<sub>c</sub> = πd/1.841 (f<sub>c</sub> = 176 GHz·mm / d), which gives about 32 dB for every diameter of depth; for a square hole of side w, λ<sub>c</sub> = 2w and about 27 dB per side. A hexagon counts as the round hole of the same area, and a slot as a rectangle of its length, so a slot gains little from depth. The book's rule t/w ≥ 4 for honeycomb gives over 100 dB from depth alone.
  "1rfaywk": "Birbirinden λ/2'den uzak delikler birbirlerinin sızıntısına eklenmez. Burada n, ızgaranın λ/2 × λ/2'lik bir bölgesindeki delik sayısıdır; en kötü durumu seçerseniz tüm deliklerdir. Düşük frekanslarda bu bölge tüm ızgarayı kaplar. Ekranlama hiçbir zaman açık boşluğunkinden kötü alınmaz.", // Holes further apart than λ/2 do not add to the leakage of each other. Here n is the number of holes in a λ/2 × λ/2 patch of the grille, or all of them if you choose the worst case. At low frequencies the patch covers the whole grille. The shielding is never taken as worse than that of the bare opening.
  "sste27": "Açık alan ve hava akışı", // Open area and airflow
  "12ccvfk": "v, hava debisinin ızgara alanına bölümüdür. Kayıp katsayısı, Idelchik'in ince delikli levha için verdiğidir; daha kalın bir sac biraz daha az kaybettirir. Açık alanı yarıya indirmek basınç kaybını yaklaşık dört katına çıkarır; bu yüzden aranan, hedefi hâlâ karşılayan en açık desendir.", // v is the airflow divided by the area of the grille. The loss coefficient is Idelchik's for a thin perforated plate; a thicker sheet loses somewhat less. Halving the open area roughly quadruples the pressure drop, which is why the most open pattern that still meets the target is the one to look for.
  "18wuiw8": "Arama", // The search
  "rnemjn": "Arama, her şekilde 0,5 ile 10 mm arası standart delik boyutlarını ve delik boyutu artı en küçük köprüden delik boyutunun üç katına kadar 0,1 mm adımlarla adımları dener. Her şekil ve boyut için hedefi karşılayan en sık adımı tutar ve en büyük açık alanlı beşini listeler. Sac kalınlığından küçük delikler zor zımbalanır; tedarikçiniz daha iyisini yapabiliyorsa katsayıyı değiştirin.", // The search tries standard hole sizes from 0.5 to 10 mm in each shape, and pitches in 0.1 mm steps from the hole size plus the smallest web up to three hole sizes. For each shape and size it keeps the tightest pitch that meets the target, and lists the five with the most open area. Holes smaller than the sheet thickness are hard to punch; change the multiple if your supplier can do better.
  "re1gzx": "Izgaranın çevresindeki kasa", // The case around the grille
  "v5n5v1": "Metal bir kasa bir oyuktur. Rezonanslarında içerideki alan büyür ve her açıklığın ekranlaması negatif olabilir: içerideki alan dışarıdakinden büyüktür.", // A metal case is a cavity. At its resonances the field inside builds up, and the shielding of any aperture can become negative: the field inside is larger than outside.
  "d6qmyx": "boyutlar metre cinsinden ve k, m, n'den en fazla biri sıfır olmak üzere. Kenarı l olan bir küp için en düşüğü 212/l MHz'dir.", // with the dimensions in metres and at most one of k, m, n zero. For a cube of side l the lowest is 212/l MHz.
  "tomiq": "Yüzde bir yarık olduğunda kasa, Robinson'un iletim hattı modeliyle ele alınır: yarık kısa bir eş düzlemli şerit hat, kutu ise arkası kısa devre edilmiş bir dalga kılavuzu olarak. Bu, içerideki bir noktada ekranlamayı frekansa göre verir ve kitaptaki Şekil 14.3(c)'yi yeniden üretir. Tek bir yarığı (bir gösterge penceresi, paneller arası bir ek yeri) ve tek bir dalga kılavuzu modunu kapsar, bu yüzden en düşük rezonansın 2,5 katına kadar çizilir; ızgara kutu içinde modellenmez, bu yüzden rezonansları, yakınlarında ızgara değerinin iyimser olabileceğine dair bir uyarı olarak kullanın.", // With a slot in the face, the case is modelled as Robinson's transmission line: the slot as a short coplanar strip line, the box as a waveguide shorted at the back. This gives the shielding at a point inside against frequency, and reproduces the book's Fig. 14.3(c). It covers one slot (a display window, a seam between panels) and one waveguide mode, so it is drawn up to 2.5 times the lowest resonance; a grille is not modelled inside the box, so use the resonances as a warning that the grille figure can be optimistic near them.
  "1z119ji": "Aynı açık alanda küçük delikler daha iyi ekranlar: delik boyutunu yarıya indirmek tek delik için 6 dB kazandırır ama bölgedeki dört kat fazla delik 6 dB kaybettirir; kazanç derinlikten gelir. Sacı en az delikler kadar kalın yapın.", // For the same open area, smaller holes shield better: halving the hole size gains 6 dB for one hole but costs 6 dB for four times as many holes in the patch, so the gain comes from depth. Make the sheet at least as thick as the holes are wide.
  "iz9rtb": "Delikli sac hedefe ulaşamadığında petek panel ulaşabilir: derinliği ekranlamayla takas eder.", // When a perforated sheet cannot reach the target, a honeycomb panel can: it trades depth for shielding.
  "f148q7": "Izgarayı kasaya her tarafından bağlayın. Birkaç noktadan tutturulan bir ızgara, çevresindeki ek yerlerinden sızdırır; bunlar vida aralığı uzunluğunda yarıklardır.", // Bond the grille to the case all round. A grille held at a few points leaks through the seams around it, which are slots of the screw spacing.
  "fswekp": "Tel örgü, ancak teller her kesişimde temas ederse delikli sac gibi çalışır.", // Wire mesh works like perforated sheet only if the wires make contact at every crossing.
  "1boyjgz": "Kabloları havalandırmadan uzak tutun ve girdikleri yerde filtreleyin veya bağlayın: ekran, içinden geçen bir kablodaki ortak mod akımını durdurmaz.", // Keep cables away from the vent, and filter or bond them where they enter: a shield does not stop common-mode current on a cable that passes through it.
  "1yxsdx0": "Bunlar, düz bir panele dik gelen düzlem dalga için tahminlerdir. Kablolara, yarıklara ve ek yerlerine yakın gerçek ızgaralar daha kötü olabilir; son sözü ölçüm söyler.", // These are estimates for a plane wave at normal incidence on a flat panel. Real grilles near cables, slots and seams can do worse; a measurement settles it.
  "vspsg0": "Kitap: 14.2.3.2 (tel örgü ve petek, Şekil 14.14), 14.1.3.1 (yarıklı kutu, Şekil 14.3), Denk. 14.3–14.4 (kasa rezonansı). Kutu modeli: M. P. Robinson ve ark., IEEE Trans. EMC 40(3), 1998. Basınç kaybı: I. E. Idelchik, Handbook of Hydraulic Resistance, diyagram 8-1.", // Book: 14.2.3.2 (mesh and honeycomb, Fig. 14.14), 14.1.3.1 (box with a slot, Fig. 14.3), eqs. 14.3–14.4 (enclosure resonance). Box model: M. P. Robinson et al., IEEE Trans. EMC 40(3), 1998. Pressure drop: I. E. Idelchik, Handbook of Hydraulic Resistance, diagram 8-1.
  "1alk8s6": "Ekranlama [dB]", // Shielding [dB]
  "1qhum6r": "Tek delik", // One hole
  "arzhnx": "En düşük kasa rezonansı", // Lowest case resonance
  "1l82lv9": "Hedef # dB", // Target # dB
  "1stz3z9": "Açık alan [%]", // Open area [%]
  "i5ravm": "# frekansında ekranlama [dB]", // Shielding at # [dB]
  "p7c792": "Açık alan", // Open area
  "fy3zor": "Yuvarlak, şaşırtmalı", // Round, staggered
  "jknq1q": "Yuvarlak, sıralı", // Round, in line
  "16olggt": "Kare, sıralı", // Square, in line
  "b9195y": "Altıgen", // Hexagonal
  "gqolzd": "Izgaranız", // Your grille
  "1fn0bdg": "Kullan", // Use
  "1arurnb": "Hedefi karşılayan en açık desenler", // Most open patterns that meet the target
  "1vuws7d": "Desen", // Pattern
  "d0y2y3": "Delik", // Hole
  "xe6ekx": "Adım", // Pitch
  "1ucdvcr": "Basınç kaybı", // Pressure drop
  "2nvmex": "O deseni yüklemek için bir satırın düğmesine veya grafikteki bir noktaya tıklayın. Rv ve Rg şaşırtmalı veya sıralı yuvarlak delikler, Qg sıralı kare deliklerdir (DIN 24041 adları: delik-adım, mm).", // Click a row’s button, or a point on the chart, to load that pattern. Rv and Rg are round holes staggered or in line, Qg square holes in line (DIN 24041 names: hole-pitch in mm).
  "13770do": "# × #, # delik", // # × #, # holes
  "1nqy4yi": "λ/2 ızgaradan büyük: her delik sayılır", // λ/2 is larger than the grille: every hole counts
  "1qbkx34": "köprü #", // web #
  "1opx71s": "Ölçekli ızgara, yakın görünüm ve sacdan kesit", // The grille to scale, a close-up and a cross-section through the sheet
  "47tynt": "Ön yüz: ızgara (kesikli) ve yarık; nokta: içerideki nokta", // Front: the grille (dashed) and the slot; dot: the point inside
  "1svvjl4": "Ön yüz: ızgara (kesikli)", // Front: the grille (dashed)
  "11r5qoi": "Elektrik alanı, üstten görünüm", // Electric field, seen from above
  "lvhqcb": "Elektrik alanı, önden görünüm", // Electric field, seen from the front
  "1vozlc7": "Elektrik alanı, yandan görünüm", // Electric field, seen from the side
  "w5vfgn": "En düşük rezonans #, mod (#, #, #)", // Lowest resonance #, mode (#, #, #)
  "1avq5ez": "Havalandırmasıyla kasa ve en düşük rezonansının elektrik alanı", // The case with its vent, and the electric field of its lowest resonance
  "12o48zr": "Kasa rezonansları (Denk. 14.3)", // Case resonances (eq. 14.3)
  "pksa7r": "Mod (k, m, n)", // Mode (k, m, n)
  "6havir": "en yüksek frekansınızın altında", // below your highest frequency
  "12s6xdm": "k, m ve n; genişlik, yükseklik ve derinlik boyunca yarım dalgaları sayar.", // k, m and n count half-waves across the width, the height and the depth.
  "f28ahi": "açık alan", // open area
  "462yi9": "Izgara ekranlaması", // Grille shielding
  "6hmg7w": "# frekansında; hedefe pay # dB", // at #; margin to the target # dB
  "l4kov8": "# delik, bunların # tanesi λ/# bölgesinde", // # holes, # of them in a λ/# patch
  "1nz9bs6": "en büyük boyut #; delik sayısı # dB kaybettirir", // longest dimension #; the number of holes costs # dB
  "15pa5mf": "Derinlik (kesim altındaki dalga kılavuzu)", // Depth (waveguide below cut-off)
  "1ly3tgz": "t/d = #: ince sac az katkı sağlar; kesim #", // t/d = #: a thin sheet adds little; cut-off #
  "1fmacd": "yüz hızı #; fanın en yüksek basıncının % #'i", // face velocity #; # % of the fan’s maximum pressure
  "19eukf3": "Hedefi karşılayan en açık desen", // Most open pattern that meets the target
  "4z0lsd": "mod (#, #, #); en yüksek frekansın altında: # / ilk #", // mode (#, #, #); # of the first # below the highest frequency
  "1v6rkzs": "λ/#, # frekansında", // λ/# at #
  "vqelau": "t/d = #; kesim #", // t/d = #; cut-off #
  "oei0d4": "Kasa içinde, yarıktan", // Inside the case, through the slot
  "164cdf2": "#, # derinlikte; en düşük # dB, # frekansında", // at #, # deep; lowest # dB at #
  "1nxio3v": "bulunamadı", // none found
  "v5ae0q": "bulunan en güçlü", // strongest found
  "1buixrc": "Bu sacda hiçbir desen bu frekansta hedefi karşılamıyor. Daha kalın bir sac, daha geniş adımlı daha küçük delikler veya bir petek panel kullanın.", // No pattern in this sheet meets the target at this frequency. Use a thicker sheet, smaller holes on a wider pitch, or a honeycomb panel.
  "nsqqah": "Adım delikten büyük olmalıdır.", // The pitch must be larger than the hole.
  "yql6dl": "Delikler bu ölçekte çizilemeyecek kadar küçük", // Holes too small to draw at this scale
  "16nqwj2": "model # frekansına kadar geçerli; en düşük # dB, # frekansında", // the model holds up to #; lowest # dB at #
  "iaeaa2": "Ölçüm zinciri", // Measurement chain
  "12vj743": "Ölçüm", // Measurement
  "1yaeo4r": "Alıcı okumasından anten faktörü, kablo kaybı ve ön yükselteçle alan şiddetine; sınıra kalan pay ve sistemin gürültü tabanının bunu ölçmeye yetecek kadar düşük olup olmadığı.", // From the receiver reading to the field strength with the antenna factor, cable loss and preamplifier; the margin to the limit, and whether the system noise floor is low enough to measure it.
  "bs39kh": "Bir alan şiddeti sonucu, alıcı okuması artı anten faktörü ve kablo kaybı, eksi ön yükselteç kazancıdır. Aynı zincir ölçebileceğiniz en küçük alanı belirler: bir geçişe güvenmeden önce bunun sınırın epey altında olduğunu kontrol edin.", // A field-strength result is the receiver reading plus the antenna factor and cable loss, minus any preamplifier gain. The same chain sets the lowest field you can measure: check it is well below the limit before you trust a pass.
  "13cynp0": "Alıcı okuması", // Receiver reading
  "1dyfxmb": "Anten faktörü", // Antenna factor
  "2h4cja": "Zincir", // Chain
  "1yvpmsl": "Kablo kaybı", // Cable loss
  "11px94q": "Ön yükselteç kazancı (0 = yok)", // Preamplifier gain (0 = none)
  "1n7prr5": "Ön yükseltecin gürültü faktörü", // Preamplifier noise figure
  "meo6gw": "Alıcının veya analizörün gürültü faktörü", // Receiver or analyser noise figure
  "1hqwxpm": "Çözünürlük bant genişliği", // Resolution bandwidth
  "1lqf34h": "1 MHz (1 GHz üzeri)", // 1 MHz (above 1 GHz)
  "zpyuze": "Kitap Şekil 6.7: 1 GHz'de yalnız analizör, 10 m, Sınıf B", // Book Fig. 6.7: analyser alone at 1 GHz, 10 m, Class B
  "q3uei5": "Aynısı, 25 dB ön yükselteçle (NF 5 dB)", // Same, with a 25 dB preamplifier (NF 5 dB)
  "azyvfe": "100 MHz'de BiLog, 3 m, test alıcısı", // BiLog at 100 MHz, 3 m, test receiver
  "14tdwoq": "3 GHz'de horn anten, 3 m, ön yükselteç, 1 MHz bant genişliği", // Horn at 3 GHz, 3 m, preamplifier, 1 MHz bandwidth
  "ipqqgn": "Okumadan alan şiddetine", // From reading to field strength
  "iewdv5": "Anten faktörü, antendeki alanı uçlarındaki gerilime çevirir (Ek D.2.1); her kalibre anten, frekansa karşı bir tablosuyla gelir. Kazançla ilişkisi G = 20 log f<sub>MHz</sub> − 29,79 − AF'dir (dBi, 50 Ω).", // The antenna factor converts the field at the antenna into the voltage at its terminals (App. D.2.1); each calibrated antenna comes with a table of it against frequency. It is related to the gain by G = 20 log f<sub>MHz</sub> − 29.79 − AF (dBi, 50 Ω).
  "aj00rg": "Sistemin gürültü tabanı", // System noise floor
  "17n5yi8": "Zincirin gürültü faktörü Friis'e uyar: kablonun kaybı L<sub>c</sub>, ondan sonraki her şeyin gürültü faktörüne eklenir; yeterli kazançlı bir ön yükselteç alıcının gürültüsünü kendi, daha düşük gürültü faktörünün arkasına gizler. Antene göre alan şiddeti cinsinden gürültü tabanı N + AF'dir. Tek başına bir analizör (120 kHz'de yaklaşık +13 dBµV), 25 dB/m ve 3 dB kabloyla 1 GHz'de 41 dBµV/m'dedir; 10 m'de Sınıf B sınırının 4 dB üzerinde (Şekil 6.7).", // The noise figure of the chain follows Friis: the cable's loss L<sub>c</sub> adds to the noise figure of everything after it, and a preamplifier with enough gain hides the noise of the receiver behind its own, lower noise figure. Referred to the antenna, the noise floor in field strength is N + AF. An analyser alone (about +13 dBµV in 120 kHz) with 25 dB/m and 3 dB of cable sits at 41 dBµV/m at 1 GHz, 4 dB above the Class B limit at 10 m (Fig. 6.7).
  "1pelr4s": "CISPR 16-1-1, gürültünün uygun bir ölçümü 1 dB'den az etkilemesini ister; bu yüzden gürültü tabanı ölçtüğünüz seviyenin, dolayısıyla sınırın en az 6 dB altında olmalıdır.", // CISPR 16-1-1 asks that the noise affect a compliant measurement by less than 1 dB, so the noise floor should be at least 6 dB below the level you measure, and therefore below the limit.
  "oap2ry": "Pratik ipuçları", // Practical hints
  "1fv5b2v": "10 m'de gereken tabana ulaşmak için: 3 m'de ölçün (sınır yaklaşık 10 dB yükselir), bir ön yükselteç ekleyin (kazancı eksi gürültü faktörü kadar kazandırır) veya bir test alıcısı kullanın.", // To reach the floor needed at 10 m: measure at 3 m (the limit rises by about 10 dB), add a preamplifier (it gains its gain less its noise figure), or use a test receiver.
  "ubqg0t": "Ön yükselteci uzun bir kablonun anten ucuna koyun: önündeki kablo kaybı doğrudan gürültü faktörüne eklenir.", // Put the preamplifier at the antenna end of a long cable: the cable loss in front of it adds directly to the noise figure.
  "fudogu": "Bir ön yükselteç güçlü geniş bantlı sinyallerde aşırı yüklenebilir; sıkışma noktasını kontrol edin veya bir ön seçici kullanın.", // A preamplifier can overload on strong broadband signals; check its compression point, or use a preselector.
  "1nh77g1": "Anten faktörünü ve kablo kaybını her frekansta kalibrasyon tablolarından alın; ikisi de frekansla değişir.", // Use the antenna factor and cable loss at each frequency, from their calibration tables; both change with frequency.
  "1e8jycy": "Gürültü faktörleri oda sıcaklığındaki 50 Ω'luk bir sisteme aittir. Dedektör (yarı tepe, ortalama) ve ağırlığı sürekli gürültüde tabanı pek değiştirmez, ama darbeli sinyallerde önemlidir.", // The noise figures are those of a 50 Ω system at room temperature. The detector (quasi-peak, average) and its weighting do not change the noise floor much for continuous noise, but they matter for impulsive signals.
  "9zdkng": "Kitap: 6.1.3 (duyarlılık ve gürültü tabanı), 6.2 (antenler, Şekil 6.5–6.7), Ek D.2.1–D.2.2 (anten faktörü ve kazanç). Sınırlar emisyon sınırları modülündeki gibidir.", // Book: 6.1.3 (sensitivity and noise floor), 6.2 (antennas, Figs. 6.5–6.7), App. D.2.1–D.2.2 (antenna factor and gain). Limits as in the emission-limits module.
  "dvnnxg": "Antendeki alan", // Field at the antenna
  "1su5x8d": "Anten çıkışı", // Antenna output
  "5u06tz": "Kablodan sonra", // After the cable
  "z5i05l": "Ölçüm zincirinin seviye diyagramı: her aşamada sinyal, gürültü tabanı ve sınır", // Level diagram of the measurement chain: signal, noise floor and limit at each stage
  "1h76xr1": "Çubuklar: sinyaliniz; yeşil çizgi: her noktaya göre zincirin gürültü tabanı; kesikli: sınır.", // Bars: your signal; green line: the noise floor of the chain referred to each point; dashed: the limit.
  "19txgvp": "CISPR # B, # uzaklıkta", // CISPR # B at #
  "hm24jr": "Alan şiddeti [dBµV/m]", // Field strength [dBµV/m]
  "1qgj90c": "Sistem gürültü tabanı (bu AF ve kayıpla)", // System noise floor (this AF and loss)
  "y6e9c6": "# dB içinde ölçülebilen en düşük seviye", // Lowest level measurable within # dB
  "7bxji8": "Sınıra kalan pay", // Margin to the limit
  "8x9vp6": "sınır # dBµV/m, # frekansında (QP)", // limit # dBµV/m at # (QP)
  "y3a41f": "sınırın # dB altında; en az # dB gerekli (CISPR ###)", // # dB below the limit; at least # dB needed (CISPR ###)
  "16hy35i": "Zincirin gürültü faktörü", // Noise figure of the chain
  "zvte1w": "yalnız alıcı: # dBµV (#)", // the receiver alone: # dBµV in #
  "uh8x84": "Sınırdaki okuma", // Reading at the limit
  "7oge94": "tam sınırdaki bir alan için alıcının gösterdiği", // what the receiver shows for a field exactly at the limit
  "1po4vjn": "Anten kazancı", // Antenna gain
  "qs1vjn": "anten faktöründen (Ek D.#)", // from the antenna factor (App. D.#)
  "r6twen": "# dBi", // # dBi
  "1hq63ug": "sınır # dBµV/m, # frekansında (AV)", // limit # dBµV/m at # (AV)
  "y9wr2e": "Ön yükselteçten sonra", // After the preamplifier
  "11b9wdn": "CISPR #, # uzaklıkta", // CISPR # at #
  "1ndi6xj": "#'de FCC B", // FCC B at #
  "ry58gg": "#'de FCC A", // FCC A at #
  "mmts9p": "Kuplaj ve karışma", // Coupling and crosstalk
  "8cdhnd": "Karışma", // Crosstalk
  "spdrqf": "Bir toprak düzlemi üzerindeki iki iletken arasında kapasitif ve endüktif kuplaj, hızlı bir kenarın yakın ve uzak uç karışması ve ortak bir toprak bağlantısı üzerindeki gürültü.", // Capacitive and inductive coupling between two conductors over a ground plane, near-end and far-end crosstalk from a fast edge, and the noise across a shared ground connection.
  "1p9znf6": "Bir teldeki hızlı bir kenar, komşusunda elektrik alanı (C·dV/dt) ve manyetik alan (M·dI/dt) üzerinden gerilim indükler. Hangisinin baskın olduğunu, yakın uçta nasıl toplanıp uzak uçta nasıl birbirini götürdüklerini ve aralığın ne kazandırdığını görün.", // A fast edge on one wire induces a voltage on its neighbour, through the electric field (C·dV/dt) and the magnetic field (M·dI/dt). See which one dominates, how they add at the near end and cancel at the far end, and what spacing buys you.
  "111aap2": "Kuplaj", // Coupling
  "1kwdhvu": "İletken çapı (veya yol genişliği)", // Conductor diameter (or track width)
  "a21os1": "Geometri", // Geometry
  "1k1s3h5": "Aralık, merkezden merkeze", // Spacing, centre to centre
  "oc3d64": "Toprak düzlemi üzerindeki yükseklik", // Height over the ground plane
  "1vidx7n": "Yan yana giden uzunluk", // Length run side by side
  "jaenzh": "Yalıtımın bağıl geçirgenliği", // Relative permittivity of the insulation
  "x3cx60": "Kaynak gerilim basamağı", // Source voltage step
  "e9ajfv": "Kaynak devresi", // Source circuit
  "118j6qe": "Kenarın yükselme süresi", // Rise time of the edge
  "b4c0oo": "Kaynak empedansı", // Source impedance
  "hsujcl": "Yük empedansı", // Load impedance
  "2w108c": "Kurban: yakın uçtaki empedans", // Victim: impedance at the near end
  "p52xu6": "Kurban devre", // Victim circuit
  "1b0wqb1": "Kurban: uzak uçtaki empedans", // Victim: impedance at the far end
  "1179m11": "Ortak toprak yolu: uzunluk (0 = ayrı topraklar)", // Shared ground track: length (0 = separate grounds)
  "9yfizg": "Ortak empedans", // Common impedance
  "w2ik0q": "Ortak toprak yolu: genişlik", // Shared ground track: width
  "1gd0y1g": "Kitap: 0,1 inç aralıklı iki yalıtımlı tel (yaklaşık 50 pF/m)", // Book: two insulated wires 0.1 in apart (about 50 pF/m)
  "grcbwg": "PCB yolları: 0,2 mm genişlik, 0,4 mm aralık, düzlemden 0,2 mm", // PCB tracks: 0.2 mm wide, 0.4 mm apart, 0.2 mm over the plane
  "1t6ah7a": "Şerit kablo: 5 V saat hattının yanında sinyal", // Ribbon cable: signal next to a 5 V clock line
  "1jryxni": "Düşük empedanslı kurban: endüktif kuplaj baskın", // Low-impedance victim: inductive coupling dominates
  "xpfk6d": "Anahtarlama düğümünün yanında yüksek empedanslı sensör girişi", // High-impedance sensor input next to a switching node
  "rj20pw": "Bir iletkenin komşusuna kuplajının iki yolu", // Two ways a conductor couples to its neighbour
  "1eft5dm": "Kaynaktaki değişen akım bir manyetik alan oluşturur; bu, kurbanla seri bir gerilim indükler (Denk. 10.2). Değişen gerilim bir elektrik alanı oluşturur; bu, kurbanın toprağa empedansına bir akım enjekte eder (Denk. 10.3). Ortak bir toprak yolu gibi ortak bir empedans üçüncü bir yol ekler (Denk. 10.1).", // A changing current in the source sets up a magnetic field; it induces a voltage in series with the victim (eq. 10.2). A changing voltage sets up an electric field; it injects a current into the victim's impedance to ground (eq. 10.3). A common impedance, such as a shared ground track, adds a third path (eq. 10.1).
  "bhufqi": "Yakın ve uzak uç", // Near and far end
  "119ollk": "Kısa bir uzunlukta (dalga boyundan çok küçük) iki kısım süperpozisyonla toplanır. Kapasitif akım iki uca aynı işaretle bölünür; manyetik olarak indüklenen gerilim kurbanla seridir, bu yüzden iki uçta zıt işaretle görünür:", // Over a short length (much less than a wavelength) the two parts add by superposition. The capacitive current divides between both ends with the same sign; the magnetically induced voltage is in series with the victim, so it appears with opposite signs at the two ends:
  "x4jhrs": "Kapasitif kuplaj kurbanın empedansıyla artar, endüktif artmaz: yüksek empedanslı devreler elektrik alanlarını, düşük empedanslılar manyetik alanları toplar. Gürültüyü izlerken kurbanın empedansını değiştirmek hangisine sahip olduğunuzu söyler.", // Capacitive coupling grows with the victim's impedance, inductive coupling does not: high-impedance circuits pick up electric fields, low-impedance circuits magnetic ones. Varying the victim's impedance while watching the noise tells you which one you have.
  "1yq09kb": "Birim uzunluk başına kuplaj", // Coupling per length
  "1vdpl95": "Kapasitans, serbest uzaydaki iki telinkidir ve yalıtımın geçirgenliğiyle ölçeklenir; karşılıklı endüktans, dönüş akımını taşıyan bir toprak düzlemi üzerindeki iki iletkeninkidir (Ek D.5). Grafik Şekil 10.4'ü yeniden üretir: ikisi de aralık büyüdükçe dik düşer, iletkenler düzleme yakınken endüktans daha hızlı.", // The capacitance is that of two wires in free space, scaled by the permittivity of the insulation; the mutual inductance is that of two conductors over a ground plane that carries the return current (App. D.5). The chart reproduces Fig. 10.4: both fall steeply as the spacing grows, the inductance faster when the conductors are close to the plane.
  "19y3q4r": "Aralık, düzlem üzerindeki yüksekliğe göre büyük olduğunda en iyi çalışır: D'yi h'den 2h'ye iki katına çıkarmak M'yi yarıdan fazla düşürür.", // Spacing works best when it is large compared with the height over the plane: doubling D from h to 2h cuts M by more than half.
  "mfmska": "Her dönüşü sinyaline yakın getirin: kablonun veya yolların altındaki bir toprak düzlemi hepsinin M'sini birden düşürür.", // Bring every return close to its signal: a ground plane under the cable or tracks lowers M for all of them at once.
  "1m9ljvv": "Kenarları yapabildiğiniz yerde yavaşlatın. İki kuplaj türü de dV/dt veya dI/dt ile ölçeklenir.", // Slow the edges where you can. Both kinds of coupling scale with dV/dt or dI/dt.
  "mon3or": "Düşük empedanslı bir kurban (sonlandırılmış, tamponlanmış) kapasitif kuplajdan güvendedir; yüksek empedanslı olan (sensör girişleri, reset ve enable hatları) ekranlama veya girişte filtre gerektirir.", // A low-impedance victim (terminated, buffered) is safe from capacitive coupling; a high-impedance one (sensor inputs, reset and enable lines) needs screening or a filter at the input.
  "yjm6pz": "Gürültülü ve hassas devrelerin toprak dönüşlerini ayrı tutun, tek noktada birleştirin: birkaç cm'lik ortak bir yol onlarca nH'dir.", // Keep separate ground returns for noisy and quiet circuits, joined at one point: a shared track of a few cm has tens of nH.
  "rniomm": "Bu, kitabın düşük frekans modelidir: kuplajlı uzunluk kablodaki dalga boyunun onda birinin epey altında kaldıkça geçerlidir (frekans grafiğindeki gölgeli bant). Bunun üzerinde hatlar rezonansa girer ve kuplaj tepe ve sıfırlarla bir maksimuma ulaşır (Şekil 10.6); orada bir iletim hattı çözücüsü kullanın. Zaman grafiği doğrusal bir kenar varsayar: kuplajlı gerilim kenar süresince bir darbedir.", // This is the book's low-frequency model: valid while the coupled length is well below a tenth of a wavelength in the cable (the shaded band in the frequency chart). Above that the lines resonate and the coupling reaches a maximum with peaks and nulls (Fig. 10.6); use a transmission-line solver there. The time chart assumes a linear edge: the coupled voltage is a pulse for the duration of the edge.
  "37h33i": "Kitap: 10.1.1 (iletim yoluyla, manyetik ve elektrik kuplaj, Denk. 10.1–10.3), 10.1.1.5 (aralık, Şekil 10.4), 10.1.2.1 (dağıtılmış kuplaj, Denk. 10.4–10.8), Ek D.5.1–D.5.2 (kapasitans ve endüktans).", // Book: 10.1.1 (conducted, magnetic and electric coupling, eqs. 10.1–10.3), 10.1.1.5 (spacing, Fig. 10.4), 10.1.2.1 (distributed coupling, eqs. 10.4–10.8), App. D.5.1–D.5.2 (capacitance and inductance).
  "11a2jeb": "Toprak düzlemi üzerindeki kaynak ve kurban iletkenlerin kesiti", // Cross-section of the source and victim conductors over the ground plane
  "19bof44": "Toprak düzlemi (dönüş yolu)", // Ground plane (return path)
  "5mm7rp": "Kurban", // Victim
  "x111g2": "İki iletkenin kesiti (oranlar aşırı olduğunda ölçekli değil)", // The cross-section of the two conductors (not to scale when the ratios are extreme)
  "a1dhes": "Kaynak kenarı (ölçekli; hatta #)", // Source edge (scaled; # on the line)
  "1yj16i5": "Yakın uç karışması", // Near-end crosstalk
  "11j9xac": "Uzak uç karışması", // Far-end crosstalk
  "5yhb4o": "Kaynak hattına göre karışma [dB]", // Crosstalk relative to the source line [dB]
  "1hl912a": "Yakın uç", // Near end
  "188ea3b": "Uzak uç", // Far end
  "1sioh65": "Kapasitif kısım", // Capacitive part
  "lhd57h": "Endüktif kısım (yakın uç)", // Inductive part (near end)
  "4pwyg1": "Aralık D [m]", // Spacing D [m]
  "3gmnyx": "cm başına: C [pF] · M [nH]", // Per cm: C [pF] · M [nH]
  "1xvsd9s": "Karşılıklı kapasitans [pF/cm]", // Mutual capacitance [pF/cm]
  "9dz0ek": "Karşılıklı endüktans [nH/cm]", // Mutual inductance [nH/cm]
  "uao2vo": "kenarın % #'i, # boyunca; kapasitif # + endüktif #", // # % of the edge, for #; capacitive # + inductive #
  "1x7hue1": "kenarın % #'i; endüktif kısım burada çıkarılır", // # % of the edge; the inductive part subtracts here
  "wfld64": "Kuplaj kapasitansı", // Coupling capacitance
  "1a2qabu": "# pF/m; I = C·dV/dt = #", // # pF/m; I = C·dV/dt = #
  "vk0a47": "Karşılıklı endüktans", // Mutual inductance
  "1rvwwet": "# nH/cm; V = M·dI/dt = #", // # nH/cm; V = M·dI/dt = #
  "ed00xo": "Baskın kuplaj", // Dominant coupling
  "1jc36wd": "kurbanın empedansını düşürün, ekranlayın veya aralığı artırın", // lower the victim impedance, screen it, or increase the spacing
  "1g93juw": "kapasitif", // capacitive
  "ox029d": "Ortak toprak bağlantısı", // Shared ground connection
  "15qvjqr": "L = # nH, V = L·dI/dt, # değişim, # içinde", // L = # nH, V = L·dI/dt with # in #
  "1h2kcqb": "Düşük frekans modeli geçerli", // Low-frequency model holds up to
  "ojf2u5": "kuplajlı uzunluk orada λ/#; kenar içeriği yaklaşık #'e ulaşır", // the coupled length is λ/# there; edge content reaches about #
  "y3lzlk": "dönüş yollarını yaklaştırın (bir toprak düzlemi) veya aralığı artırın", // bring the return paths closer (a ground plane), or increase the spacing
  "bmznl8": "endüktif", // inductive
  "nn1yn4": "Ferritler ve ortak mod bobinleri", // Ferrites and common-mode chokes
  "1b6f5ld": "Ferritler", // Ferrites
  "18622z1": "Kelepçe ferritin veya ortak mod bobininin, kablonun kaynak ve yük empedansları arasında empedans bölücü olarak frekansa karşı zayıflatması.", // Attenuation of a clip-on ferrite or a common-mode choke as an impedance divider between the source and load impedances of the cable, against frequency.
  "xnoig8": "Ferrit yalnızca bir şeye karşı çalışır: seriye birkaç yüz ohm ekler, bu yüzden düşük empedanslı bir devrede iyi, yüksek empedanslıda neredeyse hiç zayıflatmaz.", // A ferrite only works against something: it adds a few hundred ohms in series, so it attenuates well in a low-impedance circuit and hardly at all in a high-impedance one.
  "bvqo3k": "Bileşen", // Component
  "1ygzi5f": "Ferrit kılıf veya boncuk", // Ferrite sleeve or bead
  "19vbxzw": "Ortak mod bobini", // Common-mode choke
  "bfkwcj": "Ferrit: tepedeki empedans (veri sayfası, tek sarım)", // Ferrite: impedance at its peak (datasheet, one turn)
  "m0v68f": "Ferrit: çekirdekten geçen sarım", // Ferrite: turns through the core
  "8cyug0": "Bobin: ortak mod endüktansı", // Choke: common-mode inductance
  "tdwlqa": "Bobin: öz rezonansındaki Q", // Choke: Q at its self-resonance
  "9eqali": "Tepenin frekansı (öz rezonans)", // Frequency of the peak (self-resonance)
  "181amv": "Kaynak empedansı (ortak mod)", // Source impedance (common mode)
  "hj7a76": "Yük empedansı (ortak mod)", // Load impedance (common mode)
  "1mia31c": "Kitap Denk. 13.2: 10 Ω arasında 100 Ω", // Book eq. 13.2: 100 Ω between 10 Ω
  "1o8e6b7": "Kitap Denk. 13.3: 150 Ω kabloda 100 Ω", // Book eq. 13.3: 100 Ω on a 150 Ω cable
  "1fflrh1": "Kelepçe ferrit, iki sarım, bir kabloda", // Clip-on ferrite, two turns, on a cable
  "1c8r151": "Filtre kondansatörünün yanında ferrit (düşük kaynak empedansı)", // Ferrite next to a filter capacitor (low source impedance)
  "elpc5z": "Şebeke ortak mod bobini 2 × 4,7 mH", // Mains common-mode choke 2 × 4.7 mH
  "dr9ncn": "Bir empedans bölücü", // An impedance divider
  "203l4a": "Bir kablodaki ortak mod akımı için ferrit, kaynak empedansı Z<sub>S</sub> ile yük empedansı Z<sub>L</sub> arasında seri bir empedanstır. Etkisi, onunla ve onsuz akımın oranıdır:", // For common-mode current on a cable, a ferrite is an impedance in series between the source impedance Z<sub>S</sub> and the load impedance Z<sub>L</sub>. What it does is the ratio of the current with and without it:
  "108oyc2": "İki 10 Ω empedans arasında 100 Ω 15,6 dB, iki 150 Ω arasında yalnızca 2,5 dB verir. Uzak ucunu bilmediğiniz bir kablo için 150 Ω, ortak mod empedansının olağan ortalamasıdır; açık bir uçtan çeyrek dalga boyu uzakta birkaç ohm'a düşebilir ve ferrit orada çok daha iyi çalışır.", // 100 Ω between two 10 Ω impedances gives 15.6 dB; between two 150 Ω impedances only 2.5 dB. For a cable whose far end you do not know, 150 Ω is the usual average for its common-mode impedance; a quarter wavelength from an open end it can drop to a few ohms, and the ferrite works much better there.
  "dskc2b": "Bileşen", // The component
  "1xcvc8h": "İkisi de paralel R, L ve C olarak modellenir. Ferrit kılıf kayıplıdır (Q = 0,5): empedansı frekansla artar, geniş tepesinde dirençseldir ve üstünde yavaşça düşer. N sarım empedansını N² ile çarpar ve sargı kapasitansı kaldığı için tepeyi yaklaşık N kat aşağı kaydırır. Ortak mod bobininin endüktansı çok daha büyük, öz rezonansı daha keskindir ve üstünde bir kondansatördür: düşük frekansta çalışır, rezonansının üstünde çalışmayı bırakır.", // Both are modelled as a parallel R, L and C. A ferrite sleeve is lossy (Q = 0.5): its impedance rises with frequency, is resistive at its broad peak, and falls slowly above it. N turns multiply its impedance by N² and move the peak down by about N, because the winding capacitance stays. A common-mode choke has a much larger inductance, a sharper self-resonance and above it is a capacitor: it works at low frequency and stops working above its resonance.
  "19kfyhy": "Ferriti empedansın düşük olduğu yere koyun: toprağa giden bir filtre kondansatörünün hemen yanına veya ekranın kasaya bağlantısının yanına.", // Put the ferrite where the impedance is low: right next to a filter capacitor to ground, or next to the screen's bond to the case.
  "1lowmz7": "Açık bir kablodaki kelepçe ferritten 6–10 dB, kablonun düşük empedanslı olduğu frekanslarda 20 dB'e kadar bekleyin.", // Expect 6–10 dB from a clip-on ferrite on an open cable, up to 20 dB at the frequencies where the cable is a low impedance.
  "9m7ouv": "Malzemeyi frekans bandına göre seçin: empedans tepesi sorunlu frekansınızın üstünde olmalıdır.", // Choose the material by the frequency band: the impedance peak should sit on your problem frequency.
  "ye0k4p": "Büyük DC veya düşük frekanslı akımlar çekirdeği doyurur; ortak mod bobini istenen akım için bunu önler, çünkü gidiş ve dönüş akıları birbirini götürür.", // Large DC or low-frequency currents saturate the core; a common-mode choke avoids this for the wanted current, because its go and return flux cancel.
  "1x4sv7b": "Öz rezonansının üstünde bobin bir kondansatördür: VHF aralığı için bir ferrit veya ikinci, daha küçük bir bobin ekleyin.", // Above its self-resonance a choke is a capacitor: add a ferrite or a second, smaller choke for the VHF range.
  "vw0t60": "Gerçek ferrit eğrileri malzemenin karmaşık geçirgenliğinden gelir; paralel RLC tepeyi ve genel eğimi tutturan bir yaklaşımdır. Önemli olduğu yerde veri sayfası eğrisini kullanın. Kaynak ve yük empedansları burada dirençseldir; gerçek bir kablonun ortak mod empedansı frekans ve uzunlukla değişir.", // Real ferrite curves are set by the material's complex permeability; the parallel RLC is an approximation that matches the peak and the general slope. Use the datasheet curve where it matters. The source and load impedances here are resistive; a real cable's common-mode impedance varies with frequency and length.
  "13jun26": "Kitap: 13.1.3.2 (ferritler, Şekil 13.20, Denk. 13.2–13.3, Şekil 13.21), 13.2.3 (şebeke filtresi, ortak mod bobini).", // Book: 13.1.3.2 (ferrites, Fig. 13.20, eqs. 13.2–13.3, Fig. 13.21), 13.2.3 (mains filter, common-mode choke).
  "2tas5x": "Eşdeğer devre: empedansıyla ortak mod kaynağı, seri ferrit ve yük empedansı", // Equivalent circuit: the common-mode source with its impedance, the ferrite in series, and the load impedance
  "18hcdvc": "Ferrit", // Ferrite
  "1pttncg": "Empedans [Ω]", // Impedance [Ω]
  "1hsa9k9": "R (kayıp)", // R (loss)
  "1icffs4": "|X| (reaktans)", // |X| (reactance)
  "1y128h4": "Devreniz: # ve #", // Your circuit: # and #
  "1g4pjr1": "iki tarafta #", // # both sides
  "1qy75ab": "iki tarafta # (açık kablo)", // # both sides (open cable)
  "12n8srb": "Zayıflatma", // Attenuation
  "6se3yq": "#'de, # ile # arasında", // at #, between # and #
  "1v12f4": "Bileşenin empedansı", // Impedance of the component
  "gwwqzf": "R #, X #, # frekansında", // R #, X # at #
  "4yvjju": "Tepe empedansı", // Peak impedance
  "129yvqb": "#'de; # sarım: × #", // at #; # turns: × #
  "coefgj": "# devrede", // In a # circuit
  "1hwvkl7": "bir filtre kondansatörünün veya ekran bağlantısının yanında", // next to a filter capacitor or a screen bond
  "wsofzs": "Açık kabloda (#)", // On an open cable (#)
  "oqir1i": "olağan ortalama ortak mod empedansı", // the usual average common-mode impedance
  "1y80ae4": "#'de; üstünde # pF'lık bir kondansatör", // at #; a capacitor of # pF above it
  "1gii5um": "#'de; üstünde # fF'lık bir kondansatör", // at #; a capacitor of # fF above it
  "vhbyx5": "Şebeke girişi: kaçak akım ve kırpışma", // Mains port: leakage and flicker
  "11mijt8": "Şebeke girişi", // Mains port
  "23fik": "Bir şebeke filtresindeki Y kondansatörlerinin toprak kaçak akımı güvenlik sınırlarına karşı ve izin verilen en büyük Y kondansatörü; bir ani kalkış akımının gerilim değişimi EN 61000-3-3 kırpışma sınırlarına karşı.", // Earth leakage current of the Y capacitors in a mains filter against the safety limits and the largest Y capacitor allowed; the voltage change of an inrush current against the flicker limits of EN 61000-3-3.
  "1qjiufp": "Şebeke girişinde erken kontrol edilmesi kolay iki sınır: bir filtrenin gerektirdiği Y kondansatörleri koruma toprağına akım kaçırır ve büyük bir ani kalkış akımı besleme gerilimini kırpışma testini geçemeyecek kadar düşürür.", // Two limits at the mains inlet that are easy to check early: the Y capacitors that a filter needs leak current into the protective earth, and a large inrush current dips the supply voltage enough to fail the flicker test.
  "13oz29t": "Şebeke", // Mains
  "11xa6g0": "En yüksek besleme gerilimi", // Highest supply voltage
  "yyggip": "Toprak kaçağı", // Earth leakage
  "tshywr": "Şebeke frekansı", // Mains frequency
  "1t96u47": "Y kondansatörü, faz-toprak", // Y capacitor, line to earth
  "x69xxq": "Birlikte kaçıran kondansatörler", // Capacitors that leak together
  "2szhxr": "Bir (normal: nötr toprağa yakın)", // One (normal: the neutral is near earth)
  "1loekme": "İkisi paralel (arıza: nötr açık)", // Both in parallel (fault: neutral open)
  "1914rlc": "Diğer kaçak (bastırıcılar, kaçak kapasitans)", // Other leakage (suppressors, stray capacitance)
  "1bb23n5": "Sınıf II (EN 60335-1): 0,25 mA", // Class II (EN 60335-1): 0.25 mA
  "1er2hyb": "EN 61010-1, normal koşul: 0,5 mA", // EN 61010-1, normal condition: 0.5 mA
  "qg7x9q": "Sınıf I taşınabilir (EN 60335-1): 0,75 mA", // Class I portable (EN 60335-1): 0.75 mA
  "m8fpae": "Sınıf I sabit: 3,5 mA", // Class I stationary: 3.5 mA
  "1595n5r": "Tıbbi, tipik: 0,1 mA", // Medical, typical: 0.1 mA
  "1oy2zwu": "Besleme", // Supply
  "1g43yo1": "Ani kalkış akımı ve kırpışma", // Inrush and flicker
  "9zzcap": "Tek faz: 0,4 + j0,25 Ω", // Single phase: 0.4 + j0.25 Ω
  "1tfyjeu": "Üç faz: faz başına 0,24 + j0,15 Ω", // Three phase: 0.24 + j0.15 Ω per phase
  "p86hu": "Anma gerilimi (faz-nötr)", // Nominal voltage (line to neutral)
  "ap6tg1": "Ani kalkış akımı, ilk yarım periyot (etkin)", // Inrush current, first half-period (rms)
  "kla4o9": "Ani akımdan sonraki sürekli akım (etkin)", // Steady current after the inrush (rms)
  "1e6behl": "Ani akımın sönüm zaman sabiti", // Decay time constant of the inrush
  "18y82r7": "Ani akımın güç faktörü", // Power factor of the inrush current
  "1l5hjxb": "dmax sınırı", // Limit for dmax
  "124lf24": "Genel: dmax % 4", // General: dmax 4 %
  "meivom": "Elle anahtarlanan veya günde ikiden az: % 6", // Switched manually or less than twice a day: 6 %
  "1sx4ewl": "Kullanımda başında biri var: % 7", // Attended while in use: 7 %
  "js1gf3": "Kitap: 0,75 mA sınırı, 250 V, 50 Hz", // Book: 0.75 mA limit, 250 V, 50 Hz
  "b6tlf9": "Kitap Denk. 8.1: tek fazda 23 A ani akım", // Book eq. 8.1: 23 A inrush on a single phase
  "wfdjsi": "NTC'li anahtarlamalı güç kaynağı: 40 A tepe, hızlı sönüm", // Switch-mode supply with an NTC: 40 A peak, fast decay
  "4ilpfp": "Motor kalkışı: 30 A, yavaş sönüm, cos φ 0,5", // Motor start: 30 A, slow decay, cos φ 0.5
  "1o68o6e": "Tıbbi: iki 1 nF Y kondansatörü, nötr açık", // Medical: two 1 nF Y capacitors, neutral open
  "1sri14b": "Y kondansatörlerinin toprak kaçağı", // Earth leakage of the Y capacitors
  "9t8cod": "Bir şebeke filtresinin ortak mod kondansatörleri C<sub>Y</sub> besleme hatlarını koruma toprağına bağlar, bu yüzden toprak iletkeninden sürekli şebeke frekansında akım akar. En yüksek besleme gerilimi ve % 20 kondansatör toleransıyla:", // The common-mode capacitors C<sub>Y</sub> of a mains filter connect the supply lines to the protective earth, so mains-frequency current flows in the earth conductor continuously. With the maximum supply voltage and the 20 % capacitor tolerance:
  "1fvd7f0": "Normal kullanımda yalnızca faz iletkenindeki kondansatör tam gerilimi görür; nötr açıkken ikisi paralel kaçırır. Bastırıcılar gibi toprağa giden her başka yol toplama eklenir. Sınırlar güvenlik standardına, koruma sınıfına ve cihazın kullanımına bağlıdır; liste kitabın değerlerini içerir, bu yüzden size uygulanan standart baskısını kontrol edin.", // In normal use only the capacitor on the line conductor sees the full voltage; with the neutral open, both leak in parallel. Any other path to earth, such as transient suppressors, adds to the total. The limits depend on the safety standard, the protection class and the use of the apparatus; the list holds the book's values, so check the edition of the standard that applies to you.
  "1qlux8a": "Ani akımdan gerilim değişimi", // Voltage change from inrush
  "ftir4n": "EN 61000-3-3, etkin gerilimin bağıl değişimini d(t) yarım periyot yarım periyot bir referans empedans üzerinde ölçer (tek faz için 0,4 + j0,25 Ω, Şekil 8.3). Sınırlar: kalıcı değişim d<sub>c</sub> ≤ % 3,3, en büyük değişim d<sub>max</sub> ≤ % 4 (bazı durumlarda % 6 veya % 7) ve d(t) en fazla 500 ms boyunca % 3,3'ün üzerinde.", // EN 61000-3-3 measures the relative change d(t) of the rms voltage, half-period by half-period, across a reference impedance (0.4 + j0.25 Ω for a single phase, Fig. 8.3). Limits: steady change d<sub>c</sub> ≤ 3.3 %, maximum change d<sub>max</sub> ≤ 4 % (6 % or 7 % in some cases), and d(t) above 3.3 % for no more than 500 ms.
  "1c2s2fd": "Ani akım, ilk yarım periyottaki değerinden sürekli akıma üstel olarak sönen bir akım olarak modellenir. Kitabın kaba kontrolü (Denk. 8.1) reaktansı yok sayar: ani akımınız 23 A'in çok altındaysa d<sub>max</sub> için endişelenmeniz gerekmez.", // The inrush is modelled as decaying exponentially from its first half-period value to the steady current. The book's rough check (eq. 8.1) ignores the reactance: if your inrush is nowhere near 23 A you need not worry about d<sub>max</sub>.
  "1ddpscp": "Ortak mod zayıflatmasının çoğu C<sub>Y</sub>'den değil bobinden gelmelidir: kaçak akım sınırı C<sub>Y</sub>'yi birkaç nF ile sınırlar, bu da yalnızca 15–20 dB verir.", // Most of the common-mode attenuation should come from the choke, not from C<sub>Y</sub>: the leakage limit caps C<sub>Y</sub> at a few nF, which gives only 15–20 dB.
  "xrm3nr": "Tıbbi cihazlar ve Sınıf II en sıkı sınırlara sahiptir; orada ikinci bir bobin katı çoğu zaman daha fazla C<sub>Y</sub>'den ucuzdur.", // Medical and Class II equipment have the tightest limits; there a second choke stage is often cheaper than more C<sub>Y</sub>.
  "1njsas9": "Bir NTC termistör, bir rölenin kısa devre ettiği bir direnç veya aktif yumuşak yolverme ani akımı kırpışma sınırının altında tutar.", // An NTC thermistor, a resistor shorted by a relay, or an active soft start keeps the inrush below the flicker limit.
  "1qkucdb": "dmax ilk yarım periyot tarafından belirlenir: hızlı sönüm yardımcı olmaz, yalnızca daha düşük bir tepe olur.", // dmax is set by the first half-period: a fast decay does not help it, only a lower peak does.
  "19wmkep": "Bu, d<sub>c</sub>, d<sub>max</sub> ve % 3,3 üzerindeki süreyi kontrol eder. Tekrarlanan değişimlerin kısa süreli kırpışması P<sub>st</sub> bir kırpışma ölçer (IEC 61000-4-15) gerektirir ve burada hesaplanmaz. Kaçak akım sınırları tipik değerlerdir; dokunma akımı düz bir kondansatör akımı olarak değil, IEC 60990 ağıyla ölçülür.", // This checks d<sub>c</sub>, d<sub>max</sub> and the time above 3.3 %. The short-term flicker P<sub>st</sub> of repeated changes needs a flickermeter (IEC 61000-4-15) and is not calculated here. Leakage limits are typical values; touch current is measured with the network of IEC 60990, not as a plain capacitor current.
  "w3soay": "Kitap: 13.2.3.3 (güvenlik, Denk. 13.4, Tablo 13.1), 8.1.4 (kırpışma, Şekil 8.3, Denk. 8.1). Standartlar: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.", // Book: 13.2.3.3 (safety considerations, eq. 13.4, Table 13.1), 8.1.4 (flicker, Fig. 8.3, eq. 8.1). Standards: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.
  "ser81o": "#, #'de kaçak", // Leakage at #, #
  "1e1nhxp": "sınır #", // limit #
  "vyf66h": "Y kondansatörü, her biri [F]", // Y capacitor, each [F]
  "52en3f": "Toprak kaçak akımı [A]", // Earth leakage current [A]
  "3qm3x6": "dmax sınırı % #", // dmax limit # %
  "9g9fkn": "Bağıl gerilim değişimi d(t) [%]", // Relative voltage change d(t) [%]
  "rv76r8": "d(t), yarım periyot başına", // d(t), per half-period
  "azp30": "Toprak kaçak akımı", // Earth leakage current
  "72szub": "sınır #; karşılanıyor", // limit #; meets it
  "9rhf44": "İzin verilen en büyük Y kondansatörü", // Largest Y capacitor allowed
  "1gnw3om": "altındaki en yakın standart değer: # nF", // nearest standard value below: # nF
  "1yc9udl": "En büyük gerilim değişimi dmax", // Maximum voltage change dmax
  "r440uo": "sınır % #; bunu karşılayan en büyük ani akım #", // limit # %; the largest inrush that meets it is #
  "14ttqd6": "Kalıcı değişim dc", // Steady change dc
  "11c5yly": "sınır % #", // limit # %
  "143t7az": "% # üzerindeki süre", // Time above # %
  "1s9d2ep": "Etkin besleme empedansı", // Effective supply impedance
  "6rtear": "# güç faktöründe R cos φ + X sin φ", // R cos φ + X sin φ at power factor #
  "1s8kjfc": "sınır #; çok yüksek", // limit #; too high
  "8ab0wg": "altındaki en yakın standart değer: # pF", // nearest standard value below: # pF
  "c130n9": "Koaksiyel: ekranın iç çapı", // Coax: inner diameter of the screen
  "1vkh3fh": "Küre: yarıçap (kabaca bir soğutucu veya düğme)", // Sphere: radius (a heat sink or a knob, roughly)
  "1dh00u6": "Kitap: 11.2.1 (yol empedansı, Denk. 11.2), 11.2.2 (toprak düzlemi, Denk. 11.3, 11.4), Ek D.5.1 (kapasitans), D.5.2 (endüktans), D.5.3 (yayılma gecikmesi ve empedans). Yolun öz endüktansı: F. W. Grover, Inductance Calculations.", // Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.1 (capacitance), D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.
  "r1ojlo": "Kapasitans (Ek D.#)", // Capacitance (App. D.#)
  "6fskui": "İki tel, d ve D aralıklı", // Two wires, d and D apart
  "yjulvq": "Düzlem üzerinde yol (plakalar, saçaksız)", // Track over the plane (plates, no fringing)
  "1akuom": "Koaksiyel, iç d, ekran", // Coax, inner d, screen
  "7bwqrs": "Küre, uzayda tek başına", // Sphere, alone in space
  "1hnpg3": "İletken uzunluğu boyunca, εr = # ile. ε₀ = # pF/cm; r cm yarıçaplı bir kürenin yaklaşık #·r pF'ı vardır.", // Over the conductor length, with εr = #. ε₀ = # pF/cm; a sphere of radius r cm has about #·r pF.
  "1p1jfdc": "ESD, burst ve surge", // ESD, burst and surge
  "g5yaqy": "Geçici olaylar", // Transients
  "xt2f49": "IEC 61000-4-2, -4-4 ve -4-5'in ESD, hızlı geçici burst ve surge test darbeleri: tepe akımı, yükselme süresi, di/dt, enerji ve spektrum ile akım yollarının yanındaki bir halkada indükledikleri gerilim.", // The ESD, fast-transient burst and surge test pulses of IEC 61000-4-2, -4-4 and -4-5: peak current, rise time, di/dt, energy and spectrum, and the voltage they induce in a loop next to their current path.
  "k6m0tr": "Bir bağışıklık testi ürününüzün içine veya üzerine bir yerden hızlı, büyük bir akım enjekte eder. Yolunun yanındaki devre halkalarında ne kadar gerilim oluşacağını büyüklüğü değil değişim hızı belirler.", // An immunity test injects a fast, large current somewhere in or on your product. Its rate of change, not its size, decides how much voltage appears in the circuit loops next to its path.
  "rb3lpz": "Bağışıklık", // Immunity
  "zzjq3s": "Test darbesi", // Test pulse
  "sdftxm": "ESD (IEC 61000-4-2)", // ESD (IEC 61000-4-2)
  "nxku1": "Burst, EFT (IEC 61000-4-4)", // Burst, EFT (IEC 61000-4-4)
  "7halbj": "Surge (IEC 61000-4-5)", // Surge (IEC 61000-4-5)
  "132ufwv": "Test seviyesi (şarj veya açık devre gerilimi)", // Test level (charge or open-circuit voltage)
  "1wshdw4": "Surge: kuplaj", // Surge: coupling
  "4uvhxp": "Hat-hat: 2 Ω", // Line to line: 2 Ω
  "6epkj2": "Hat-toprak: 12 Ω", // Line to earth: 12 Ω
  "or4n21": "Sinyal hatları: 42 Ω", // Signal lines: 42 Ω
  "bru1yz": "Akım yolundan halkaya uzaklık", // Distance from the current path to the loop
  "1psiocl": "Kurban halka", // Victim loop
  "17n1oaj": "Halka genişliği (akım yolundan uzağa)", // Loop width (away from the current path)
  "1exv8hq": "Halka uzunluğu (akım yolu boyunca)", // Loop length (along the current path)
  "1em0fwx": "ESD temas, 4 kV (seviye 2), 2 × 5 cm halkadan 5 cm", // ESD contact, 4 kV (level 2), 5 cm from a 2 × 5 cm loop
  "bbtesd": "ESD temas, 8 kV (seviye 4), bir PCB yol halkasından 1 cm", // ESD contact, 8 kV (level 4), 1 cm from a PCB trace loop
  "117ahqe": "Güç portunda burst, 2 kV (seviye 3)", // Burst on a power port, 2 kV (level 3)
  "1iz70r0": "Surge hat-toprak, 12 Ω üzerinden 2 kV", // Surge line to earth, 2 kV through 12 Ω
  "emwxic": "Surge hat-hat, 2 Ω üzerinden 1 kV", // Surge line to line, 1 kV through 2 Ω
  "18ymhyt": "Standart darbeler", // The standard pulses
  "yqt6tz": "<b>ESD</b> (IEC 61000-4-2): test gerilimine şarj edilmiş 150 pF'lık bir kondansatör 330 Ω üzerinden ürüne boşalır. 2 Ω'luk hedefe temas boşalma akımı standardın formülüyle tanımlıdır: tepede kV başına 3,75 A, 0,8 ns'de yükselme, 30 ns'de kV başına 2 A ve 60 ns'de kV başına 1 A.", // <b>ESD</b> (IEC 61000-4-2): a 150 pF capacitor charged to the test voltage discharges through 330 Ω into the product. The contact-discharge current into the 2 Ω target is defined by the standard's formula: 3.75 A per kV at the peak, rising in 0.8 ns, 2 A per kV at 30 ns and 1 A per kV at 60 ns.
  "xg2ar6": "τ₁ = 1,1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16,6 A, I₂ = 9,3 A, n = 1,8 ile.", // with τ₁ = 1.1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16.6 A, I₂ = 9.3 A, n = 1.8.
  "oa46u8": "<b>Burst</b> (IEC 61000-4-4): 50 Ω'luk bir üreteçten 5 ns yükselme ve 50 ns süreli darbeler, her 300 ms'de 15 ms'lik paketler halinde (5 kHz'de 75 darbe). 50 Ω'luk bir yükte tepe, açık devre test geriliminin yarısıdır.", // <b>Burst</b> (IEC 61000-4-4): pulses of 5 ns rise and 50 ns duration from a 50 Ω generator, in bursts of 15 ms (75 pulses at 5 kHz) every 300 ms. Into a 50 Ω load the peak is half the open-circuit test voltage.
  "tvx0xr": "<b>Surge</b> (IEC 61000-4-5): kombinasyon dalga üreteci etkin 2 Ω'dan açık devrede 1,2/50 µs, kısa devrede 8/20 µs verir. Hat-toprak kuplajı 10 Ω ekler (toplam 12 Ω), sinyal hatları 40 Ω (42 Ω). Daha yüksek empedanslar için 8/20 µs şekli korunur, bu bir yaklaşımdır.", // <b>Surge</b> (IEC 61000-4-5): the combination wave generator gives 1.2/50 µs open circuit and 8/20 µs short circuit from an effective 2 Ω. Line-to-earth coupling adds 10 Ω (12 Ω in all), signal lines 40 Ω (42 Ω). The 8/20 µs shape is kept for the higher impedances, which is approximate.
  "yjc4bq": "Burst ve surge şekilleri burada standartların cephe ve yarı değer sürelerine uydurulmuştur; surge gerilim sabitleri standardın kendi değerleri olarak çıkar (τ₁ = 0,407 µs, τ₂ = 68,2 µs).", // Burst and surge shapes here are fitted to the standards' front and half-value times; the surge voltage constants come out as the standard's own (τ₁ = 0.407 µs, τ₂ = 68.2 µs).
  "6fa7xx": "Enerji", // Energy
  "qh1pe0": "Şekil 10.22'deki gibi enerji, bir referans yüke verilen enerjidir: ESD için 2 Ω'luk hedef, burst için 50 Ω ve surge için açık devre geriliminin ve kısa devre akımının yarısını alan uyumlu bir yük. Ürününüzdeki gerçek enerji empedansına bağlıdır.", // As in Fig. 10.22, the energy is that delivered into a reference load: the 2 Ω target for ESD, 50 Ω for the burst, and a matched load for the surge, which receives half the open-circuit voltage and half the short-circuit current. The real energy in your product depends on its impedance.
  "1pdpyth": "İndüklenen gerilim", // Induced voltage
  "1lym64g": "Akım yolu uzun düz bir iletkendir (bir toprak şeridi, şasi kenarı, bir kablo) ve kurban aynı düzlemde dikdörtgen bir halkadır. Gerilim akımın türevini izler: birkaç amperlik bir ESD darbesi bin amperlik bir surge'den fazla indükler, çünkü bin kat hızlı yükselir.", // The current path is a long straight conductor (a ground strap, the chassis edge, a cable) and the victim a rectangular loop in the same plane. The voltage follows the derivative of the current: an ESD pulse of a few amps induces more than a surge of a thousand, because it rises a thousand times faster.
  "8yrri7": "Hassas halkaları (reset, saat, analog girişler) küçük ve test akımlarının yollarından uzak tutun: konnektör gövdeleri, şasi kenarları, toprak şeritleri.", // Keep sensitive loops (reset, clock, analogue inputs) small and away from the paths that test currents take: connector shells, chassis edges, ground straps.
  "1jx6h5y": "ESD akımına giriş noktasında şasiye giden amaçlı bir yol verin, böylece devreyi geçmez.", // Give the ESD current an intended path to chassis at the point of entry, so it does not cross the circuit.
  "1q27xlb": "Halkanın altındaki bir toprak düzlemi, alanını yolların düzlem üzerindeki yüksekliğine küçültür.", // A ground plane under the loop shrinks its area to the height of the tracks over the plane.
  "1yuiip7": "Surge enerjisi portta bir bastırıcı gerektirir; burst ve ESD filtreleme ve yerleşim gerektirir, çünkü enerjileri küçük ama kenarları hızlıdır.", // Surge energy needs a suppressor at the port; burst and ESD need filtering and layout, because their energy is small but their edges are fast.
  "s4i4if": "ESD hava boşalması standartta bir dalga şekliyle tanımlanmaz; temas formülünü hava boşalması seviyesinde kullanmak yükselme hızını abartır. Gerçek akım yolları sonsuz uzun değildir ve halka onların düzleminde olmayabilir; sonucu verilen geometri için bir üst tahmin olarak alın.", // ESD air discharge is not defined by a waveform in the standard; using the contact formula at the air-discharge level overstates its rise rate. Real current paths are not infinitely long and the loop may not lie in their plane; take the result as an upper estimate for the given geometry.
  "ntfbvz": "Kitap: 10.3.2 (geçici olaylar, Şekil 10.22), 10.3.3 (ESD, Şekil 10.24), 10.3.4 (LF manyetik alanlar, Denk. 10.14–10.15), Denk. 10.2. Dalga şekilleri: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.", // Book: 10.3.2 (transients, Fig. 10.22), 10.3.3 (ESD, Fig. 10.24), 10.3.4 (LF magnetic fields, eqs. 10.14–10.15), eq. 10.2. Waveforms: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.
  "7ofd2e": "Üstten görünüş: boşalma veya surge akım yolu ve yanındaki kurban halka", // Plan view: the discharge or surge current path and the victim loop beside it
  "nkw189": "Test akım yolu (i)", // Test current path (i)
  "8bofyt": "Akım [A]", // Current [A]
  "4srmjr": "Halkada indüklenen gerilim [V]", // Voltage induced in the loop [V]
  "1ci1vu2": "V = M·di/dt", // V = M·di/dt
  "1196skh": "Spektral yoğunluk [dBµA/MHz]", // Spectral density [dBµA/MHz]
  "1tuh6zb": "ESD", // ESD
  "1m6b875": "Burst", // Burst
  "o7v34p": "Surge", // Surge
  "icaxsf": "Tepe akımı", // Peak current
  "1lxmyae": "#'de, # hedefe", // at #, into the # target
  "1mk2bsn": "Yükselme süresi, % #–#", // Rise time, #–# %
  "1epgqqz": "en dik di/dt #/s", // steepest di/dt #/s
  "2b6heb": "Halkada indüklenen gerilim", // Voltage induced in the loop
  "bt1zpm": "M = # nH; en dik noktada V = M·di/dt", // M = # nH; V = M·di/dt at the steepest point
  "1g6gt5f": "Halkadaki manyetik alan", // Magnetic field at the loop
  "4t5j6r": "#'de: H = #/m (Denk. #)", // at #: H = #/m (eq. #)
  "jaob92": "Referans yükteki enerji", // Energy in the reference load
  "150tb34": "# pF'ta depolanan: # mJ", // stored in the # pF: # mJ
  "yzx926": "#'de, #'a", // at #, into #
  "1yix6c2": "darbe başına; burst başına # darbe", // per pulse; # pulses per burst
  "bcx7d1": "Açık devre gerilimi", // Open-circuit voltage
  "zr6aio": "#/#; yarısı # üzerinde", // #/#; half of it across #
  "3mvo97": "#'de, kuplaj empedansı üzerinden kısa devre", // at #, short circuit through the coupling impedance
  "1e8hq5a": "uyumlu bir yüke (yarım gerilim, yarım akım)", // into a matched load (half voltage, half current)
  "rghpd4": "#/#; kısa devre akımı #, #/#", // #/#; short-circuit current #, #/#
  "vgsum4": "# mJ", // # mJ
  "kpwd0n": "İki telli hatta düzlem dalga", // Plane wave onto a two-wire line
  "1r2ngzh": "Alandan kabloya", // Field to cable
  "18vhftf": "Gelen bir alanın iki telli bir hattın veya bir çiftin sonundaki yükte oluşturduğu gerilim, dalganın üç yönü için, frekansa karşı: kablo açısından ışınım bağışıklık testi.", // The voltage an incident field drives into the load at the end of a two-wire line or a pair, for three directions of the wave, against frequency: the radiated immunity test seen from the cable.
  "1qeddy3": "Bir bağışıklık testi alanı devrenize çoğunlukla kabloları üzerinden ulaşır. Düşük frekansta hat bir halkadır ve manyetik alanı toplar; rezonanslarında gerilim alan şiddeti çarpı tel aralığına, hatta daha fazlasına ulaşabilir.", // An immunity test field reaches your circuit mainly along its cables. At low frequency the line is a loop and picks up the magnetic field; at its resonances the voltage can reach the field strength times the wire separation, or more.
  "tqw31x": "Hat uzunluğu", // Line length
  "166mv5z": "Hat", // Line
  "nf74t4": "İki tel arasındaki aralık", // Spacing of the two wires
  "rq6915": "Kaynak ucu empedansı Z1", // Source-end impedance Z1
  "1gmkrla": "Sonlandırmalar", // Terminations
  "1f4fps3": "Yük ucu empedansı Z2 (girişiniz)", // Load-end impedance Z2 (your input)
  "gu7234": "Gelen alan şiddeti", // Incident field strength
  "5j379z": "10 V/m testinde 1 m çift, iki uçta 50 Ω", // 1 m pair in a 10 V/m test, 50 Ω both ends
  "1mqvdm": "Yüksek empedanslı girişe 2 m sensör kablosu, 3 V/m", // 2 m sensor cable into a high-impedance input, 3 V/m
  "jo5w4i": "Şerit kablo çifti, 30 cm, 10 V/m", // Ribbon cable pair, 30 cm, 10 V/m
  "oo8rcf": "Araç kablo demeti 1,5 m, 100 V/m", // Vehicle harness 1.5 m, 100 V/m
  "1gc4uiv": "Smith'in üç durumu", // Smith's three cases
  "p9g19a": "s uzunluğunda ve b aralıklı, Z<sub>1</sub> ve Z<sub>2</sub> ile sonlandırılmış iki telli bir hattın karakteristik empedansı Z<sub>0</sub> = 276·log₁₀(2b/a)'dır. E alanlı bir düzlem dalga yük üzerinde V<sub>2</sub> = X·E gerilimi oluşturur; burada (Ek D.5.4):", // A two-wire line of length s and spacing b, terminated by Z<sub>1</sub> and Z<sub>2</sub>, has the characteristic impedance Z<sub>0</sub> = 276·log₁₀(2b/a). A plane wave of field E drives a voltage V<sub>2</sub> = X·E across the load, where (App. D.5.4):
  "14hnml1": "(a) elektrik alan tellerin düzlemindedir ve dalga yandan, hatta dik olarak gelir; (b) aynı alan, ama dalga hat boyunca Z<sub>1</sub>'den Z<sub>2</sub>'ye ilerler; (c) elektrik alan teller boyuncadır ve dalga yukarıdan, tellerin düzleminde gelir.", // (a) the electric field is in the plane of the wires, and the wave arrives from the side, broadside to the line; (b) the same field, but the wave travels along the line, from Z<sub>1</sub> towards Z<sub>2</sub>; (c) the electric field lies along the wires, and the wave arrives from above, in the plane of the wires.
  "itf259": "Eğrilerin gösterdiği", // What the curves show
  "12v7hqp": "(c) durumunda manyetik alan hattın oluşturduğu halkadan geçer. Düşük frekansta hat s·b alanlı bir halkadır ve V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): dekad başına 20 dB artar. (b) durumu uyumlu bir kaynak ucunda sıfırdır, çünkü dalga ve indüklediği gerilim birlikte ilerler. Hat λ/2'nin katları uzunluğunda olduğunda uyumsuz uçlar rezonans verir; aralarında kuplaj yaklaşık E·b düzeyinde kalır.", // In case (c) the magnetic field threads the loop formed by the line. At low frequency the line is then a loop of area s·b, and V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): it rises 20 dB per decade. Case (b) is zero with a matched source end, because the wave and the voltage it induces travel together. When the line is a multiple of λ/2 long, mismatched ends give resonances; between them the coupling levels off at about E·b.
  "1r5ui4o": "Çifti bükmek halkayı zıt işaretli birçok küçük halkaya dönüştürür: diferansiyel moda kuplaj bükümle düşer, ortak moda olan düşmez.", // Twisting the pair turns the loop into many small loops of opposite sign: the coupling to the differential mode falls by the twist, but not the common mode.
  "end3e6": "Bir çiftin tellerini bir arada tutun: kuplaj aralarındaki mesafeyle orantılıdır.", // Keep the wires of a pair together: the coupling is proportional to their spacing.
  "ihd1q8": "Uzun bir hattın sonundaki yüksek empedanslı bir giriş en büyük gerilimi hattın rezonanslarında görür. Onu konnektörde filtreleyin ve sonrasının bant genişliğini sınırlayın.", // A high-impedance input at the end of a long line sees the largest voltage at the line's resonances. Filter it at the connector, and bandwidth-limit what follows.
  "nb8kmq": "Ortak mod, yani kablonun toprak düzlemine karşı modu, genellikle bu diferansiyel moddan çok daha fazla kuplaj yapar; onu kablonun anten olarak alandan kabloya tahminiyle ele alın.", // The common mode, the cable against the ground plane, usually couples far more than this differential mode; treat it with the field-to-cable estimate of the cable as an antenna.
  "1k4usu1": "Bu, serbest uzaydaki yalıtılmış bir hattın, dirençsel sonlandırmalı diferansiyel modudur. Bir bağışıklık testinin en çok uyardığı, kablonun toprak düzlemine karşı ortak modu için aynı model b yerine düzlem üzerindeki yükseklikle kullanılır.", // This is the differential mode of an isolated line in free space, with resistive terminations. The common mode of the cable against a ground plane, which is what an immunity test mostly excites, needs the same model with the height above the plane in place of b.
  "qd1xbl": "Kitap: Ek D.5.4 (dağılmış kuplaj, A. A. Smith'e göre, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (alandan kabloya kuplaj).", // Book: App. D.5.4 (distributed coupling, after A. A. Smith, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (field to cable coupling).
  "1n24nqt": "İki telli hattın, sonlandırmalarının ve gelen dalganın üç yönünün yandan görünüşü", // Side view of the two-wire line, its terminations and the three directions of the incident wave
  "e2zxj": "ince oklar: E'nin yönü", // thin arrows: direction of E
  "1ocuaui": "Yükteki gerilim [dBµV]", // Voltage at the load [dBµV]
  "jc6xjb": "(a) E dikey, dalga yandan", // (a) E vertical, wave from the side
  "qb19u4": "(b) E dikey, dalga hat boyunca", // (b) E vertical, wave along the line
  "1vpl5ie": "(c) E teller boyunca, dalga yukarıdan", // (c) E along the wires, wave from above
  "kz6vlf": "Küçük halka, β·E·s·b", // Small loop, β·E·s·b
  "z8tdnr": "Yükteki en kötü durum gerilimi", // Worst-case voltage at the load
  "cwikhh": "# dBµV, durum (a), # frekansta, #/m alanda", // # dBµV, case (a), at # in #/m
  "15e9q3v": "Hat empedansı Z₀", // Line impedance Z₀
  "1go25wy": "#·log₁₀(#b/a); ilk rezonans λ/# , # frekansta", // #·log₁₀(#b/a); first resonance λ/# at #
  "174iwqq": "Düşük frekans halka tahmini", // Low-frequency loop estimate
  "qacw2u": "geçerli değil: hat λ'ya göre kısa değil", // not valid: the line is not short against λ
  "ug4km5": "Tellerin, halkaların ve rezonans yapan kabloların alanları", // Fields of wires, loops and resonant cables
  "m6e0o7": "Yakın ve uzak alan", // Near and far field
  "7gamnd": "Kısa bir telin ve küçük bir halkanın elektrik ve manyetik alanı, tam alan denklemleriyle mesafeye karşı; yakın ve uzak alan boyunca dalga empedansı ve bir dalga boyu veya daha uzun bir kablonun lobları.", // Electric and magnetic field of a short wire and a small loop against distance with the full field equations, the wave impedance through the near and far field, and the lobes of a cable that is a wavelength or more long.
  "1lvalnb": "Bir kaynağa yakın yerde alan, kaynağın türüne bağlıdır: bir tel yüksek empedanslı, çoğunlukla elektrik bir alan, bir halka düşük empedanslı, çoğunlukla manyetik bir alan üretir. λ/2π'nin ötesinde ikisi de 377 Ω'luk düzlem dalga olur.", // Close to a source, the field depends on what kind of source it is: a wire makes a high-impedance, mostly electric field, a loop a low-impedance, mostly magnetic one. Beyond λ/2π both become a plane wave of 377 Ω.
  "osj821": "Kısa tel (elektrik dipol)", // Short wire (electric dipole)
  "zhro4c": "Küçük halka (manyetik dipol)", // Small loop (magnetic dipole)
  "bfsqh9": "Akım (teldeki en büyük)", // Current (the largest on the wire)
  "n5wj6g": "Tel veya kablo uzunluğu", // Wire or cable length
  "10kw94": "Halka alanı", // Loop area
  "ho0sjb": "Gözlemci", // Observer
  "n1ubf3": "Tele veya halka eksenine göre açı", // Angle from the wire, or from the loop axis
  "1u63cak": "Kitap D.3.5: 30 MHz'de 10 mA taşıyan 10 cm² halka, 10 m", // Book D.3.5: loop of 10 cm² with 10 mA at 30 MHz, 10 m
  "1t9gg59": "30 MHz'de 10 mA taşıyan 10 cm yol, 3 m'den", // 10 cm track with 10 mA at 30 MHz, seen at 3 m
  "14p2yuv": "Yakın alan probu: 1 cm'de 1 cm² halka, 100 MHz", // Near-field probe: loop 1 cm² at 1 cm, 100 MHz
  "1kjx6h0": "150 MHz'de 1 mA taşıyan 1 m kablo (yarım dalga)", // 1 m cable with 1 mA at 150 MHz (half wave)
  "1wtkgfr": "300 MHz'de 2 m kablo: iki dalga boyu, dört lob", // 2 m cable at 300 MHz: two wavelengths, four lobes
  "1dhopfb": "Alan denklemleri", // The field equations
  "1ujdr47": "I akımı taşıyan dl uzunluğunda kısa bir tel (elektrik dipol) için, r mesafesinde ve tele θ açısındaki alan, β = 2π/λ ile:", // For a short wire of length dl carrying a current I (an electric dipole) the field at a distance r and an angle θ from the wire is, with β = 2π/λ:
  "193yfyg": "ve 1/r² ile 1/r³ olarak azalan radyal bir E<sub>r</sub>. A alanlı küçük bir halka (manyetik dipol) E ve H yer değiştirmiş aynı denklemlere sahiptir:", // and a radial E<sub>r</sub> that falls as 1/r² and 1/r³. A small loop of area A (a magnetic dipole) has the same equations with E and H exchanged:
  "1a63uum": "Uzakta yalnızca 1/r terimleri kalır: alan 1/r ile azalır ve E/H = Z<sub>0</sub> = 377 Ω. Yakında 1/r³ terimleri baskındır: telin E alanı ve halkanın H alanı 1/r³ ile, diğer alan 1/r² ile azalır. Terimler βr = 1'de, yani yakın ve uzak alan arasındaki r = λ/2π sınırında eşittir.", // Far away only the 1/r terms are left: the field falls as 1/r and E/H = Z<sub>0</sub> = 377 Ω. Close in, the 1/r³ terms win: the wire's E field and the loop's H field fall as 1/r³, the other field as 1/r². The terms are equal at βr = 1, which is the boundary r = λ/2π between near and far field.
  "1c8roos": "Dalga empedansı", // Wave impedance
  "rsmrap": "Enine alanların oranı, E<sub>θ</sub>/H<sub>φ</sub> veya E<sub>φ</sub>/H<sub>θ</sub>, dalga empedansıdır. Yakın alanda bir tel için yaklaşık 1/(2πf ε₀ r), bir halka için 2πf µ₀ r'dir (Ek D.3.2). İnce bir metal levhanın bir telin yakın alanını bir halkanınkinden çok daha iyi ekranlamasının nedeni budur: yansıma kaybı dalga empedansı ile metal arasındaki uyumsuzluğa bağlıdır.", // The ratio of the transverse fields, E<sub>θ</sub>/H<sub>φ</sub> or E<sub>φ</sub>/H<sub>θ</sub>, is the wave impedance. In the near field it is about 1/(2πf ε₀ r) for a wire and 2πf µ₀ r for a loop (App. D.3.2). This is why a thin sheet of metal shields a wire's near field far better than a loop's: the reflection loss depends on the mismatch between the wave impedance and the metal.
  "1e4dfrk": "Mesafe grafiğinde manyetik alan Z<sub>0</sub>·H olarak çizilmiştir, böylece iki eğri uzak alanda buluşur: H eğrisinin E eğrisinin üstünde olduğu yerde alan manyetiktir.", // In the plot of distance the magnetic field is drawn as Z<sub>0</sub>·H, so that both curves meet in the far field: where the H curve lies above the E curve, the field is magnetic.
  "1g9f0nt": "λ/2'den uzun bir kablo", // A cable longer than λ/2
  "1cnyhm2": "Kısa tel denklemleri tel boyunca aynı akımı varsayar. Dalga boyuyla karşılaştırılabilir bir kabloda akım duran bir dalgadır ve uzak alan şudur (Ek D.3.6):", // The short-wire equations assume the same current all along the wire. On a cable that is comparable to the wavelength the current is a standing wave, and the far field is (App. D.3.6):
  "vgrns6": "I<sub>m</sub> duran dalganın karın noktalarındaki akımdır; λ/2'den kısa bir kabloda ortasındaki en büyük akım I<sub>m</sub>·sin(βL/2)'dir ve burada girdiğiniz akım budur. Alan kablo yarım dalga boyu uzunluğundayken en büyüktür, 60·I/R. Daha uzun kablolar daha fazla ışıma yapmaz, ama alanları birkaç loba ayrılır ve en güçlü yön kabloya dik yönden uzaklaşır.", // I<sub>m</sub> is the current at the antinodes of the standing wave; on a cable shorter than λ/2 the largest current, at its centre, is I<sub>m</sub>·sin(βL/2), and that is the current you enter here. The field is greatest when the cable is half a wavelength long, 60·I/R. Longer cables do not radiate more, but their field splits into several lobes, so the strongest direction moves away from broadside.
  "1jx069z": "Bir halkanın (anahtarlama halkası, transformatör) yakın alanını küçük bir halka probuyla, bir telin veya soğutucunun alanını çubuk probla ölçün: her prob çoğunlukla kendi tür alanını toplar.", // Measure the near field of a loop (switching loop, transformer) with a small loop probe and of a wire or a heatsink with a stub probe: each probe picks up mainly its own kind of field.
  "q1ss94": "Yaklaşık λ/2π'nin altında, 3 m'de ölçülen bir alan 10 m'ye 1/r ile ölçeklenmez: yakın alan terimleri daha hızlı azalır.", // Below about λ/2π a field measured at 3 m does not scale to 10 m by 1/r: the near-field terms fall faster.
  "1lmhm8p": "Bir kablonun yarım dalga boyu uzunluğunda olduğu frekanslarda (1 m için 150 MHz) iyi bir antendir; ortak mod emisyonları genellikle burada tepe yapar.", // At the frequencies where a cable is half a wavelength long (150 MHz for 1 m), it is a good antenna; this is where common-mode emissions usually peak.
  "39kslu": "Bunlar serbest uzay alanlarıdır; bir toprak düzlemi, test sahasının yansımaları ve kablonun gerçek şekli onları değiştirir. Rezonans kablo denklemi, sinüs biçimli akım taşıyan düz, ince bir tel için bir uzak alan denklemidir.", // These are free-space fields; a ground plane, a test site's reflections and the cable's real shape change them. The resonant-cable equation is a far-field equation for a straight, thin wire with a sinusoidal current.
  "1w0o0e1": "Kitap: Ek D.3.2 (yakın ve uzak alan), D.3.5 (halka ve monopol), D.3.6 (rezonans kablo), D.3.8 (alan denklemleri), 10.1.4 (Şekil 10.9).", // Book: App. D.3.2 (near and far field), D.3.5 (loop and monopole), D.3.6 (resonant cable), D.3.8 (field equations), 10.1.4 (Fig. 10.9).
  "aswdvp": "Rezonans kablo olarak tel", // The wire as a resonant cable
  "1085g7t": "Mesafe [m]", // Distance [m]
  "s04qoy": "Alan [dBµV/m]", // Field [dBµV/m]
  "zxlum5": "Dalga boyu cinsinden mesafe, r/λ", // Distance in wavelengths, r/λ
  "n8o6gy": "Tel (E alanı)", // Wire (E field)
  "1rez68k": "Halka (H alanı)", // Loop (H field)
  "5ahj3m": "Telin düzleminde kablonun ışıma deseni", // Radiation pattern of the cable in the plane of the wire
  "1cq05i6": "En güçlü uzak alan [dBµV/m]", // Strongest far field [dBµV/m]
  "e2ygty": "Rezonans kablo (D.#)", // Resonant cable (D.#)
  "vhpowt": "Kısa tel, aynı akım", // Short wire, same current
  "maxrji": "Elektrik alan", // Electric field
  "71lit6": "#/m, #'de", // #/m at #
  "xu6137": "Manyetik alan", // Magnetic field
  "481icz": "#/m, B = # pT", // #/m, B = # pT
  "a46faq": "düzlem dalgaya yakın", // close to a plane wave
  "1cqllo0": "uzak alandasınız (r = # × λ/#π)", // you are in the far field (r = # × λ/#π)
  "10a82cr": "Uzak alan formülü (D.#)", // Far-field formula (D.#)
  "15hk67w": "# dB içinde uyuşuyor", // agrees within # dB
  "dafis3": "Rezonans kablo olarak", // As a resonant cable
  "kg4dxl": "L = # λ; en güçlü θ = #°'de", // L = # λ; strongest at θ = #°
  "1mjpex1": "#/m, B = # fT", // #/m, B = # fT
  "9qh019": "#/m, B = # nT", // #/m, B = # nT
  "otvj8v": "düşük empedans: çoğunlukla manyetik", // low impedance: mostly magnetic
  "13e82ft": "yakın alandasınız (r = # × λ/#π)", // you are in the near field (r = # × λ/#π)
  "63vn4h": "bu kadar yakında #/r formülü yanlıştır", // the #/r formula is wrong this close
  "2f2b9h": "EN 61000-3-2'ye karşı şebeke harmonikleri", // Mains harmonics against EN 61000-3-2
  "1bzh1dr": "Harmonikler", // Harmonics
  "djdb4z": "Kondansatör girişli bir doğrultucunun veya faz açısı kontrollü bir yükün harmonik akımları, iletim veya tetikleme açısından ve güçten, EN 61000-3-2'nin Sınıf A, B, C veya D sınırlarına karşı.", // The harmonic currents of a capacitor-input rectifier or a phase-angle controlled load, from its conduction or firing angle and power, against the limits of EN 61000-3-2 for Class A, B, C or D.
  "1bwq6c5": "Depolama kondansatörlü bir doğrultucu yalnızca şebeke geriliminin tepesine yakın, tek harmoniklerle dolu kısa darbeler halinde akım çeker. 75 W'ın üzerinde harmonik standardı bunları sınırlar ve bir PC veya TV için sınırlar güçle ölçeklenir.", // A rectifier with a reservoir capacitor draws current only near the peak of the mains voltage, in short pulses rich in odd harmonics. Above 75 W the harmonics standard limits them, and for a PC or a TV the limits scale with the power.
  "mgtyu7": "Sınıf", // Class
  "1xtq0ev": "Cihaz", // Equipment
  "1ych77w": "Sınıf A: ev aletleri, aletler, dimmerler, ses cihazları ve B, C veya D'de olmayan her şey", // Class A: appliances, tools, dimmers, audio and everything not in B, C or D
  "198k35y": "Sınıf B: taşınabilir aletler, profesyonel olmayan ark kaynak makineleri", // Class B: portable tools, non-professional arc welders
  "1g6exy4": "Sınıf C: aydınlatma cihazları", // Class C: lighting equipment
  "cy4ui2": "Sınıf D: PC'ler ve monitörler, TV alıcıları, değişken hızlı sürücülü buzdolapları (600 W'a kadar)", // Class D: PCs and monitors, TV receivers, fridges with variable-speed drives (up to 600 W)
  "199jurc": "Giriş devresi", // Input circuit
  "jtca1t": "Depolama kondansatörlü doğrultucu", // Rectifier with reservoir capacitor
  "y8kdk9": "Dirençsel yükün faz açısı kontrolü", // Phase-angle control of a resistive load
  "1uk5vr6": "Giriş gücü", // Input power
  "1elkskb": "Şebeke gerilimi", // Mains voltage
  "11f71jp": "Doğrultucu: her akım darbesinin iletim açısı", // Rectifier: conduction angle of each current pulse
  "9rba91": "Faz açısı kontrolü: tetikleme açısı", // Phase-angle control: firing angle
  "18rry9c": "PC güç kaynağı, 200 W, PFC'siz (Sınıf D)", // PC power supply, 200 W, no PFC (Class D)
  "1yn9a5b": "Pasif PFC bobinli aynı kaynak (daha geniş darbeler)", // Same supply with a passive PFC choke (wider pulses)
  "1bdzh98": "Aktif PFC, sinüse yakın (Sınıf D)", // Active PFC, close to a sine (Class D)
  "1r8u522": "Bağımsız lamba dimmeri, 90°'de 1 kW (Sınıf A)", // Independent lamp dimmer, 1 kW at 90° (Class A)
  "cv3l8w": "LED sürücü, 60 W, aktif PFC'li (Sınıf C)", // LED driver, 60 W, with active PFC (Class C)
  "1urikx1": "Elektrikli alet, 800 W, triyak hız kontrolü (Sınıf B)", // Power tool, 800 W, triac speed control (Class B)
  "lmckap": "Ev aleti, 600 W doğrultucu (Sınıf A)", // Household appliance, 600 W rectifier (Class A)
  "tooouj": "Harmonikler nereden gelir", // Where the harmonics come from
  "wjosx8": "Depolama kondansatörlü bir doğrultucu yalnızca şebeke gerilimi kondansatör geriliminin üzerindeyken iletir; iletim açısı her tepe çevresinde tipik olarak 40–70°'dir (§10.4). Akım burada bu genişlikte, tepeden biraz önce yarım kosinüs darbesi olarak modellenir; 180°'de, aktif bir güç faktörü düzelticinin çektiği gibi sinüs olur. Bir faz açısı kontrolcüsü (triyak dimmer, motor hız kontrolü) dirençsel bir yükü her yarım periyotta tetikleme açısında açar. Her iki akım giriş gücüne ölçeklenir ve Fourier serisiyle harmoniklere ayrılır.", // A rectifier with a reservoir capacitor conducts only while the mains voltage is above the capacitor's voltage, for a conduction angle of typically 40–70° around each peak (§10.4). The current is modelled here as a half-cosine pulse of that width, slightly ahead of the peak; at 180° it becomes a sine, which is what an active power factor corrector draws. A phase-angle controller (triac dimmer, motor speed control) switches a resistive load on at the firing angle in each half cycle. Both currents are scaled to the input power and split into harmonics by a Fourier series.
  "64b0nw": "Sınırlar", // The limits
  "ratkfi": "EN 61000-3-2, kamu alçak gerilim şebekelerinde faz başına 16 A'e kadar olan cihazlara uygulanır. Sınıf A sınırları mutlak akımlardır, örneğin 3. harmonikte 2,30 A, 5.'de 1,14 A ve 15'ten 39'a tek harmonikler için 0,15·15/n A. Sınıf B, Sınıf A'nın 1,5 katıdır. Sınıf C (25 W üzeri aydınlatma) temel bileşenin yüzdesidir: 3.'de 30·λ % (λ devrenin güç faktörü), 5.'de 10 %, 7 %, 5 % ve 3 %. 75–600 W için Sınıf D watt başınadır: 3.'de 3,4 mA/W, 5.'de 1,9, 1,0, 0,5, 0,35 ve 3,85/n mA/W, asla Sınıf A akımından fazla değil.", // EN 61000-3-2 applies to equipment up to 16 A per phase on public low-voltage networks. Class A limits are absolute currents, for example 2.30 A at the 3rd and 1.14 A at the 5th harmonic, and 0.15·15/n A for the odd harmonics from 15 to 39. Class B is Class A times 1.5. Class C (lighting above 25 W) is a percentage of the fundamental: 30·λ % at the 3rd (λ the circuit power factor), 10 % at the 5th, 7 %, 5 % and 3 %. Class D, for 75–600 W, is per watt: 3.4 mA/W at the 3rd, 1.9 at the 5th, 1.0, 0.5, 0.35 and 3.85/n mA/W, never more than the Class A current.
  "833al2": "Aydınlatma dışındaki 75 W altı cihazların sınırı yoktur; 25 W altı Sınıf C'nin bu sayfanın denetlemediği kendi basit sınırları vardır.", // Equipment other than lighting below 75 W has no limits; Class C below 25 W has its own simpler limits that this page does not check.
  "3yufw9": "Daha geniş bir iletim açısı her harmoniği düşürür. Depolama kondansatöründen önce seri bir bobin (pasif PFC) darbeyi genişletir; aktif bir PFC katı neredeyse sinüs biçimli bir akım çeker ve Sınıf D'yi büyük bir payla geçer.", // A wider conduction angle lowers every harmonic. A series choke before the reservoir (passive PFC) widens the pulse; an active PFC stage draws an almost sinusoidal current and passes Class D with a large margin.
  "ipgh3b": "Sınıf D'nin watt başına sınırları basit bir doğrultucunun 3. harmoniğinin yaklaşık üçte biridir: 75 W üzerinde PFC'siz PC tipi bir kaynak kalır.", // Class D's per-watt limits are about a third of a plain rectifier's 3rd harmonic: above 75 W a PC-type supply without PFC fails.
  "1mzhz5r": "Faz açısı kontrolü 90° tetikleme açısında en kötüdür; tam veya sıfır iletimin harmoniği yoktur. Paket ateşleme kontrolü (tam periyotlar açık ve kapalı) harmoniklerden kaçınır ama kırpışmaya yol açar.", // Phase-angle control is worst at a firing angle of 90°; full or zero conduction has no harmonics. Burst-fire control (whole cycles on and off) avoids harmonics but causes flicker.
  "i1tyda": "Tek fazlı yüklerin 3. harmonikleri üç fazlı bir şebekenin nötründe toplanır.", // The 3rd harmonics of single-phase loads add in the neutral of a three-phase supply.
  "nbxqmw": "Akım biçimleri modeldir. Gerçek doğrultucu darbeleri şebekenin kaynak empedansına (standardın test kaynağının bunun için sınırları vardır), kondansatöre ve yüke bağlıdır. Değerleri standardın güncel baskısında kontrol edin; testin ayrıca burada modellenmeyen dalgalanan harmonikler ve ortalama alma kuralları da vardır.", // The current shapes are models. Real rectifier pulses depend on the source impedance of the mains (the standard's test supply has limits on it), on the capacitor and on the load. Check the values in the current edition of the standard; the test also has rules for fluctuating harmonics and for averaging that are not modelled here.
  "aal13s": "Kitap: 8.1 (şebeke harmonikleri ve kırpışma), 10.4 (güç kaynağı harmonikleri). Sınırlar: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), Tablo 1–4.", // Book: 8.1 (mains harmonics and flicker), 10.4 (power supply harmonics). Limits: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), Tables 1–4.
  "8ywwu": "Zaman [s] (#'de bir periyot)", // Time [s] (one cycle at #)
  "ktvr9g": "Şebeke gerilimi (ölçekli)", // Mains voltage (scaled)
  "1qsgtlq": "Giriş akımı", // Input current
  "1hdsenk": "Sınıf D sınırı", // Class D limit
  "1gmn4cv": "Harmonik numarası", // Harmonic number
  "1f2pqyw": "Harmonik akımı [A]", // Harmonic current [A]
  "qzjzey": "Sınırın içinde", // Within the limit
  "irmdy7": "Sınırın üstünde", // Over the limit
  "c75exd": "Sınırına göre en kötü harmonik", // Worst harmonic against its limit
  "12gxl0": "harmonik #: # karşısında #", // harmonic #: # against #
  "1pspiqt": "Temel bileşen akımı", // Fundamental current
  "dnqd82": "rms #, tepe #", // rms #, peak #
  "1ob15h3": "#. ve #. harmonik", // #rd and #th harmonic
  "e3q0qv": "temel bileşenin # %'si ve # %'si", // # % and # % of the fundamental
  "1drlldb": "Toplam harmonik bozulma", // Total harmonic distortion
  "utn1o1": "akımın, # ile # arası harmonikler", // of the current, harmonics # to #
  "qjnc0l": "Güç faktörü", // Power factor
  "lhprk5": "# VA görünür güç, # için", // # VA apparent for #
  "1v5xuq7": "Sınıf A sınırı", // Class A limit
  "1sh6os8": "# kVA görünür güç, # için", // # kVA apparent for #
  "1wki0ml": "Sınıf C sınırı", // Class C limit
  "gz1gle": "Sınıf B sınırı", // Class B limit
  "1755jeb": "Şebeke filtresi: diferansiyel ve ortak mod", // Mains filter: differential and common mode
  "1e71wjh": "Şebeke filtresi", // Mains filter
  "bc0av6": "Bir şebeke filtresinin CISPR 16 LISN'i ile cihazın gerçek empedansları arasında diferansiyel ve ortak moddaki araya girme kaybı, ve geriye kalan iletilen emisyonların sınırlara karşı durumu.", // Insertion loss of a mains filter in differential and common mode between the CISPR 16 LISN and the real impedances of the equipment, and the conducted emissions it leaves against the limits.
  "haponx": "İki tarafta 50 Ω arasında belirtilen bir filtre üründe farklı davranır: LISN 50 µH ile 50 Ω'dur, cihaz diferansiyel modda birkaç ohm, ortak modda birkaç yüz pikofarad.", // A filter specified between 50 Ω on both sides behaves differently in the product: the LISN is 50 Ω with 50 µH, the equipment a few ohms in differential mode and a few hundred picofarads in common mode.
  "fokewx": "C<sub>X1</sub>, şebeke tarafı", // C<sub>X1</sub>, mains side
  "1vvvdef": "Filtre", // Filter
  "w9b9wu": "C<sub>X2</sub>, cihaz tarafı", // C<sub>X2</sub>, equipment side
  "1ilizni": "C<sub>Y</sub>, her hattan toprağa", // C<sub>Y</sub>, each line to earth
  "1uxklt0": "Ortak mod bobini, endüktans", // Common-mode choke, inductance
  "1buxiln": "Her hattaki diferansiyel endüktans (bobin kaçak endüktansı)", // Differential inductance in each line (choke leakage)
  "m5o3mn": "Bobin sargı kapasitansı", // Choke winding capacitance
  "4cqq3e": "Her kondansatörün seri endüktansı", // Series inductance of each capacitor
  "16iyqs6": "Cihazın diferansiyel mod empedansı", // Differential-mode impedance of the equipment
  "xvduvo": "Toprağa kaçak kapasitans (ortak mod kaynağı)", // Stray capacitance to earth (common-mode source)
  "1rxllnr": "150 kHz'de filtresiz diferansiyel mod", // Unfiltered differential mode at 150 kHz
  "1ipb4d5": "Filtresiz emisyonlar (LISN'de)", // Emissions without the filter (at the LISN)
  "wz4i4a": "eğimi", // its slope
  "15e3b6f": "150 kHz'de filtresiz ortak mod", // Unfiltered common mode at 150 kHz
  "1ltomw3": "Tasarım payı", // Design margin
  "184uw8w": "Tipik tek katlı filtre, 100 W dönüştürücü", // Typical one-stage filter, 100 W converter
  "1rw5uqg": "Tıbbi: Y kondansatörleri 470 pF ile sınırlı", // Medical: Y capacitors limited to 470 pF
  "18c97t1": "Küçük X kondansatörleri ve yalnızca kaçak endüktans", // Small X capacitors and only the leakage inductance
  "1oxjjbw": "Sınıf A endüstriyel sürücü, 1 kW", // Class A industrial drive, 1 kW
  "1msqx5i": "Birinde iki devre", // Two circuits in one
  "1x8qtmt": "Filtre iki tür gürültüye etki eder (Şekil 13.25). Diferansiyel mod gürültüsü L'den gider ve N'den döner; C<sub>X1</sub>, C<sub>X2</sub> ve ana endüktansı onun için birbirini götüren bobinin kaçak endüktansını görür. Ortak mod gürültüsü L ve N'den birlikte gider ve topraktan döner; bobinin tam endüktansını ve paralel iki Y kondansatörünü görür.", // The filter works on two kinds of noise (Fig. 13.25). Differential-mode noise flows out on L and back on N; it sees C<sub>X1</sub>, C<sub>X2</sub> and the leakage inductance of the choke, whose main inductance cancels for it. Common-mode noise flows out on L and N together and back through earth; it sees the full inductance of the choke and the two Y capacitors in parallel.
  "1464emz": "Sonlandırmalar bir uygunluk testininkilerdir (Şekil 13.27): şebeke tarafında CISPR 16 LISN'inin iki 50 Ω // 50 µH kolu, diferansiyel mod için seri (100 Ω // 100 µH) ve ortak mod için paralel (25 Ω // 25 µH). Cihaz tarafında birkaç ohm'luk bir diferansiyel mod kaynağı (depolama kondansatörü ve doğrultucu) ve toprağa kaçak kapasitansın arkasında, tipik olarak 100–1000 pF, bir ortak mod kaynağı.", // The terminations are those of a compliance test (Fig. 13.27): on the mains side, the two 50 Ω // 50 µH arms of the CISPR 16 LISN, in series for differential mode (100 Ω // 100 µH) and in parallel for common mode (25 Ω // 25 µH). On the equipment side, a differential-mode source of a few ohms (the reservoir capacitor and the rectifier) and a common-mode source behind the stray capacitance to earth, typically 100–1000 pF.
  "1mp3hoz": "Her devre bir seri ve paralel empedanslar zinciri olarak çözülür. Bobinin sargı kapasitansı paralel, her kondansatörün bir seri endüktansı vardır; böylece kayıp yüksek frekansta gerçek bir filtredeki gibi düzleşir ve düşer.", // Each circuit is solved as a chain of series and shunt impedances. The choke has its winding capacitance across it, and each capacitor a series inductance, so the loss levels off and falls at high frequency as it does in a real filter.
  "sb6ehw": "Filtreden sonraki emisyonlar", // Emissions after the filter
  "tbvc9l": "LISN'deki filtresiz diferansiyel ve ortak mod seviyelerini, bir mod ayırıcıyla yapılan ölçümden veya bir tahminden, 150 kHz'deki seviye ve bir eğim olarak girersiniz. Filtrenin kaybı her birinden çıkarılır ve ikisi genlik olarak toplanır; bu, bir LISN kolunun gördüğü gerilim için en kötü durumdur.", // You enter the unfiltered differential- and common-mode levels at the LISN, from a measurement with a mode separator or an estimate, as a level at 150 kHz and a slope. The filter's loss is subtracted from each, and the two are added in amplitude, which is the worst case for the voltage one LISN arm sees.
  "1fvbri9": "C<sub>Y</sub> toprak kaçak akımıyla sınırlıdır (şebeke portu sayfasına bakın); birkaç nanofarad yalnızca 15–20 dB verir. Ortak mod kaybını bobinden, C<sub>Y</sub> küçük olmak zorundaysa seri iki bobinden alın.", // C<sub>Y</sub> is limited by the earth leakage current (see the mains-port page); a few nanofarads give only 15–20 dB. Get the common-mode loss from the choke, or from two chokes in series if C<sub>Y</sub> must be small.
  "18j0zcj": "0,1 µF'lık bir C<sub>X</sub> 150 kHz'de yaklaşık 10 Ω'dur, daha büyük bir kaynağın kaynak empedansından düşük değildir: bandın altındaki diferansiyel kayıp mikrofaradlar veya daha fazla kaçak endüktans gerektirir.", // A 0.1 µF C<sub>X</sub> is about 10 Ω at 150 kHz, no lower than the source impedance of a larger supply: the differential loss at the bottom of the band needs microfarads or more leakage inductance.
  "ucivp4": "Sargı kapasitansı bobinin öz rezonansını belirler; bunun üzerinde bobin bir kondansatördür. Bölmeli sargılar veya küçük ikinci bir bobin 10 MHz üzerinde yardımcı olur.", // The winding capacitance sets the choke's self-resonance; above it the choke is a capacitor. Sectioned windings or a small second choke help above 10 MHz.
  "1mv5xuu": "1 MHz üzerindeki filtre başarımı çoğunlukla yerleşimdir: filtreyi kablonun girdiği yere monte edin, kutusunu şasiye bağlayın ve giriş ile çıkış kablolarını ayrı tutun.", // Filter performance above 1 MHz is mostly layout: mount the filter where the cable enters, bond its case to the chassis, and keep the input and output wiring apart.
  "8n98gu": "F frekansında gereken A zayıflatmasından köşe frekansını tasarlamak için ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (Ek D.6.1); filtre sayfası bunu bir LC için yapar.", // To design the corner frequency from a required attenuation A at frequency F, ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (App. D.6.1); the filter page does this for an LC.
  "12n2rl7": "Model doğrusaldır: gerçek bir bobinin çekirdeği dengesiz bir sargıdan geçen DC veya şebeke akımıyla ve sıcaklıkla endüktans kaybeder. LISN kolları ideal 50 Ω // 50 µH kabul edilir; cihaz empedansları sabit değerlerdir ve gerçekte yük ve frekansla değişir.", // The model is linear: the core of a real choke loses inductance with DC or mains current through an unbalanced winding, and with temperature. The LISN arms are taken as ideal 50 Ω // 50 µH; the equipment impedances are fixed values, and in reality vary with load and frequency.
  "1qnlwry": "Şebeke filtresi: hat boyunca X kondansatörleri, bir ortak mod bobini ve toprağa Y kondansatörleri", // Mains filter: X capacitors across the line, a common-mode choke, and Y capacitors to earth
  "vo1282": "LISN tarafı", // LISN side
  "xf0uxa": "Cihaz tarafı", // Equipment side
  "fb4y7h": "Gereken, diferansiyel", // Needed, differential
  "1t9yext": "Gereken, ortak", // Needed, common
  "6440zk": "LISN'deki seviye [dBµV]", // Level at the LISN [dBµV]
  "1dbu010": "Filtreli", // With the filter
  "116sgw3": "Filtresiz", // Without
  "yepgxx": "Yarı tepe sınırı", // Quasi-peak limit
  "17vfris": "Ortalama sınırına en kötü pay", // Worst margin to the average limit
  "gu7kb4": "#'de; tasarım payı # dB", // at #; the design margin is # dB
  "wx25g6": "#'de kayıp", // Loss at #
  "79w51x": "diferansiyel / ortak mod", // differential / common mode
  "1t6bj6q": "Bobin öz rezonansı", // Choke self-resonance
  "rw5w97": "bunun üzerinde bobin bir kondansatördür", // above it the choke is a capacitor
  "126pvot": "C<sub>Y</sub>'nin toprak kaçağı", // Earth leakage of C<sub>Y</sub>
  "171919x": "#, #, +# % tolerans (denk. #)", // #, #, +# % tolerance (eq. #)
  "yaxz7p": "#'de; tasarım payını karşılıyor", // at #; meets the design margin
  "1pe788t": "Üretim örneklemesi: 80/80 kuralı", // Production sampling: the 80/80 rule
  "y83qro": "80/80 kuralı", // 80/80 rule
  "1vdwfg8": "3 ile 12 birimlik bir örneğin, üretimin % 80'inin emisyon sınırını karşıladığını % 80 güvenle gösterip göstermediği: ortalama ve standart sapmalarından L ≥ X + k·S, ve bir örnekte izin verilen başarısızlıklar.", // Whether a sample of 3 to 12 units shows, with 80 % confidence, that 80 % of production meets the emission limit: L ≥ X + k·S from their mean and standard deviation, and the failures allowed in a sample.
  "1srjlye": "Bir birimin testi geçmesi sonraki bin birim hakkında pek bir şey söylemez. CISPR örnekleme planı, birimler arasındaki yayılımla büyüyen ve ölçtüğünüz sayıyla küçülen bir pay ister.", // One unit passing the test says little about the next thousand. The CISPR sampling scheme asks for a margin that grows with the spread between units and shrinks with the number you measured.
  "1sgbyg8": "Ölçülen birim sayısı", // Units measured
  "1ua1sp5": "Ölçülen örnek", // Measured sample
  "10whte2": "En kötü frekanstaki emisyon seviyelerinin ortalaması", // Mean of their emission levels at the worst frequency
  "bka8tz": "Birimler arası standart sapma", // Standard deviation between the units
  "ngakog": "O frekanstaki sınır", // Limit at that frequency
  "ws0wua": "Test edilen birimler (geçti veya kaldı)", // Units tested (pass or fail)
  "1eha2rz": "Başarısızlıkları sayma", // Counting failures
  "1pfmuj6": "Başarısız birimler", // Units that failed
  "1ck3ubf": "5 birim, ortalama sınırın 4 dB altında, yayılım 2 dB", // 5 units, mean 4 dB under the limit, spread 2 dB
  "15tfxha": "Aynı ortalama, yayılım 4 dB: kalır", // Same mean, spread 4 dB: fails
  "1496k9y": "Yalnızca 3 birim (k = 2,04)", // 3 units only (k = 2.04)
  "1xymh79": "12 birim (k = 1,20)", // 12 units (k = 1.20)
  "h6iki8": "Ölçülen seviyeler", // Measured levels
  "12sg2lz": "CISPR emisyon standartları seri üretimin en az % 80'inin sınırı % 80 güvenle karşılamasını hedefler. Kritik frekansta n özdeş birimin emisyon seviyeleriyle, 3 ≤ n ≤ 12, ürün şu durumda uygundur (denk. 2.1)", // The CISPR emission standards aim for at least 80 % of series production to meet the limit, with 80 % confidence. With the emission levels of n identical units, 3 ≤ n ≤ 12, at the critical frequency, the product complies if (eq. 2.1)
  "1elcgnh": "k merkezi olmayan t dağılımından gelir ve üç birim için 2,04'ten on iki birim için 1,20'ye düşer:", // k comes from the non-central t-distribution and falls from 2.04 for three units to 1.20 for twelve:
  "1vmzzm3": "Az değişen birimler az pay ister; çok değişen birimler çok pay ister. Uygulamada 80/80 kuralını karşılamak, ürünlerin yaklaşık % 95'inin sınır içinde olmasını hedeflemek demektir.", // Units that vary little need little margin; units that vary a lot need a lot. In practice, meeting the 80/80 rule means aiming for about 95 % of products within the limit.
  "lprlmi": "Emisyon ve bağışıklık için aynı olan ikinci plan başarısız birimleri sayar: n'lik bir örnekte en fazla c birim başarısız olabilir (Tablo 2.1, binom dağılımı):", // The second scheme, for emissions and immunity alike, counts units that fail: in a sample of n, no more than c may fail (Table 2.1, binomial distribution):
  "qh4wi9": "Birimler arasındaki yayılım üretimde değişen şeylerden gelir: kablo yerleşimi, ekranların ve contaların teması, bileşen toleransları, bir şerit kablonun duruşu. Bunları tasarımda sabitleyin, gereken pay düşer.", // The spread between units is set by things that vary in production: cable routing, the contact of screens and gaskets, component tolerances, the lay of a ribbon cable. Fix them in the design, and the margin you need falls.
  "1w3x0a4": "Daha fazla birim ölçmek k'yı düşürür, ama asıl kazanç yayılımın daha iyi tahminidir.", // Measuring more units lowers k, but the real gain is a better estimate of the spread.
  "14vcotj": "Örnekleme planı yalnızca seviye olarak ölçülen emisyonlar için çalışır; bağışıklık başarısızlıklar sayılarak değerlendirilir.", // The sampling scheme only works for emissions measured as levels; immunity is judged by counting failures.
  "12psgkq": "Sayfa ayrıca, seviyeler ölçülen ortalama ve yayılımla normal dağılıyorsa üretimin sınır üzerindeki payını gösterir: bir tahmin, garanti değil.", // The page also shows the share of production above the limit if the levels are normally distributed with the measured mean and spread: an estimate, not a guarantee.
  "41ibrz": "Kitap: 2.2.4.1 (üretim kontrolü, CISPR örnekleme planları, denk. 2.1, Tablo 2.1). Standart: CISPR 16-4-3 (seri üretilen ürünlerin uygunluğu için istatistiksel değerlendirmeler).", // Book: 2.2.4.1 (production control, CISPR sampling schemes, eq. 2.1, Table 2.1). Standard: CISPR 16-4-3 (statistical considerations for compliance of mass-produced products).
  "1cycgiq": "Emisyon seviyesi [dBµV(/m)]", // Emission level [dBµV(/m)]
  "1ebesrb": "dB başına üretim payı", // Share of production per dB
  "176990d": "seviye", // level
  "1chg6kw": "Üretimin tahmini yayılımı", // Estimated spread of production
  "1rty8kq": "Sınırın üstünde", // Above the limit
  "1tuwo9g": "X + kS", // X + kS
  "183lcrz": "S = # dB ile k·S", // k·S with S = # dB
  "15b3egl": "payınız # dB", // your margin # dB
  "764yxq": "Ölçülen birim, n", // Units measured, n
  "2tgckh": "Sınırın altında gereken pay [dB]", // Margin needed below the limit [dB]
  "11i5g05": "#/# kuralını karşılıyor: sınırın # dB altında", // meets the #/# rule: # dB below the limit
  "gc2id7": "k çarpanı", // Factor k
  "9g5l12": "# birim için", // for # units
  "1p6h79c": "Gereken pay", // Margin needed
  "1ljl1g3": "ortalamanız sınırın # dB altında", // your mean is # dB below the limit
  "cpqet6": "Geçen en yüksek ortalama", // Highest mean that passes
  "1cgxvpd": "bu yayılım ve # birimle", // with this spread and # units
  "ykglol": "Üretimin sınır üzerindeki payı", // Share of production above the limit
  "1eswivb": "seviyeler normal dağılıyorsa", // if the levels are normally distributed
  "4r9t0m": "# başarısız; Tablo # en fazla # / # kabul eder", // # failed; Table # allows # in #
  "r99n4s": "geçti", // passes
  "djmr5o": "sınırı # dB aşıyor", // exceeds the limit by # dB
  "1xpjr3w": "Alıcı bant genişliği, dedektör ve tarama süresi", // Receiver bandwidth, detector and scan time
  "d8alld": "Tarama süresi", // Scan time
  "1bxtibi": "Gürültü tabanının ve dar bant ile geniş bant sinyallerin okumasının ölçüm bant genişliğiyle nasıl değiştiği ve adımlı bir taramanın her dedektörle ne kadar sürdüğü, CISPR 16 bant genişlikleri ve dedektör zaman sabitlerinden.", // How the noise floor and the reading of narrowband and broadband signals change with the measuring bandwidth, and how long a stepped scan takes with each detector, from the CISPR 16 bandwidths and detector time constants.
  "1lrrevd": "Dar bant bir sinyal her bant genişliğinde aynı okunur; gürültü ve darbeler daha geniş bir bantta daha yüksek okunur. Ve yarım bant genişliği adımlarla ilerleyen ve dedektör için yeterince bekleyen bir yarı tepe taraması yalnızca iletilen bantta bir saate yakın sürer.", // A narrowband signal reads the same in any bandwidth; noise and impulses read higher in a wider one. And a quasi-peak scan, stepping at half the bandwidth and dwelling long enough for the detector, takes close to an hour over the conducted band alone.
  "4uxrcp": "Başlangıç frekansı", // Start frequency
  "u9kkco": "Tarama", // Scan
  "1bs6yfb": "Bitiş frekansı", // Stop frequency
  "1f63eg8": "Ölçüm bant genişliği (6 dB)", // Measuring bandwidth (6 dB)
  "14xj8og": "200 Hz (A bandı)", // 200 Hz (band A)
  "b6k511": "9 kHz (B bandı)", // 9 kHz (band B)
  "1ffjcxe": "120 kHz (C ve D bantları)", // 120 kHz (bands C and D)
  "d8xany": "Bant genişliğinin kesri olarak adım boyu", // Step size, as a fraction of the bandwidth
  "8bmotu": "Tepe", // Peak
  "38tski": "Yarı tepe", // Quasi-peak
  "jzhdjc": "Ortalama", // Average
  "l2ty4s": "Her frekansta bekleme süresi", // Dwell time at each frequency
  "1dj0fi0": "Konum sayısı (yükseklikler × açılar × polarizasyonlar)", // Number of positions (heights × angles × polarisations)
  "jziar6": "Alıcı gürültü faktörü", // Receiver noise figure
  "177ed2m": "Sinyaller", // Signals
  "n8pmp": "Dar bant sinyal seviyesi", // Narrowband signal level
  "g0om8z": "Geniş bant sinyal, seçilen bant genişliğindeki okuma", // Broadband signal, reading in the chosen bandwidth
  "f9y3pl": "Kitap: yarı tepe 150 kHz – 30 MHz, 3 zaman sabiti (53 dk)", // Book: quasi-peak 150 kHz – 30 MHz, 3 time constants (53 min)
  "1dwwkzb": "Tepe ön taraması 30 MHz – 1 GHz, 4 yükseklik × 8 açı × 2 polarizasyon", // Peak prescan 30 MHz – 1 GHz, 4 heights × 8 angles × 2 polarisations
  "1obs28d": "Yarı tepe 30 MHz – 1 GHz, bilinmeyen sinyallerde 1 s", // Quasi-peak 30 MHz – 1 GHz, 1 s on unknown signals
  "1g15zdv": "Ortalama 150 kHz – 30 MHz, 1 ms bekleme", // Average 150 kHz – 30 MHz, 1 ms dwell
  "12tygm4": "Tepe 1 – 6 GHz, 1 MHz bant genişliği", // Peak 1 – 6 GHz, 1 MHz bandwidth
  "pqecft": "Bant genişliği ve gürültü", // Bandwidth and noise
  "oeiz2q": "Bir alıcıdaki gürültü gücü bant genişliğiyle artar (denk. 6.1); 50 Ω'luk bir girişteki tabanı şudur", // The noise power in a receiver grows with its bandwidth (eq. 6.1); its floor in a 50 Ω input is
  "1b2wvc2": "yani 10 kHz'den 120 kHz'e geçmek onu 10,8 dB, 9 kHz'den geçmek 11,2 dB yükseltir. Dar bant bir sinyal (bir saat harmoniği) bant genişliğinin içine sığar ve her bant genişliğinde aynı okunur. Geniş bant bir sinyal bant genişliğinden daha geniş yayılır: rastgele gürültü bant genişliğinin her dekadında 10 dB, tekrarlama hızı bant genişliğinin altındaki darbeler 20 dB daha yüksek okunur, çünkü alıcının filtresi her darbeyi yüksekliği bant genişliğiyle büyüyen bir darbeye dönüştürür.", // so going from 10 kHz to 120 kHz raises it by 10.8 dB, and from 9 kHz by 11.2 dB. A narrowband signal (a clock harmonic) fits inside the bandwidth and reads the same in any bandwidth. A broadband signal spreads wider than the bandwidth: random noise reads 10 dB higher per decade of bandwidth, and impulses with a repetition rate below the bandwidth 20 dB higher, because the receiver's filter turns each impulse into a pulse whose height grows with the bandwidth.
  "160umau": "Bant", // Band
  "198uyr6": "Aralık", // Range
  "5lc0i": "Bant genişliği", // Bandwidth
  "n11lt4": "QP dolma", // QP charge
  "1n43ny4": "QP boşalma", // QP discharge
  "1m4qnl2": "Aşırı yük çarpanı", // Overload factor
  "13e9kb7": "Tablo 6.1, CISPR 16-1-1 yarı tepe dedektörü. 1 GHz üzerinde yalnızca tepe ve ortalama dedektörleri, 1 MHz bant genişliğiyle kullanılır.", // Table 6.1, CISPR 16-1-1 quasi-peak detector. Above 1 GHz only peak and average detectors are used, with a 1 MHz bandwidth.
  "10lbhbx": "Yaklaşık yarım bant genişliğinde adımlar (CISPR filtre biçimi için 0,6 en iyisidir) bandı boşluksuz kapsar. Bir yarı tepe dedektörünün oturması için yaklaşık üç boşalma zaman sabiti gerekir; bu, 150 kHz – 30 MHz aralığında 4,5 kHz adımlarla 53 dakika eder; bilinmeyen sinyaller için kitap en az 1 s önerir. Bir ortalama dedektörü, önemli olduğu yerde, 1,8 kHz tekrarlama hızının üzerinde yalnızca yaklaşık 1 ms gerektirir.", // Stepping at about half the bandwidth (0.6 is the optimum for the CISPR filter shape) covers the band without gaps. A quasi-peak detector needs about three discharge time constants to settle, which over 150 kHz – 30 MHz in 4.5 kHz steps gives 53 minutes; for unknown signals the book recommends at least 1 s. An average detector needs only about 1 ms where it matters, above a repetition rate of 1.8 kHz.
  "1gf55of": "Tepe dedektörüyle hızlı tarayın, sonra yalnızca sınıra yakın frekansları yarı tepe ve ortalama ile ölçün: tepe okuması hiçbirinden düşük değildir.", // Scan fast with the peak detector, then measure only the frequencies close to the limit with quasi-peak and average: the peak reading is never lower than either.
  "1qxx447": "Bir ışınım testinde tarama süresi her anten yüksekliği, döner tabla açısı ve polarizasyonla çarpılır; tepe ön taraması bunu uygulanabilir kılar.", // On a radiated test the scan time is multiplied by every antenna height, turntable angle and polarisation; a peak prescan makes that practical.
  "1ql5zlz": "Daha dar bir bant genişliği gürültü tabanını düşürür ama dar bant bir sinyali düşürmez: bir sinyalin gerçek mi gürültü mü olduğunu ayırt etmek için kullanın. Uygunluk ölçümü standardın bant genişliğini kullanmalıdır.", // A narrower bandwidth lowers the noise floor but does not lower a narrowband signal: use it to tell whether a signal is real or noise. The compliance measurement must use the standard's bandwidth.
  "6s3ph4": "Gelip giden sinyaller (birkaç saniyede bir patlama) en az tekrarlama periyotları kadar bir bekleme süresi ister, yoksa yavaş bir tarama onları kaçırır.", // Signals that come and go (a burst every few seconds) need a dwell time at least as long as their repetition period, or a slow scan will miss them.
  "u24cy5": "Geniş bant okumaları rastgele gürültü ve tekrarlama hızı bant genişliğinin çok altındaki darbeler için ideal eğimleri izler. Gerçek sinyaller arada kalır ve yarı tepe ile ortalama dedektörleri darbeli sinyalleri tekrarlama hızlarına göre ağırlıklandırır (Şekil 6.3).", // The broadband readings follow the ideal slopes for random noise and for impulses with a repetition rate well below the bandwidth. Real signals lie in between, and the quasi-peak and average detectors weight impulsive signals by their repetition rate (Fig. 6.3).
  "1e4umov": "Kitap: 6.1.3.1 (bant genişliği, denk. 6.1, Tablo 6.1), 6.1.3.2 (dedektörler, Şekil 6.3), 6.1.3.4 (ölçüm süresi, denk. 6.2). Alıcı: CISPR 16-1-1.", // Book: 6.1.3.1 (bandwidth, eq. 6.1, Table 6.1), 6.1.3.2 (detectors, Fig. 6.3), 6.1.3.4 (measurement time, eq. 6.2). Receiver: CISPR 16-1-1.
  "7oz141": "Ölçüm bant genişliği [Hz]", // Measuring bandwidth [Hz]
  "a2oiva": "Okuma [dBµV]", // Reading [dBµV]
  "vds2b7": "Dar bant sinyal", // Narrowband signal
  "z4uoz5": "Rastgele gürültü (# dB/dekad)", // Random noise (# dB/decade)
  "l4in7w": "Darbeler (# dB/dekad)", // Impulses (# dB/decade)
  "7exxa0": "Alıcı gürültü tabanı", // Receiver noise floor
  "j9s4qh": "Bekleme süresi [s]", // Dwell time [s]
  "hpv3mc": "Tarama süresi [s]", // Scan time [s]
  "14pf2i3": "bekleme", // dwell
  "1xw3q0w": "Bu aralık ve adım", // This span and step
  "m2k5fc": "# frekans × #", // # frequencies × #
  "1mxszis": "Adımlar", // Steps
  "d7715q": "her biri #, # boyunca", // # each over #
  "114cafj": "Gürültü tabanı", // Noise floor
  "1nrig7u": "#'de NF # dB ile; # → # # dB ekler (denk. #)", // in # with NF # dB; # → # adds # dB (eq. #)
  "1l4s7sj": "Başlangıçtaki CISPR bandı", // CISPR band at the start
  "1tno274": "bant genişliği #; yarı tepe boşalması #, # zaman sabiti #", // bandwidth #; quasi-peak discharge #, # time constants #
  "1ypg3ss": "bu bant # ister", // this band asks for #
  "l6s4bn": "standardın istediği gibi", // as the standard asks
  "1b08ako": "konum başına # × # konum", // # per position × # positions
  "11pz3md": "bant genişliği #; yalnızca tepe ve ortalama", // bandwidth #; peak and average only
  "1w7po8r": "standart bant genişliği değil", // not the standard bandwidth
  "mui74f": "Geçici bastırıcılar: varistör, TVS diyot, gaz tüpü", // Transient suppressors: varistor, TVS diode, gas tube
  "3602g8": "Bastırıcılar", // Suppressors
  "1wpb3wi": "Bir varistörün, TVS diyotun veya gaz deşarj tüpünün bir darbe veya halka dalgasındaki akımı, kenetleme gerilimi ve enerjisi, kaynak empedansına karşı çözülmüş; çalışma gerilimi, anma değerleri ve korunan devrenin dayanabileceği üzerine kontrollerle.", // The current, clamping voltage and energy of a varistor, a TVS diode or a gas discharge tube in a surge or ring wave, solved against the source impedance, with the checks on working voltage, ratings and what the protected circuit can withstand.
  "5xhnbz": "Bir bastırıcı en yüksek çalışma geriliminde devre dışı kalmalı, sonra geçici olayı devrenin dayanabileceğinin altına kenetlemeli ve soğurduğu enerjiye dayanmalıdır. Geçici olayın kaynak empedansı akımı belirler.", // A suppressor must stay out of the way at the highest working voltage, then clamp the transient below what the circuit can take, and survive the energy it absorbs. The source impedance of the transient decides the current.
  "bq9bz1": "Geçici olay", // Transient
  "13u0pc": "Darbe 1,2/50 µs – 8/20 µs (IEC 61000-4-5)", // Surge 1.2/50 µs – 8/20 µs (IEC 61000-4-5)
  "18t9bn7": "Halka dalgası 0,5 µs – 100 kHz (IEEE C62.41)", // Ring wave 0.5 µs – 100 kHz (IEEE C62.41)
  "gbmer0": "Açık devre tepe gerilimi", // Open-circuit peak voltage
  "6uxaor": "Kaynak empedansı (IEC için 2, 12 veya 42 Ω; halka dalgası için 30 Ω veya 12 Ω)", // Source impedance (2, 12 or 42 Ω for IEC; 30 Ω or 12 Ω for the ring wave)
  "13o5dor": "Bastırıcı", // Suppressor
  "sioclm": "Metal oksit varistör", // Metal-oxide varistor
  "cuzf6e": "TVS (zener) diyot", // TVS (zener) diode
  "1mxzmg4": "Gaz deşarj tüpü", // Gas discharge tube
  "s9fcsi": "1 mA'de varistör gerilimi veya TVS kırılma gerilimi", // Varistor voltage at 1 mA, or TVS breakdown voltage
  "1ofav8n": "Test akımında kenetleme gerilimi (veri sayfası)", // Clamping voltage at the test current (datasheet)
  "qxfycf": "Kenetleme gerilimi için test akımı", // Test current for the clamping voltage
  "17r88bw": "Gaz tüpü: darbe ateşleme gerilimi", // Gas tube: impulse sparkover voltage
  "1cxdpbw": "Gaz tüpü: ark gerilimi", // Gas tube: arc voltage
  "abtala": "Anma tepe akımı, 8/20 µs", // Rated peak current, 8/20 µs
  "1blhszr": "Anma enerjisi", // Rated energy
  "26j8y6": "Çalışma gerilimi", // Working voltage is
  "2387oz": "AC şebeke, rms", // AC mains, rms
  "1tfy21g": "DC veya sinyal, tepe", // DC or signal, peak
  "dmckg6": "En yüksek çalışma gerilimi", // Highest working voltage
  "1xcxz5g": "Korunan devrenin dayandığı gerilim", // Voltage the protected circuit withstands
  "ivgsw5": "Bastırıcının bacaklarının ve yollarının endüktansı", // Inductance of the suppressor leads and tracks
  "1gjgkvf": "Şebeke, hattan hatta 2 kV (2 Ω), 275 V varistör", // Mains, 2 kV line to line (2 Ω), 275 V varistor
  "lys2ms": "Şebeke, hattan toprağa 4 kV (12 Ω), 275 V varistör", // Mains, 4 kV line to earth (12 Ω), 275 V varistor
  "6wydyw": "Kitap Tablo 13.3: uzun branşman devresi, 6 kV / 200 A halka dalgası, 500 V kenetleme", // Book Table 13.3: long branch circuit, 6 kV / 200 A ring wave, 500 V clamp
  "1ioyn8r": "Kitap Tablo 13.3: ana besleme hattı, 6 kV / 3 kA, 8/20 µs, 500 V kenetleme", // Book Table 13.3: major feeder, 6 kV / 3 kA, 8/20 µs, 500 V clamp
  "z6woy9": "24 V DC giriş, 42 Ω üzerinden 1 kV, 33 V TVS diyot", // 24 V DC input, 1 kV over 42 Ω, 33 V TVS diode
  "1rzx66n": "Dış ortam sinyal hattı, 42 Ω üzerinden 4 kV, 230 V gaz tüpü", // Outdoor signal line, 4 kV over 42 Ω, 230 V gas tube
  "1rn3fyr": "Yük doğrusu ve kenetleme", // Load line and clamp
  "fmmol1": "Bastırıcı hattın uçları arasındadır (Şekil 13.33). Geçici olay üreteci, Z<sub>S</sub> kaynak empedansının arkasında açık devre gerilimi v(t)'dir; böylece her anda akım şunu çözer", // The suppressor sits across the line (Fig. 13.33). The transient generator is an open-circuit voltage v(t) behind a source impedance Z<sub>S</sub>, so at every instant the current solves
  "wjhh9n": "bileşenin karakteristiğiyle: bir varistör iki veri sayfası noktasından geçen bir üs yasasıdır, bir TVS diyot bir kırılma gerilimi artı dinamik dirençtir ve bir gaz tüpü gerilim ateşleme gerilimine ulaşana kadar açıktır, sonra yaklaşık 20 V'luk bir arktır.", // with the device's characteristic: a varistor is a power law through its two datasheet points, a TVS diode a breakdown voltage plus a dynamic resistance, and a gas tube is open until the voltage reaches its sparkover voltage, then an arc of about 20 V.
  "1vn79ar": "Bileşenin soğurduğu enerji ∫ V<sub>clamp</sub>·i dt'dir. Darbe, IEC 61000-4-5 birleşik dalgasıdır: kısa devre akımı, 8/20 µs, bileşeni sürer ve açık devre gerilimi, 1,2/50 µs, bileşen iletime geçmeden devrenin gördüğüdür. Halka dalgası, iç mekan şebeke kablolaması için IEEE C62.41'in 0,5 µs – 100 kHz dalgasıdır.", // The energy the device absorbs is ∫ V<sub>clamp</sub>·i dt. The surge is the IEC 61000-4-5 combination wave: its short-circuit current, 8/20 µs, drives the device, and its open-circuit voltage, 1.2/50 µs, is what the circuit sees before the device conducts. The ring wave is the 0.5 µs – 100 kHz wave of IEEE C62.41 for indoor mains wiring.
  "b5bdpp": "Üç kontrol", // The three checks
  "1rdo06v": "1. En yüksek çalışma geriliminde bileşen iletmemelidir: varistörün tepedeki kaçağı 1 mA'in çok altında, TVS'nin kırılması tepenin üstünde olmalıdır. 2. Kenetleme gerilimi artı bacaklar üzerindeki L·di/dt, korunan devrenin dayandığının altında kalmalıdır. 3. Tepe akımı ve enerji, tekrarlanan darbeler için payla birlikte bileşenin anma değerleri içinde olmalıdır.", // 1. At the highest working voltage the device must not conduct: the varistor's leakage at the crest should be well below 1 mA, the TVS's breakdown above the crest. 2. The clamping voltage, plus L·di/dt across the leads, must stay below what the protected circuit withstands. 3. The peak current and energy must be within the device's ratings, with margin for repeated surges.
  "1m2zofh": "Tür", // Type
  "149rxdd": "Kaçak", // Leakage
  "i4rped": "İzleyen akım", // Follow current
  "17on9oi": "Kenetleme gerilimi", // Clamp voltage
  "nrnldq": "Tepki", // Response
  "1uco6eo": "ZnO varistör", // ZnO varistor
  "1fzsi68": "orta", // moderate
  "r90oai": "hayır", // no
  "ew9h86": "orta", // medium
  "h5yol9": "yüksek", // high
  "6lgzr": "Zener (TVS)", // Zener (TVS)
  "m0aa9t": "düşük", // low
  "12ztmh": "düşükten ortaya", // low to medium
  "pr3cf": "hızlı", // fast
  "rvgw7n": "Kıvılcım aralığı, GDT", // Spark gap, GDT
  "12osqxv": "sıfır", // zero
  "ltbyq8": "evet", // yes
  "y1b0r5": "yüksek ateşleme, düşük kenetleme", // high ignition, low clamp
  "zxftdv": "çok düşük", // very low
  "ueleig": "yavaş", // slow
  "18mrwwj": "Kitabın Tablo 13.4'ü. Tablo 13.3, 0,8 J (uzun branşman devreleri, 6 kV / 200 A halka dalgası, 500 V kenetleme) ve 40 J (ana besleme hatları, 6 kV / 3 kA, 8/20 µs) için tasarım önerir: bu dalga biçimi modelinin aynı kenetleme için verdiğinden fazla, yani kitabın değerleri pay içerir.", // Table 13.4 of the book. Table 13.3 suggests designing for 0.8 J (long branch circuits, 6 kV / 200 A ring wave, 500 V clamp) and 40 J (major feeders, 6 kV / 3 kA, 8/20 µs): more than this waveform model gives for the same clamp, so the book's figures include margin.
  "1yaxibl": "Bastırıcıyı geçici olayın girdiği yere, hatta ve yönlendirdiği toprağa kısa, doğrudan bağlantılarla koyun: 1 cm bacak yaklaşık 10 nH'dir.", // Put the suppressor where the transient enters, with short, direct connections to the line and to the ground it diverts to: 1 cm of lead is about 10 nH.
  "1dp6evs": "Yıldırım gören hatlar için türleri birleştirin: enerjiyi almak için bir gaz tüpü, bir seri direnç veya bobin, sonra tüpün yavaş ateşlemesinden geçeni kenetlemek için bir TVS diyot.", // Combine types for lines that see lightning: a gas tube to take the energy, a series resistor or inductor, then a TVS diode to clamp what gets past the tube's slow ignition.
  "1yyztxv": "Şebeke veya beslemeli bir DC hattı üzerindeki bir gaz tüpü darbeden sonra iletmeye devam eder, çünkü ark gerilimi beslemenin altındadır: onunla seri bir varistör koyun.", // A gas tube across a mains or a powered DC line keeps conducting after the surge, because its arc voltage is below the supply: put a varistor in series with it.
  "1a69xgd": "Bir varistör her büyük darbeyle yaşlanır ve kaçağı artar. Testin uyguladığından çok daha fazla darbe için anma değeri olan birini seçin ve bir arızanın yangına dönüşmemesi için sigortalayın.", // A varistor ages with every large surge and its leakage rises. Choose one rated for many more surges than the test applies, and fuse it so that a failure does not become a fire.
  "7k4bka": "Şebekede toprağa bağlı bastırıcılar kaçak akımı artırır ve güvenlik standardının onayını gerektirebilir.", // Earthed suppressors on the mains add to the leakage current and may need the safety standard's approval.
  "2l85mf": "Üreteç, bir direncin arkasındaki açık devre gerilimi ve kısa devre akımı olarak modellenmiştir; gerçek hibrit üreteç bir RLC ağıdır ve dalga biçimleri yükle değişir. Bileşen modelleri iki veri sayfası noktasına uydurulmuştur ve sıcaklığı, yaşlanmayı ve bir varistörün tepkisindeki aşmayı yok sayar. Sonucu üreticinin seçim verileriyle kontrol edin.", // The generator is modelled as its open-circuit voltage and short-circuit current behind a resistance; the real hybrid generator is an RLC network and its waveforms change with the load. The device models are fitted to two datasheet points and ignore temperature, ageing and the overshoot of a varistor's response. Check the result with the device maker's selection data.
  "mu3di4": "Kitap: 13.2.5 (geçici olay bastırma, Şekil 13.32–13.33, Tablo 13.3–13.4), 13.2.5.1 (yerleşim, Şekil 13.34), 10.3.2 (geçici olaylar). Dalga biçimleri: IEC 61000-4-5:2014, IEEE C62.41.2-2002.", // Book: 13.2.5 (transient suppression, Figs. 13.32–13.33, Tables 13.3–13.4), 13.2.5.1 (layout, Fig. 13.34), 10.3.2 (transients). Waveforms: IEC 61000-4-5:2014, IEEE C62.41.2-2002.
  "1isg3m": "dayanım #", // withstand #
  "1h2sxt6": "Bastırıcısız", // Without the suppressor
  "1p4s9r2": "Korunan devre üzerinde", // Across the protected circuit
  "1he9zbi": "Bastırıcı akımı", // Suppressor current
  "v5omew": "Bileşen karakteristiği", // Device characteristic
  "16l8ik7": "Tepede kaynak yük doğrusu", // Source load line at the peak
  "7k2vv9": "Korunan devre üzerindeki tepe", // Peak across the protected circuit
  "jeuphh": "kenetleme # + L·di/dt #; dayanım #", // clamp # + L·di/dt #; withstands #
  "1k2feh8": "anma #; kısa devre #", // rated #; short-circuit #
  "okrwnj": "Soğurulan enerji", // Energy absorbed
  "1ecinml": "anma # J", // rated # J
  "a3kybe": "Çalışma geriliminde", // At the working voltage
  "11yjdlz": "çalışma tepesinde kaçak #; # altında tutun", // leakage at the working peak #; keep it below #
  "9c7pnc": "En dik di/dt", // Steepest di/dt
  "dx5bxq": "#, # nH bacak üzerinde", // # across # nH of leads
  "1iscze4": "kırılma #, çalışma tepesinin # katına (#) karşı", // breakdown # against # × the working peak #
  "115f9rj": "Tamam", // OK
  "1do0dss": "Gaz tüpü arkı", // Gas tube arc
  "19pdux2": "ark gerilimi çalışma geriliminin üzerinde, yani ark söner", // the arc voltage is above the working voltage, so the arc goes out
  "1p5ask9": "ark (#) çalışma tepesinin (#) altında: seri bir varistör veya akım sınırlaması koyun", // the arc (#) is below the working peak #: put a varistor or a current limit in series
  "ezra9h": "izleyen akım", // follow current
  "1belcez": "Ölçülen bir dalga biçiminin spektrumu", // Spectrum of a measured waveform
  "qyz9ht": "Dalga biçimi spektrumu", // Waveform spectrum
  "6vjjze": "Bir osiloskoptan bir dalga biçiminin bir periyodunu yapıştırın veya yükleyin (CSV) ve ona uyan yamuğun zarfıyla karşılaştırılmış harmonik spektrumunu alın: salınım ve aşmanın emisyonlara ne eklediği.", // Paste or load one period of a waveform from an oscilloscope (CSV) and get its harmonic spectrum, compared with the envelope of the trapezoid that fits it: what ringing and overshoot add to the emissions.
  "1o1pqjw": "Yamuk modeli ideal bir kenarın zarfını verir. Gerçek bir dalga biçimi salınır, aşar ve yavaş bir kuyruğu vardır; bunlar salınım frekansında zarfın üzerinde tepeler olarak görünür.", // The trapezoid model gives the envelope of an ideal edge. A real waveform rings, overshoots and has a slow tail, and these show up as peaks above the envelope at the ringing frequency.
  "hki9qd": "Veri", // Data
  "e5so1x": "Yapıştırılan veya yüklenen örnekler", // Pasted or loaded samples
  "1r68w0j": "Örnek: salınımlı saat", // Example: clock with ringing
  "auuzp5": "Örnek: dönüştürücü anahtarlama düğümü", // Example: converter switch node
  "1bi2j44": "Örnek: ideal yamuk", // Example: ideal trapezoid
  "1m8wyo9": "Tek sütun varsa örnek aralığı", // Sample spacing, if there is only one column
  "5y7py5": "Örnekler", // The samples are
  "ihq7ju": "Çarpan (prob oranı, şönt 1/R)", // Multiply by (probe ratio, shunt 1/R)
  "y3nm7b": "Kayıt", // The record is
  "prbm3g": "Tam olarak bir periyot (pencere yok)", // Exactly one period (no window)
  "ygd7": "Tam bir periyot değil (Hann penceresi)", // Not exactly one period (Hann window)
  "1cge0hu": "Okunacak frekans", // Frequency to read
  "16kzus1": "Örnek: 600 MHz'de salınımlı 25 MHz saat", // Example: 25 MHz clock with ringing at 600 MHz
  "1oyrsvb": "Örnek: 100 kHz dönüştürücünün anahtarlama düğümü, 48 V", // Example: switch node of a 100 kHz converter, 48 V
  "19hsl4": "Örnek: ideal yamuk, 10 MHz, 5 ns kenarlar", // Example: ideal trapezoid, 10 MHz, 5 ns edges
  "ss6w08": "Kendi örnekleriniz, 10:1 probdan", // Your own samples, from a probe 10:1
  "1f23npf": "Örneklerden harmoniklere", // From samples to harmonics
  "h6dom9": "Kayıt tekrarlayan bir dalga biçiminin bir T periyodu ise, N örneğinin ayrık Fourier dönüşümü doğrudan Ek D.7'nin Fourier serisini verir: n. harmonik n/T'dedir ve tepe genliği şudur", // If the record is one period T of a repetitive waveform, the discrete Fourier transform of its N samples gives the Fourier series of App. D.7 directly: harmonic n lies at n/T, and its peak amplitude is
  "11hhndo": "Örnekler ikinin bir kuvvetine yeniden örneklenir ve bir FFT ile dönüştürülür. En yüksek frekans örnekleme hızının yarısıdır; t<sub>r</sub> yükselme süreli bir kenar için, spektrumu 1/πt<sub>r</sub> ve ötesine kadar görmek üzere en az her t<sub>r</sub>/5'te örnekleyin.", // The samples are resampled to a power of two and transformed with an FFT. The highest frequency is half the sample rate; for an edge of rise time t<sub>r</sub>, sample at least every t<sub>r</sub>/5 to see the spectrum to 1/πt<sub>r</sub> and beyond.
  "1e8rfj8": "Uydurulan yamuk", // The fitted trapezoid
  "xyyz3p": "Sayfa örneklerden tepeden tepeye genliği, % 10–90 yükselme ve düşme sürelerini ve yarım genlikteki genişliği ölçer ve bu değerlerle yamuğun zarfını çizer (§12.1.1): 1/(πτ)'ya kadar düz, 1/(πt<sub>r</sub>)'ye kadar −20 dB/dekad, sonra −40 dB/dekad. Gerçek harmoniklerin bunun üzerine çıktığı yerde, dalga biçiminde yamukta olmayan bir şey, genellikle salınım, emisyonları üretiyordur.", // From the samples, the page measures the peak-to-peak amplitude, the 10–90 % rise and fall times and the width at half amplitude, and draws the envelope of the trapezoid with those values (§12.1.1): flat to 1/(πτ), −20 dB/decade to 1/(πt<sub>r</sub>), then −40 dB/decade. Where the real harmonics rise above it, something in the waveform that the trapezoid does not have, usually ringing, is making the emissions.
  "1j6xi6k": "Bir periyot mu, değil mi", // One period or not
  "1o4o3ab": "Kayıt tam bir periyot değilse, sonu ile başı arasındaki sıçrama sahte bir kenar ekler ve harmonikler yayılır. Bir Hann penceresi iki ucu da sıfıra indirir ve sıçramayı gizler, bedeli daha geniş tepelerdir; genlikler pencerenin kaybına göre düzeltilmiştir.", // If the record is not exactly one period, the jump between its end and its start adds a false edge, and the harmonics smear. A Hann window tapers both ends to zero and hides the jump, at the cost of wider peaks; the amplitudes are corrected for the window's loss.
  "44v2an": "Probda uzun toprak kablosu yerine kısa bir toprak yayıyla ölçün: kablonun endüktansı probun kapasitansıyla birkaç yüz MHz'de salınır ve devrede olmayan bir tepe ekler.", // Measure with a short ground spring on the probe, not the long ground lead: the lead's inductance rings with the probe's capacitance at a few hundred MHz and adds a peak that is not in the circuit.
  "e9h1zi": "Bir anahtarlama düğümündeki salınım, salınım frekansında yamuğun zarfının çok üzerinde bir tepe olarak görünür. Onu sönümleyen bir snubber veya kapı direnci oradaki emisyonları daha yavaş bir kenardan daha fazla düşürür.", // Ringing at a switch node shows as a peak at the ringing frequency, well above the trapezoid's envelope. A snubber or a gate resistor that damps it lowers the emissions there more than a slower edge would.
  "16zzqf1": "Bir akım için bilinen bir şönt üzerinden veya bir akım probuyla ölçün ve transfer çarpanını çarpan olarak girin.", // For a current, measure across a known shunt or with a current probe, and enter its transfer factor as the multiplier.
  "1ntqdki": "Seviyeler, dalga biçiminin kendi harmoniklerinin genlikleridir, dBµV (veya dBµA) olarak. Bir LISN'de veya antende görünen kuplaj yoluna bağlıdır; bunun için emisyon tahminini veya LISN modelini kullanın. 9 veya 120 kHz bant genişlikli bir alıcı, bant genişliğine düşen harmonikleri toplar.", // The levels are the amplitudes of the harmonics of the waveform itself, in dBµV (or dBµA). What appears at a LISN or an antenna depends on the coupling path; use the emissions estimate or the LISN model for that. A receiver with a 9 or 120 kHz bandwidth adds harmonics that fall in its bandwidth.
  "18n7tcs": "Kitap: Ek D.7 (Fourier serisi), 12.1.1 (yamuk spektrumu, Şekil 12.1).", // Book: App. D.7 (Fourier series), 12.1.1 (the trapezoid spectrum, Fig. 12.1).
  "110bbeh": "Bir örnek gösteriliyor; kendinizinkini kullanmak için kutuya yazın veya yapıştırın.", // Showing an example; type or paste into the box to use your own.
  "1gqbz4y": "Değer [V]", // Value [V]
  "15s7j2r": "Uydurulan yamuğun zarfı", // Envelope of the fitted trapezoid
  "yx9tlm": "Okunacak frekansa en yakın harmonik", // Harmonic nearest the frequency to read
  "1gkle8k": "#. harmonik, # frekansta: #", // harmonic # at #: #
  "u7dqkv": "periyot #, # örnek, her #; #'e kadar", // period #, # samples every #; up to #
  "1400ty1": "Uydurulan yamuk", // Fitted trapezoid
  "vmjiwa": "üstten tabana (tepeden tepeye #); yükselme #, düşme #, doluluk # %", // top to base (peak to peak #); rise #, fall #, duty # %
  "311zvc": "Zarfın en çok üstünde", // Most above the envelope
  "nxymfl": "#'de: salınım veya aşma", // at #: ringing or overshoot
  "18rwzao": "Örnekleme", // Sampling
  "91zn5b": "yükselen kenarda # örnek; # veya daha fazlası gerekir", // # samples on the rising edge; # or more are needed
  "jah40q": "En az 8 örnek yapıştırın veya bir örnek seçin.", // Paste at least 8 samples, or choose an example.
  "y1y3f2": "Veri yok", // No data
  "13ra6vw": "Örnekler", // Samples
  "fcp9vz": "bir dalga biçimi yapıştırın veya yükleyin", // paste or load a waveform
  "1gsctfp": "Değer [A]", // Value [A]
  "1dw4k8q": "Akım", // Current
  // v1.4
  "yxhccj": "Tek cümleyle", // In one sentence
  "pcl1hg": "Şununla devam edin", // Continue with
  "1yc7mn1": "Önce tahmin edin, sonra bakın", // Predict, then check
  "1c7r8bb": "Deneyin", // Try it
  "ootbe7": "Yeniden", // Again
  "1fydf1y": "Örnek değerler yüklü.", // Example values are loaded.
  "qb37dg": "Girdilerimi geri getir", // Put my inputs back
  "18fqem7": "Bunları koru", // Keep these
  "1e30p3g": "Çözümlü örnek, adım # / #", // Worked example, step # of #
  "1hzmxtu": "Geri", // Back
  "1bhqoze": "Sonraki adım", // Next step
  "1bnyhn9": "Örnekten çık", // Leave the example
  "185ucaa": "Bitir", // Finish
  "1esoh6h": "Turu başlat", // Take the tour
  "1rrxv6z": "<b>Yeni misiniz?</b> Bir dakikalık bir tur her şeyin nerede olduğunu gösterir.", // <b>New here?</b> A one-minute tour shows where everything is.
  "13g1wjf": "Hayır, teşekkürler", // No thanks
  "1nccmit": "Turu atla", // Skip the tour
  "1padbm0": "İleri", // Next
  "13cn9g1": "Bitti", // Done
  "134v75m": "Adım # / #", // Step # of #
  "168ocb5": "Bir hesaplayıcı seçin", // Pick a calculator
  "1x5tdqd": "Girdiler ve ön ayarlar", // Inputs and presets
  "65ww37": "Her değeri alanda veya kaydırıcıyla değiştirin. Ön ayarlar kitaptan çözülmüş örnekleri yükler. Girdileriniz bu tarayıcıda, yeniden yüklemeden sonra da hatırlanır.", // Change any value with the field or the slider. Presets load worked examples from the book.
  "17jx85x": "Sonuçlar", // Results
  "x9hkye": "Temel sonuçlar siz yazarken güncellenir. Kırmızı bir değer bir gereksinimi veya tasarım kuralını ihlal eder; her değerin altındaki küçük metin nasıl bulunduğunu söyler.", // The key results update as you type. A red value breaks a requirement or a design rule; the
  "mp0vu5": "Küçük deneyler: önce yanıtı tahmin edin, sonra düğmeye basın. Örnek değerler yüklenir ve kendi girdilerinizi istediğiniz zaman geri alabilirsiniz.", // Small experiments: guess the answer first, then press the button. The example values are l
  "1cs0rdv": "Grafikler", // Plots
  "x1iw4z": "Değerleri okumak için bir grafiğin üzerine gelin veya dokunun. Köşedeki düğme çizilen verileri CSV olarak indirir.", // Hover over a plot, or touch it, to read values. The button in the corner downloads the plo
  "jr4rd6": "Animasyonlar", // Animations
  "b1zmjl": "Birçok modül fiziği girdilerinizden hesaplanmış olarak hareket halinde gösterir. Oynatın, duraklatın, zaman kaydırıcısını sürükleyin veya hızı değiştirin. Yalnızca ekrandayken çalışırlar.", // Many modules show the physics in motion, computed from your inputs. Play, pause, drag the 
  "8kq6dd": "Karşılaştır, paylaş ve yazdır", // Compare, share and print
  "1lsenh5": "Bir tasarımı, değişikliklerinizin yanında görmek için referans olarak saklayın. Paylaşım bağlantısı modülün tüm girdilerini taşır ve yazdırma girdilerle birlikte temiz bir rapor verir.", // Keep a design as a reference to see it next to your changes. A share link carries all inpu
  "e8giz8": "Arkasındaki fizik", // The physics behind it
  "4td0ca": "Hesaplayıcının altında her modül modelini, denklemleri ve kitabın tasarım kurallarını, bakmanız için bölüm numaralarıyla birlikte açıklar.", // Below the calculator, each module explains its model, the equations and the book's design 
  "iec1b4": "Dil, yardım ve tema", // Language, help and theme
  "15gjhiy": "Dili veya açık ile koyu arasında burada geçiş yapın. Hakkında arka plan bilgisi verir ve bu turu yeniden başlatır. Genel bakış sayfasındaki tasarım dosyası tüm modülleri bir kerede kaydeder.", // Switch the language or between light and dark here. About has background and starts this t
  "1lrfcr9": "Tüm hesaplayıcılar", // All calculators
  "1yi8ahg": "Bir kenar komşusunun yanından geçiyor", // An edge passes the neighbour
  "co2gt6": "Kuplaj yalnızca gerilim ve akım değişirken oluşur. Kapasitif akım iki uca bölünür, endüktif gerilim akımı tek yöne sürer. Bu yüzden ikisi yakın uçta toplanır, uzak uçta birbirinden çıkar.", // Coupling happens only while the voltage and current change. The capacitive current splits 
  "f53a9x": "kaynak hattı: gerilim ve akım yükseliyor", // source line: voltage and current step up
  "1gpn3rn": "kapasitif: iki yöne", // capacitive: both ways
  "1xli6z5": "endüktif: tek yöne", // inductive: one way
  "1qpspw8": "Bir iletkendeki gerilim basamağı komşu iletkene bir darbe iter; darbe iki uçta da görülür", // A voltage step on one conductor pushes a pulse into its neighbour, seen at both ends
  "525crr": "durağan: kuplaj yok", // steady: nothing couples
  "1ye7sta": "kenar boyunca komşuya akım akar", // during the edge, current flows into the neighbour
  "1er96wo": "yeniden durağan: karışma bitti", // steady again: the crosstalk is over
  "9hmlu8": "Bir dalga hattın üzerinden geçiyor", // A wave rolls over the line
  "1o2e89": "Oklar bir andaki elektrik alanını, çubuk ise seçtiğiniz yön için yükteki gerilimi gösterir. Çubuğun boyu üç yönü karşılaştırır.", // Arrows show the electric field at one moment, the bar the voltage at the load for the dire
  "vxfwar": "yük gerilimi", // load voltage
  "o4zyv5": "hat # = # λ", // line # = # λ
  "ongs5q": "hattın tamamı aynı anda itilir", // the whole line is pushed at the same moment
  "1ysrwuf": "İki telli bir hattın üzerinden geçen dalganın alan okları ve yükte bıraktıkları gerilim", // Field arrows of a passing wave over a two-wire line, and the voltage they leave at the loa
  "mpg6fe": "#, alan #/m", // # at #/m
  "1m8ue79": "E dikey, dalga yandan", // E vertical, wave from the side
  "1n1os6t": "E dikey, dalga hat boyunca", // E vertical, wave along the line
  "11fxg0u": "E teller boyunca, dalga yukarıdan", // E along the wires, wave from above
  "5bwa8": "dalga hat boyunca ilerler: itme uzak uca daha geç ulaşır", // the wave runs along the line: the push arrives later at the far end
  "1gw9i0p": "E teller boyunca: iki tel de neredeyse aynı itmeyi alır, yalnızca fark önemlidir", // E along the wires: both wires get nearly the same push, only the difference counts
  "1dlvtrx": "Anten olarak tel", // The wire as an antenna
  "ben3b9": "Frekans, tel dalga boyunun onda birinden iki buçuk dalga boyuna çıkana kadar yükselir. Yarım dalga boyunda akım kabloya tam oturur: kablo rezonansa girer ve küçük bir gürültü gerilimi büyük bir akım sürer. Bunun çok üstünde desen loblara ayrılır. Alan eğrisi her frekansta aynı en büyük akımı varsayar.", // The frequency rises from a tenth of a wavelength to two and a half. At half a wavelength t
  "1qavoqx": "kablo boyunca akım", // current along the cable
  "1ygi7gy": "ışıma deseni", // radiation pattern
  "12uc04q": "en güçlü alan", // strongest field
  "a3qjjq": "# ile # arası", // # to #
  "1b1aq83": "kablo uzunluğu #", // cable length #
  "1uebgf8": "Frekans yükselirken bir kablo boyunca akım, ışıma deseni ve en güçlü alan", // The current along a cable, its radiation pattern and the strongest field while the frequen
  "m5b0ig": "L = # λ, frekans #", // L = # λ at #
  "rxruod": "kısa: zayıf bir anten, tek geniş lob", // short: a weak antenna, one broad lobe
  "wbq9fa": "yarım dalga: kablo rezonansta", // half a wave: the cable resonates
  "vanz7a": "uzun: farklı yönlerde birkaç lob", // long: several lobes in different directions
  "1aiakov": "Bir dalga ekrana çarpıyor", // A wave meets the shield
  "1sjsbxf": "Metal dalganın neredeyse tamamını yansıtır, içeri giren kısım birkaç deri kalınlığında söner. Yarık metale aldırmaz: alanı geçirir, uzunluğu yarım dalga boyuna yaklaştıkça daha da fazla. Çizim şematiktir; sayılar girdilerinizden gelir.", // The metal reflects nearly all of the wave, and what enters dies out within a few skin dept
  "1xi9x22": "gelen dalga", // incoming wave
  "o3fn60": "yansıyan dalga", // reflected wave
  "1rmi2oc": "ekranın arkası: # dB", // behind the shield: # dB
  "p0xylt": "yarık #, λ/# = #", // slot #, λ/# = #
  "pxago6": "metalin içi, ilk # / # deri kalınlığı: tüm kalınlıkta # dB", // inside the metal, first # of # skin depths: # dB over the whole thickness
  "7qfxqd": "Soldan bir dalga gelir, ekrandan yansır ve yarıktan sızar", // A wave comes in from the left, is reflected by the shield and leaks through the slot
  "ikxz5c": "yarık metalden daha çok sızdırıyor", // the slot leaks more than the metal
  "1mivy5h": "Darbeden harmoniklere", // From pulse to harmonics
  "1c0roos": "Her harmonik bir sinüs dalgası ekler. Birkaçı darbeye biçimini vermeye yeter; yüksek olanlar yalnızca kenarları keskinleştirir. Bu yüzden daha yavaş bir kenar yüksek harmonikleri kaldırır ve sinyali kullanılabilir bırakır.", // Each harmonic adds one sine wave. A few of them already give the pulse its shape; the high
  "4uhusd": "Şimdiye kadarki harmoniklerin toplamı", // Sum of the harmonics so far
  "dbf6f4": "Harmonikler, 60 dB aralık", // Harmonics, 60 dB range
  "11d1y7p": "Harmoniklerinden kurulan bir saat darbesi ve yanında spektrumunun çubukları", // A clock pulse built up from its harmonics, next to the bars of its spectrum
  "1yevaem": "harmonikler # ile # arası", // harmonics # to #
  "1q4hh85": "Bir darbe gerilimi bastırıcıyla karşılaşıyor", // A surge meets the suppressor
  "1nvn1q5": "Darbenin cephesi görülebilsin diye zaman başta yavaş akar. Akımı bastırıcı taşır. Devrenizin gördüğü gerilim, kenetleme gerilimi ile bağlantı uçlarındaki düşümün toplamıdır; sonuç bu düşümü ekler.", // Time runs slowly at first, so that the front of the surge can be seen. The suppressor carr
  "1b4qhjs": "kaynak empedansı", // source impedance
  "68swob": "bastırıcı", // suppressor
  "1ku2whd": "devreniz", // your circuit
  "6nrccr": "bastırıcısız ve bastırıcılı gerilim", // voltage without and with the suppressor
  "1uxf60d": "dayanma düzeyi", // withstand level
  "lnh11t": "Darbe akımı bastırıcıdan geçerken korunan devrenin üzerindeki gerilim düşük kalır", // The surge current flows through the suppressor while the voltage across the protected circ
  "1avt4o8": "Kaynaklar ve emisyonlar", // Sources and emissions
  "1g79vwa": "Bir saat kenarından test antenindeki alana.", // From a clock edge to the field at the test antenna.
  "1vlw5t7": "Döngüler, yollar ve kondansatörler: bir sorunu çözmenin en ucuz yeri.", // Loops, tracks and capacitors: the cheapest place to solve a problem.
  "pkpjc7": "Filtreler ve şebeke", // Filters and mains
  "s8ddv6": "Gürültüyü kablolardan uzak tutun ve şebeke girişinin kurallarına uyun.", // Keep noise off the cables, and stay within the rules of the mains port.
  "ym4zz5": "Ekranlama ve bağışıklık", // Shielding and immunity
  "1n6rc7v": "Alanları içeride ya da dışarıda tutun, boşalmalara ve darbelere dayanın.", // Keep fields in or out, and survive discharges and surges.
  "23mddo": "Sınırlar ve ölçüm", // Limits and measurement
  "16lj1l1": "Standartların ne istediği ve bir test alıcısının gerçekte ne gösterdiği.", // What the standards ask, and what a test receiver really shows.
  "hfg14j": "Saat frekansı harmoniklerin yerini belirler, ama ne kadar yükseğe kadar güçlü kalacaklarına kenarlar karar verir.", // The clock frequency sets where the harmonics are, but the edges decide how far up they sta
  "1814kg6": "Kenarları üç kat yavaşlatın, 2 ns yerine 6 ns. 11. harmonik ne kadar zayıflar?", // Make the edges three times slower, 6 ns instead of 2 ns. How much weaker is the 11th harmo
  "63znbp": "Yaklaşık 10 dB zayıflar, temel bileşen ise neredeyse hiç değişmez. Daha yavaş kenarlar çoğu zaman en ucuz EMC önlemidir.", // About 10 dB weaker, while the fundamental hardly changes. Slower edges are often the cheap
  "4xkctv": "Anahtarlama akımını iki katına çıkarın. Her harmoniğe ne olur?", // Double the switching current. What happens to every harmonic?
  "e990ko": "Her biri 6 dB yükselir. Akım bir kez, frekans daha çok sayılır: bir döngünün alanı frekansın karesiyle de büyür.", // Each one rises by 6 dB. Current counts once, frequency counts more: the field of a loop al
  "15mtzn9": "Bir kenardaki çınlama, yumuşak bir kenarın kaldırdığı harmonikleri geri getirir.", // Ringing on an edge puts back the harmonics that a gentle edge had removed.
  "1e4z9ti": "Çınlayan saat yerine temiz trapezi yükleyin. Harmonikleri zarfın ne kadar üstüne çıkar?", // Load the clean trapezoid instead of the ringing clock. How far do its harmonics stick out 
  "rz88r0": "Çok daha az. Çınlayan saat, çınladığı frekansta temiz bir kenarın zarfının neredeyse 11 dB üstündedir.", // Much less. The ringing clock stands almost 11 dB above the envelope of a clean edge, at th
  "1e5dpmo": "Bir kablodaki mikroamperler, karttaki bir döngüdeki miliamperler kadar ışıma yapar.", // Microamps on a cable radiate as much as milliamps in a loop on the board.
  "1hwxm9j": "Kartı 20 dB ekranlamalı bir kasaya koyun, ama kabloyu olduğu gibi bırakın. En kötü pay ne kadar iyileşir?", // Put the board in a case with 20 dB of shielding, but leave the cable as it is. How much do
  "nzhz0u": "1 dB'den az. Kablo ekrandan dışarı çıkar ve ışımaya devam eder. Önce güçlü olan yolu ele alın.", // Less than 1 dB. The cable leaves the shield and keeps radiating. Treat the stronger path f
  "wxk20a": "Döngü alanını yarıya indirin. Diferansiyel mod payı ne kadar kazanır?", // Halve the loop area. How much does the differential mode margin gain?
  "w83hyr": "Alanın yarısı 6 dB demektir, her frekansta ve ek maliyetsiz. Yolun altındaki bir toprak düzlemi bundan çok daha fazlasını yapar.", // Half the area is 6 dB, at every frequency and at no cost. A ground plane under the track d
  "183iqy9": "Kaynağa yakınken elektrik ve manyetik alanlar kendi yollarına gider; dalga boyunun yaklaşık altıda birinden sonra tek bir dalga olarak birlikte ilerler.", // Close to a source the electric and magnetic fields go their own way; from about a sixth of
  "bwfozg": "Tele on kat yaklaşın, 3 m'den 0,3 m'ye. Alan 20 dB mi yükselir?", // Move ten times closer to the wire, from 3 m to 0.3 m. Does the field rise by 20 dB?
  "11ex2hh": "Yaklaşık 50 dB yükselir. Kısa bir telin yakın alanında elektrik alanı uzaklığın küpüyle azalır, bu yüzden 1/r kuralı geçmez.", // It rises by about 50 dB. In the near field of a short wire the electric field falls with t
  "e2lzmw": "Şimdi on kat uzaklaşın, 30 m'ye. Dalga empedansı ne olur?", // Now go ten times further away, to 30 m. What does the wave impedance become?
  "x49i9h": "376 Ω, boşluğun 377 Ω değerine neredeyse tam eşit: bu uzaklıkta düzlem dalgadır.", // 376 Ω, almost exactly the 377 Ω of free space: at this distance it is a plane wave.
  "1efodqj": "Daha hızlı bir lojik ailesi, saat frekansı aynı kalsa bile izin verilen döngü alanını ve toprak yolunu küçültür.", // A faster logic family shrinks the loop area and ground track you may use, even at the same
  "okdyam": "HC lojiği aynı 10 MHz'te daha hızlı AC ailesiyle değiştirin. Ne kadar döngü alanı kalır?", // Replace HC logic with the faster AC family at the same 10 MHz. How much loop area is left?
  "1j5s5k8": "Sekizde biri. Saat aynıdır; bütçenin geri kalanını daha hızlı kenarlar ve daha yüksek akım alır.", // One eighth. The clock is the same; the faster edges and the higher current take the rest o
  "jh0b7e": "10 m yerine 3 m'de test edin. Anten daha yakın: döngü küçülmeli mi?", // Test at 3 m instead of 10 m. The antenna is closer: must the loop get smaller?
  "1a49dw1": "Çok az: yaklaşık % 5. 3 m'de alan 10,5 dB daha yüksektir, sınır da neredeyse o kadar, 10 dB yükselir.", // Barely: by about 5 %. At 3 m the field is 10.5 dB higher, and the limit is raised by almost as much, 10 dB.
  "17008pp": "Birkaç kilohertzin üstünde bir yol endüktanstır ve onu küçültmenin yolu dönüş akımını yakına getirmektir.", // Above a few kilohertz a track is an inductor, and bringing the return current close is the
  "1ownvhs": "Yolu iki kat genişletin. Endüktansı yarıya iner mi?", // Make the track twice as wide. Does its inductance halve?
  "1gvb3qx": "Yalnızca % 10 azalır. Genişlik logaritmayla girer: yakın bir dönüş yolu çok daha fazla yardımcı olur.", // It falls by only 10 %. Width enters through a logarithm: a close return path helps far mor
  "u32y4w": "Toprak düzlemini yaklaştırın, telin 1,6 mm yerine 0,4 mm altına. Düzlem üzerindeki endüktansa ne olur?", // Move the ground plane closer, 0.4 mm below the wire instead of 1.6 mm. What happens to the
  "1nueua0": "Yarısından da aza iner, çünkü dönüş akımı artık telin hemen yanında akar.", // It more than halves, because the return current now flows right next to the wire.
  "iuqk1": "Yüksek frekansta bir dekuplaj kondansatörü ancak bağlantılarının endüktansı kadar iyidir.", // At high frequency a decoupling capacitor is only as good as the inductance of its connecti
  "un6nje": "On kat büyük yerel kondansatörler kullanın. Daha yüksek bir frekansa kadar çalışırlar mı?", // Use local capacitors that are ten times larger. Do they work up to a higher frequency?
  "m9k0c": "Hayır, rezonans aşağı kayar. Onun üstünde endüktans belirleyicidir ve o değişmedi.", // No, the resonance moves down. Above it the inductance rules, and that has not changed.
  "u5th9z": "Bunun yerine bağlantıları kısaltın: 1,5 nH yerine 0,5 nH. Öz rezonans nereye gider?", // Shorten the connections instead: 0.5 nH rather than 1.5 nH. Where does the self-resonance 
  "1tk4jhb": "1,4 kat yükselir ve empedans neredeyse iki kat frekansa kadar hedefin altında kalır.", // It rises by a factor of 1.4, and the impedance stays below the target up to almost twice t
  "dbs6sa": "Karışmayı değişim yaratır: kenar kadar sürer ve kenar hızlandıkça büyür.", // Crosstalk is made by change: it lasts as long as the edge and grows as the edge gets faste
  "e841ip": "Kenarı iki kat hızlandırın. Yakın uçtaki karışmaya ne olur?", // Make the edge twice as fast. What happens to the near-end crosstalk?
  "c3ukxm": "İki katına çıkar: hem kapasitif akım hem endüktif gerilim değişim hızını izler.", // It doubles: both the capacitive current and the inductive voltage follow the rate of chang
  "1oyg91a": "Sessiz hattın yakın uç direncini 100 Ω'dan 10 Ω'a düşürün. Yakın uçta ne kalır?", // Lower the near-end resistor of the quiet line from 100 Ω to 10 Ω. What is left at the near
  "deoq0c": "Onda biri. Ama uzak uca bakın: orada artık endüktif kısım baskındır ve darbe öncekinden büyüktür.", // A tenth. But look at the far end: there the inductive part now dominates, and the pulse is
  "1smczhr": "Bir filtrenin kendine ait bir zayıflatması yoktur: iki yanındaki empedanslara bağlıdır.", // A filter has no attenuation of its own: it depends on the impedances on both sides.
  "199dpnb": "Bir katalog 40 dB vaat ediyor. Filtreyi 1 Ω ve 1000 Ω yerine 50 Ω ve 50 Ω arasına koyun. Ne kadar kazanırsınız?", // A catalogue promises 40 dB. Put the filter between 50 Ω and 50 Ω instead of 1 Ω and 1000 Ω
  "eo51t9": "40 dB'yi ancak şimdi elde edersiniz. 1 Ω ile 1000 Ω arasında aynı filtre 14 dB verir.", // Only now do you get the 40 dB. Between 1 Ω and 1000 Ω the same filter gives 14 dB.
  "r2ktkw": "Bir ferrit yüz ohm kadar ekler; bu da ancak devre empedansının düşük olduğu yerde işe yarar.", // A ferrite adds a hundred ohms or so, which matters only where the circuit impedance is low
  "3z22ld": "Kabloyu ferritten iki kez geçirin. Empedansına ne olur?", // Loop the cable through the ferrite twice. What happens to its impedance?
  "96ggh6": "Yaklaşık dört kat artar, çünkü sarım sayısının karesiyle büyür. Tepe de aynı anda daha düşük bir frekansa kayar.", // About four times higher, since it grows with the square of the turns. The peak moves to a 
  "e2ac7u": "Ferriti 150 Ω'luk açık bir kablo yerine 5 Ω ile 5 Ω arasında kullanın. Ne kadar daha fazla zayıflatır?", // Use the ferrite between 5 Ω and 5 Ω instead of on an open 150 Ω cable. How much more does 
  "16jgun4": "Yaklaşık 20 dB daha fazla. Ferriti empedansın düşük olduğu yere, bir filtre kondansatörünün ya da ekran bağlantısının yanına koyun.", // About 20 dB more. Place a ferrite next to a filter capacitor or a screen bond, where the i
  "fapgv6": "Şebeke filtresi tek gövdede iki filtredir, çünkü diferansiyel ve ortak mod gürültüsü farklı yollar izler.", // A mains filter is two filters in one, because differential and common mode noise take diff
  "1no6fax": "Örneğin toprak kaçağını azaltmak için Y kondansatörlerini yarıya indirin. Ne kadar pay kaybedersiniz?", // Halve the Y capacitors, for example to lower the earth leakage. How much margin do you los
  "11s9f52": "Yaklaşık 3,5 dB; burada sınırı aşmaya yeter. Küçük Y kondansatörlerinin açığını bobin kapatmalıdır.", // About 3.5 dB, enough to go over the limit here. The choke has to make up for small Y capac
  "19t0hfz": "Gürültüyü süzen Y kondansatörleri toprak kaçağı da taşır ve ne kadar büyük olabileceklerini güvenlik sınırlar.", // The Y capacitors that filter noise also carry earth leakage, and safety limits how large t
  "1uaxsj5": "Aynı ürünü aynı gerilimde 60 Hz kullanan bir ülkede satın. Toprak kaçağına ne olur?", // Sell the same product in a 60 Hz country at the same voltage. What happens to the earth le
  "5z0icw": "% 16 artar: kondansatörden geçen kısım frekansı izler.", // It rises by 16 %: the part through the capacitor follows the frequency.
  "1tnnvw0": "Kalkış akımını yarıya indirin. Gerilim düşümü % 4 sınırını sağlar mı?", // Halve the inrush current. Does the voltage dip pass the 4 % limit?
  "1kep6rb": "Evet, % 2,2 ile. Düşüm kalkış akımını doğrudan izler, bu yüzden olağan çözüm bir kalkış akımı sınırlayıcıdır.", // Yes, at 2.2 %. The dip follows the inrush current directly, so an inrush limiter is the us
  "9pdhuh": "Bir doğrultucu akımını kısa tepeler halinde çeker; tepe ne kadar kısaysa harmonikler o kadar güçlüdür.", // A rectifier draws its current in short peaks, and the shorter the peak, the stronger the h
  "267pbd": "Doğrultucu 60° yerine 90° iletsin. Toplam harmonik bozulmaya ne olur?", // Let the rectifier conduct for 90° instead of 60°. What happens to the total harmonic disto
  "130duxd": "% 97'den % 62'ye iner ve bu güç kaynağı artık sınırı sağlar.", // It falls from 97 % to 62 %, and this supply now meets the limit.
  "1ts9f4g": "Bir ekran en büyük deliği kadar iyidir; metal neredeyse hiçbir zaman zayıf nokta değildir.", // A shield is as good as its largest hole; the metal is almost never the weak point.
  "kuzjqf": "Üç kat kalın alüminyum kullanın. Kasa ne kadar iyileşir?", // Use aluminium that is three times thicker. How much better is the case?
  "w2thf0": "Hiç. Levha zaten gerekenden çok daha iyiydi: belirleyici olan yarıktır.", // Not at all. The sheet was already far better than needed: the slot decides.
  "1afxjee": "Levhayı koruyun ve yarığı yarıya indirin, 50 mm'den 25 mm'ye. Şimdi ne olur?", // Keep the sheet and halve the slot, from 50 mm to 25 mm. What now?
  "w4fqo2": "6 dB daha iyi. En uzun yarığın her yarılanışı 6 dB daha kazandırır.", // 6 dB better. Every halving of the longest slot gives another 6 dB.
  "x632c5": "Çok sayıda küçük delik aynı havayı geçirir ve birkaç büyük delikten daha çok alanı tutar.", // Many small holes let the same air through and hold back more field than a few large ones.
  "1oq0pib": "Açık alan aynı kalacak şekilde delik boyutunu ve adımı yarıya indirin. Bu ne kadar ekranlama ekler?", // Halve the hole size and the pitch, so that the open area stays the same. How much shieldin
  "hhdy3f": "Aynı açık alanla 8 dB daha fazla. Küçük delikler boyutlarına göre daha derindir de, bu da zayıflatmayı artırır.", // 8 dB more with the same open area. Relative to their size the smaller holes are also deepe
  "15z37cn": "1 mm yerine 3 mm kalınlıkta bir ızgara kullanın. Derinlik ne ekler?", // Use a 3 mm thick grille instead of 1 mm. What does the depth add?
  "mqoxe8": "16 dB. Her delik kesim frekansının altında kısa bir dalga kılavuzu gibi davranır; petek paneller bu yüzden işe yarar.", // 16 dB. Each hole acts as a short waveguide below its cut-off, which is why honeycomb panel
  "znv286": "Bir kablo alanı en iyi, boyu yarım dalga boyuna yakınken toplar; daha uzun yapmak pek bir şey eklemez.", // A cable picks up a field best when its length is near half a wavelength; making it longer 
  "fyri63": "Hattı 100 MHz'te iki kat uzatın. En kötü durum gerilimi iki katına çıkar mı?", // Make the line twice as long at 100 MHz. Does the worst-case voltage double?
  "ebbh4u": "Aynı kalır. Hat artık dalga boyuna göre kısa değildir, bu yüzden parçaları birbirine karşı çalışır.", // It stays the same. The line is no longer short against the wavelength, so its parts work a
  "1hxqlfo": "İki telin aralığını yarıya indirin. Ne kadar gerilim kalır?", // Halve the spacing of the two wires. How much voltage is left?
  "4acb96": "Burada yaklaşık üçte ikisi. Bükümlü çift daha da ileri gider, çünkü döngüler birbirini götürür.", // About two thirds here. A twisted pair goes further, because the loops cancel each other.
  "a0s4ee": "Bir boşalma nanosaniyeler içinde biter ve yakındaki döngülerde gerilim endükleyen de bu hızdır.", // A discharge is over in nanoseconds, and that speed is what induces voltages in loops nearb
  "13etfgh": "Bir darbe, boşalmanın 20 katından fazla akım taşır. Aynı döngüde daha çok gerilim endükler mi?", // A surge carries over 20 times the current of the discharge. Does it induce more voltage in
  "hviyw6": "Hayır, çok daha az: 63 V'a karşı 0,17 V. Darbe binlerce kat daha yavaş yükselir. O enerjisiyle zarar verir, boşalma hızıyla bozar.", // No, far less: 0.17 V against 63 V. The surge rises thousands of times more slowly. It dest
  "mzu27w": "Döngüyü akım yolundan iki kat uzağa taşıyın. Ne kadar gerilim kalır?", // Move the loop twice as far from the current path. How much voltage is left?
  "1357rf9": "Kabaca yarısı. Uzaklık yardımcı olur, ama daha küçük bir döngü doğru orantılı yardımcı olur.", // Roughly half. Distance helps, but a smaller loop helps in direct proportion.
  "wc0k0f": "Bir bastırıcı darbenin tamamını soğurmaz: akımı kaynak empedansı sınırlar ve enerjinin çoğunu o alır.", // A suppressor does not absorb the whole surge: the source impedance limits the current and 
  "wcqh1d": "Aynı 2 kV'luk darbe 2 Ω yerine 12 Ω üzerinden geliyor. Varistör ne kadar enerji soğurmalı?", // The same 2 kV surge arrives through 12 Ω instead of 2 Ω. How much energy must the varistor
  "1bjxzo2": "Yaklaşık altıda biri: akım o kadar küçülür, kenetleme gerilimi ise az değişir.", // About one sixth: the current is that much smaller, while the clamping voltage changes litt
  "1g5tb34": "Yakın ve uzak alan arasındaki sınır frekansla kayar: yarım dalga boyu, yarım uzaklık.", // The boundary between near and far field moves with frequency: half the wavelength, half th
  "m709wj": "100 MHz'ten 200 MHz'e çıkın. Uzak alan şimdi nerede başlar?", // Go from 100 MHz to 200 MHz. Where does the far field begin now?
  "d2maz1": "Yarı uzaklıkta, 24 cm'de.", // At half the distance, 24 cm.
  "fmf5qv": "Bir sınır; uzaklığı, dedektörü ve bant genişliği olmadan hiçbir şey ifade etmez.", // A limit means nothing without its distance, its detector and its bandwidth.
  "wbgyfa": "10 m yerine 3 m'de ölçün. B sınıfı sınırı ne kadar değişir?", // Measure at 3 m instead of 10 m. How much does the Class B limit change?
  "8eoqqx": "10 dB yükselir. Alan 1/uzaklık ile azalır, bu 20·log(10/3) = 10,5 dB ederdi; CISPR 32 ise 3 m sınırlarını 40 ve 47 dBµV/m olarak yuvarlar.", // It rises by 10 dB. The field falls as 1/distance, which would be 20·log(10/3) = 10.5 dB, and CISPR 32 rounds its 3 m lim
  "16brhry": "Uygunluğu ancak tüm zincirin gürültü tabanı sınırın epey altındaysa kanıtlayabilirsiniz.", // You can only prove compliance if the noise floor of the whole chain is well below the limi
  "gfpnom": "Antene 20 dB'lik bir ön yükselteç ekleyin. Sistemin gürültü tabanı ne kadar iner?", // Add a 20 dB preamplifier at the antenna. How far does the noise floor of the system drop?
  "1mh1hu2": "Neredeyse 19 dB. Zincirin gürültüsünü ilk yükselteç belirler, bu yüzden yeri kablo kaybından öncedir. Okuma aynı tutulup kazanç çıkarıldığı için alan şimdi 20 dB daha düşük görünür.", // Almost 19 dB. The first amplifier sets the noise of the chain, so it belongs before the ca
  "cyrsbq": "Yarı tepe taraması yavaştır, çünkü dedektör her adımda zaman ister; bu yüzden önce tepe ile tarayın.", // A quasi-peak scan is slow because the detector needs time at every step, so scan with peak
  "13gevjn": "480 ms yarı tepe yerine 20 ms tepe dedektörüyle tarayın. Ne kadar sürer?", // Scan with a 20 ms peak detector instead of 480 ms of quasi-peak. How long does it take?
  "zwmynx": "53 dakika yerine yaklaşık 2 dakika. Tepe hiçbir zaman yarı tepeden düşük okumaz, bu yüzden yavaş dedektör yalnızca birkaç kritik frekansta gerekir.", // About 2 minutes instead of 53. Peak never reads lower than quasi-peak, so only the few cri
  "1m1rhn": "Testi geçen tek bir örnek seri hakkında az şey kanıtlar: birimler arasındaki dağılım da pay ister.", // One sample that passes proves little about a series: the spread between units needs margin
  "v2aloc": "Aynı ortalama ve dağılımla 5 yerine 3 birim ölçün. Ne kadar daha fazla pay gerekir?", // Measure 3 units instead of 5, with the same mean and spread. How much more margin do you n
  "e7whds": "Üçte bir daha fazla. Daha az örnekle dağılım hakkında daha az şey bilirsiniz ve bunu k katsayısı karşılar.", // A third more. With fewer samples you know less about the spread, and the factor k makes up
  "1lqkble": "Harmonikler ne kadar güçlü?", // How strong are the harmonics?
  "1xgj6kd": "2 ns kenarlı 25 MHz'lik bir saat 30 mA anahtarlar. 11. harmonik hâlâ temel bileşenin yaklaşık yirmide biridir.", // A 25 MHz clock with 2 ns edges switches 30 mA. The 11th harmonic is still about a twentiet
  "1lycfrb": "Test antenine ne ulaşır?", // What reaches the test antenna?
  "9v2tq2": "İlk yerleşimde 4 cm² döngü, 2 cm toprak yolu ve 1 m kablo var. Her iki yoldan da B sınıfı sınırının üstünde.", // The first layout has a 4 cm² loop, 2 cm of ground track and a 1 m cable. It is over the Cl
  "1we6iv6": "Hangi yerleşime izin var?", // What layout is allowed?
  "16q8tua": "Soruyu tersine çevirin: bu saat için döngü ve toprak yolu ne kadar büyük olabilir?", // Turn the question around: how large may the loop and the ground track be for this clock?
  "1hdjngl": "Kablodaki bir ferrit ne ekler?", // What does a ferrite on the cable add?
  "girovk": "Kablo 75 MHz civarında en kötüdür. Bir ferrit halkadan geçen iki sarım orada işe yarar bir zayıflatma sağlar.", // The cable is worst near 75 MHz. Two turns through a sleeve give useful attenuation there.
  "y8d4xz": "Yeni kart geçer mi?", // Does the new board pass?
  "1i0p3om": "Düzlem üzerinde 0,5 cm² döngü, 3 mm toprak yolu ve ferrit ile tahmin sınırın yaklaşık 10 dB altındadır. Bu, tahminin belirsizliği kadardır; bu yüzden erkenden ölçüm yapın.", // With a 0.5 cm² loop over a plane, 3 mm of ground track and the ferrite, the estimate is about 10 dB below the limit. Tha
  "p5dv07": "Test bunu görebilir mi?", // Can the test see it?
  "6k2u6i": "Test düzeneğini denetleyin: bir ön yükselteçle gürültü tabanı, okumaya güvenecek kadar sınırın altındadır.", // Check the test setup: with a preamplifier the noise floor lies far enough below the limit 
  "y8ztz": "Seri de geçer mi?", // Will the series pass too?
  "yn84pl": "Üretimden alınan beş birimin dağılımı 2 dB. 80/80 kuralı bu dağılım için bir pay ekler ve hâlâ yer kalır.", // Five units from production spread by 2 dB. The 80/80 rule adds a margin for that spread, a
  "s5um74": "sınıra kalan pay", // margin to the limit
  "k32v0n": "sınırın üstündeki harmonikler", // harmonics over the limit
  "1uj294q": "Kâğıt üzerinde sınırın üstünde: hızlı kenarlar enerjilerini spektrumda fazla yukarı taşıyor.", // Over the limit on paper: the fast edges carry their energy too far up the spectrum.
  "1ljtao3": "Kablolu bir devre kartı test antenine doğru ışıma yapar ve bir alıcı saatin harmoniklerini sınırla karşılaştırır", // A circuit board with a cable radiates towards a test antenna, and a receiver sweeps the ha
  "1e4v4vs": "25 MHz saatli kart", // board with a 25 MHz clock
  "1tnnkwa": "1 m kablo", // 1 m cable
  "umc09h": "10 m'de anten", // antenna at 10 m
  "1vp6n2p": "B sınıfı sınırına göre alan [dBµV/m]", // Field against the Class B limit [dBµV/m]
  "16pukv8": "alıcı #", // receiver at #
  "1gczd1z": "sınıra en yakın nokta #", // closest to the limit at #
  "zj1abq": "Kâğıt üzerinde sınırın altında, ama pay tahminin belirsizliğinden küçük.", // Under the limit on paper, but with less margin than the uncertainty of the estimate.
  "nmbpvr": "Çok sessiz, ama kenarlar artık saat periyodunun büyük bir kısmını kaplıyor.", // Very quiet, but the edges now take up a large part of the clock period.
  "zi0zc5": "Bir sayıyı değiştirin ve test antenindeki alana ne yaptığını görün. Her hesaplayıcı, dayandığı fiziğin yanında durur; animasyonlar, küçük deneyler ve tasarım kurallarıyla.", // Change a number and see what it does to the field at the test antenna. Each calculator sit
  "2ow9c8": "7 adımda saatten uygunluğa", // From clock to compliance in 7 steps
  "jxk3kl": "Deneyin: saat kenarları ne kadar hızlı olabilir?", // Try it: how fast may the clock edges be?
  "w74hj3": "Yükselme ve düşme süresi", // Rise and fall time
  "5du32": "1 m kablolu küçük bir kartta 25 MHz'lik saat, 10 m'de en kötü durum. Tasarımları karşılaştırmak için bir tahmindir, test sonucu değildir. <a href=\"#emission\">Kendi kartınızı tahmin edin</a>", // A 25 MHz clock on a small board with a 1 m cable, worst case at 10 m. An estimate to compa
  "5cymcc": "Örnek: 7 adımda saatten uygunluğa", // Worked example: from clock to compliance in 7 steps
  "whttzz": "Saat kenarlarından seri üretime bir kontrol kartı. Her adım bir hesaplayıcıyı örnek değerlerle açar, kendi girdileriniz de saklanır.", // One controller board, from its clock edges to series production. Each step opens a calcula
  "15cxpvp": "Sürüm 1.4 · E. Tozlu", // Version 1.4 · by E. Tozlu
  "mqwbb6": "Bu menü tüm hesaplayıcıları konuya göre listeler, üst çubuğun altındaki satır ise geçerli konunun hesaplayıcılarını gösterir. Tur, spektrum hesaplayıcısında devam eder.", // This menu lists every calculator by topic, and the row below the top bar shows the calculators of the current topic. The
  // v1.5
  "5u6df4": "Harici kablolar", // External cables
  "3ho55k": "Şebeke beslemesi", // Mains supply
  "1pzb34n": "Metal ya da kaplamalı kasa", // Metal or coated case
  "9d9ios": "Analog girişler", // Analogue inputs
  "1xmzasb": "Seri üretim", // Series production
  "nhl5tt": "Planlama ve bölümleme", // Plan and partition
  "10hjhng": "Devreler ve bileşenler", // Circuits and components
  "jdnk33": "Kablolar", // Cables
  "1wsh9u": "Topraklama", // Grounding
  "w15tyo": "Filtreler ve koruma", // Filters and protection
  "1qoykkz": "Kasa ve ekranlama", // Case and shielding
  "njfxf": "Test ve üretim", // Test and production
  "rlfw1j": "Sonucunuz", // Your result
  "o6bvql": "Hesaplayıcı", // Calculator
  "5mau71": "Not", // Note
  "n6hn1l": "Açık", // Open
  "3bddjj": "Gerekmiyor", // Not needed
  "1welm89": "Açık madde yok.", // No open points.
  "yx8up9": "Geçerli olan her şey tamamlandı.", // Everything that applies is done.
  "11tqqpk": "Kontrol listesinin tüm işaretleri ve notları silinsin mi?", // Clear all marks and notes of the checklist?
  "1ryh8xf": "Tasarım kontrol listesinde:", // On the design checklist:
  "2ed3hr": "Kontrol listesi", // Checklist
  "1mb42im": "#/# tamamlandı", // # of # done
  "15i747n": "Tasarım başlamadan EMC hedefini belirleyin", // Set the EMC target before the design starts
  "1yuygam": "Ürünün karşılaması gereken standartları, sınıfı ve bağışıklık düzeylerini yazın. Sonraki her karar bunlara göre ölçülür.", // Write down the standards, the class and the immunity levels the product must meet. Every l
  "ot24nq": "Emisyonları yerleşimden önce tahmin edin", // Estimate the emissions before the layout
  "wpuwig": "Erken bir tahmin, değişiklik henüz ucuzken sorunun saatlerde mi, döngülerde mi, kablolarda mı olduğunu gösterir.", // An early estimate shows whether clocks, loops or cables are the problem, while a change is
  "ogulms": "Gürültülü, duyarlı ve arayüz devrelerini ayırın", // Separate noisy, sensitive and interface circuits
  "w39tc9": "Hangi devrelerin hızlı anahtarladığını, hangilerinin kolay bozulduğunu işaretleyin ve her gruba kartta kendi alanını verin.", // Mark which circuits switch fast and which are easily disturbed, and give each group its ow
  "xr377z": "Konektörleri tek yerde toplayın", // Group the connectors in one place
  "bwoiz8": "Tüm kablolar aynı kenardan çıktığında hiçbir gürültü akımı bir kablodan diğerine kartı geçmek zorunda kalmaz.", // When all cables leave at one side, no noise current has to cross the board from one cable 
  "h1eyxi": "İşi gören en yavaş kenarları kullanın", // Use the slowest edges that still work
  "1cs3pe6": "Yavaş lojik aileleri seçin ve veri hatlarının yükselme hızını sınırlayın. Harmoniklerin ne kadar yükseğe ulaşacağını kenar belirler.", // Choose slow logic families and limit the slew rate of data lines. The edge decides how far
  "1hv3w2q": "Hızlı saat ve veri hatlarına seri direnç koyun", // Put series resistors in fast clock and data lines
  "xxn5up": "Sürücüdeki küçük bir direnç kenarı yavaşlatır ve harmonikleri geri getiren çınlamayı söndürür.", // A small resistor at the driver slows the edge and damps the ringing that brings the harmon
  "1klg3kd": "Her entegreyi besleme bacaklarında dekuple edin", // Decouple every IC at its power pins
  "gh07xh": "Kısa bağlantılı küçük kondansatörler kullanın ki besleme empedansı hedefin altında kalsın.", // Use small capacitors with short connections, so that the supply impedance stays below the 
  "14p9b5p": "Analog bant genişliğini gerekenden yüksek tutmayın", // Keep analogue bandwidth no higher than needed
  "10ml1f8": "Radyo frekanslarına yanıt vermeyen bir devreyi bunlarla bozmak zordur. Geniş bantlı yükselteçlerin kararlılığını da denetleyin.", // A circuit that does not respond to radio frequencies is hard to upset with them. Check wid
  "1h5huqs": "Duyarlı analog girişleri filtreleyin", // Filter sensitive analogue inputs
  "d3rfan": "Bir direnç, ferrit ya da küçük kondansatör, radyo frekanslarını onları doğrultacak ilk yarı iletkenden uzak tutar.", // A resistor, a ferrite or a small capacitor keeps radio frequencies away from the first sem
  "1cabbsu": "Hiçbir giriş bacağını boşta bırakmayın", // Leave no input pin floating
  "10dbzlg": "Kullanılmayan girişleri 0 V'a ya da beslemeye bağlayın. Boştaki bir bacak alanları toplar ve kendiliğinden anahtarlayabilir.", // Tie unused inputs to 0 V or to the supply. A floating pin picks up fields and can switch b
  "1633akv": "Her işlemciye bir watchdog verin", // Give every processor a watchdog
  "6hvai9": "Bir boşalma ya da burst sonrasında program takılabilir. Watchdog, kullanıcının yardımı olmadan ürünü yeniden başlatır.", // After a discharge or a burst the program may hang. A watchdog restarts the product without
  "lg0jro": "Kenar tetiklemeli girişlerden kaçının ya da onları koruyun", // Avoid edge-triggered inputs, or protect them
  "1v4nr6n": "Onları tetiklemek için tek bir kısa darbe yeter. Düzeyi birden çok kez okuyun ya da hattı filtreleyin.", // One short pulse is enough to trigger them. Read the level more than once, or filter the li
  "s7r6d0": "Kesintisiz bir toprak düzlemi kullanın", // Use an unbroken ground plane
  "pm9zgk": "Böylece dönüş akımı tam yolunun altından akar. Bir boşluk kaçınılmazsa üzerinden hızlı yol geçmemelidir.", // The return current then flows right under its track. If a gap cannot be avoided, no fast t
  "duj05w": "Hızlı döngüleri izin verilen alan içinde tutun", // Keep fast loops within the allowed area
  "fqlrta": "Diferansiyel mod alanını döngü alanı belirler. Yerleşim bütçesi, lojiğiniz ve saatiniz için ne kadar büyük olabileceğini söyler.", // The loop area sets the differential mode field. The layout budget says how large it may be
  "fyiicc": "Kritik yolları tek bir düzlemin üzerinde, kenarından uzakta tutun", // Keep critical tracks over one plane, away from its edge
  "10ybw5z": "Başka bir düzleme geçen yol dönüş yolunu kaybeder. Düzlemin kenarından en az yol yüksekliğinin on katı kadar uzak durun.", // A track that changes to another plane loses its return path. Stay at least ten times the t
  "15iyzy5": "Duyarlı yolları hızlı olanlardan uzak tutun", // Keep sensitive tracks away from fast ones
  "1tpmu3w": "Uzaklık, düzlem üzerinde düşük yükseklik ve kısa paralel uzunluk karışmayı azaltır.", // Distance, a low height over the plane and a short parallel run all lower the crosstalk.
  "1b9sw4l": "Uzun hatları sonlandırın", // Terminate long lines
  "1t4a3pj": "Kritik uzunluktan uzun bir yol kenarlarını yansıtır. Onu hat empedansına uydurun.", // A track longer than the critical length reflects its edges. Match it to the line impedance
  "pxxeg2": "Anahtarlama düğümlerini küçük tutun", // Keep switching nodes small
  "1c8jvny": "Gerilimi hızlı değişen bir düğüm her kaçak kapasitanstan akım sürer. Ona gerekenden fazla bakır vermeyin.", // A node with a fast voltage swing drives current through every stray capacitance. Give it n
  "1n2ge5n": "Her bakır dolguyu 0 V'a bağlayın", // Connect every copper fill to 0 V
  "17yur2j": "Boştaki bir bakır alan gürültüyü engellemek yerine aktarır.", // A floating copper area passes noise on instead of blocking it.
  "1ttutki": "Toprak bacaklarını kart konektörlerine dağıtın", // Spread ground pins along board connectors
  "s3pdan": "Onları hızlı ve duyarlı sinyallerin yanına koyun ki her birinin yakınında bir dönüş yolu olsun.", // Place them next to the fast and the sensitive signals, so that each has a return path clos
  "pguymg": "Sinyal ve güç kablolarını ayrı tutun", // Keep signal and power cables apart
  "19pagjq": "Uzun bir paralel uzunluk gürültüyü birinden diğerine aktarır.", // A long parallel run couples noise from one into the other.
  "u5bnmk": "Kablo ekranlarını çepeçevre ve iki uçta bağlayın", // Connect cable screens all the way round, at both ends
  "igp9js": "Örgü kuyruğu endüktans ekler; yalnızca bir uçta bağlı bir ekran ise radyo frekanslarında pek işe yaramaz.", // A pigtail adds inductance, and a screen connected at one end only does little at radio fre
  "eq8ayj": "Hızlı ya da dengeli sinyal taşıyan çiftleri bükün", // Twist pairs that carry fast or balanced signals
  "up9gm3": "Komşu bükümler zıt gerilimler toplar ve bunlar birbirini götürür.", // Neighbouring twists pick up opposite voltages, which cancel.
  "c66nfb": "Ortak mod akımının aktığı yere ferrit takın", // Fit ferrites where common mode current flows
  "14ftyqq": "Ferritler kablonun rezonansını söndürür ve en çok ışıma yapan akımı azaltır.", // They damp the resonance of the cable and lower the current that radiates most.
  "a6mboj": "İç kabloları yarıklardan uzak, metale yakın tutun", // Keep internal cables away from slots and close to metal
  "j4n7ao": "Bir açıklığın yakınındaki kablo alanı içinden taşır.", // A cable near an opening carries the field through it.
  "kynt7y": "Toprak sistemini dönüş yolları olarak çizin", // Draw the ground system as return paths
  "70ifq0": "Toprak, akımın geri aktığı yerdir, yalnızca bir 0 V simgesi değil. Hangi akımın hangi yolu izleyeceğine erken karar verin.", // Ground is where the current flows back, not just a 0 V symbol. Decide early which current 
  "1ol9zyf": "Gürültülü ve duyarlı devreler ortak toprak bağlantısı kullanmasın", // Share no ground connection between noisy and sensitive circuits
  "a2r1um": "Bir devrenin akımı ortak kısımda bir gerilim oluşturur ve diğer devre bunu sinyal olarak görür.", // The current of one circuit makes a voltage across the shared part, and the other circuit s
  "1cybi4g": "Arayüzlere kendi temiz toprak alanını verin", // Give the interfaces their own clean ground area
  "46qm9r": "Filtreler ve kablo ekranları oraya bağlanır ve içinden lojik akımı geçmez.", // Filters and cable screens connect there, and no logic current flows through it.
  "pgrh4o": "Topraklama şeritlerini kısa ve geniş yapın", // Make earth straps short and wide
  "1wdgj3i": "Yüksek frekansta dirençleri değil, endüktansları önemlidir.", // At high frequency their inductance counts, not their resistance.
  "1wnq4nw": "İyi kalan metal temasları yapın", // Make metal contacts that stay good
  "j273d2": "Temas yüzeylerini boyadan uzak tutun, iletken bir kaplama verin ve birbirini aşındırmayan metalleri eşleştirin.", // Keep paint off the contact surfaces, give them a conductive finish, and pair metals that d
  "1e14n2b": "Bu ürün için bir şebeke filtresi planlayın", // Plan a mains filter for this product
  "ha65c": "Gerekeceğini varsayın ve onu 50 Ω için değil, cihazınızın empedansları için tasarlayın.", // Assume that you need one, and design it for the impedances of your equipment, not for 50 Ω
  "1ijdgq0": "Y kondansatörlerinin toprak kaçağını denetleyin", // Check the earth leakage of the Y capacitors
  "1r9qca7": "Daha büyük kondansatörler daha iyi süzer, ama güvenlik içlerinden geçen akımı sınırlar.", // Larger capacitors filter better, but safety limits the current through them.
  "1dz3ytx": "Şebeke girişinin harmonik akımlarını denetleyin", // Check the harmonic currents of the mains input
  "1uwzz08": "Düzeltmesiz bir doğrultucu EN 61000-3-2 sınırlarını aşabilir.", // A rectifier without correction can exceed the limits of EN 61000-3-2.
  "1pt21c": "Her giriş ve çıkış hattını filtreleyin", // Filter every input and output line
  "18xrhhq": "Arayüz toprağına kondansatörler, ortak mod bobinleri ya da ikisini birden kullanın.", // Use capacitors to the interface ground, common mode chokes, or both.
  "10peja2": "Filtreleri tam konektörün yanına yerleştirin", // Place filters right at the connector
  "1675gef": "Filtre ile konektör arasındaki bir yol yeniden gürültü toplar. Filtreden önceki ve sonraki telleri ayrı tutun.", // A track between the filter and the connector picks up noise again. Keep the wires before a
  "1p9wk1p": "Her filtreye toprağa kısa bir yol verin", // Give every filter a short path to ground
  "175l13o": "Kondansatörler gürültüyü ancak toprak bağlantıları düşük endüktanslıysa saptırabilir.", // The capacitors can only divert noise if their ground connection has a low inductance.
  "1aiooi7": "Anahtarları, röleleri ve motorları uçlarında bastırın", // Suppress switches, relays and motors at their terminals
  "ilo4f0": "Gürültüyü teller yaymadan önce kaynağında durdurun.", // Stop the noise at its source, before the wires spread it.
  "5kf1zr": "Bağlantı noktalarını darbelere ve boşalmalara karşı koruyun", // Protect the ports against surges and discharges
  "32k2s9": "Devrenizin dayandığı değerin altında kenetleyen bir bastırıcı seçin ve onu kısa uçlarla bağlayın.", // Choose a suppressor that clamps below what your circuit withstands, and connect it with sh
  "awnv5q": "En büyük yarığı ya da ek yerini bulun", // Find the largest slot or seam
  "pxs2l3": "Ekranlamayı metal değil, en uzun açıklık belirler. Onu yarım dalga boyunun çok altında tutun.", // The longest opening decides the shielding, not the metal. Keep it far below half a wavelen
  "1jv0c78": "Çok sayıda küçük havalandırma deliği kullanın", // Use many small ventilation holes
  "1ywp5pf": "Birkaç büyük delik kadar hava geçirir ve daha çok alanı tutarlar.", // They let the same air through as a few large ones and hold back more field.
  "1b3y7e9": "Panelleri tüm ek boyunca birleştirin", // Join panels along the whole seam
  "1yhym44": "İletken contalar ya da sık aralıklı vidalar kullanın. İki temas arasındaki her boşluk bir yarıktır.", // Use conductive gaskets or closely spaced screws. Every gap between two contacts is a slot.
  "1xff490": "Kasanın rezonanslarını denetleyin", // Check the case for resonances
  "mwkfjk": "Bir kasa, rezonanslarında içerideki alanı güçlendirebilir. Kart ile kasa arasında birkaç bağlantı yardımcı olur.", // At its resonances a case can strengthen the field inside. Several connections between boar
  "wpff5l": "0 V'un kasaya nerede bağlanacağına karar verin", // Decide where 0 V connects to the case
  "19o402q": "Noktaları bilinçli seçin ve doğru akım için mi, yalnızca radyo frekansları için mi bağlayacaklarına karar verin.", // Choose the points on purpose, and decide whether they connect for DC or only for radio fre
  "1lnxtzk": "Plastik kasayı iletken kaplamaya hazırlayın", // Prepare a plastic case for a conductive coating
  "199qtpb": "Testler ekran gerektiğini gösterebilir; bu yüzden kararı kalıp yapılmadan önce verin.", // Decide this before the mould is made, in case the tests show that you need a shield.
  "1pyqhs3": "Erken ve sık test edin", // Test early and often
  "1i80hys": "Test laboratuvarını beklemek yerine her prototipi yakın alan probu ya da akım pensi gibi basit araçlarla denetleyin.", // Check each prototype with simple means, such as a near-field probe or a current clamp, ins
  "e50qwp": "Test düzeneğinizin sınırı görebildiğini denetleyin", // Check that your test setup can see the limit
  "pt03uc": "Alıcının, kablonun ve antenin gürültü tabanı sınırın epey altında olmalıdır.", // The noise floor of receiver, cable and antenna must lie well below it.
  "14l7oxs": "Bir prototipte boşalma, burst ve darbe deneyin", // Try discharges, bursts and surges on a prototype
  "wrezmy": "Yalnızca hasara değil, yeniden başlamalara ve yanlış verilere de bakın.", // Look for resets and wrong data, not only for damage.
  "9lslq": "Seri üretim için pay planlayın", // Plan a margin for series production
  "1udqmx1": "Birimler birbirinden farklıdır. 80/80 kuralı bu dağılımın ne kadar pay gerektirdiğini söyler.", // Units differ from each other. The 80/80 rule says how much margin that spread needs.
  "cuwdda": "Her EMC önleminin nedenini kaydedin", // Record why each EMC measure is there
  "1vn35sq": "Yoksa sonraki bir maliyet düşürme çalışması onu kaldırabilir.", // Otherwise a later cost reduction may remove it.
  "11eyg47": "Tasarım kontrol listesi", // Design checklist
  "70sa5h": "Listeyi temizle", // Clear the checklist
  "zxdw3n": "Listeyi yazdır", // Print the checklist
  "12eesr8": "Yerleşim kesinleşmeden önce bu maddeleri gözden geçirin. Tamamlananları işaretleyin, nedenini not edin ve hesaplayıcılardaki kendi sonuçlarınızı ilgili maddelerin yanında görün.", // Go through these points before the layout is frozen. Mark what is done, note why, and see 
  "1f0rhm5": "Ürününüzde olanlar", // Your product has
  "y8csbi": "Proje", // Project
  "1qcg6mb": "Yalnızca açık maddeleri göster", // Show open points only
  "17mub94": "İşaretleriniz ve notlarınız bu tarayıcıda kalır ve tasarım dosyasına kaydedilir. Maddeler <i>EMC for Product Designers</i> kitabının Ek A ve 11.2.4 bölümünden kendi sözcüklerimizle aktarılmış, birkaç iyi uygulama maddesi eklenmiştir. Tamamlanan bir liste uygunluk testinin yerini tutmaz.", // Your marks and notes stay in this browser and are saved in the design file. The points are
  "1s16lak": "İlk plandan seri üretime: neye karar verilecek, ne denetlenecek ve hangi hesaplayıcı yardımcı olur.", // From the first plan to series production: what to decide, what to check, and which calcula
  // v1.6
  "eeikfo": "Diğer cihazların ürün standartlarının (CISPR 11, CISPR 14-1, CISPR 25) kendi sınırları vardır. MIL-STD-461H askeri sınırlarının kendi sayfası vardır. Ürününüz için geçerli baskıyı kontrol edin.", // Product standards for other equipment (CISPR 11, CISPR 14-1, CISPR 25) have their own limi
  "1nj4uof": "En düşük gürültü frekansı", // Lowest noise frequency
  "7jo24i": "Genellikle anahtarlama frekansı. Pay buradan yukarısı için denetlenir; CISPR sınırları 150 kHz'de, CE102 10 kHz'de başlar.", // Usually the switching frequency. The margin is checked from here up; CISPR limits start at
  "p88izp": "MIL-STD-461H CE102, 28 V besleme", // MIL-STD-461H CE102, 28 V supply
  "18c84s0": "MIL-STD-461H CE102, 115 V besleme", // MIL-STD-461H CE102, 115 V supply
  "qnc75f": "MIL-STD-461H CE102, 220 V besleme", // MIL-STD-461H CE102, 220 V supply
  "f23h8o": "MIL-STD-461H CE102, 270 V besleme", // MIL-STD-461H CE102, 270 V supply
  "17er09j": "MIL-STD-461H CE102, 440 V besleme", // MIL-STD-461H CE102, 440 V supply
  "kj7jep": "28 V askeri besleme, 100 kHz, CE102'ye göre", // 28 V military supply, 100 kHz, against CE102
  "k9ncj9": "Kitap: 13.2.3.2 (tipik şebeke filtresi, Şekil 13.25, Şekil 13.26), 13.2.3.4 (empedansa karşı araya girme kaybı, Şekil 13.27), Ek D.6 (filtreler). LISN: CISPR 16-1-2. CE102: MIL-STD-461H, Şekil CE102-1.", // Book: 13.2.3.2 (typical mains filter, Fig. 13.25, Fig. 13.26), 13.2.3.4 (insertion loss ag
  "7iy4yt": "CE# sınırı", // CE# limit
  "cte07u": "CE# sınırına en kötü pay", // Worst margin to the CE# limit
  "10y56f6": "Askeri sınırlar: MIL-STD-461H", // Military limits: MIL-STD-461H
  "1d4blzv": "MIL-STD-461H", // MIL-STD-461H
  "lfit8y": "MIL-STD-461H'nin uçak, gemi, denizaltı, kara ve uzay donanımı için RE102 ve CE102 emisyon sınırları ile RS103 ve CS114 test seviyeleri ve bunların gerektirdiği ekranlama ve filtreleme.", // Emission limits RE102 and CE102 and test levels RS103 and CS114 of MIL-STD-461H for aircra
  "kbj6nl": "Askeri donanım 1 m'de, tepe dedektörüyle ve yakındaki radyo vericilerine karşı test edilir. Platformu seçin; bunun ne kadar sıkı olduğunu ve devrenizin ne kadar ekranlama gerektirdiğini görün.", // Military equipment is tested at 1 m, with a peak detector, and against radio transmitters 
  "ye3aoi": "Platform", // Platform
  "1vvgpzw": "Kullanıldığı yer", // Where it is used
  "ri64k4": "Sabit kanatlı uçak, dışarıda", // Fixed-wing aircraft, external
  "1364aaq": "Sabit kanatlı uçak, içeride, 25 m veya daha uzun", // Fixed-wing aircraft, internal, 25 m or longer
  "co5ro0": "Sabit kanatlı uçak, içeride, 25 m'den kısa", // Fixed-wing aircraft, internal, shorter than 25 m
  "tqtuz": "Helikopter, dışarıda", // Helicopter, external
  "1p8a345": "Helikopter, içeride", // Helicopter, internal
  "ssn6uk": "Gemi, güverte üstü veya güverte altında açıkta", // Ship, above deck or exposed below deck
  "15aqerk": "Metal gemi, güverte altı", // Metal ship, below deck
  "lnjl3m": "Metal olmayan gemi, güverte altı", // Non-metallic ship, below deck
  "1g4ijdj": "Denizaltı, basınç gövdesinin dışında", // Submarine, outside the pressure hull
  "1vg9hkq": "Denizaltı, basınç gövdesinin içinde", // Submarine, inside the pressure hull
  "r54v5g": "Kara, hareketli", // Ground, mobile
  "j5fr4c": "Kara, sabit", // Ground, fixed
  "1hrh82t": "Uzay", // Space
  "1eklb0k": "Kuvvet", // Service
  "afx16s": "Kara Kuvvetleri", // Army
  "9w638x": "Deniz Kuvvetleri", // Navy
  "1b3cx78": "Hava Kuvvetleri", // Air Force
  "lg83d4": "Besleme gerilimi", // Supply voltage
  "1nnrmap": "İki satır arasındaki bir gerilim için düşük olan satır güvenli seçimdir.", // For a voltage between two rows, the lower row is the safe choice.
  "4yup1y": "Cihazınız", // Your equipment
  "1r04nux": "1 m'deki alanı, tepe", // Its field at 1 m, peak
  "14jl3uc": "Devrenin ekransız dayandığı alan", // Field the circuit withstands without a shield
  "1ii1cwf": "Devrenin filtresiz dayandığı kablo akımı", // Cable current the circuit withstands without a filter
  "1rxpmcg": "Kara Kuvvetleri aracı, 28 V", // Army vehicle, 28 V
  "4mj9i3": "Helikopter, dış donanım", // Helicopter, external equipment
  "12v2ye0": "Büyük nakliye uçağı, içeride, Hava Kuvvetleri", // Large transport aircraft, inside, Air Force
  "dhay3a": "Metal gemi, güverte altı, 440 V", // Metal ship, below deck, 440 V
  "8ed11t": "Uzay aracı birimi, 28 V", // Spacecraft unit, 28 V
  "80t7m0": "Tasarımı belirleyen dört gereksinim", // Four requirements that shape the design
  "12eyreu": "<b>RE102</b>, cihazın ve kablolarının yaydığı elektrik alanını sınırlar. Anten 1 m uzaktadır, çünkü bir araçta veya uçakta radyo anteni de bu kadar yakın olabilir. Sınır platforma bağlıdır: antenlerin cihazı doğrudan gördüğü yerde en düşüktür.", // <b>RE102</b> limits the electric field the equipment and its cables radiate. The antenna s
  "1ygw34y": "<b>CE102</b>, besleme hatlarındaki gürültü gerilimini 10 kHz ile 10 MHz arasında sınırlar; ölçüm 50 µH'lik bir LISN'de yapılır. Temel eğri 28 V içindir; daha yüksek besleme gerilimlerine 6 ile 12 dB fazlası tanınır. Standardın gerekçesine göre x dBµV taşıyan bir besleme hattı, 10 MHz'e kadar çubuk antende yaklaşık x − 40 dBµV/m üretir; bu yüzden zayıf bir filtre RE102'yi de aşırabilir.", // <b>CE102</b> limits the noise voltage on the power leads from 10 kHz to 10 MHz, measured a
  "1w5a6td": "<b>RS103</b> cihazın dayanması gereken alandır, <b>CS114</b> ise kablolarına enjekte edilen radyo frekansı akımıdır. İkisi de 1 kHz'de, %50 görev oranıyla darbe modülasyonludur.", // <b>RS103</b> is the field the equipment must withstand, <b>CS114</b> the radio-frequency c
  "xa5wo3": "Gösterilen ekranlama ve filtreleme, test seviyesi ile devrenizin dayandığı değer arasındaki yalın orandır. Toleranslar için bir pay ekleyin. CS114 düzeneğinde kalibre edilen akım, kablonuzdaki akımla tam aynı değildir.", // The shielding and filtering shown are the plain ratio between the test level and what your
  "c20k5y": "CISPR ile karşılaştırma", // Comparing with CISPR
  "164vauj": "Kesikli CISPR 32 çizgisi 1/d kuralıyla 1 m'ye çevrilmiştir. Bu yalnızca kaba bir karşılaştırmadır: dedektörler ve bant genişlikleri farklıdır ve 1 m'de anten düşük frekanslarda yakın alandadır. Aynı nedenle uzak alana dayalı bir emisyon tahmini RE102 ile doğrudan karşılaştırılmamalıdır.", // The dashed CISPR 32 line is converted to 1 m with the 1/d rule. That is only a rough compa
  "1rpl4y9": "Sayıların kaynağı", // Where the numbers come from
  "1tz3b3f": "RE102: Şekil RE102-1 ile RE102-4 arası. Denizaltı eğrisinin 0,8 MHz yakınındaki köşesi şekilden okunmuştur.", // RE102: Figures RE102-1 to RE102-4. The corner of the submarine curve near 0.8 MHz is read 
  "mbd0hr": "CE102: Şekil CE102-1.", // CE102: Figure CE102-1.
  "m9krg7": "RS103: Tablo XI. CS114: Tablo VI ve Şekil CS114-1.", // RS103: Table XI. CS114: Table VI and Figure CS114-1.
  "1lsfdm5": "Alıcı bant genişliği: Tablo II.", // Receiver bandwidth: Table II.
  "pltxnw": "Hangi gereksinimlerin geçerli olduğuna sözleşme karar verir ve sınırları değiştirebilir. Bu sayfa 19 gereksinimin 4'ünü kapsar. Denizaltının üst yapısındaki ve uçak gemisinin hangar güvertesindeki donanım için, standardın tablolarının altında verilen ayrı kurallar vardır.", // The contract decides which requirements apply and may change the limits. This page covers 
  "dwpvm3": "Kaynak: MIL-STD-461H, 17 Nisan 2026, bölüm 4.3.10, 5.5, 5.12, 5.18, 5.21 ve Ek A.", // Source: MIL-STD-461H, 17 April 2026, sections 4.3.10, 5.5, 5.12, 5.18, 5.21 and Appendix A
  "6jakvx": "RE#: ışınım emisyonları", // RE#: radiated emissions
  "spvgqo": "# uzaklıktaki alan [dBµV/m]", // Field at # [dBµV/m]
  "lbsr9y": "RE# sınırı", // RE# limit
  "c7wyt5": "CISPR # Sınıf B, # uzaklıkta", // CISPR # Class B at #
  "aloawr": "Sizinki", // Yours
  "1h3lj3i": "CE#: besleme hatlarındaki gürültü", // CE#: noise on the power leads
  "7bn7ug": "LISN'deki gerilim [dBµV]", // Voltage at the LISN [dBµV]
  "p18188": "CISPR # Sınıf B, yarı tepe", // CISPR # Class B, quasi-peak
  "1nes5tk": "RS#: dayanılması gereken alan", // RS#: field to withstand
  "bgwaik": "Alan şiddeti [V/m]", // Field strength [V/m]
  "1u19ya9": "RS# seviyesi", // RS# level
  "u92bx7": "Ekransız devreniz", // Your circuit without a shield
  "hxemw1": "CS#: kablolara enjekte edilen akım", // CS#: current injected into cables
  "112baza": "Akım [dBµA]", // Current [dBµA]
  "x61sqe": "CS# seviyesi", // CS# level
  "1i0w1bk": "Filtresiz devreniz", // Your circuit without a filter
  "131xnm0": "Gereksinim", // Requirement
  "17uumi7": "# için seviye", // Level at #
  "7ni5db": "RE#, ışınım emisyonları", // RE#, radiated emissions
  "ljcjrn": "CE#, iletim emisyonları", // CE#, conducted emissions
  "qq7jiu": "RS#, alana karşı bağışıklık", // RS#, radiated susceptibility
  "fkymx8": "CS#, kabloya enjeksiyon", // CS#, cable injection
  "1l84irv": "RS#, # üzerinde, Hava Kuvvetleri için ayrıca # altında isteğe bağlıdır: orada yalnızca sözleşme isterse geçerlidir.", // RS# is optional above #, and for the Air Force also below #: it applies there only if the 
  "1oze7n1": "# uzaklıkta, #, tepe", // at #, #, peak
  "yqpjdj": "Cihazınızın payı", // Margin of your equipment
  "ui0ws4": "RE# sınırının altında", // below the RE# limit
  "1o6orle": "RS#: #/m", // RS#: #/m
  "ya9ek9": "Gereken kablo filtrelemesi", // Cable filtering needed
  "1pj9vkr": "CS#: #", // CS#: #
  "j9nzwx": "Alıcı bant genişliği", // Receiver bandwidth
  "1uqla2c": "# dB bant genişliği, tepe dedektörü", // # dB bandwidth, peak detector
  "pgpkm7": "CS#, #–# aralığını kapsar", // CS# covers #–#
  "w9gh38": "Tüm besleme kablosu, ortak mod", // Whole power cable, common mode
  "wnkh18": "RS#, # frekansında başlar", // RS# starts at #
  "11lf2ri": "# besleme, tepe", // # supply, peak
  "bfv5vk": "# ile # arasında geçerli", // applies from # to #
  "1ux34ak": "RS#: #/m, burada isteğe bağlı", // RS#: #/m, optional here
  "1wgwzzx": "RE# sınırının üzerinde", // over the RE# limit
  "wfmxqm": "bu kuvvet ve platform için belirtilmemiş", // not specified for this service and platform
  "1qkzx4h": "Aynı cihaz bir platformda sınırı karşılayıp başka birinde 20 dB aşabilir; bu yüzden önce platformu kesinleştirin.", // The same equipment can meet the limit on one platform and miss it by 20 dB on another, so 
  "1liii2m": "Cihaz bir Kara Kuvvetleri aracından bir Hava Kuvvetleri kara tesisine taşınıyor. RE102 sınırı ne kadar değişir?", // The unit moves from an Army vehicle to an Air Force ground site. How much does the RE102 l
  "1tz8unq": "20 dB yükselir. Kara Kuvvetleri donanımı kendi radyo antenlerinin yanında çalışır, bu yüzden sınırı çok daha düşüktür.", // It rises by 20 dB. Army equipment works next to its own radio antennas, so its limit is fa
  "qnre0q": "Bunun yerine bir helikopterin dışına, 200 V/m alana takın. Devre ne kadar daha fazla ekranlama ister?", // Mount it outside a helicopter instead, in 200 V/m. How much more shielding does the circui
  "m4de5c": "12 dB daha fazla: alan, kara donanımı için geçerli 50 V/m'nin dört katıdır.", // 12 dB more: the field is four times higher than the 50 V/m for ground equipment.
  "1tf4f6e": "Sürüm 1.9 · E. Tozlu", // Version 1.9 · by E. Tozlu
  "86m6ow": "Mühendisler, tasarımcılar ve öğrenciler için ücretsiz, tarayıcı tabanlı bir elektromanyetik uyumluluk tasarım hesaplayıcıları seti: dB ve alan dönüşümleri, sivil ve askeri emisyon sınırları, saat ve anahtarlama kenarlarının spektrumu, PCB döngülerinden ve kablolardan ışınım emisyonu tahminleri, DC-DC dönüştürücülerin gürültüsü, izin verilen döngü alanı ve yol uzunluğu, PCB endüktansı ve hat empedansı, dekuplaj, karışma, LC filtreler, ferritler, ekranlama, kasa rezonanslarıyla havalandırma ızgaraları, yakın ve uzak alanlar, alandan kabloya kuplaj, ölçülen bir dalga biçiminin spektrumu, şebeke filtreleri, geçici olay bastırıcıları, şebeke harmonikleri, şebeke kaçak akımı ve kırpışma, ESD, burst ve surge darbeleri, ölçüm zinciri, alıcı tarama süresi ve üretim için 80/80 kuralı. Tüm hesaplamalar tarayıcınızda çalışır ve her hesaplayıcı denklemlerini gösterir. Tasarımlar bir dosyaya kaydedilip oradan açılabilir. Her hesaplayıcının bir paylaşım bağlantısı ve yazdırılabilir bir raporu vardır; arayüz İngilizce, Almanca, Felemenkçe, Türkçe ve İspanyolca olarak kullanılabilir.", // A free, browser-based set of design calculators for electromagnetic compatibility, for engineers, designers and students
  "8cu8ky": "Modeller EMC tasarımı üzerine açık literatürü, esas olarak Tim Williams'ın <i>EMC for Product Designers</i> kitabının 4. baskısını (Newnes/Elsevier, 2007) izler. Bölüm numaraları bu kitaba atıfta bulunur. Sınır çizgileri CISPR 32 / EN 55032, FCC Part 15 ve MIL-STD-461H'nin güncel baskılarından alınmıştır. Şekiller yeniden çizilmiş ve metin yeniden ifade edilmiştir. Yazar, yayıncı veya standart kuruluşlarıyla bağlantılı değildir ve onlar tarafından onaylanmamıştır.", // The models follow the public literature on EMC design, mainly <i>EMC for Product Designers
  "yr0bru": "Büyük olasılıkla sınırın üstünde: aşım, ±# dB belirsizlikten büyük.", // Likely over the limit: the excess is larger than the ±# dB uncertainty.
  "lxynct": "Büyük olasılıkla sınırın altında: pay, ±# dB belirsizlikten büyük.", // Likely under the limit: the margin is larger than the ±# dB uncertainty.
  "weei2r": "Karar vermek için çok yakın: tahminin belirsizliği ±# dB veya daha fazla.", // Too close to call: the estimate is uncertain by ±# dB or more.
  "nr3cmq": "Daha az girdi göster", // Show fewer inputs
  "adlsh1": "Tüm girdileri göster (+#)", // Show all inputs (+#)
  "8pjvv": "Grafik", // Chart
  "yq877z": "en yüksek", // highest
  "1ska4zf": "en düşük", // lowest
  "1dr8mv5": "İşaretli", // Marked
  "il8y6e": "Bu konunun hesaplayıcıları", // Calculators of this topic
  "u9hmxx": "İçeriğe geç", // Skip to the content
  "1ynk7kh": "DC-DC dönüştürücü: buck ve boost", // DC-DC converter: buck and boost
  "1tt3q6a": "DC-DC dönüştürücü", // DC-DC converter
  "31g6lh": "Bir buck veya boost dönüştürücü ve sınırlar: giriş filtresinden çıkan dalgalılık, sıcak döngünün ve anahtarlama düğümünün alanı, çınlama ve snubber devresi, ve filtreyle dönüştürücünün kararlı kalıp kalmadığı.", // A buck or boost converter against the limits: the ripple that leaves through the input filter, the field of the hot loop
  "1wg6oiw": "Anahtarlamalı bir dönüştürücü çoğu zaman karttaki en güçlü gürültü kaynağıdır. Hangi yolun belirleyici olduğunu ve giriş filtresinin, yerleşimin, kenarların ve snubber devresinin ne sağladığını görün.", // A switching converter is often the strongest noise source on a board. See which path decides, and what the input filter,
  "1uc6cz9": "Dönüştürücü türü", // Converter type
  "1oeppf3": "Dönüştürücü", // Converter
  "4s26si": "Buck (düşürücü)", // Buck (step-down)
  "101rfuf": "Boost (yükseltici)", // Boost (step-up)
  "15exjop": "Giriş gerilimi", // Input voltage
  "huxg96": "Çıkış gerilimi", // Output voltage
  "1yjhxrd": "Çıkış akımı", // Output current
  "1cb3r49": "Anahtarlama frekansı", // Switching frequency
  "pjggq5": "Anahtarın yükselme ve düşme süresi", // Rise and fall time of the switch
  "16opslv": "Dönüştürücü bobini", // Converter inductor
  "48ep2w": "Verim", // Efficiency
  "wmkpts": "Seramik giriş kondansatörleri, anma değeri", // Ceramic input capacitors, nominal
  "1g09148": "Giriş kondansatörleri", // Input capacitors
  "efhuud": "Çalışma geriliminde kalan kapasite", // Capacitance left at the working voltage
  "10c8mlv": "X5R ve X7R seramikler DC gerilim altında kapasite kaybeder, en çok da küçük kılıflar. Değeri parçanın DC-bias eğrisinden okuyun. C<sub>in</sub> ve filtre kondansatörü için geçerlidir.", // X5R and X7R ceramics lose capacitance under DC voltage, small sizes the most. Read it from the DC-bias curve of the part
  "cy9ok5": "seri dirençleri", // their series resistance
  "c6p8hw": "seri endüktansları", // their series inductance
  "uko2gj": "Giriş filtresi", // Input filter
  "1am47c9": "Var", // Fitted
  "deku7v": "Yok", // None
  "b1jq8r": "Filtre bobini", // Filter inductor
  "158sgux": "Seramik filtre kondansatörü, anma değeri", // Ceramic filter capacitor, nominal
  "bxu5jz": "Sönümleme kondansatörü (elektrolitik)", // Damping capacitor (electrolytic)
  "cgf2zr": "seri direnci", // its series resistance
  "1ls5c5y": "Filtre bobininin direnci", // Resistance of the filter inductor
  "1iozt6f": "Filtre bobininin sargı kapasitesi", // Winding capacitance of the filter inductor
  "11lusu3": "Sıcak döngü, alan", // Hot loop, area
  "1woj3tr": "Yerleşim", // Layout
  "g21jxe": "Sıcak döngü, endüktans", // Hot loop, inductance
  "1xp5y6l": "Anahtarlama düğümündeki kapasite", // Capacitance at the switch node
  "1wo1iz3": "Sıcak döngü, direnç", // Hot loop, resistance
  "15gutqr": "Anahtarlama düğümünün çevreye kaçak kapasitesi", // Stray capacitance of the switch node to the surroundings
  "2ykcht": "RC snubber", // RC snubber
  "4jcen2": "Anahtarlama düğümünde snubber", // Snubber at the switch node
  "kb2p84": "Snubber kondansatörü", // Snubber capacitor
  "1jebwxr": "Snubber direnci", // Snubber resistor
  "18j5iqy": "12 V’tan 3.3 V’a, 3 A, 500 kHz, giriş filtreli", // 12 V to 3.3 V, 3 A, 500 kHz with an input filter
  "1tsjipi": "Aynı dönüştürücü, filtresiz", // Same converter without the filter
  "1nx4j0p": "Kötü yerleşim: giriş kondansatörü anahtardan uzak", // Poor layout: input capacitor far from the switch
  "1aoizcz": "24 V’tan 5 V’a, 2 A, 400 kHz", // 24 V to 5 V, 2 A, 400 kHz
  "jauuoc": "Boost: 5 V’tan 12 V’a, 1 A, 600 kHz", // Boost: 5 V to 12 V, 1 A, 600 kHz
  "1t208rh": "Dönüştürücüden çıkan üç yol", // Three ways out of a converter
  "170frz2": "<b>Girişten.</b> Buck dönüştürücü akımını giriş kondansatörlerinden darbeler hâlinde çeker. Bu darbelerin harmonikleri kondansatörlerde bir dalgalılık gerilimi oluşturur ve bu gerilim besleme hattına akım sürer. Boost dönüştürücünün bobini giriştedir; bu yüzden küçük üçgen dalgalılığı olan düzgün bir akım çeker.", // <b>Through the input.</b> A buck converter takes its current from the input capacitors in pulses. The harmonics of these
  "fy3vqx": "<b>Sıcak döngüden.</b> Bu, akımın her kenarda sıçradığı döngüdür: buck için giriş kondansatörü, anahtar ve diyot; boost için çıkış kondansatörü, diyot ve anahtar. Alanıyla orantılı olarak küçük bir döngü gibi ışır.", // <b>From the hot loop.</b> This is the loop in which the current jumps at every edge: input capacitor, switch and diode i
  "mkhifi": "<b>Anahtarlama düğümünden.</b> Gerilimi, giriş (buck) veya çıkış (boost) geriliminin tamamı kadar sıçrar. Pikofaradın onda biri kadar bir kaçak kapasite, kablolar boyunca ortak mod akımı sürmeye yeter.", // <b>From the switch node.</b> Its voltage jumps by the full input (buck) or output (boost) voltage. A stray capacitance o
  "8s4urx": "Çınlama", // Ringing
  "10uq54w": "Sıcak döngünün endüktansı L<sub>p</sub> ile anahtarlama düğümünün kapasitesi C<sub>sw</sub> bir rezonans devresi oluşturur. Her kenar onu çınlatır ve bu frekansın yakınındaki harmonikler yükselir:", // The inductance L<sub>p</sub> of the hot loop and the capacitance C<sub>sw</sub> of the switch node form a resonant circu
  "60ldo0": "Y<sub>sw</sub>, C<sub>sw</sub> ile ona paralel snubber devresinin admitansıdır. Döngü akımı (V·Y<sub>sw</sub> + I)·H olur; V ve I, anahtarlanan gerilimin ve akımın trapezleridir. İki parça genlik olarak toplanır; bu en kötü durumdur.", // Y<sub>sw</sub> is the admittance of C<sub>sw</sub> with the snubber in parallel. The loop current is (V·Y<sub>sw</sub> +
  "fmjky9": "Filtre dönüştürücüyü bozar mı?", // Will the filter upset the converter?
  "33ylha": "Çıkışı regüle edilen bir dönüştürücü, giriş gerilimi yükselince daha az akım çeker. Filtreye negatif bir direnç gibi görünür. Filtrenin çıkış empedansı Z<sub>o</sub> buna yaklaşırsa ikisi birlikte salınır:", // A converter with a regulated output draws less current when its input voltage rises. To the filter it looks like a negat
  "1wb2czf": "En düşük giriş geriliminde ve tam yükte aralarında en az 6 dB hedefleyin. Z<sub>o</sub> tepesi, filtre bobininin giriş kondansatörleriyle rezonansa girdiği yerdedir; biraz seri dirençli bir sönümleme kondansatörü onu düşürür.", // Aim for at least 6 dB between them at the lowest input voltage and full load. The peak of Z<sub>o</sub> is where the fil
  "1l4i13": "Giriş kondansatörünü (buck) veya çıkış kondansatörünü (boost), kesintisiz bir toprak düzleminin üzerinde, anahtar ile diyotun hemen yanına yerleştirin. Böylece sıcak döngünün hem alanı hem endüktansı küçülür.", // Place the input capacitor (buck) or the output capacitor (boost) right next to the switch and the diode, over an unbroke
  "1dc653i": "Seramik kondansatörleri çalışma geriliminde kalan kapasiteye göre seçin. Kapasitenin yarıya inmesi her filtre katında 6 dB kaybettirir.", // Choose ceramic capacitors by the capacitance that is left at the working voltage. Half the capacitance costs 6 dB in eac
  "2ji1of": "Sönümleme için C<sub>d</sub> değerini seramik giriş kapasitesinin en az dört katı, seri direnci de √(L<sub>f</sub>/C<sub>in</sub>) civarında seçerek başlayın. Sıradan bir elektrolitik kondansatörde bu direnç çoğu zaman zaten vardır.", // For damping, start with C<sub>d</sub> at least four times the ceramic input capacitance and a series resistance near √(L
  "13ks284": "Snubber için R = √(L<sub>p</sub>/C<sub>sw</sub>) ve C<sub>sw</sub> değerinin üç-dört katı bir kondansatörle başlayın. Bedeli C·V²·f kadar güçtür.", // For a snubber, start with R = √(L<sub>p</sub>/C<sub>sw</sub>) and a capacitor of three to four times C<sub>sw</sub>. It 
  "8m8x0k": "Anahtarlama düğümünün bakırını küçük tutun ve bobinin dış sargı ucunu değil, iç sargı ucunu bu düğüme bağlayın.", // Keep the copper of the switch node small, and connect the inner end of the inductor winding to it, not the outer end.
  "1exoikv": "Bu, ±10 dB veya daha fazla belirsizliği olan bir tahmindir. Buck dönüştürücünün akım darbesi düz kabul edilir. Sıcak döngüden veya dönüştürücü bobininden doğrudan filtreye kuplajlanan alan, diyotun ters toparlanması, yayılı spektrum saat ve hafif yük modları hesaba katılmaz. Her harmonik, bir alıcının okuduğu gibi etkin değeriyle sayılır; emisyon tahmini sayfası kitaptaki gibi tepe değerleri kullanır ve bu 3 dB fazla verir.", // This is an estimate, uncertain by ±10 dB or more. The current pulse of the buck converter is taken as flat. The estimate
  "1nhqkyx": "CISPR 32 ve FCC Part 15 iletilen emisyon sınırlarını şebeke bağlantısı için koyar. DC girişte burada bir ölçüt olarak kullanılırlar. Taşıtların kendi sınırları vardır (CISPR 25); bunlar dahil değildir. İki LISN kolu 50 Ω // 50 µH değerindedir, her besleme hattında bir tane.", // CISPR 32 and FCC Part 15 set conducted limits for the mains port. On a DC input they serve here as a yardstick. Vehicles
  "17se59x": "Kitap: 12.1.5 (anahtarlamalı kaynaklar, yüksek di/dt döngüsü), 10.2.1 (döngü ve kablo, denk. 10.12, 10.13), Ek D.7 (trapez). Çınlama, filtre ve sönümleme: devre analizi; kararlılık ölçütü Middlebrook’a aittir.", // Book: 12.1.5 (switching supplies, high di/dt loop), 10.2.1 (loop and cable, eqs. 10.12, 10.13), App. D.7 (trapezoid). Ri
  "1hubysr": "Giriş filtresi, sıcak döngüsü ve anahtarlama düğümüyle dönüştürücü", // Converter with its input filter, the hot loop and the switch node
  "12cbb4y": "sıcak döngü", // hot loop
  "crqh77": "anahtarlama düğümü", // switch node
  "1tpvi0w": "snubber", // snubber
  "1rxh2u9": "İletilen, # – #", // Conducted, # to #
  "dolv7c": "Işınan, # – #", // Radiated, # to #
  "10mmf5u": "Sıcak döngü", // Hot loop
  "1fpkpff": "Anahtarlama düğümü ve kablo", // Switch node and cable
  "k349p0": "Işınan emisyon sınırı", // Radiated limit
  "sw1jjq": "Anahtarlama düğümünde yükselen kenar", // Rising edge at the switch node
  "78i57z": "Filtre ve dönüştürücü girişi", // Filter against the converter input
  "hzse7s": "Filtrenin çıkış empedansı", // Output impedance of the filter
  "czlxio": "Dönüştürücünün giriş direnci (negatif)", // Input resistance of the converter (negative)
  "1ebwd51": "Snubber ile", // With the snubber
  "1b49frh": "ışınan gürültü belirliyor", // set by the radiated noise
  "1niuyxc": "iletilen gürültü belirliyor", // set by the conducted noise
  "n0f8uk": "İletilen emisyon payı", // Conducted margin
  "18f2acb": "Işınan emisyon payı", // Radiated margin
  "1y9dpa8": "# (harmonik #), çoğunlukla giriş dalgalılığı", // at # (harmonic #), mostly input ripple
  "w40mwm": "# (harmonik #), çoğunlukla ortak mod", // at # (harmonic #), mostly common mode
  "1j01i8c": "# (harmonik #), çoğunlukla sıcak döngüden", // at # (harmonic #), mostly from the hot loop
  "co2t7d": "# (harmonik #), çoğunlukla anahtarlama düğümünden", // at # (harmonic #), mostly from the switch node
  "19rueqw": "anahtarlama düğümü en çok # olur", // the switch node peaks at #
  "gi7ajc": "Filtre kararlılığı", // Filter stability
  "1j070we": "R_in # / Z_o tepesi #; hedef # dB", // R_in # over the peak of Z_o, #; aim for # dB
  "18ar1mo": "filtre yok", // no filter fitted
  "n7ilce": "Giriş kondansatörü akımı", // Input capacitor current
  "1utkkzb": "etkin değer; dalgalılık #", // r.m.s.; ripple #
  "1hc6xr0": "Denenecek snubber", // Snubber to try
  "9mqvk2": "bedeli # olur", // would cost #
  "1grmnnz": "Snubber kaybı", // Snubber loss
  "fan5hq": "R için iyi bir başlangıç: #", // a good resistor to start with: #
  "1fmupqv": "Buck dönüştürücünün çıkışı giriş geriliminin altında olmalıdır", // A buck converter needs an output below its input voltage
  "r80apb": "Boost dönüştürücünün çıkışı giriş geriliminin üstünde olmalıdır", // A boost converter needs an output above its input voltage
  "xyf3g": "Kenarlar anahtarlama periyoduna sığmıyor", // The edges do not fit in the switching period
  "1sos7jv": "Giriş filtresi yalnızca girişten geleni durdurur: sıcak döngü ve anahtarlama düğümü onun yanından geçerek ışır.", // The input filter only stops what comes through the input: the hot loop and the switch node radiate past it.
  "1gwrpav": "Bu seramik kondansatörler 12 V’ta kapasitelerinin yalnızca yarısını korur. Anma değerine güvenseydiniz iletilen emisyon payı ne kadar artardı?", // At 12 V these ceramic capacitors keep only half of their capacitance. How much conducted margin would you see if you tru
  "lpp0eu": "Yaklaşık 8 dB fazla, ama hiçbiri gerçek değil. Kapasiteyi parçanın DC-bias eğrisinden alın.", // About 8 dB more, and none of it real. Take the capacitance from the DC-bias curve of the part.
  "5mwmdi": "Anahtarlama düğümüne bir RC snubber ekleyin. Işınan emisyon payı ne kadar artar?", // Fit an RC snubber at the switch node. How much does the radiated margin gain?
  "9kzdbw": "Yaklaşık 10 dB, çünkü en kötü harmonikler çınlama frekansındadır. Bedeli 72 mW.", // About 10 dB, because the worst harmonics sit at the ringing frequency. The price is 72 mW.
  "1sxlus8": "Tasarruf için sönümleme kondansatörünü çıkarın. Emisyonlar neredeyse değişmez, ama filtre dönüştürücüye hâlâ uyuyor mu?", // Leave out the damping capacitor to save money. The emissions hardly change, but does the filter still suit the converter
  "1pjdi12": "Hayır. Filtrenin rezonansı artık dönüştürücünün giriş direncinin üstüne çıkar ve besleme salınıma girebilir.", // No. The resonance of the filter now rises above the input resistance of the converter, and the supply can start to oscil
};
