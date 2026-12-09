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
  "kzs3eg": "Bağlantıyı paylaş", // Share link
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
  "1tq2yzn": "#'da # dB derecelendirilmiş katalog filtresi", // Catalogue filter rated # dB in #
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
  "1g1rk3m": "Her ürünün karşısında ölçüldüğü sınır çizgileri. Işınım sınırları, standartların kullandığı 1/d kuralıyla sizin ölçüm mesafenize çevrilir.", // The limit lines every product is measured against. Radiated limits are converted to your measuring distance with the 1/d rule the standards use.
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
  "l0omys": "1/d dönüşümü, standartların başka bir mesafedeki ölçüm için izin verdiği şeydir. Uzak alanı varsayar, bu yüzden düşük frekanslarda büyük bir ürüne yakınken iyimserdir.", // The 1/d conversion is what the standards allow for a measurement at another distance. It assumes the far field, so it is optimistic close to a large product at low frequencies.
  "1ywxmxn": "Sınıf A ve Sınıf B", // Class A and Class B
  "1koa619": "Sınıf B, evlerde, radyo ve TV alıcılarına yakın kullanılabilecek cihazlar içindir; Sınıf A yalnızca ticari ve endüstriyel yerler içindir ve yaklaşık 10 dB daha gevşektir. FCC sınıfları ABD'de aynı rolü oynar.", // Class B is for equipment that may be used in homes, close to radio and TV receivers; Class A is for commercial and industrial places only, and is about 10 dB more relaxed. The FCC classes play the same role in the USA.
  "195ydw1": "Kaynaklar", // Sources
  "oc7qxc": "CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Ek A: 30 MHz–6 GHz ışınım sınırları, AC şebeke girişindeki iletim sınırları.", // CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Annex A: radiated limits 30 MHz–6 GHz, conducted limits on the AC mains port.
  "shs6e7": "FCC 47 CFR Part 15: §15.109 ışınım, §15.107 iletim, §15.35 1 GHz üzerinde ortalama sınırının 20 dB üzerinde tepe sınırı.", // FCC 47 CFR Part 15: §15.109 radiated, §15.107 conducted, §15.35 peak limit 20 dB above the average limit above 1 GHz.
  "aw9upw": "Diğer cihazların ürün standartlarının (CISPR 11, CISPR 14-1, CISPR 25, MIL-STD-461) kendi sınırları vardır. Ürününüz için geçerli baskıyı kontrol edin.", // Product standards for other equipment (CISPR 11, CISPR 14-1, CISPR 25, MIL-STD-461) have their own limits. Check the edition that applies to your product.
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
  "dty49k": "#'den ölçüm mesafesine", // from # to the measuring distance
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
  "tdavmt": "Microstrip formülü yaygın kullanılır ama geniş yollarda (w/h yaklaşık 2'nin üzerinde) ve düşük empedanslarda doğruluğunu yitirir; kontrollü empedans çalışmaları için bir alan çözücü kullanın. Yol formülü Grover'ındır; diğerleri kitabın D ekinden alınmıştır.", // The microstrip formula is widely used but loses accuracy for wide tracks (w/h above about 2) and low impedances; use a field solver for controlled-impedance work. The track formula is Grover's; the others are from Appendix D of the book.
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
  "8542gf": "# uzunluk, #'de #", // # long, # at #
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
  "1niqc8y": "r = # için sınır # frekansında", // boundary at # for r = #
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
  "kbiw6y": "#'de # dBµA", // # dBµA at #
  "105095b": "Zarf köşeleri", // Envelope corners
  "1vw2mjz": "#/πτ · #/πtr (daha hızlı kenar)", // #/πτ · #/πtr (faster edge)
  "10fmwwt": "# harmoniği, # frekansında", // Harmonic # at #
  "1fq5l92": "Karşılaştırma şu kadar daha düşük", // Comparison is lower by
  "1u4kxli": "# harmoniğinde, # yerine # kenarlarla", // at harmonic #, edges of # instead of #
  "1u4gc04": "t_pd = #/cm; daha uzun yollar eşlenmiş bir hat gerektirir", // t_pd = #/cm; longer tracks need a matched line
  "1r7q6l2": "Harmonik genliği [dBµV]", // Harmonic amplitude [dBµV]
  "e35d61": "Gerilim [V]", // Voltage [V]
  "s65d41": "#'de # dBµV", // # dBµV at #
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
  "ndmy4s": "#'da # dBµV · # dBm", // # dBµV · # dBm in #
  "18j0oqt": "Yakın/uzak alan sınırı", // Near/far boundary
  "630fb0": "#'de λ = #", // λ = # at #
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
  "kr13ll": "Sürüm 1.0 · E. Tozlu", // Version 1.0 · by E. Tozlu
  "lzc6st": "Mühendisler, tasarımcılar ve öğrenciler için ücretsiz, tarayıcı tabanlı bir elektromanyetik uyumluluk tasarım hesaplayıcıları seti: dB ve alan dönüşümleri, emisyon sınırları, saat ve anahtarlama kenarlarının spektrumu, PCB döngülerinden ve kablolardan ışınım emisyonu tahminleri, izin verilen döngü alanı ve yol uzunluğu, PCB endüktansı ve hat empedansı, dekuplaj, LC filtreler, ekranlama ve kasa rezonanslarıyla birlikte havalandırma ızgaraları. Tüm hesaplamalar tarayıcınızda çalışır ve her hesaplayıcı denklemlerini gösterir. Tasarımlar bir dosyaya kaydedilip oradan açılabilir. Her hesaplayıcının bir paylaşım bağlantısı ve yazdırılabilir bir raporu vardır; arayüz İngilizce, Almanca, Felemenkçe, Türkçe ve İspanyolca olarak kullanılabilir.", // A free, browser-based set of design calculators for electromagnetic compatibility, for engineers, designers and students: dB and field conversions, emission limits, the spectrum of clock and switching edges, radiated emission estimates from PCB loops and cables, allowed loop area and track length, PCB inductance and line impedance, decoupling, LC filters, shielding, and ventilation grilles with the resonances of the case. All calculations run in your browser and every calculator shows its equations. Designs can be saved to and opened from a file. Every calculator has a share link and a printable report, and the interface is available in English, German, Dutch, Turkish and Spanish.
  "n6jtdk": "Modeller EMC tasarımı üzerine açık literatürü, esas olarak Tim Williams'ın <i>EMC for Product Designers</i> kitabının 4. baskısını (Newnes/Elsevier, 2007) izler. Bölüm numaraları bu kitaba atıfta bulunur. Sınır çizgileri CISPR 32 / EN 55032 ve FCC Part 15'in güncel baskılarından alınmıştır. Şekiller yeniden çizilmiş ve metin yeniden ifade edilmiştir. Yazar, yayıncı veya standart kuruluşlarıyla bağlantılı değildir ve onlar tarafından onaylanmamıştır.", // The models follow the public literature on EMC design, mainly <i>EMC for Product Designers</i>, 4th edition, by Tim Williams (Newnes/Elsevier, 2007). Section numbers refer to that book. Limit lines are taken from the current editions of CISPR 32 / EN 55032 and FCC Part 15. Figures are redrawn and the text is paraphrased. Not affiliated with or endorsed by the author, the publisher or the standards bodies.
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
};
