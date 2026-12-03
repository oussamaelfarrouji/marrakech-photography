/**
 * MARRAKECH PHOTOGRAPHY — Complete 8-Language Translations Pack
 * Provides full native UI, About, Booking, Legal, Category, and Series translations
 * for ES, DE, IT, PT, ZH plus shared Legal/Category/Series/Airbnb packs for EN, FR, AR.
 */
(function (root) {
  const SERIES_I18N = {
    en: {
      categories: { "All": "All", "Portraits": "Portraits", "Editorial": "Editorial", "Personal brand": "Personal brand", "Couples": "Couples", "Events": "Events" },
      series: {
        "velvet-tailoring": { title: "Tailored in Velvet", location: "Marrakech Salon", client: "Private editorial", note: "Cream pinstriped tailoring and wide-brim straw photographed in warm tungsten and velvet shadow." },
        "banquette-rose": { title: "Rosé at the Banquette", location: "Medina, Marrakech", client: "Private session", note: "An intimate five-frame afternoon portrait sequence in warm daylight beside framed monochrome prints." },
        "emerald-ivory": { title: "Ivory in the Emerald Salon", location: "Marrakech, Morocco", client: "Private session", note: "Three quiet evening frames pairing ivory knitwear against deep emerald walls and warm brass pendants." },
        "candlelit-couples": { title: "Candlelit Evenings", location: "Medina, Marrakech", client: "Private clients", note: "Couples and intimate dinner tables photographed unposed in warm candlelight and velvet rooms." },
        "noir-evening-gowns": { title: "Noir After Dusk", location: "Marrakech, Morocco", client: "Marrakech Nights", note: "Black lace, tailored blazers, and velvet armchairs captured across candlelit evening salons." },
        "vintage-library-notes": { title: "Notes from the Salon", location: "Medina, Marrakech", client: "Hospitality editorial", note: "Vintage rotary telephones, carved cedar counters, and sunlit gallery walls in classic Marrakech interiors." },
        "moorish-arch-duo": { title: "Under the Moorish Arch", location: "Medina, Marrakech", client: "Private clients", note: "Natural afternoon light filtering through carved wooden mashrabiya arches, palms, and warm Moroccan lanterns." },
        "men-of-marrakech": { title: "Gentlemen of the Medina", location: "Marrakech, Morocco", client: "Editorial portraits", note: "Character portraits of men across rooftops, brass lanterns, velvet bars, and gilded mirrors." },
        "red-fez-portraits": { title: "The Red Fez Series", location: "Medina Rooftops, Marrakech", client: "Marrakech Travelers", note: "Moroccan mint tea, crimson fez hats, and golden sunset light over the ochre rooftops of the Medina." },
        "marrakech-soiree": { title: "Nights of Celebration", location: "Marrakech, Morocco", client: "Private events", note: "Long candlelit tables, live Moroccan performances, and late-night toasts beneath hanging botanicals." },
        "champagne-velvet-muse": { title: "Champagne & Crimson", location: "Marrakech, Morocco", client: "Private editorial", note: "Warm amber lamplight, gilded mirrors, and evening silhouettes photographed in Marrakech's hidden bars." },
        "golden-hour-terrace": { title: "Golden Hour Terrace", location: "Medina Terraces, Marrakech", client: "Private sessions", note: "Late-afternoon sun pouring across terrace windows, straw hats, rosé glasses, and warm terracotta walls." },
        "botanical-twilight": { title: "Botanical Twilight", location: "Marrakech Rooftops", client: "Private sessions", note: "Blue hour above the Medina when trailing greenery meets glowing glass lanterns and warm candlelight." },
        "amber-table-stories": { title: "Amber Table Stories", location: "Marrakech, Morocco", client: "Hospitality & Events", note: "Candid moments of conversation, Moroccan tea rituals, and warm laughter around evening tables." }
      }
    },
    fr: {
      categories: { "All": "Tous", "Portraits": "Portraits", "Editorial": "Éditorial", "Personal brand": "Image de marque", "Couples": "Couples", "Events": "Événements" },
      series: {
        "velvet-tailoring": { title: "Tailleur & Velours", location: "Salon de Marrakech", client: "Éditorial privé", note: "Tailleur crème rayé et chapeau de paille photographiés dans une lumière ambrée et des ombres de velours." },
        "banquette-rose": { title: "Rosé sur la Banquette", location: "Médina, Marrakech", client: "Séance privée", note: "Une séquence intime de cinq portraits d’après-midi baignés de lumière douce près de tirages noir et blanc." },
        "emerald-ivory": { title: "Ivoire au Salon Émeraude", location: "Marrakech, Maroc", client: "Séance privée", note: "Trois portraits feutrés associant une robe ivoire aux murs vert émeraude et aux suspensions en laiton." },
        "candlelit-couples": { title: "Soirées à la Bougie", location: "Médina, Marrakech", client: "Clients privés", note: "Couples et dîners intimistes saisis sur le vif à la lueur des bougies dans des salons de velours." },
        "noir-evening-gowns": { title: "Noir après le Crépuscule", location: "Marrakech, Maroc", client: "Nuits de Marrakech", note: "Dentelle noire, blazers structurés et fauteuils en velours capturés au cœur des salons nocturnes." },
        "vintage-library-notes": { title: "Notes du Salon", location: "Médina, Marrakech", client: "Éditorial hôtellerie", note: "Téléphones anciens, comptoirs en cèdre sculpté et murs baignés de soleil dans des intérieurs classiques." },
        "moorish-arch-duo": { title: "Sous l’Arche Mauresque", location: "Médina, Marrakech", client: "Clients privés", note: "Lumière naturelle filtrant à travers les moucharabiehs sculptés, palmiers et lanternes marocaines." },
        "men-of-marrakech": { title: "Messieurs de la Médina", location: "Marrakech, Maroc", client: "Portraits éditoriaux", note: "Portraits masculins de caractère entre terrasses, lanternes en laiton, bars de velours et miroirs dorés." },
        "red-fez-portraits": { title: "Série du Fez Rouge", location: "Terrasses de la Médina", client: "Voyageurs à Marrakech", note: "Thé à la menthe, fez carmin et lumière dorée du coucher de soleil sur les toits ocre de la Médina." },
        "marrakech-soiree": { title: "Nuits de Célébration", location: "Marrakech, Maroc", client: "Événements privés", note: "Grandes tablées à la bougie, spectacles marocains et toasts nocturnes sous des jardins suspendus." },
        "champagne-velvet-muse": { title: "Champagne & Carmin", location: "Marrakech, Maroc", client: "Éditorial privé", note: "Lampes ambrées, miroirs dorés et silhouettes du soir dans les bars confidentiels de Marrakech." },
        "golden-hour-terrace": { title: "Terrasse à l’Heure Dorée", location: "Terrasses de la Médina", client: "Séances privées", note: "Soleil couchant sur les fenêtres de terrasse, chapeaux de paille, verres de rosé et murs terracotta." },
        "botanical-twilight": { title: "Crépuscule Botanique", location: "Toits de Marrakech", client: "Séances privées", note: "L’heure bleue au-dessus de la Médina, où la verdure rencontre les lanternes et la chaleur des bougies." },
        "amber-table-stories": { title: "Histoires de Table Ambrée", location: "Marrakech, Maroc", client: "Hôtellerie & Événements", note: "Instants spontanés de conversation, rituels du thé marocain et éclats de rire autour de tables illuminées." }
      }
    },
    ar: {
      categories: { "All": "الكل", "Portraits": "بورتريه", "Editorial": "تحريري", "Personal brand": "هوية شخصية", "Couples": "أزواج", "Events": "فعاليات" },
      series: {
        "velvet-tailoring": { title: "أناقة المخمل", location: "صالون مراكش", client: "جلسة تحريرية خاصة", note: "بدلة كريمية مخططة وقبعة قش واسعة في إضاءة دافئة وظلال مخملية راقية." },
        "banquette-rose": { title: "بورتريه الظهيرة", location: "المدينة العتيقة، مراكش", client: "جلسة خاصة", note: "سلسلة حميمة من خمس صور بورتريه في ضوء النهار الدافئ بجانب لوحات فوتوغرافية كلاسيكية." },
        "emerald-ivory": { title: "عاجي في الصالون الزمردي", location: "مراكش، المغرب", client: "جلسة خاصة", note: "ثلاث لقطات مسائية هادئة تجمع بين اللون العاجي والجدران الزمردية والمصابيح النحاسية." },
        "candlelit-couples": { title: "أمسيات على ضوء الشموع", location: "المدينة العتيقة، مراكش", client: "عملاء خاصون", note: "أزواج وعشاءات حميمة التُقطت بعفوية تحت ضوء الشموع الدافئ في صالونات مخملية." },
        "noir-evening-gowns": { title: "الأسود بعد الغسق", location: "مراكش، المغرب", client: "ليالي مراكش", note: "الدانتيل الأسود والبدلات الأنيقة والمقاعد المخملية في أمسيات مراكش الراقية." },
        "vintage-library-notes": { title: "حكايات من الصالون", location: "المدينة العتيقة، مراكش", client: "تصوير ضيافة تحريري", note: "هواتف كلاسيكية قديمة، خشب الأرز المنحوت، وجدران مضيئة في ديكورات مراكشية أصيلة." },
        "moorish-arch-duo": { title: "تحت القوس المغربي", location: "المدينة العتيقة، مراكش", client: "عملاء خاصون", note: "ضوء العصر الطبيعي يتسلل عبر الأقواس الخشبية المنحوتة والنخيل والفوانيس المغربية الدافئة." },
        "men-of-marrakech": { title: "رجالات المدينة", location: "مراكش، المغرب", client: "بورتريه تحريري", note: "صور بورتريه رجالية معبّرة بين الأسطح والفوانيس النحاسية والمرايا المذهّبة." },
        "red-fez-portraits": { title: "سلسلة الطربوش الأحمر", location: "أسطح المدينة العتيقة، مراكش", client: "مسافرون في مراكش", note: "الشاي المغربي بالنعناع والطربوش الأحمر وضوء الغروب الذهبي فوق أسطح مراكش." },
        "marrakech-soiree": { title: "ليالي الاحتفال", location: "مراكش، المغرب", client: "فعاليات خاصة", note: "موائد طويلة مضاءة بالشموع وعروض مغربية حية واحتفالات مسائية تحت النباتات المعلقة." },
        "champagne-velvet-muse": { title: "بريق العنبر والقرمزي", location: "مراكش، المغرب", client: "جلسة تحريرية خاصة", note: "إضاءة دافئة ومرايا مذهّبة ولقطات مسائية أنيقة في أرقى صالونات مراكش." },
        "golden-hour-terrace": { title: "تراس الساعة الذهبية", location: "أسطح المدينة العتيقة", client: "جلسات خاصة", note: "شمس الأصيل تتدفق عبر نوافذ التراس مع قبعات القش وجدران مراكش الدافئة." },
        "botanical-twilight": { title: "شفق الحدائق", location: "أسطح مراكش", client: "جلسات خاصة", note: "الساعة الزرقاء فوق المدينة العتيقة حيث يلتقي الأخضر بالفوانيس المتوهجة وضوء الشموع." },
        "amber-table-stories": { title: "قصص المائدة الدافئة", location: "مراكش، المغرب", client: "ضيافة وفعاليات", note: "لحظات عفوية من الحديث وطقوس الشاي المغربي والضحك الدافئ حول موائد المساء." }
      }
    },
    es: {
      categories: { "All": "Todo", "Portraits": "Retratos", "Editorial": "Editorial", "Personal brand": "Marca personal", "Couples": "Parejas", "Events": "Eventos" },
      series: {
        "velvet-tailoring": { title: "Sastrería en Terciopelo", location: "Salón de Marrakech", client: "Editorial privado", note: "Traje crema de raya diplomática y sombrero de paja fotografiados bajo luz cálida y sombras de terciopelo." },
        "banquette-rose": { title: "Rosé en la Banqueta", location: "Medina, Marrakech", client: "Sesión privada", note: "Una secuencia íntima de cinco retratos de tarde con luz cálida junto a fotografías en blanco y negro." },
        "emerald-ivory": { title: "Marfil en el Salón Esmeralda", location: "Marrakech, Marruecos", client: "Sesión privada", note: "Tres retratos serenos combinando tejido marfil con paredes verde esmeralda y lámparas de latón." },
        "candlelit-couples": { title: "Veladas a la Luz de las Velas", location: "Medina, Marrakech", client: "Clientes privados", note: "Parejas y cenas íntimas capturadas sin poses bajo la calidez de las velas y salones de terciopelo." },
        "noir-evening-gowns": { title: "Noir al Anochecer", location: "Marrakech, Marruecos", client: "Noches de Marrakech", note: "Encaje negro, americanas sastre y butacas de terciopelo en salones iluminados con velas." },
        "vintage-library-notes": { title: "Notas del Salón", location: "Medina, Marrakech", client: "Editorial de hospitalidad", note: "Teléfonos vintage de disco, madera de cedro tallada y muros soleados en interiores clásicos de Marrakech." },
        "moorish-arch-duo": { title: "Bajo el Arco Morisco", location: "Medina, Marrakech", client: "Clientes privados", note: "Luz natural de la tarde filtrándose por celosías talladas, palmeras y faroles marroquíes." },
        "men-of-marrakech": { title: "Caballeros de la Medina", location: "Marrakech, Marruecos", client: "Retratos editoriales", note: "Retratos masculinos con carácter entre azoteas, lámparas de latón, barras de terciopelo y espejos dorados." },
        "red-fez-portraits": { title: "Serie del Fez Rojo", location: "Azoteas de la Medina", client: "Viajeros en Marrakech", note: "Té marroquí a la menta, fez carmesí y luz dorada del atardecer sobre los tejados ocres de la Medina." },
        "marrakech-soiree": { title: "Noches de Celebración", location: "Marrakech, Marruecos", client: "Eventos privados", note: "Largas mesas con velas, espectáculos marroquíes en vivo y brindis nocturnos bajo vegetación colgante." },
        "champagne-velvet-muse": { title: "Champán y Carmesí", location: "Marrakech, Marruecos", client: "Editorial privado", note: "Luz ámbar cálida, espejos dorados y siluetas nocturnas en los bares más exclusivos de Marrakech." },
        "golden-hour-terrace": { title: "Terraza en Hora Dorada", location: "Terrazas de la Medina", client: "Sesiones privadas", note: "Sol de última hora cruzando los ventanales de la terraza, sombreros de paja, copas de rosé y muros terracota." },
        "botanical-twilight": { title: "Crepúsculo Botánico", location: "Azoteas de Marrakech", client: "Sesiones privadas", note: "La hora azul sobre la Medina cuando la vegetación se mezcla con faroles encendidos y velas." },
        "amber-table-stories": { title: "Historias de Mesa Ámbar", location: "Marrakech, Marruecos", client: "Hospitalidad y Eventos", note: "Instantes espontáneos de conversación, rituales de té marroquí y risas alrededor de mesas nocturnas." }
      }
    },
    de: {
      categories: { "All": "Alle", "Portraits": "Porträts", "Editorial": "Editorial", "Personal brand": "Personal Brand", "Couples": "Paare", "Events": "Events" },
      series: {
        "velvet-tailoring": { title: "Samt & Schneiderkunst", location: "Salon Marrakesch", client: "Privates Editorial", note: "Cremefarbener Nadelstreifenanzug und Strohhut im warmen Licht und Samtschatten fotografiert." },
        "banquette-rose": { title: "Rosé an der Bank", location: "Medina, Marrakesch", client: "Privates Shooting", note: "Eine intime Nachmittags-Porträtserie in fünf Bildern bei weichem Tageslicht vor Schwarz-Weiß-Drucken." },
        "emerald-ivory": { title: "Elfenbein im Smaragdsalon", location: "Marrakesch, Marokko", client: "Privates Shooting", note: "Drei ruhige Abendporträts in Elfenbein vor tiefen Smaragdwänden und warmen Messingleuchten." },
        "candlelit-couples": { title: "Abende bei Kerzenschein", location: "Medina, Marrakesch", client: "Privatkunden", note: "Paare und intime Abendessen ungestellt im warmen Kerzenschein marokkanischer Samtsalons." },
        "noir-evening-gowns": { title: "Noir nach Einbruch der Dunkelheit", location: "Marrakesch, Marokko", client: "Nächte in Marrakesch", note: "Schwarze Spitze, maßgeschneiderte Blazer und rote Samtsessel im gedimmten Abendlicht." },
        "vintage-library-notes": { title: "Notizen aus dem Salon", location: "Medina, Marrakesch", client: "Hospitality-Editorial", note: "Antike Wählscheibentelefone, geschnitztes Zedernholz und sonnige Galeriewände in Marrakesch." },
        "moorish-arch-duo": { title: "Unter dem Maurischen Bogen", location: "Medina, Marrakesch", client: "Privatkunden", note: "Natürliches Nachmittagslicht durch geschnitzte Holzbögen, Palmen und warme Laternen." },
        "men-of-marrakech": { title: "Gentlemen der Medina", location: "Marrakesch, Marokko", client: "Editorial-Porträts", note: "Charakterporträts zwischen Dachterrassen, Messinglaternen, Samtbars und vergoldeten Spiegeln." },
        "red-fez-portraits": { title: "Die Roter-Fes-Serie", location: "Medina-Dachterrassen", client: "Reisende in Marrakesch", note: "Marokkanischer Minztee, roter Fes und goldenes Sonnenuntergangslicht über den Dächern der Medina." },
        "marrakech-soiree": { title: "Nächte voller Feierfreude", location: "Marrakesch, Marokko", client: "Private Events", note: "Lange Tafeln im Kerzenschein, Live-Darbietungen und späte Trinksprüche unter hängenden Pflanzen." },
        "champagne-velvet-muse": { title: "Champagner & Karmin", location: "Marrakesch, Marokko", client: "Privates Editorial", note: "Warmes Lampenlicht, goldene Spiegel und Abendsilhouetten in Marrakeschs verborgenen Bars." },
        "golden-hour-terrace": { title: "Terrasse zur Goldenen Stunde", location: "Medina-Terrassen", client: "Private Shootings", note: "Späte Nachmittagssonne durch Terrassenfenster, Strohhüte, Rosé-Gläser und warme Terrakottawände." },
        "botanical-twilight": { title: "Botanische Dämmerung", location: "Dachterrassen Marrakesch", client: "Private Shootings", note: "Blaue Stunde über der Medina, wenn üppiges Grün auf leuchtende Laternen und Kerzenschein trifft." },
        "amber-table-stories": { title: "Geschichten im Bernsteinlicht", location: "Marrakesch, Marokko", client: "Hospitality & Events", note: "Ungestellte Gespräche, marokkanische Teerituale und herzliches Lachen am Abendtisch." }
      }
    },
    it: {
      categories: { "All": "Tutto", "Portraits": "Ritratti", "Editorial": "Editoriale", "Personal brand": "Personal Brand", "Couples": "Coppie", "Events": "Eventi" },
      series: {
        "velvet-tailoring": { title: "Sartoria e Velluto", location: "Salone di Marrakech", client: "Editoriale privato", note: "Completo gessato crema e cappello di paglia fotografati tra luce calda e ombre di velluto." },
        "banquette-rose": { title: "Rosé in Salotto", location: "Medina, Marrakech", client: "Sessione privata", note: "Una sequenza intima di cinque ritratti pomeridiani con luce naturale accanto a stampe in bianco e nero." },
        "emerald-ivory": { title: "Avorio nel Salone Smeraldo", location: "Marrakech, Marocco", client: "Sessione privata", note: "Tre ritratti serali in abito avorio tra pareti verde smeraldo e lampade in ottone." },
        "candlelit-couples": { title: "Serate a Lume di Candela", location: "Medina, Marrakech", client: "Clienti privati", note: "Coppie e cene intime fotografate con naturalezza al caldo chiarore delle candele." },
        "noir-evening-gowns": { title: "Noir dopo il Tramonto", location: "Marrakech, Marocco", client: "Notti di Marrakech", note: "Pizzo nero, blazer sartoriali e poltrone di velluto catturati nei saloni serali." },
        "vintage-library-notes": { title: "Note dal Salone", location: "Medina, Marrakech", client: "Editoriale ospitalità", note: "Telefoni vintage, banconi in cedro intagliato e pareti soleggiate in interni classici marocchini." },
        "moorish-arch-duo": { title: "Sotto l’Arco Moresco", location: "Medina, Marrakech", client: "Clienti privati", note: "Luce pomeridiana che filtra tra archi intagliati, palme e calde lanterne marocchine." },
        "men-of-marrakech": { title: "Gentiluomini della Medina", location: "Marrakech, Marocco", client: "Ritratti editoriali", note: "Ritratti maschili di carattere tra terrazze, lanterne in ottone, bar in velluto e specchi dorati." },
        "red-fez-portraits": { title: "La Serie del Fez Rosso", location: "Terrazze della Medina", client: "Viaggiatori a Marrakech", note: "Tè marocchino alla menta, fez cremisi e luce dorata del tramonto sui tetti ocra della Medina." },
        "marrakech-soiree": { title: "Notti di Celebrazione", location: "Marrakech, Marocco", client: "Eventi privati", note: "Lunghe tavolate a lume di candela, spettacoli dal vivo e brindisi sotto giardini sospesi." },
        "champagne-velvet-muse": { title: "Champagne e Cremisi", location: "Marrakech, Marocco", client: "Editoriale privato", note: "Luce ambrata, specchi dorati e silhouette serali nei bar più intimi di Marrakech." },
        "golden-hour-terrace": { title: "Terrazza all’Ora d’Oro", location: "Terrazze della Medina", client: "Sessioni private", note: "Sole del tardo pomeriggio tra vetrate, cappelli di paglia, calici di rosé e muri terracotta." },
        "botanical-twilight": { title: "Crepuscolo Botanico", location: "Tetti di Marrakech", client: "Sessioni private", note: "L’ora blu sopra la Medina quando il verde incontra le lanterne accese e il lume di candela." },
        "amber-table-stories": { title: "Storie di Tavola Ambrata", location: "Marrakech, Marocco", client: "Ospitalità ed Eventi", note: "Momenti spontanei di conversazione, rituali del tè marocchino e sorrisi attorno alla tavola." }
      }
    },
    pt: {
      categories: { "All": "Tudo", "Portraits": "Retratos", "Editorial": "Editorial", "Personal brand": "Marca pessoal", "Couples": "Casais", "Events": "Eventos" },
      series: {
        "velvet-tailoring": { title: "Alfaiataria em Veludo", location: "Salão em Marrakech", client: "Editorial privado", note: "Terno creme risca de giz e chapéu de palha fotografados sob luz quente e sombras de veludo." },
        "banquette-rose": { title: "Rosé na Banqueta", location: "Medina, Marrakech", client: "Ensaio privado", note: "Uma sequência íntima de cinco retratos à tarde com luz natural ao lado de quadros monocromáticos." },
        "emerald-ivory": { title: "Marfim no Salão Esmeralda", location: "Marrakech, Marrocos", client: "Ensaio privado", note: "Três retratos tranquilos à noite unindo malha marfim, paredes verde-esmeralda e pendentes de latão." },
        "candlelit-couples": { title: "Noites à Luz de Velas", location: "Medina, Marrakech", client: "Clientes privados", note: "Casais e jantares íntimos registrados espontaneamente à luz quente de velas em salões de veludo." },
        "noir-evening-gowns": { title: "Noir após o Crepúsculo", location: "Marrakech, Marrocos", client: "Noites de Marrakech", note: "Renda preta, blazers estruturados e poltronas de veludo nos salões noturnos de Marrakech." },
        "vintage-library-notes": { title: "Notas do Salão", location: "Medina, Marrakech", client: "Editorial de hotelaria", note: "Telefones antigos, balcões de cedro esculpido e paredes ensolaradas em interiores clássicos." },
        "moorish-arch-duo": { title: "Sob o Arco Mourisco", location: "Medina, Marrakech", client: "Clientes privados", note: "Luz natural da tarde atravessando arcos de madeira entalhada, palmeiras e lanternas marroquinas." },
        "men-of-marrakech": { title: "Cavalheiros da Medina", location: "Marrakech, Marrocos", client: "Retratos editoriais", note: "Retratos masculinos marcantes entre terraços, lanternas de latão, bares de veludo e espelhos dourados." },
        "red-fez-portraits": { title: "Série do Fez Vermelho", location: "Terraços da Medina", client: "Viajantes em Marrakech", note: "Chá marroquino de hortelã, fez carmesim e luz dourada do pôr do sol sobre os telhados da Medina." },
        "marrakech-soiree": { title: "Noites de Celebração", location: "Marrakech, Marrocos", client: "Eventos privados", note: "Longas mesas à luz de velas, apresentações marroquinas ao vivo e brindes sob jardins suspensos." },
        "champagne-velvet-muse": { title: "Champanhe e Carmesim", location: "Marrakech, Marrocos", client: "Editorial privado", note: "Luz âmbar aconchegante, espelhos dourados e silhuetas noturnas nos bares secretos de Marrakech." },
        "golden-hour-terrace": { title: "Terraço na Hora Dourada", location: "Terraços da Medina", client: "Ensaios privados", note: "Sol de fim de tarde entrando pelas janelas, chapéus de palha, taças de rosé e muros terracota." },
        "botanical-twilight": { title: "Crepúsculo Botânico", location: "Terraços de Marrakech", client: "Ensaios privados", note: "A hora azul acima da Medina quando o verde encontra lanternas acesas e o brilho das velas." },
        "amber-table-stories": { title: "Histórias à Mesa Âmbar", location: "Marrakech, Marrocos", client: "Hotelaria e Eventos", note: "Momentos espontâneos de conversa, rituais de chá marroquino e risadas ao redor da mesa." }
      }
    },
    zh: {
      categories: { "All": "全部", "Portraits": "人像", "Editorial": "时尚杂志", "Personal brand": "个人品牌", "Couples": "情侣", "Events": "活动" },
      series: {
        "velvet-tailoring": { title: "天鹅绒与剪裁", location: "马拉喀什沙龙", client: "私人时尚拍摄", note: "在温暖灯光与天鹅绒光影中拍摄的米白色条纹西装与宽檐草帽人像。" },
        "banquette-rose": { title: "卡座与桃红酒", location: "马拉喀什麦地那", client: "私人约拍", note: "柔和午后光线下、黑白艺术画框旁的五张细腻人像叙事。" },
        "emerald-ivory": { title: "祖母绿沙龙中的象牙白", location: "摩洛哥马拉喀什", client: "私人约拍", note: "深邃祖母绿墙面、黄铜吊灯与象牙白礼服交织的三幅静谧夜色人像。" },
        "candlelit-couples": { title: "烛光之夜", location: "马拉喀什麦地那", client: "私人客户", note: "温暖烛光与天鹅绒餐厅中自然流露的情侣与亲密晚宴瞬间。" },
        "noir-evening-gowns": { title: "暮色黑金", location: "摩洛哥马拉喀什", client: "马拉喀什之夜", note: "烛光沙龙里的黑色蕾丝礼服、剪裁西装与丝绒扶手椅晚宴人像。" },
        "vintage-library-notes": { title: "沙龙笔记", location: "马拉喀什麦地那", client: "精品酒店视觉", note: "复古拨盘电话、雕花雪松木台与阳光墙面构成的老城室内光影。" },
        "moorish-arch-duo": { title: "摩尔拱门之下", location: "马拉喀什麦地那", client: "私人客户", note: "午后自然光穿过雕花木拱门、棕榈绿植与温暖摩洛哥灯笼。" },
        "men-of-marrakech": { title: "麦地那绅士", location: "摩洛哥马拉喀什", client: "时尚人像", note: "穿梭于屋顶露台、黄铜灯笼、丝绒吧台与镀金镜面间的男性气质人像。" },
        "red-fez-portraits": { title: "红菲斯帽系列", location: "麦地那屋顶露台", client: "马拉喀什旅拍", note: "薄荷茶、绯红菲斯帽与洒落在赭红色老城屋顶上的金色落日。" },
        "marrakech-soiree": { title: "欢庆之夜", location: "摩洛哥马拉喀什", client: "私人晚宴活动", note: "摇曳烛光长桌、摩洛哥现场表演与绿植穹顶下的深夜举杯。" },
        "champagne-velvet-muse": { title: "香槟与绯红", location: "摩洛哥马拉喀什", client: "私人时尚拍摄", note: "马拉喀什隐秘酒吧中的暖琥珀灯光、鎏金镜框与迷人晚间剪影。" },
        "golden-hour-terrace": { title: "黄金时刻露台", location: "麦地那露台", client: "私人约拍", note: "斜阳穿过露台格窗，草帽、桃红酒与赤陶老城建筑相映生辉。" },
        "botanical-twilight": { title: "植韵暮色", location: "马拉喀什屋顶", client: "私人约拍", note: "老城上空的蓝调时刻，垂落绿植与玻璃灯笼、烛火柔和交融。" },
        "amber-table-stories": { title: "琥珀餐桌故事", location: "摩洛哥马拉喀什", client: "酒店与活动", note: "摩洛哥茶道仪式、自然交谈与温暖笑声组成的晚宴纪实。" }
      }
    }
  };

  const LEGAL_I18N = {
    en: {
      privacyTitle: "Privacy Policy",
      termsTitle: "Terms & Conditions",
      privacyIntro: "Marrakech Photography (Marrakech, Morocco) respects your privacy and collects only the minimum details you choose to share when requesting a photography quotation.",
      privacySections: [
        { h: "WhatsApp & Email Inquiries", p: "When you configure an inquiry on this website and choose to open WhatsApp or send an email to Oussamaelfarrouji@gmail.com, your details are used strictly to verify availability, prepare your custom quotation, and coordinate your shoot." },
        { h: "Analytics & Consent", p: "Optional Google Analytics measurement runs only if configured by the studio and explicitly accepted by you via the privacy banner. No personal data is sold or shared with advertisers." },
        { h: "Gallery Privacy & Removal", p: "Client galleries remain private unless portfolio publication is mutually agreed. To request deletion of correspondence or imagery, email Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "All photography commissions by Marrakech Photography (Oussama, Marrakech, Morocco) are agreed individually in writing following your personalized quotation.",
      termsSections: [
        { h: "Bookings & Custom Quotations", p: "Because every Marrakech shoot differs in location, duration, and travel, pricing and deliverables are confirmed transparently in your personal quotation before booking." },
        { h: "Weather, Light & Scheduling", p: "We collaborate flexibly on timing to give you the best natural Marrakech light. Any location entrance fees or private riad permissions are discussed clearly in advance." },
        { h: "Image Usage & Copyright", p: "You receive personal usage rights for all delivered high-resolution photographs. Commercial licensing is arranged separately in your quotation when applicable." }
      ],
      notFoundTitle: "Page not found",
      notFoundDesc: "The page you requested could not be found. Return to the Marrakech Photography wall or explore all series."
    },
    fr: {
      privacyTitle: "Politique de confidentialité",
      termsTitle: "Conditions générales",
      privacyIntro: "Marrakech Photography (Marrakech, Maroc) respecte votre vie privée et ne collecte que les informations que vous choisissez de partager lors d’une demande de devis.",
      privacySections: [
        { h: "Demandes WhatsApp et e-mail", p: "Lorsque vous préparez une demande sur ce site pour ouvrir WhatsApp ou écrire à Oussamaelfarrouji@gmail.com, vos informations servent uniquement à vérifier les disponibilités, établir votre devis personnalisé et organiser la séance." },
        { h: "Mesure d’audience et consentement", p: "Les statistiques optionnelles ne s’activent que si vous les acceptez via la bannière dédiée. Aucune donnée personnelle n’est vendue ni partagée à des tiers publicitaires." },
        { h: "Confidentialité des galeries", p: "Vos galeries restent privées sauf accord mutuel pour le portfolio. Pour toute demande de suppression, écrivez à Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "Chaque prestation réalisée par Marrakech Photography (Oussama, Marrakech, Maroc) fait l’objet d’un accord écrit clair suite à votre devis personnalisé.",
      termsSections: [
        { h: "Réservations et devis sur mesure", p: "Chaque séance variant selon les lieux, la durée et les déplacements, le tarif et les livrables sont confirmés de manière transparente avant la réservation." },
        { h: "Lumière, météo et horaires", p: "Nous adaptons l’horaire avec souplesse pour profiter de la plus belle lumière naturelle de Marrakech. Les éventuels frais d’entrée de lieux privés sont précisés à l’avance." },
        { h: "Droits d’utilisation et auteur", p: "Vous recevez les droits d’usage personnel pour toutes les photos livrées en haute résolution. Les licences commerciales sont précisées séparément si nécessaire." }
      ],
      notFoundTitle: "Page introuvable",
      notFoundDesc: "La page demandée est introuvable. Retournez au mur Marrakech Photography ou parcourez le portfolio."
    },
    ar: {
      privacyTitle: "سياسة الخصوصية",
      termsTitle: "الشروط والأحكام",
      privacyIntro: "تحترم مراكش فوتوغرافي (مراكش، المغرب) خصوصيتك ولا تجمع إلا الحد الأدنى من المعلومات التي تختار مشاركتها عند طلب عرض سعر.",
      privacySections: [
        { h: "استفسارات واتساب والبريد الإلكتروني", p: "عند تجهيز طلبك على الموقع وفتح واتساب أو إرسال بريد إلى Oussamaelfarrouji@gmail.com، تُستخدم بياناتك فقط للتحقق من التوفر وإعداد عرض السعر وتنسيق جلستك." },
        { h: "التحليلات والموافقة", p: "لا تعمل أدوات التحليل الاختيارية إلا بعد موافقتك الصريحة عبر شريط الخصوصية. لا يتم بيع أو مشاركة أي بيانات شخصية مع جهات إعلانية." },
        { h: "خصوصية المعارض", p: "تبقى معارض العملاء خاصة ما لم يتم الاتفاق المتبادل على النشر في معرض الأعمال. لطلب حذف أي بيانات أو صور، تواصل عبر Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "تُعتمد جميع جلسات التصوير مع مراكش فوتوغرافي (أسامة، مراكش، المغرب) كتابيًا بشكل فردي بعد تقديم عرض السعر المخصص لك.",
      termsSections: [
        { h: "الحجوزات وعروض الأسعار المخصصة", p: "نظرًا لاختلاف كل جلسة في الموقع والمدة والتنقل، يتم تأكيد السعر والتفاصيل بوضوح تام في عرضك المخصص قبل الحجز." },
        { h: "الطقس والإضاءة والمواعيد", p: "ننسق التوقيت بمرونة لضمان أفضل إضاءة طبيعية في مراكش، كما يتم توضيح أي رسوم دخول لمواقع خاصة مسبقًا." },
        { h: "حقوق الاستخدام والملكية", p: "تحصل على حقوق الاستخدام الشخصي لجميع الصور عالية الدقة المسلّمة، بينما تُحدد التراخيص التجارية بشكل منفصل عند الحاجة." }
      ],
      notFoundTitle: "الصفحة غير موجودة",
      notFoundDesc: "تعذر العثور على الصفحة المطلوبة. يمكنك العودة إلى الصفحة الرئيسية أو تصفح معرض الأعمال."
    },
    es: {
      privacyTitle: "Política de privacidad",
      termsTitle: "Términos y condiciones",
      privacyIntro: "Marrakech Photography (Marrakech, Marruecos) respeta tu privacidad y solo utiliza los datos mínimos que decides compartir al solicitar un presupuesto.",
      privacySections: [
        { h: "Consultas por WhatsApp y correo", p: "Cuando configuras una solicitud en esta web para abrir WhatsApp o escribir a Oussamaelfarrouji@gmail.com, tus datos se utilizan únicamente para confirmar disponibilidad, preparar tu presupuesto y coordinar la sesión." },
        { h: "Analítica y consentimiento", p: "La analítica opcional solo se activa si aceptas expresamente el aviso de privacidad. Nunca vendemos ni compartimos datos personales con anunciantes." },
        { h: "Privacidad de galerías", p: "Las galerías de clientes permanecen privadas salvo acuerdo mutuo de publicación. Para solicitar la eliminación de datos o imágenes, escribe a Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "Todos los encargos de Marrakech Photography (Oussama, Marrakech, Marruecos) se acuerdan por escrito de forma individual tras tu presupuesto personalizado.",
      termsSections: [
        { h: "Reservas y presupuestos a medida", p: "Cada sesión varía según localización, duración y desplazamientos, por lo que precios y entregables se confirman claramente antes de reservar." },
        { h: "Clima, luz y horarios", p: "Planificamos el horario con flexibilidad para aprovechar la mejor luz natural de Marrakech. Cualquier entrada o permiso privado se comenta siempre por adelantado." },
        { h: "Derechos de uso", p: "Recibes derechos de uso personal sobre todas las fotografías entregadas en alta resolución. Las licencias comerciales se detallan aparte cuando corresponde." }
      ],
      notFoundTitle: "Página no encontrada",
      notFoundDesc: "No pudimos encontrar la página solicitada. Vuelve al muro principal o explora todas las series."
    },
    de: {
      privacyTitle: "Datenschutz",
      termsTitle: "Allgemeine Bedingungen",
      privacyIntro: "Marrakech Photography (Marrakesch, Marokko) respektiert Ihre Privatsphäre und verwendet nur die Angaben, die Sie bei einer Anfrage freiwillig teilen.",
      privacySections: [
        { h: "WhatsApp- & E-Mail-Anfragen", p: "Wenn Sie auf dieser Website eine Anfrage für WhatsApp oder E-Mail an Oussamaelfarrouji@gmail.com vorbereiten, nutzen wir Ihre Angaben ausschließlich zur Terminprüfung, Angebotserstellung und Shooting-Planung." },
        { h: "Analyse & Einwilligung", p: "Optionale Webanalyse wird nur nach Ihrer ausdrücklichen Zustimmung aktiviert. Es werden keine personenbezogenen Daten verkauft oder an Werbenetzwerke weitergegeben." },
        { h: "Galerie-Privatsphäre", p: "Kundengalerien bleiben privat, sofern eine Veröffentlichung nicht gemeinsam vereinbart wird. Löschanfragen senden Sie bitte an Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "Jeder Auftrag bei Marrakech Photography (Oussama, Marrakesch, Marokko) wird nach Ihrem individuellen Angebot klar und schriftlich vereinbart.",
      termsSections: [
        { h: "Buchung & individuelle Angebote", p: "Da sich jedes Shooting in Ort, Dauer und Anfahrt unterscheidet, werden Honorar und Leistungsumfang vor der Buchung transparent bestätigt." },
        { h: "Licht, Wetter & Zeitplanung", p: "Wir stimmen die Uhrzeit flexibel auf das schönste natürliche Licht in Marrakesch ab. Eventuelle Eintritts- oder Riad-Genehmigungen besprechen wir vorab." },
        { h: "Nutzungsrechte", p: "Sie erhalten private Nutzungsrechte für alle gelieferten hochauflösenden Fotos. Kommerzielle Lizenzen werden bei Bedarf gesondert vereinbart." }
      ],
      notFoundTitle: "Seite nicht gefunden",
      notFoundDesc: "Die gesuchte Seite konnte nicht gefunden werden. Kehren Sie zur Galerie zurück oder entdecken Sie alle Serien."
    },
    it: {
      privacyTitle: "Informativa sulla privacy",
      termsTitle: "Termini e condizioni",
      privacyIntro: "Marrakech Photography (Marrakech, Marocco) rispetta la tua privacy e utilizza solo i dati essenziali che scegli di condividere quando richiedi un preventivo.",
      privacySections: [
        { h: "Richieste WhatsApp ed e-mail", p: "Quando prepari una richiesta su questo sito per aprire WhatsApp o scrivere a Oussamaelfarrouji@gmail.com, i tuoi dati servono solo a verificare la disponibilità, preparare il preventivo e coordinare il servizio." },
        { h: "Analisi e consenso", p: "Le statistiche opzionali vengono attivate solo se accetti esplicitamente il banner dedicato. Nessun dato personale viene venduto o ceduto a terzi." },
        { h: "Riservatezza delle gallerie", p: "Le gallerie clienti restano private salvo accordo reciproco per il portfolio. Per richiedere la rimozione di dati o immagini scrivi a Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "Ogni servizio realizzato da Marrakech Photography (Oussama, Marrakech, Marocco) viene confermato individualmente per iscritto dopo il preventivo personalizzato.",
      termsSections: [
        { h: "Prenotazioni e preventivi su misura", p: "Poiché ogni servizio varia per location, durata e spostamenti, tariffe e consegna vengono confermati in modo trasparente prima della prenotazione." },
        { h: "Luce, meteo e orari", p: "Organizziamo gli orari con flessibilità per offrirti la miglior luce naturale di Marrakech. Eventuali biglietti d’ingresso o permessi privati vengono indicati in anticipo." },
        { h: "Diritti d’uso", p: "Ricevi diritti d’uso personale su tutte le fotografie consegnate in alta risoluzione. Le licenze commerciali vengono concordate separatamente." }
      ],
      notFoundTitle: "Pagina non trovata",
      notFoundDesc: "La pagina richiesta non è stata trovata. Torna al muro principale o esplora tutte le serie."
    },
    pt: {
      privacyTitle: "Política de privacidade",
      termsTitle: "Termos e condições",
      privacyIntro: "A Marrakech Photography (Marrakech, Marrocos) respeita sua privacidade e utiliza apenas os dados mínimos que você decide enviar ao solicitar um orçamento.",
      privacySections: [
        { h: "Consultas via WhatsApp e e-mail", p: "Ao configurar sua solicitação neste site para abrir o WhatsApp ou enviar um e-mail para Oussamaelfarrouji@gmail.com, seus dados são usados apenas para confirmar disponibilidade, preparar o orçamento e organizar o ensaio." },
        { h: "Análise e consentimento", p: "A medição opcional só é ativada se você aceitar explicitamente no aviso de privacidade. Nenhum dado pessoal é vendido ou compartilhado com anunciantes." },
        { h: "Privacidade das galerias", p: "As galerias de clientes permanecem privadas, salvo acordo mútuo para portfólio. Para solicitar exclusão de dados ou fotos, escreva para Oussamaelfarrouji@gmail.com." }
      ],
      termsIntro: "Todos os ensaios da Marrakech Photography (Oussama, Marrakech, Marrocos) são combinados individualmente por escrito após seu orçamento personalizado.",
      termsSections: [
        { h: "Reservas e orçamentos sob medida", p: "Como cada ensaio varia em local, duração e deslocamento, valores e entregas são confirmados de forma transparente antes da reserva." },
        { h: "Clima, luz e horários", p: "Planejamos o horário com flexibilidade para aproveitar a melhor luz natural de Marrakech. Eventuais taxas de entrada ou autorizações em riads são informadas antecipadamente." },
        { h: "Direitos de uso", p: "Você recebe direitos de uso pessoal para todas as fotografias entregues em alta resolução. Licenças comerciais são combinadas separadamente quando aplicável." }
      ],
      notFoundTitle: "Página não encontrada",
      notFoundDesc: "Não encontramos a página solicitada. Volte ao mural principal ou explore todas as séries."
    },
    zh: {
      privacyTitle: "隐私政策",
      termsTitle: "服务条款",
      privacyIntro: "Marrakech Photography（摩洛哥马拉喀什）尊重您的隐私，仅使用您在预约咨询时主动填写的最少必要信息。",
      privacySections: [
        { h: "WhatsApp 与邮件咨询", p: "当您在本网站填写拍摄需求并打开 WhatsApp 或发送邮件至 Oussamaelfarrouji@gmail.com 时，您的信息仅用于确认档期、提供定制报价与协调拍摄安排。" },
        { h: "数据分析与同意", p: "可选的访问统计仅在您明确点击隐私横幅同意后运行。我们绝不向广告商出售或共享任何个人数据。" },
        { h: "画廊隐私与删除", p: "除非双方明确同意用于作品集展示，否则客户成片画廊始终保持私密。如需删除沟通记录或照片，请发送邮件至 Oussamaelfarrouji@gmail.com。" }
      ],
      termsIntro: "Marrakech Photography（摄影师 Oussama，摩洛哥马拉喀什）的所有拍摄委托均在确认定制报价后以书面形式单独约定。",
      termsSections: [
        { h: "预约与定制报价", p: "由于每场拍摄的地点、时长与交通各不相同，所有费用与交付内容均在预约前于专属报价中透明确认。" },
        { h: "天气、光线与时间安排", p: "我们会灵活规划拍摄时段以捕捉马拉喀什最柔和的自然光；涉及景点门票或私人庭院许可的费用都会提前清晰说明。" },
        { h: "图片使用权", p: "您将获得所有高清成片的个人使用权；如需商业用途授权，将在报价阶段另行约定。" }
      ],
      notFoundTitle: "页面未找到",
      notFoundDesc: "未能找到您访问的页面。请返回首页作品墙或浏览全部摄影系列。"
    }
  };

  const FULL_PACKS = {
    es: {
      code: "es", dir: "ltr", htmlLang: "es",
      nav: { wall: "Muro", work: "Portfolio", services: "Servicios", locations: "Lugares", about: "Sobre mí", journal: "Guías", book: "Reservar", whatsapp: "WhatsApp", pricesProcess: "Servicios y proceso", privacy: "Privacidad", terms: "Términos", back: "Volver", menuOpen: "Abrir menú", menuClose: "Cerrar menú", exploreStudio: "Explorar estudio", backToWall: "Volver al muro", airbnbPill: "Airbnb" },
      common: { requestQuote: "Solicitar presupuesto personalizado", requestQuoteShort: "Pedir presupuesto", bookViaWhatsapp: "Reservar por WhatsApp", openWhatsapp: "Abrir WhatsApp", chatOnWhatsapp: "Escribir por WhatsApp", sendEmail: "Enviar correo", viewAllWork: "Ver todo el portfolio", viewAllServices: "Ver todos los servicios", viewAllLocations: "Explorar todos los lugares", readJournal: "Leer las guías", readArticle: "Leer guía", openSeries: "Abrir serie", nextSeries: "Siguiente serie", minRead: "min de lectura", customQuotation: "Presupuesto a medida", customQuotationNote: "Cada sesión se presupuesta individualmente según tu idea, lugar y duración.", serviceArea: "Marrakech, Marruecos", language: "Idioma", studio: "Estudio", quotationModel: "Reservas y presupuestos", quotationSummary: "Cada sesión se adapta a tus planes — pide un presupuesto directo por WhatsApp." },
      home: {
        seoTitle: "Marrakech Photography — Fotógrafo en Marrakech, Marruecos | Oussama",
        seoDesc: "Marrakech Photography por Oussama. Sesiones de pareja, bodas, maternidad, pedidas de mano, retratos, familias y desierto de Agafay en Marrakech, Marruecos.",
        selectedWorkTitle: "Trabajo Seleccionado",
        selectedWorkLead: "Catorce series fotografiadas en Marrakech y Marruecos — luz natural, dirección serena y momentos auténticos.",
        servicesTitle: "Servicios de Fotografía",
        servicesLead: "Cada sesión se diseña según tus planes y se presupuesta a medida. Elige un servicio para ver qué incluye y pedir tu presupuesto.",
        aboutEyebrow: "Detrás de la Cámara",
        aboutTitle: "Sobre Oussama",
        aboutCta: "Leer historia completa",
        locationsTitle: "Lugares para Fotos",
        locationsLead: "Desde riads históricos en la Medina y palmerales hasta las dunas de piedra de Agafay y las montañas del Atlas.",
        googleEyebrow: "Perfil de Empresa en Google",
        googleTitle: "Encuéntranos en Google",
        googleLead: "Visita nuestro perfil oficial de Google para leer reseñas reales de clientes, verificar datos o compartir tu experiencia.",
        googleViewProfile: "Ver perfil en Google",
        googleDirections: "Cómo llegar",
        googleReadReviews: "Leer reseñas",
        googleLeaveReview: "Dejar una reseña",
        airbnbEyebrow: "Oficial en Airbnb",
        airbnbTitle: "Servicios y Experiencias en Airbnb",
        airbnbLead: "Reserva una sesión de retratos en lugares icónicos o únete a un paseo fotográfico guiado por Marrakech con Oussama.",
        airbnbServicesLabel: "Airbnb Services",
        airbnbServicesDesc: "Una sesión de retratos en los rincones más emblemáticos de Marrakech para viajeros solos, parejas y familias.",
        airbnbServicesCta: "Ver en Airbnb",
        airbnbServicesFallbackCta: "Consultar por WhatsApp",
        airbnbExpLabel: "Airbnb Experiences",
        airbnbExpDesc: "Un tour fotográfico guiado combinando la luz, la arquitectura y las callejuelas secretas de Marrakech con retratos naturales.",
        airbnbExpCta: "Ver en Airbnb",
        journalTitle: "Guías de Fotografía",
        journalLead: "Consejos locales sobre luz, vestuario, estaciones y los mejores lugares para una sesión de fotos en Marrakech y Marruecos.",
        ctaTitle: "¿Listo para planear tu sesión en Marrakech?",
        ctaLead: "Cuéntale a Oussama tu fecha, lugar y estilo y recibe un presupuesto personalizado directamente por WhatsApp."
      },
      work: { seoTitle: "Portfolio — Marrakech Photography | 14 Series", seoDesc: "Explora 14 series de fotografía en Marrakech: retratos, parejas, editorial, marca personal y eventos.", title: "Portfolio", grid: "Cuadrícula", index: "Índice", type: "Tipo", client: "Cliente", year: "Año", location: "Lugar", bookSimilar: "Pedir presupuesto para una sesión similar" },
      about: {
        seoTitle: "Sobre Oussama — Fotógrafo en Marrakech, Marruecos | Marrakech Photography",
        seoDesc: "Conoce a Oussama, fotógrafo en Marrakech, Marruecos. Fotografía natural y personal para parejas, bodas, retratos, maternidad y viajeros.",
        title: "Sobre mí",
        eyebrow: "Detrás de la Cámara",
        intro: [
          "Soy Oussama, fotógrafo afincado en Marrakech, Marruecos.",
          "Para mí, la fotografía es mucho más que tomar una imagen. Se trata de preservar la atmósfera, las emociones y los pequeños detalles que hacen única cada experiencia.",
          "A través de Marrakech Photography, creo experiencias fotográficas personales tanto para quienes visitan Marruecos como para quienes viven aquí. Ya sea una sesión en pareja, una celebración especial, una boda o un retrato individual, mi enfoque es siempre el mismo: entender tu visión, elegir el escenario adecuado y crear fotografías naturales y atemporales.",
          "Marrakech ofrece una extraordinaria variedad de escenarios, desde el carácter histórico de su Medina hasta la calma de sus jardines y los paisajes abiertos del desierto de Agafay. Me encanta utilizar este entorno para contar una historia auténtica.",
          "Desde nuestra primera conversación hasta la entrega final, quiero que toda la experiencia resulte cómoda, cercana y natural.",
          "Creemos juntos algo digno de recordar."
        ],
        philosophyTitle: "Filosofía Fotográfica",
        philosophyText: "Las mejores fotos nacen cuando dejas de pensar en la cámara. Cada sesión sigue el ritmo tranquilo de la luz natural de Marrakech —la calma de la mañana en la Medina, la luz suave de un patio o el atardecer dorado en Agafay— para lograr expresiones relajadas y sinceras.",
        approachTitle: "Enfoque Creativo",
        approachItems: [
          { title: "Entender tu visión", body: "Antes de elegir ubicación u horario, hablamos sobre el estilo que buscas: editorial, documental íntimo, arquitectónico o retrato relajado." },
          { title: "Planear con la luz real", body: "La luz de Marrakech cambia drásticamente entre el amanecer y la tarde. Diseñamos cada ruta buscando luz suave y calles más tranquilas." },
          { title: "Guía natural, sin rigidez", body: "La mayoría de los clientes no son modelos profesionales. Te guío con naturalidad en postura, movimiento y luz dejando espacio para la espontaneidad." }
        ],
        organizeTitle: "Cómo se organiza una sesión",
        expectTitle: "Qué puedes esperar",
        expectItems: [
          "Comunicación directa con Oussama desde tu primer mensaje en WhatsApp hasta la entrega de la galería.",
          "Asesoramiento local honesto sobre ubicaciones, horarios, colores de vestuario y accesos.",
          "Una sesión tranquila, sin prisas, con encuadres cuidados y dirección natural.",
          "Fotografías editadas cuidadosamente en alta resolución entregadas en galería privada online."
        ],
        btsTitle: "En Marrakech",
        reviewsTitle: "Opiniones de Clientes",
        reviewsNote: "Lee reseñas verificadas directamente en nuestro Perfil de Empresa en Google."
      },
      servicesPage: {
        seoTitle: "Servicios de Fotografía en Marrakech — Presupuestos a Medida | Marrakech Photography",
        seoDesc: "Fotografía de bodas, parejas, maternidad, pedidas de mano, familias, retratos, eventos y viajes en Marrakech, Marruecos.",
        title: "Servicios",
        lead: "Cada sesión en Marrakech es única. En lugar de paquetes rígidos, preparamos un presupuesto personalizado según tus lugares, horarios y cobertura.",
        howTitle: "Cómo funciona una sesión",
        faqTitle: "Preguntas frecuentes",
        includedTitle: "Qué incluye",
        locationsTitle: "Lugares recomendados",
        portfolioTitle: "Series relacionadas",
        steps: [
          { number: "1", title: "Comparte tu idea por WhatsApp", body: "Elige servicio, ubicación en Marrakech y fechas. Oussama responde personalmente con disponibilidad y presupuesto a medida." },
          { number: "2", title: "Definimos luz, ruta y vestuario", body: "Acordamos la mejor hora del día, el punto de encuentro y tonos de ropa que armonicen con la Medina o el desierto." },
          { number: "3", title: "Sesión guiada sin prisas", body: "Fotografiamos con calma y luz natural con indicaciones claras para que te sientas cómodo desde la primera toma." },
          { number: "4", title: "Entrega en galería privada", body: "Tus fotos se editan una a una en tonos atemporales y se entregan en alta resolución en una galería online privada." }
        ],
        faqs: [
          { q: "¿Cómo funcionan las tarifas?", a: "Cada sesión se presupuesta de forma individual según tipo de servicio, número de lugares, duración y desplazamientos. Escribe por WhatsApp para recibir una propuesta clara." },
          { q: "¿Fotografías fuera de Marrakech?", a: "Sí. Además de la Medina, Gueliz y Palmeraie, realizamos sesiones en el desierto de Agafay, Valle de Ourika, Atlas y Essaouira." },
          { q: "¿En qué idiomas trabajas durante la sesión?", a: "Podemos comunicarnos cómodamente en inglés, francés y árabe, además de coordinar tu reserva en español." },
          { q: "¿Con cuánta antelación conviene reservar?", a: "Para parejas, retratos y familias, reservar con 1 a 3 semanas asegura las mejores franjas de amanecer o atardecer. Para bodas, escríbenos en cuanto tengas fecha." },
          { q: "¿Ayudas a elegir lugares y horarios?", a: "Sí. Recibirás recomendaciones locales de callejones tranquilos, riads, jardines, luz del desierto y accesos antes del día de la sesión." }
        ]
      },
      locationsPage: {
        seoTitle: "Mejores Lugares para Sesiones de Fotos en Marrakech y Marruecos | Marrakech Photography",
        seoDesc: "Descubre la Medina de Marrakech, Desierto de Agafay, Palmeraie, Jardines y Palacios, Valle de Ourika, Atlas y Essaouira con un fotógrafo local.",
        title: "Lugares",
        lead: "Marrakech reúne arquitectura histórica, jardines exuberantes, horizontes desérticos y valles de montaña muy cerca entre sí. Explora cada escenario.",
        opportunitiesTitle: "Oportunidades fotográficas",
        visitorInfoTitle: "Información práctica",
        relatedServicesTitle: "Servicios ideales aquí",
        portfolioTitle: "Fotografiado en este estilo",
        faqTitle: "Preguntas sobre el lugar"
      },
      journalPage: {
        seoTitle: "Guías de Marrakech Photography — Lugares, Luz y Vestuario",
        seoDesc: "Guías locales por Oussama: mejores sitios para fotos en Marrakech, mejor hora del día, qué vestir, desierto de Agafay, parejas, pedidas y bodas.",
        title: "Guías",
        lead: "Guías prácticas y honestas sobre luz, ubicaciones, vestuario y cómo planear una sesión inolvidable en Marrakech y Marruecos.",
        allCategories: "Todas",
        relatedServices: "Servicios relacionados",
        relatedLocations: "Lugares relacionados",
        moreArticles: "Más guías"
      },
      booking: {
        seoTitle: "Reservar Sesión de Fotos en Marrakech — Presupuesto WhatsApp | Marrakech Photography",
        seoDesc: "Configura los detalles de tu sesión en Marrakech y solicita un presupuesto personalizado a Oussama por WhatsApp o correo.",
        title: "Reservar\nsesión",
        lead: "Configura los detalles de tu sesión abajo para preparar un mensaje de WhatsApp listo para enviar a Oussama y recibir tu presupuesto a medida.",
        steps: [
          "Elige tu servicio, lugar, fecha y detalles de la sesión.",
          "Revisa la vista previa y pulsa para abrir WhatsApp directamente.",
          "Oussama te responde personalmente con disponibilidad y presupuesto."
        ],
        directLabel: "Contacto directo",
        fields: { service: "Servicio de fotografía", location: "Lugar preferido", date: "Fecha deseada", participants: "Número de personas", duration: "Duración estimada", name: "Tu nombre (opcional)", country: "País (opcional)", requirements: "Peticiones especiales (opcional)", message: "Mensaje adicional" },
        placeholders: { participants: "ej. 2", name: "Tu nombre", country: "ej. España, México, Argentina, EE. UU.", requirements: "ej. pedida sorpresa, cambio de ropa, riad, atardecer en el desierto", message: "Cuéntale a Oussama tu idea, estilo o fechas de viaje en Marrakech." },
        durations: ["1 hora", "2 horas", "Medio día (3–4 h)", "Día completo", "Varios días / Boda", "Aún no decidido"],
        serviceOptions: ["Sesión en pareja", "Fotografía de boda", "Sesión de maternidad", "Pedida de mano", "Sesión familiar", "Retratos", "Eventos", "Fotografía comercial", "Fotografía de viaje", "Otro"],
        locationOptions: ["Medina de Marrakech", "Desierto de Agafay", "Palmeraie", "Jardines y Palacios de Marrakech", "Valle de Ourika", "Montañas del Atlas", "Essaouira", "Otro / Sin decidir"],
        previewLabel: "Vista previa del mensaje de WhatsApp",
        sections: { choose: "Elige tu sesión", details: "Fecha y tus datos", send: "Revisar y enviar" },
        tapHint: "Haz clic para elegir",
        copyBtn: "Copiar texto",
        copiedBtn: "Copiado ✓",
        submitWhatsapp: "Pedir presupuesto por WhatsApp",
        submitEmail: "O enviar por correo",
        validationMsg: "Por favor, selecciona un servicio y un lugar antes de abrir WhatsApp.",
        privacyHint: "Ningún mensaje se envía automáticamente: al pulsar se abre WhatsApp con tu texto listo para revisar y enviar.",
        waGreeting: "¡Hola Oussama!",
        waIntro: "Me gustaría reservar una sesión de fotos en Marrakech.",
        waLabels: { service: "Servicio", location: "Lugar", date: "Fecha deseada", participants: "Participantes", duration: "Duración", name: "Nombre", country: "País", requirements: "Peticiones especiales", details: "Detalles adicionales" },
        waClosing: "¿Podrías compartir tu disponibilidad y un presupuesto personalizado?"
      },
      footer: { navHeading: "Navegación", servicesHeading: "Servicios", locationsHeading: "Lugares", contactHeading: "Contacto y Plataformas", privacy: "Privacidad", terms: "Términos", admin: "Ajustes del estudio", consentText: "Usamos analítica respetuosa con tu privacidad solo si aceptas, para saber qué guías ayudan más.", consentAccept: "Aceptar", consentDecline: "Rechazar" }
    },
    de: {
      code: "de", dir: "ltr", htmlLang: "de",
      nav: { wall: "Galerie", work: "Portfolio", services: "Leistungen", locations: "Orte", about: "Über mich", journal: "Journal", book: "Buchen", whatsapp: "WhatsApp", pricesProcess: "Leistungen & Ablauf", privacy: "Datenschutz", terms: "Bedingungen", back: "Zurück", menuOpen: "Menü öffnen", menuClose: "Menü schließen", exploreStudio: "Studio entdecken", backToWall: "Zurück zur Galerie", airbnbPill: "Airbnb" },
      common: { requestQuote: "Individuelles Angebot anfordern", requestQuoteShort: "Angebot anfragen", bookViaWhatsapp: "Über WhatsApp buchen", openWhatsapp: "WhatsApp öffnen", chatOnWhatsapp: "Per WhatsApp schreiben", sendEmail: "E-Mail senden", viewAllWork: "Gesamtes Portfolio", viewAllServices: "Alle Leistungen", viewAllLocations: "Alle Orte entdecken", readJournal: "Journal lesen", readArticle: "Guide lesen", openSeries: "Serie öffnen", nextSeries: "Nächste Serie", minRead: "Min. Lesezeit", customQuotation: "Individuelles Angebot", customQuotationNote: "Jedes Shooting wird individuell nach Ihrer Idee, Location und Dauer kalkuliert.", serviceArea: "Marrakesch, Marokko", language: "Sprache", studio: "Studio", quotationModel: "Buchung & Angebote", quotationSummary: "Jedes Shooting wird maßgeschneidert — fordern Sie direkt per WhatsApp ein Angebot an." },
      home: {
        seoTitle: "Marrakech Photography — Fotograf in Marrakesch, Marokko | Oussama",
        seoDesc: "Marrakech Photography von Oussama. Paarshootings, Hochzeiten, Babybauch, Heiratsanträge, Porträts, Familien und Agafay-Wüste in Marrakesch, Marokko.",
        selectedWorkTitle: "Ausgewählte Serien",
        selectedWorkLead: "Vierzehn Fotoserien aus Marrakesch und Marokko — natürliches Licht, ruhige Regie und echte Momente.",
        servicesTitle: "Fotografie-Leistungen",
        servicesLead: "Jedes Shooting wird individuell auf Ihre Reise und Wünsche abgestimmt. Wählen Sie eine Leistung für Details und Angebot.",
        aboutEyebrow: "Hinter der Kamera",
        aboutTitle: "Über Oussama",
        aboutCta: "Ganze Geschichte lesen",
        locationsTitle: "Foto-Locations",
        locationsLead: "Von historischen Medina-Riads und Palmenhainen bis zu den Steinwüsten von Agafay und dem Atlasgebirge.",
        googleEyebrow: "Google Unternehmensprofil",
        googleTitle: "Finden Sie uns auf Google",
        googleLead: "Besuchen Sie unser offizielles Google-Profil für echte Kundenbewertungen, Details oder um Ihre Erfahrung zu teilen.",
        googleViewProfile: "Google-Profil ansehen",
        googleDirections: "Route planen",
        googleReadReviews: "Bewertungen lesen",
        googleLeaveReview: "Bewertung schreiben",
        airbnbEyebrow: "Offiziell auf Airbnb",
        airbnbTitle: "Airbnb Services & Entdeckungen",
        airbnbLead: "Buchen Sie ein Porträtshooting an ikonischen Wahrzeichen oder begleiten Sie Oussama auf einer geführten Fototour durch Marrakesch.",
        airbnbServicesLabel: "Airbnb Services",
        airbnbServicesDesc: "Fokussiertes Porträtshooting an den schönsten Wahrzeichen von Marrakesch für Alleinreisende, Paare und Familien.",
        airbnbServicesCta: "Auf Airbnb ansehen",
        airbnbServicesFallbackCta: "Per WhatsApp anfragen",
        airbnbExpLabel: "Airbnb Experiences",
        airbnbExpDesc: "Geführte Fototour durch Licht, Architektur und versteckte Gassen von Marrakesch inklusive natürlicher Porträts.",
        airbnbExpCta: "Auf Airbnb ansehen",
        journalTitle: "Foto-Journal",
        journalLead: "Praxisnahe lokale Guides zu Licht, Outfits, Jahreszeiten und den schönsten Fotospots in Marrakesch und Marokko.",
        ctaTitle: "Bereit für Ihr Shooting in Marrakesch?",
        ctaLead: "Senden Sie Oussama Datum, Wunschort und Stil — Sie erhalten ein persönliches Angebot direkt über WhatsApp."
      },
      work: { seoTitle: "Portfolio — Marrakech Photography | 14 Serien", seoDesc: "Entdecken Sie 14 Fotoserien aus Marrakesch: Porträts, Paare, Editorial, Personal Brand und Events.", title: "Portfolio", grid: "Raster", index: "Index", type: "Kategorie", client: "Kunde", year: "Jahr", location: "Ort", bookSimilar: "Angebot für ein ähnliches Shooting anfragen" },
      about: {
        seoTitle: "Über Oussama — Fotograf in Marrakesch, Marokko | Marrakech Photography",
        seoDesc: "Lernen Sie Oussama kennen, Fotograf in Marrakesch, Marokko. Natürliche, persönliche Fotografie für Paare, Hochzeiten, Porträts und Reisende.",
        title: "Über mich",
        eyebrow: "Hinter der Kamera",
        intro: [
          "Ich bin Oussama, Fotograf mit Sitz in Marrakesch, Marokko.",
          "Für mich bedeutet Fotografie weit mehr als nur ein Bild aufzunehmen. Es geht darum, die Atmosphäre, Emotionen und kleinen Details festzuhalten, die jedes Erlebnis einzigartig machen.",
          "Mit Marrakech Photography schaffe ich persönliche Fotoerlebnisse für Gäste aus aller Welt ebenso wie für Menschen vor Ort. Ob Paarshooting, besondere Feier, Hochzeit oder individuelles Porträt — mein Ansatz bleibt derselbe: Ihre Vision verstehen, den passenden Ort finden und zeitlose, natürliche Bilder erschaffen.",
          "Marrakesch bietet eine außergewöhnliche Vielfalt an Kulissen, vom historischen Charakter der Medina über ruhige Gärten bis hin zu den weiten Landschaften der Agafay-Wüste.",
          "Vom ersten Gespräch bis zur fertigen Galerie soll sich alles entspannt, persönlich und mühelos anfühlen.",
          "Lassen Sie uns gemeinsam etwas Unvergessliches schaffen."
        ],
        philosophyTitle: "Fotografie-Philosophie",
        philosophyText: "Gute Fotos entstehen, wenn Sie die Kamera vergessen. Jedes Shooting folgt ruhig dem natürlichen Licht von Marrakesch — der Morgenstille in der Medina, weichem Innenhoflicht im Riad oder warmem Abendrot in Agafay.",
        approachTitle: "Kreativer Ansatz",
        approachItems: [
          { title: "Ihre Vision verstehen", body: "Bevor wir Ort und Uhrzeit festlegen, sprechen wir über die gewünschte Stimmung — editorial, intim-dokumentarisch oder entspanntes Porträt." },
          { title: "Mit echtem Licht planen", body: "Das Sonnenlicht in Marrakesch verändert sich zwischen Morgen und Abend enorm. Wir planen jede Route für weiches Licht und ruhigere Gassen." },
          { title: "Geführt, niemals steif", body: "Die meisten Gäste sind keine Profimodels. Ich gebe entspannte Hinweise zu Bewegung und Licht und lasse Raum für echte Momente." }
        ],
        organizeTitle: "So läuft ein Shooting ab",
        expectTitle: "Was Sie erwarten können",
        expectItems: [
          "Direkte Kommunikation mit Oussama von der ersten WhatsApp-Nachricht bis zur fertigen Galerie.",
          "Ehrliche lokale Tipps zu Locations, Lichtzeiten, Outfits und Zugängen.",
          "Ein ruhiges, ungehetztes Shooting mit durchdachter Bildgestaltung.",
          "Sorgfältig bearbeitete hochauflösende Bilder in einer privaten Online-Galerie."
        ],
        btsTitle: "In Marrakesch",
        reviewsTitle: "Kundenstimmen",
        reviewsNote: "Lesen Sie verifizierte Bewertungen direkt in unserem Google Unternehmensprofil."
      },
      servicesPage: {
        seoTitle: "Fotografie-Leistungen in Marrakesch — Individuelle Angebote | Marrakech Photography",
        seoDesc: "Hochzeits-, Paar-, Schwangerschafts-, Heiratsantrags-, Familien-, Porträt-, Event- und Reisefotografie in Marrakesch, Marokko.",
        title: "Leistungen",
        lead: "Jedes Shooting in Marrakesch ist einzigartig. Statt starrer Pakete erstellen wir ein maßgeschneidertes Angebot passend zu Ort, Zeit und Umfang.",
        howTitle: "So funktioniert ein Shooting",
        faqTitle: "Häufige Fragen",
        includedTitle: "Leistungsumfang",
        locationsTitle: "Empfohlene Orte",
        portfolioTitle: "Passende Serien",
        steps: [
          { number: "1", title: "Wünsche per WhatsApp teilen", body: "Wählen Sie Leistung, Ort und Datum. Oussama antwortet persönlich mit Verfügbarkeit und individuellem Angebot." },
          { number: "2", title: "Licht, Route & Outfits planen", body: "Gemeinsam legen wir Uhrzeit, Treffpunkt und Farbtöne fest, die perfekt zur Medina oder Wüste passen." },
          { number: "3", title: "Entspanntes, geführtes Shooting", body: "Wir fotografieren in Ruhe bei natürlichem Licht mit klarer, lockerer Anleitung ab dem ersten Bild." },
          { number: "4", title: "Kuratierte Online-Galerie", body: "Ihre Bilder werden einzeln in zeitlosen Naturtönen bearbeitet und hochauflösend privat geliefert." }
        ],
        faqs: [
          { q: "Wie funktioniert die Preisgestaltung?", a: "Jedes Shooting wird individuell nach Leistung, Anzahl der Orte, Dauer und Anfahrt kalkuliert. Schreiben Sie per WhatsApp für ein transparentes Angebot." },
          { q: "Fotografieren Sie auch außerhalb von Marrakesch?", a: "Ja. Neben Medina, Gueliz und Palmeraie finden regelmäßig Shootings in der Agafay-Wüste, im Ourika-Tal, im Atlasgebirge und in Essaouira statt." },
          { q: "Welche Sprachen sprechen Sie beim Shooting?", a: "Die Shootings und Planung erfolgen fließend auf Englisch, Französisch und Arabisch." },
          { q: "Wie früh sollte man buchen?", a: "Für Paare, Porträts und Familien empfehlen wir 1–3 Wochen Vorlauf für Sonnenauf- oder -untergang. Für Hochzeiten melden Sie sich gern sobald Ihr Termin steht." },
          { q: "Helfen Sie bei Location- und Lichtauswahl?", a: "Ja. Sie erhalten vorab lokale Empfehlungen für ruhigere Gassen, Riads, Gärten, Wüstenlicht und eventuelle Zugangsregeln." }
        ]
      },
      locationsPage: {
        seoTitle: "Die schönsten Foto-Locations in Marrakesch & Marokko | Marrakech Photography",
        seoDesc: "Entdecken Sie Marrakesch Medina, Agafay-Wüste, Palmeraie, Gärten & Paläste, Ourika-Tal, Atlasgebirge und Essaouira mit lokalem Fotografen.",
        title: "Orte",
        lead: "Marrakesch vereint historische Architektur, üppige Gärten, Wüstenhorizonte und Bergtäler in unmittelbarer Nähe. Entdecken Sie jeden Ort.",
        opportunitiesTitle: "Fotomöglichkeiten",
        visitorInfoTitle: "Praktische Hinweise",
        relatedServicesTitle: "Ideale Leistungen hier",
        portfolioTitle: "In diesem Stil fotografiert",
        faqTitle: "Fragen zur Location"
      },
      journalPage: {
        seoTitle: "Marrakech Photography Journal — Foto-Guides, Licht & Outfit-Tipps",
        seoDesc: "Lokale Foto-Guides von Oussama: beste Fotospots in Marrakesch, beste Tageszeit, Outfit-Empfehlungen, Agafay-Wüste, Paare und Hochzeiten.",
        title: "Journal",
        lead: "Praktische, ehrliche Guides zu Licht, Locations, Kleidung und Planung für ein unvergessliches Fotoshooting in Marrakesch.",
        allCategories: "Alle",
        relatedServices: "Passende Leistungen",
        relatedLocations: "Passende Orte",
        moreArticles: "Weitere Guides"
      },
      booking: {
        seoTitle: "Shooting in Marrakesch buchen — Individuelles WhatsApp-Angebot | Marrakech Photography",
        seoDesc: "Stellen Sie Ihr Fotoshooting in Marrakesch zusammen und fordern Sie direkt per WhatsApp oder E-Mail ein Angebot von Oussama an.",
        title: "Shooting\nbuchen",
        lead: "Konfigurieren Sie unten Ihre Wunschdaten, um eine fertige WhatsApp-Nachricht an Oussama vorzubereiten und ein persönliches Angebot zu erhalten.",
        steps: [
          "Wählen Sie Leistung, Ort, Datum und Details Ihres Shootings.",
          "Prüfen Sie die Nachricht und öffnen Sie WhatsApp mit einem Klick.",
          "Oussama antwortet persönlich mit Verfügbarkeit und individuellem Angebot."
        ],
        directLabel: "Direktkontakt",
        fields: { service: "Fotografie-Leistung", location: "Bevorzugter Ort", date: "Wunschdatum", participants: "Anzahl Personen", duration: "Gewünschte Dauer", name: "Ihr Name (optional)", country: "Land (optional)", requirements: "Besondere Wünsche (optional)", message: "Zusätzliche Nachricht" },
        placeholders: { participants: "z. B. 2", name: "Ihr Name", country: "z. B. Deutschland, Österreich, Schweiz", requirements: "z. B. Überraschungsantrag, Outfitwechsel, Riad, Sonnenuntergang", message: "Erzählen Sie Oussama von Ihrer Idee, Stimmung oder Ihren Reiseplänen." },
        durations: ["1 Stunde", "2 Stunden", "Halber Tag (3–4 Std.)", "Ganzer Tag", "Mehrtägig / Hochzeit", "Noch offen"],
        serviceOptions: ["Paarshooting", "Hochzeitsfotografie", "Schwangerschaftsshooting", "Heiratsantrag", "Familienshooting", "Porträtfotografie", "Eventfotografie", "Kommerzielle Fotografie", "Reisefotografie", "Sonstiges"],
        locationOptions: ["Medina von Marrakesch", "Agafay-Wüste", "Palmeraie", "Gärten & Paläste", "Ourika-Tal", "Atlasgebirge", "Essaouira", "Anderer Ort / Noch offen"],
        previewLabel: "WhatsApp-Nachrichtenvorschau",
        sections: { choose: "Shooting auswählen", details: "Datum & Angaben", send: "Prüfen & senden" },
        tapHint: "Zum Wählen klicken",
        copyBtn: "Text kopieren",
        copiedBtn: "Kopiert ✓",
        submitWhatsapp: "Angebot per WhatsApp anfragen",
        submitEmail: "Oder per E-Mail senden",
        validationMsg: "Bitte wählen Sie eine Leistung und einen Ort aus, bevor Sie WhatsApp öffnen.",
        privacyHint: "Es wird nichts automatisch gesendet — der Klick öffnet WhatsApp mit Ihrem vorbereiteten Text.",
        waGreeting: "Hallo Oussama!",
        waIntro: "Ich interessiere mich für ein Fotoshooting in Marrakesch.",
        waLabels: { service: "Leistung", location: "Ort", date: "Wunschdatum", participants: "Teilnehmer", duration: "Dauer", name: "Name", country: "Land", requirements: "Besondere Wünsche", details: "Weitere Details" },
        waClosing: "Könntest du mir bitte deine Verfügbarkeit und ein individuelles Angebot senden?"
      },
      footer: { navHeading: "Navigation", servicesHeading: "Leistungen", locationsHeading: "Orte", contactHeading: "Kontakt & Plattformen", privacy: "Datenschutz", terms: "Bedingungen", admin: "Studio-Einstellungen", consentText: "Wir nutzen datenschutzfreundliche Analysen nur nach Ihrer Zustimmung.", consentAccept: "Akzeptieren", consentDecline: "Ablehnen" }
    },
    it: {
      code: "it", dir: "ltr", htmlLang: "it",
      nav: { wall: "Muro", work: "Portfolio", services: "Servizi", locations: "Luoghi", about: "Chi sono", journal: "Diario", book: "Prenota", whatsapp: "WhatsApp", pricesProcess: "Servizi e processo", privacy: "Privacy", terms: "Termini", back: "Indietro", menuOpen: "Apri menu", menuClose: "Chiudi menu", exploreStudio: "Esplora lo studio", backToWall: "Torna al muro", airbnbPill: "Airbnb" },
      common: { requestQuote: "Richiedi un preventivo personalizzato", requestQuoteShort: "Richiedi preventivo", bookViaWhatsapp: "Prenota su WhatsApp", openWhatsapp: "Apri WhatsApp", chatOnWhatsapp: "Scrivi su WhatsApp", sendEmail: "Invia email", viewAllWork: "Vedi tutto il portfolio", viewAllServices: "Tutti i servizi", viewAllLocations: "Esplora tutti i luoghi", readJournal: "Leggi il diario", readArticle: "Leggi guida", openSeries: "Apri la serie", nextSeries: "Serie successiva", minRead: "min di lettura", customQuotation: "Preventivo su misura", customQuotationNote: "Ogni servizio è quotato individualmente in base a stile, luogo e durata.", serviceArea: "Marrakech, Marocco", language: "Lingua", studio: "Studio", quotationModel: "Prenotazioni e preventivi", quotationSummary: "Ogni sessione è creata su misura — richiedi un preventivo diretto via WhatsApp." },
      home: {
        seoTitle: "Marrakech Photography — Fotografo a Marrakech, Marocco | Oussama",
        seoDesc: "Marrakech Photography di Oussama. Servizi fotografici di coppia, matrimoni, maternità, proposte di matrimonio, ritratti, famiglie e deserto di Agafay a Marrakech.",
        selectedWorkTitle: "Lavori Selezionati",
        selectedWorkLead: "Quattordici serie fotografate a Marrakech e in Marocco — luce naturale, direzione calma e momenti autentici.",
        servicesTitle: "Servizi Fotografici",
        servicesLead: "Ogni servizio è pensato intorno ai tuoi piani con preventivo personalizzato. Scegli una categoria per scoprire cosa include.",
        aboutEyebrow: "Dietro l’Obiettivo",
        aboutTitle: "Chi è Oussama",
        aboutCta: "Leggi la storia completa",
        locationsTitle: "Location Fotografiche",
        locationsLead: "Dai riad storici della Medina e palmeti alle dune di pietra del deserto di Agafay fino alle montagne dell’Atlante.",
        googleEyebrow: "Profilo Aziendale Google",
        googleTitle: "Trovaci su Google",
        googleLead: "Visita il nostro profilo Google ufficiale per leggere recensioni reali dei clienti, verificare i contatti o lasciare la tua opinione.",
        googleViewProfile: "Apri profilo Google",
        googleDirections: "Indicazioni",
        googleReadReviews: "Leggi recensioni",
        googleLeaveReview: "Scrivi una recensione",
        airbnbEyebrow: "Ufficiale su Airbnb",
        airbnbTitle: "Servizi ed Esperienze su Airbnb",
        airbnbLead: "Prenota una sessione ritratto nei luoghi simbolo di Marrakech o partecipa a un tour fotografico guidato con Oussama.",
        airbnbServicesLabel: "Airbnb Services",
        airbnbServicesDesc: "Una sessione ritratto curata nei luoghi più iconici di Marrakech per viaggiatori singoli, coppie e famiglie.",
        airbnbServicesCta: "Scopri su Airbnb",
        airbnbServicesFallbackCta: "Chiedi su WhatsApp",
        airbnbExpLabel: "Airbnb Experiences",
        airbnbExpDesc: "Un tour fotografico guidato tra luce, architettura e vicoli nascosti di Marrakech con ritratti spontanei lungo il percorso.",
        airbnbExpCta: "Scopri su Airbnb",
        journalTitle: "Diario & Guide",
        journalLead: "Guide locali pratiche su luce, abbigliamento, stagioni e migliori location per uno shooting fotografico a Marrakech.",
        ctaTitle: "Pronto a pianificare il tuo shooting a Marrakech?",
        ctaLead: "Racconta a Oussama data, luogo e stile desiderati e ricevi un preventivo personalizzato direttamente su WhatsApp."
      },
      work: { seoTitle: "Portfolio — Marrakech Photography | 14 Serie", seoDesc: "Esplora 14 serie fotografiche a Marrakech: ritratti, coppie, editoriale, personal brand ed eventi.", title: "Portfolio", grid: "Griglia", index: "Indice", type: "Tipo", client: "Cliente", year: "Anno", location: "Luogo", bookSimilar: "Richiedi preventivo per uno shooting simile" },
      about: {
        seoTitle: "Chi è Oussama — Fotografo a Marrakech, Marocco | Marrakech Photography",
        seoDesc: "Scopri Oussama, fotografo a Marrakech, Marocco. Fotografia naturale e personale per coppie, matrimoni, ritratti, maternità e viaggiatori.",
        title: "Chi sono",
        eyebrow: "Dietro l’Obiettivo",
        intro: [
          "Sono Oussama, fotografo con base a Marrakech, in Marocco.",
          "Per me la fotografia va ben oltre il semplice scatto: significa custodire l’atmosfera, le emozioni e i piccoli dettagli che rendono unica ogni esperienza.",
          "Con Marrakech Photography realizzo servizi fotografici personali per chi visita il Marocco e per chi ci vive. Che si tratti di uno shooting di coppia, una ricorrenza speciale, un matrimonio o un ritratto individuale, il mio approccio è sempre lo stesso: capire la tua visione, scegliere la cornice ideale e creare immagini naturali e senza tempo.",
          "Marrakech offre una straordinaria varietà di scenari, dal fascino storico della Medina alla quiete dei suoi giardini fino ai grandi spazi del deserto di Agafay.",
          "Dalla prima conversazione fino alla consegna finale, desidero che l’esperienza sia rilassata, personale e naturale.",
          "Creiamo insieme qualcosa che valga la pena ricordare."
        ],
        philosophyTitle: "Filosofia Fotografica",
        philosophyText: "Le fotografie migliori nascono quando smetti di pensare alla fotocamera. Ogni sessione segue con calma la luce naturale di Marrakech — la quiete del mattino nella Medina, la luce morbida dei cortili o il tramonto dorato di Agafay.",
        approachTitle: "Approccio Creativo",
        approachItems: [
          { title: "Comprendere la tua visione", body: "Prima di scegliere luogo e orario parliamo dell’atmosfera che desideri: editoriale, documentaristica intima o ritratto naturale." },
          { title: "Seguire la luce vera", body: "La luce di Marrakech cambia rapidamente tra mattina e sera. Pianifichiamo ogni percorso intorno alla luce più morbida e alle vie più quiete." },
          { title: "Guidati, mai rigidi", body: "La maggior parte dei clienti non è un modello professionista. Offro indicazioni leggere su movimento e luce lasciando spazio alla spontaneità." }
        ],
        organizeTitle: "Come si organizza uno shooting",
        expectTitle: "Cosa possono aspettarsi i clienti",
        expectItems: [
          "Comunicazione diretta con Oussama dal primo messaggio WhatsApp alla consegna della galleria.",
          "Consigli locali sinceri su location, orari, palette di abiti e accessi.",
          "Una sessione rilassata e senza fretta con inquadrature curate.",
          "Fotografie post-prodotte con toni naturali e consegnate in alta risoluzione in galleria privata."
        ],
        btsTitle: "A Marrakech",
        reviewsTitle: "Esperienze dei Clienti",
        reviewsNote: "Leggi le recensioni verificate direttamente sul nostro Profilo Aziendale Google."
      },
      servicesPage: {
        seoTitle: "Servizi Fotografici a Marrakech — Preventivi Su Misura | Marrakech Photography",
        seoDesc: "Fotografia di matrimonio, coppia, maternità, proposta di matrimonio, famiglia, ritratti, eventi e viaggi a Marrakech, Marocco.",
        title: "Servizi",
        lead: "Ogni servizio a Marrakech è unico. Invece di pacchetti rigidi, prepariamo un preventivo su misura in base a location, durata e stile.",
        howTitle: "Come funziona uno shooting",
        faqTitle: "Domande frequenti",
        includedTitle: "Cosa è incluso",
        locationsTitle: "Luoghi consigliati",
        portfolioTitle: "Serie correlate",
        steps: [
          { number: "1", title: "Condividi la tua idea su WhatsApp", body: "Scegli servizio, luogo e date. Oussama risponde personalmente con disponibilità e preventivo personalizzato." },
          { number: "2", title: "Pianifichiamo luce, percorso e look", body: "Definiamo l’orario ideale, il punto d’incontro e i colori degli abiti in armonia con Marrakech o il deserto." },
          { number: "3", title: "Sessione guidata senza fretta", body: "Scattiamo con calma in luce naturale con indicazioni chiare e naturali fin dal primo frame." },
          { number: "4", title: "Consegna in galleria privata", body: "Le immagini vengono curate singolarmente e consegnate in alta risoluzione tramite galleria privata online." }
        ],
        faqs: [
          { q: "Come funzionano i prezzi?", a: "Ogni shooting viene quotato su misura in base a tipologia, numero di location, durata e spostamenti. Scrivici su WhatsApp per un preventivo chiaro." },
          { q: "Scatti anche fuori Marrakech?", a: "Sì. Oltre a Medina, Gueliz e Palmeraie lavoriamo spesso nel deserto di Agafay, Valle dell’Ourika, Atlante ed Essaouira." },
          { q: "Che lingue parli durante il servizio?", a: "Pianificazione e shooting si svolgono comodamente in inglese, francese e arabo." },
          { q: "Con quanto anticipo conviene prenotare?", a: "Per coppie, ritratti e famiglie, 1–3 settimane di anticipo garantiscono gli orari migliori di alba o tramonto. Per matrimoni scrivici appena fissi la data." },
          { q: "Aiuti a scegliere location e orari?", a: "Sì. Riceverai consigli locali su vicoli tranquilli, riad, giardini, luce del deserto ed eventuali accessi prima del giorno dello shooting." }
        ]
      },
      locationsPage: {
        seoTitle: "Migliori Location Fotografiche a Marrakech e Marocco | Marrakech Photography",
        seoDesc: "Scopri la Medina di Marrakech, Deserto di Agafay, Palmeraie, Giardini e Palazzi, Valle dell’Ourika, Atlante ed Essaouira con un fotografo locale.",
        title: "Luoghi",
        lead: "Marrakech riunisce architettura storica, giardini rigogliosi, orizzonti desertici e valli montane a breve distanza. Esplora ogni scenario.",
        opportunitiesTitle: "Opportunità fotografiche",
        visitorInfoTitle: "Informazioni pratiche",
        relatedServicesTitle: "Servizi ideali qui",
        portfolioTitle: "Fotografato in questo stile",
        faqTitle: "Domande sulla location"
      },
      journalPage: {
        seoTitle: "Diario Marrakech Photography — Guide Location, Luce e Outfit",
        seoDesc: "Guide locali di Oussama: migliori posti per foto a Marrakech, ora migliore, cosa indossare, deserto di Agafay, coppie e matrimoni.",
        title: "Diario",
        lead: "Guide pratiche e sincere su luce, location, abbigliamento e pianificazione per uno shooting memorabile a Marrakech.",
        allCategories: "Tutte",
        relatedServices: "Servizi correlati",
        relatedLocations: "Luoghi correlati",
        moreArticles: "Altre guide"
      },
      booking: {
        seoTitle: "Prenota uno Shooting a Marrakech — Preventivo WhatsApp | Marrakech Photography",
        seoDesc: "Configura i dettagli del tuo servizio fotografico a Marrakech e richiedi un preventivo personalizzato a Oussama su WhatsApp o email.",
        title: "Prenota\nuno shoot",
        lead: "Configura i dettagli qui sotto per preparare un messaggio WhatsApp pronto da inviare a Oussama e ricevere il tuo preventivo su misura.",
        steps: [
          "Seleziona servizio, luogo, data e dettagli del servizio.",
          "Controlla l’anteprima e clicca per aprire direttamente WhatsApp.",
          "Oussama risponde personalmente con disponibilità e preventivo su misura."
        ],
        directLabel: "Contatto diretto",
        fields: { service: "Servizio fotografico", location: "Luogo preferito", date: "Data preferita", participants: "Numero di partecipanti", duration: "Durata preferita", name: "Il tuo nome (opzionale)", country: "Paese (opzionale)", requirements: "Richieste speciali (opzionale)", message: "Messaggio aggiuntivo" },
        placeholders: { participants: "es. 2", name: "Il tuo nome", country: "es. Italia, Svizzera, Francia", requirements: "es. proposta a sorpresa, cambio d’abito, riad, tramonto nel deserto", message: "Racconta a Oussama la tua idea, stile o date di viaggio a Marrakech." },
        durations: ["1 ora", "2 ore", "Mezza giornata (3–4 h)", "Giornata intera", "Più giorni / Matrimonio", "Non ancora deciso"],
        serviceOptions: ["Servizio di coppia", "Fotografia di matrimonio", "Servizio maternità", "Proposta di matrimonio", "Servizio famiglia", "Ritratti", "Eventi", "Fotografia commerciale", "Fotografia di viaggio", "Altro"],
        locationOptions: ["Medina di Marrakech", "Deserto di Agafay", "Palmeraie", "Giardini e Palazzi di Marrakech", "Valle dell’Ourika", "Montagne dell’Atlante", "Essaouira", "Altro / Da decidere"],
        previewLabel: "Anteprima messaggio WhatsApp",
        sections: { choose: "Scegli il tuo shooting", details: "Data e dettagli", send: "Controlla e invia" },
        tapHint: "Clicca per scegliere",
        copyBtn: "Copia testo",
        copiedBtn: "Copiato ✓",
        submitWhatsapp: "Richiedi preventivo su WhatsApp",
        submitEmail: "Oppure invia via Email",
        validationMsg: "Seleziona un servizio fotografico e una location prima di aprire WhatsApp.",
        privacyHint: "Nessun messaggio viene inviato in automatico — il clic apre WhatsApp con il testo pronto da verificare e inviare.",
        waGreeting: "Ciao Oussama!",
        waIntro: "Sono interessato a prenotare un servizio fotografico a Marrakech.",
        waLabels: { service: "Servizio", location: "Luogo", date: "Data preferita", participants: "Partecipanti", duration: "Durata", name: "Nome", country: "Paese", requirements: "Richieste speciali", details: "Dettagli aggiuntivi" },
        waClosing: "Potresti condividere la tua disponibilità e un preventivo personalizzato?"
      },
      footer: { navHeading: "Navigazione", servicesHeading: "Servizi", locationsHeading: "Luoghi", contactHeading: "Contatti e Piattaforme", privacy: "Privacy", terms: "Termini", admin: "Impostazioni studio", consentText: "Usiamo analisi rispettose della privacy solo se accetti, per migliorare le nostre guide.", consentAccept: "Accetta", consentDecline: "Rifiuta" }
    },
    pt: {
      code: "pt", dir: "ltr", htmlLang: "pt",
      nav: { wall: "Mural", work: "Portfólio", services: "Serviços", locations: "Locais", about: "Sobre mim", journal: "Guias", book: "Reservar", whatsapp: "WhatsApp", pricesProcess: "Serviços e processo", privacy: "Privacidade", terms: "Termos", back: "Voltar", menuOpen: "Abrir menu", menuClose: "Fechar menu", exploreStudio: "Explorar estúdio", backToWall: "Voltar ao mural", airbnbPill: "Airbnb" },
      common: { requestQuote: "Solicitar orçamento personalizado", requestQuoteShort: "Pedir orçamento", bookViaWhatsapp: "Reservar pelo WhatsApp", openWhatsapp: "Abrir WhatsApp", chatOnWhatsapp: "Falar no WhatsApp", sendEmail: "Enviar e-mail", viewAllWork: "Ver todo o portfólio", viewAllServices: "Ver todos os serviços", viewAllLocations: "Explorar todos os locais", readJournal: "Ler os guias", readArticle: "Ler guia", openSeries: "Abrir série", nextSeries: "Próxima série", minRead: "min de leitura", customQuotation: "Orçamento sob medida", customQuotationNote: "Cada ensaio é orçado individualmente conforme sua visão, local e duração.", serviceArea: "Marrakech, Marrocos", language: "Idioma", studio: "Estúdio", quotationModel: "Reservas e orçamentos", quotationSummary: "Cada ensaio é feito sob medida — peça seu orçamento direto pelo WhatsApp." },
      home: {
        seoTitle: "Marrakech Photography — Fotógrafo em Marrakech, Marrocos | Oussama",
        seoDesc: "Marrakech Photography por Oussama. Ensaios de casal, casamentos, gestante, pedidos de casamento, retratos, famílias e Deserto de Agafay em Marrakech.",
        selectedWorkTitle: "Trabalhos Selecionados",
        selectedWorkLead: "Catorze séries fotografadas em Marrakech e no Marrocos — luz natural, direção tranquila e momentos genuínos.",
        servicesTitle: "Serviços de Fotografia",
        servicesLead: "Cada ensaio é planejado sob medida com orçamento personalizado. Escolha um serviço para ver os detalhes.",
        aboutEyebrow: "Por Trás da Câmera",
        aboutTitle: "Sobre Oussama",
        aboutCta: "Ler história completa",
        locationsTitle: "Locais para Ensaios",
        locationsLead: "De riads históricos na Medina e palmeirais às dunas de pedra de Agafay e às montanhas do Atlas.",
        googleEyebrow: "Perfil no Google",
        googleTitle: "Encontre-nos no Google",
        googleLead: "Visite nosso perfil oficial no Google para ler avaliações reais de clientes, conferir informações ou compartilhar sua experiência.",
        googleViewProfile: "Ver perfil no Google",
        googleDirections: "Como chegar",
        googleReadReviews: "Ler avaliações",
        googleLeaveReview: "Deixar avaliação",
        airbnbEyebrow: "Oficial no Airbnb",
        airbnbTitle: "Serviços e Experiências no Airbnb",
        airbnbLead: "Reserve uma sessão de retratos nos marcos de Marrakech ou participe de um tour fotográfico guiado com Oussama.",
        airbnbServicesLabel: "Airbnb Services",
        airbnbServicesDesc: "Uma sessão dedicada de retratos pelos cenários icônicos de Marrakech para viajantes solos, casais e famílias.",
        airbnbServicesCta: "Ver no Airbnb",
        airbnbServicesFallbackCta: "Consultar no WhatsApp",
        airbnbExpLabel: "Airbnb Experiences",
        airbnbExpDesc: "Um passeio fotográfico guiado combinando a luz, arquitetura e vielas de Marrakech com retratos espontâneos.",
        airbnbExpCta: "Ver no Airbnb",
        journalTitle: "Guias de Fotografia",
        journalLead: "Guias locais práticos sobre luz, roupas, épocas do ano e os melhores lugares para fotografar em Marrakech.",
        ctaTitle: "Pronto para planejar seu ensaio em Marrakech?",
        ctaLead: "Conte para Oussama sua data, local e estilo e receba um orçamento personalizado diretamente pelo WhatsApp."
      },
      work: { seoTitle: "Portfólio — Marrakech Photography | 14 Séries", seoDesc: "Explore 14 séries fotográficas em Marrakech: retratos, casais, editorial, marca pessoal e eventos.", title: "Portfólio", grid: "Grade", index: "Índice", type: "Tipo", client: "Cliente", year: "Ano", location: "Local", bookSimilar: "Pedir orçamento para ensaio semelhante" },
      about: {
        seoTitle: "Sobre Oussama — Fotógrafo em Marrakech, Marrocos | Marrakech Photography",
        seoDesc: "Conheça Oussama, fotógrafo em Marrakech, Marrocos. Fotografia natural e pessoal para casais, casamentos, retratos, gestantes e viajantes.",
        title: "Sobre mim",
        eyebrow: "Por Trás da Câmera",
        intro: [
          "Sou Oussama, fotógrafo baseado em Marrakech, no Marrocos.",
          "Para mim, fotografia é muito mais do que registrar uma imagem. É preservar a atmosfera, as emoções e os pequenos detalhes que tornam cada experiência única.",
          "Por meio da Marrakech Photography, crio experiências fotográficas pessoais para quem visita o Marrocos e para quem chama este lugar de lar. Seja um ensaio de casal, uma celebração, um casamento ou um retrato individual, minha abordagem é sempre entender sua visão, encontrar o cenário certo e criar fotos naturais e atemporais.",
          "Marrakech oferece uma variedade extraordinária de cenários, do charme histórico da Medina à tranquilidade de seus jardins e às paisagens abertas do Deserto de Agafay.",
          "Da nossa primeira conversa até a entrega final das fotos, quero que tudo seja leve, pessoal e natural.",
          "Vamos criar algo digno de ser lembrado."
        ],
        philosophyTitle: "Filosofia Fotográfica",
        philosophyText: "Boas fotos acontecem quando você esquece a câmera. Cada sessão acompanha com calma a luz natural de Marrakech — a paz da manhã na Medina, a luz suave de um riad ou o entardecer dourado em Agafay.",
        approachTitle: "Abordagem Criativa",
        approachItems: [
          { title: "Entender sua visão", body: "Antes de escolher local ou horário, conversamos sobre o clima que você deseja: editorial, documental íntimo ou retrato espontâneo." },
          { title: "Planejar com luz real", body: "A luz de Marrakech muda drasticamente do amanhecer ao fim da tarde. Definimos o roteiro priorizando luz suave e ruas mais tranquilas." },
          { title: "Direção leve, nunca rígida", body: "A maioria dos clientes não é modelo profissional. Ofereço orientações simples de movimento e luz deixando espaço para a autenticidade." }
        ],
        organizeTitle: "Como o ensaio é organizado",
        expectTitle: "O que esperar",
        expectItems: [
          "Comunicação direta com Oussama da primeira mensagem no WhatsApp até a entrega da galeria.",
          "Orientação local sincera sobre locais, horários, cores de roupas e acessos.",
          "Um ensaio tranquilo e sem pressa, com enquadramento cuidado e direção natural.",
          "Fotografias editadas com cores atemporais entregues em alta resolução em galeria privada online."
        ],
        btsTitle: "Em Marrakech",
        reviewsTitle: "Avaliações de Clientes",
        reviewsNote: "Leia avaliações verificadas diretamente em nosso Perfil no Google."
      },
      servicesPage: {
        seoTitle: "Serviços de Fotografia em Marrakech — Orçamentos Sob Medida | Marrakech Photography",
        seoDesc: "Fotografia de casamento, casal, gestante, pedido de casamento, família, retratos, eventos e viagens em Marrakech, Marrocos.",
        title: "Serviços",
        lead: "Cada ensaio em Marrakech é único. Em vez de pacotes engessados, preparamos um orçamento sob medida para seus locais, horários e cobertura.",
        howTitle: "Como funciona o ensaio",
        faqTitle: "Perguntas frequentes",
        includedTitle: "O que está incluído",
        locationsTitle: "Locais recomendados",
        portfolioTitle: "Séries relacionadas",
        steps: [
          { number: "1", title: "Envie sua ideia pelo WhatsApp", body: "Escolha serviço, local e datas. Oussama responde pessoalmente com disponibilidade e orçamento personalizado." },
          { number: "2", title: "Planejamos luz, rota e looks", body: "Definimos o melhor horário, ponto de encontro e tons de roupas ideais para a Medina ou o deserto." },
          { number: "3", title: "Sessão guiada sem pressa", body: "Fotografamos com calma em luz natural e direção clara para que você se sinta à vontade desde o primeiro clique." },
          { number: "4", title: "Entrega em galeria privada", body: "Suas fotos são editadas individualmente e entregues em alta resolução numa galeria privada online." }
        ],
        faqs: [
          { q: "Como funcionam os valores?", a: "Cada ensaio é orçado individualmente conforme serviço, número de locais, duração e deslocamento. Envie seus detalhes pelo WhatsApp para receber uma proposta clara." },
          { q: "Você fotografa fora de Marrakech?", a: "Sim. Além da Medina, Gueliz e Palmeraie, realizamos ensaios no Deserto de Agafay, Vale de Ourika, Atlas e Essaouira." },
          { q: "Quais idiomas você fala durante a sessão?", a: "Os ensaios e o planejamento acontecem fluentemente em inglês, francês e árabe." },
          { q: "Com quanto tempo de antecedência reservar?", a: "Para casais, retratos e famílias, reservar 1 a 3 semanas antes garante os melhores horários de nascer e pôr do sol. Para casamentos, fale assim que definir a data." },
          { q: "Você ajuda a escolher locais e horários?", a: "Sim. Você recebe orientações locais sobre vielas calmas, riads, jardins, luz do deserto e acessos antes do dia do ensaio." }
        ]
      },
      locationsPage: {
        seoTitle: "Melhores Locais para Ensaio Fotográfico em Marrakech e Marrocos | Marrakech Photography",
        seoDesc: "Descubra a Medina de Marrakech, Deserto de Agafay, Palmeraie, Jardins e Palácios, Vale de Ourika, Atlas e Essaouira com um fotógrafo local.",
        title: "Locais",
        lead: "Marrakech reúne arquitetura histórica, jardins exuberantes, desertos e vales de montanha a poucos minutos. Explore cada cenário.",
        opportunitiesTitle: "Oportunidades fotográficas",
        visitorInfoTitle: "Informações práticas",
        relatedServicesTitle: "Serviços ideais aqui",
        portfolioTitle: "Fotografado neste estilo",
        faqTitle: "Dúvidas sobre o local"
      },
      journalPage: {
        seoTitle: "Guias Marrakech Photography — Locais, Luz e Dicas de Roupas",
        seoDesc: "Guias locais por Oussama: melhores lugares para fotos em Marrakech, melhor horário, o que vestir, Deserto de Agafay, casais e casamentos.",
        title: "Guias",
        lead: "Guias práticos e honestos sobre luz, locais, roupas e planejamento para um ensaio inesquecível em Marrakech.",
        allCategories: "Todos",
        relatedServices: "Serviços relacionados",
        relatedLocations: "Locais relacionados",
        moreArticles: "Mais guias"
      },
      booking: {
        seoTitle: "Reservar Ensaio em Marrakech — Orçamento via WhatsApp | Marrakech Photography",
        seoDesc: "Configure os detalhes do seu ensaio em Marrakech e peça um orçamento personalizado diretamente para Oussama via WhatsApp ou e-mail.",
        title: "Reservar\nensaio",
        lead: "Configure os detalhes abaixo para montar uma mensagem pronta no WhatsApp para Oussama e receber seu orçamento sob medida.",
        steps: [
          "Escolha serviço, local, data e detalhes do ensaio.",
          "Confira a prévia e clique para abrir diretamente no WhatsApp.",
          "Oussama responde pessoalmente com disponibilidade e orçamento."
        ],
        directLabel: "Contato direto",
        fields: { service: "Serviço de fotografia", location: "Local preferido", date: "Data desejada", participants: "Número de participantes", duration: "Duração estimada", name: "Seu nome (opcional)", country: "País (opcional)", requirements: "Pedidos especiais (opcional)", message: "Mensagem adicional" },
        placeholders: { participants: "ex. 2", name: "Seu nome", country: "ex. Brasil, Portugal, EUA", requirements: "ex. pedido surpresa, troca de roupa, riad, pôr do sol no deserto", message: "Conte para Oussama sua ideia, estilo ou planos de viagem em Marrakech." },
        durations: ["1 hora", "2 horas", "Meio período (3–4 h)", "Dia inteiro", "Vários dias / Casamento", "Ainda não decidi"],
        serviceOptions: ["Ensaio de casal", "Fotografia de casamento", "Ensaio gestante", "Pedido de casamento", "Ensaio família", "Retratos", "Eventos", "Fotografia comercial", "Fotografia de viagem", "Outro"],
        locationOptions: ["Medina de Marrakech", "Deserto de Agafay", "Palmeraie", "Jardins e Palácios de Marrakech", "Vale de Ourika", "Montanhas do Atlas", "Essaouira", "Outro / A definir"],
        previewLabel: "Prévia da mensagem no WhatsApp",
        sections: { choose: "Escolha seu ensaio", details: "Data e detalhes", send: "Revisar e enviar" },
        tapHint: "Clique para escolher",
        copyBtn: "Copiar texto",
        copiedBtn: "Copiado ✓",
        submitWhatsapp: "Pedir orçamento no WhatsApp",
        submitEmail: "Ou enviar por e-mail",
        validationMsg: "Selecione um serviço e um local antes de abrir o WhatsApp.",
        privacyHint: "Nenhuma mensagem é enviada automaticamente — o botão abre o WhatsApp com seu texto pronto para revisar e enviar.",
        waGreeting: "Olá Oussama!",
        waIntro: "Gostaria de reservar um ensaio fotográfico em Marrakech.",
        waLabels: { service: "Serviço", location: "Local", date: "Data desejada", participants: "Participantes", duration: "Duração", name: "Nome", country: "País", requirements: "Pedidos especiais", details: "Detalhes adicionais" },
        waClosing: "Poderia compartilhar sua disponibilidade e um orçamento personalizado?"
      },
      footer: { navHeading: "Navegação", servicesHeading: "Serviços", locationsHeading: "Locais", contactHeading: "Contato e Plataformas", privacy: "Privacidade", terms: "Termos", admin: "Ajustes do estúdio", consentText: "Usamos análises que respeitam sua privacidade apenas se você aceitar.", consentAccept: "Aceitar", consentDecline: "Recusar" }
    },
    zh: {
      code: "zh", dir: "ltr", htmlLang: "zh-Hans",
      nav: { wall: "作品墙", work: "作品集", services: "拍摄服务", locations: "拍摄地点", about: "关于摄影师", journal: "拍摄指南", book: "预约拍摄", whatsapp: "WhatsApp", pricesProcess: "服务与流程", privacy: "隐私政策", terms: "服务条款", back: "返回", menuOpen: "打开菜单", menuClose: "关闭菜单", exploreStudio: "探索工作室", backToWall: "返回作品墙", airbnbPill: "Airbnb" },
      common: { requestQuote: "获取定制报价", requestQuoteShort: "获取报价", bookViaWhatsapp: "通过 WhatsApp 预约", openWhatsapp: "打开 WhatsApp", chatOnWhatsapp: "WhatsApp 咨询", sendEmail: "发送邮件", viewAllWork: "查看全部作品", viewAllServices: "查看全部服务", viewAllLocations: "探索全部地点", readJournal: "阅读指南", readArticle: "阅读全文", openSeries: "查看系列", nextSeries: "下一系列", minRead: "分钟阅读", customQuotation: "专属定制报价", customQuotationNote: "每场拍摄均根据您的创意、取景地与时长单独报价。", serviceArea: "摩洛哥马拉喀什", language: "语言", studio: "工作室", quotationModel: "预约与报价", quotationSummary: "每场拍摄均为专属定制 — 通过 WhatsApp 直接获取个性化报价。" },
      home: {
        seoTitle: "Marrakech Photography — 摩洛哥马拉喀什摄影师 | Oussama",
        seoDesc: "马拉喀什专业摄影师 Oussama：情侣旅拍、婚礼跟拍、孕妈写真、求婚纪实、人像、家庭与阿加菲沙漠摄影。",
        selectedWorkTitle: "精选作品",
        selectedWorkLead: "拍摄于马拉喀什与摩洛哥各地的十四组摄影系列——自然光线、从容引导与真挚瞬间。",
        servicesTitle: "摄影服务",
        servicesLead: "每次拍摄都围绕您的行程量身定制并单独报价。选择任意服务查看详情并获取定制报价。",
        aboutEyebrow: "镜头背后",
        aboutTitle: "关于 Oussama",
        aboutCta: "阅读完整故事",
        locationsTitle: "精选拍摄地",
        locationsLead: "从历史悠久的麦地那传统庭院（Riad）与棕榈林，到阿加菲石漠与阿特拉斯山谷。",
        googleEyebrow: "Google 商家主页",
        googleTitle: "在 Google 上找到我们",
        googleLead: "访问我们的官方 Google 商家主页，阅读真实客户评价、核验信息或分享您的拍摄体验。",
        googleViewProfile: "查看 Google 主页",
        googleDirections: "获取路线",
        googleReadReviews: "查看评价",
        googleLeaveReview: "撰写评价",
        airbnbEyebrow: "Airbnb 官方认证项目",
        airbnbTitle: "Airbnb 服务与体验",
        airbnbLead: "通过 Airbnb 预约马拉喀什地标人像拍摄，或加入 Oussama 的城市光影导览旅拍体验。",
        airbnbServicesLabel: "Airbnb 服务",
        airbnbServicesDesc: "围绕马拉喀什经典地标打造的精致人像拍摄，适合独行旅者、情侣与家庭。",
        airbnbServicesCta: "在 Airbnb 查看",
        airbnbServicesFallbackCta: "WhatsApp 咨询",
        airbnbExpLabel: "Airbnb 体验",
        airbnbExpDesc: "结合马拉喀什光影、建筑与隐秘巷弄的摄影漫步之旅，沿途为您定格自然人像。",
        airbnbExpCta: "在 Airbnb 查看",
        journalTitle: "拍摄指南",
        journalLead: "本地摄影师整理的实用攻略：马拉喀什最佳取景地、黄金光线时间、穿搭建议与沙漠旅拍指南。",
        ctaTitle: "准备好规划您的马拉喀什拍摄了吗？",
        ctaLead: "告诉 Oussama 您的日期、心仪地点与风格，即可在 WhatsApp 直接获得专属报价。"
      },
      work: { seoTitle: "作品集 — Marrakech Photography | 14 组摄影系列", seoDesc: "浏览 14 组马拉喀什真实摄影系列：人像、情侣、时尚杂志、个人品牌与活动纪实。", title: "作品集", grid: "网格", index: "目录", type: "分类", client: "客户", year: "年份", location: "地点", bookSimilar: "预约同款风格拍摄" },
      about: {
        seoTitle: "关于 Oussama — 摩洛哥马拉喀什摄影师 | Marrakech Photography",
        seoDesc: "认识常驻摩洛哥马拉喀什的摄影师 Oussama，专注自然真实的情侣旅拍、婚礼、人像、孕妈与家庭摄影。",
        title: "关于我",
        eyebrow: "镜头背后",
        intro: [
          "我是 Oussama，一名常驻摩洛哥马拉喀什的摄影师。",
          "对我而言，摄影远不止按下快门。它关乎留住当时的氛围、情感以及让每段经历独一无二的细微瞬间。",
          "通过 Marrakech Photography，我为远道而来的旅人与本地居民打造富有温度的个人拍摄体验。无论是情侣旅拍、重要庆典、婚礼还是个人人像，我的方式始终如一：倾听你的想法，找到最契合的场景，拍出自然耐看的作品。",
          "马拉喀什拥有极其丰富的取景环境——充满故事感的麦地那老城、静谧花园以及辽阔的阿加菲沙漠。我热爱用这些光影与空间为您讲述真实故事。",
          "从第一次沟通到最终成片交付，我希望整个过程都轻松、亲切且自然。",
          "让我们一起创作值得珍藏的影像。"
        ],
        philosophyTitle: "摄影理念",
        philosophyText: "最好的照片往往诞生于您忘记镜头的那一刻。每场拍摄都从容地追随马拉喀什的自然光——老城清晨的静谧、庭院柔和的漫射光或阿加菲的金色日落，让神情始终自然真实。",
        approachTitle: "创作方式",
        approachItems: [
          { title: "理解您的审美愿景", body: "在确定地点与时间前，我们会先沟通您喜欢的氛围——杂志感、私密纪实、建筑美学或轻松人像。" },
          { title: "围绕真实光线规划", body: "马拉喀什清晨与傍晚的光线反差极大，我们会据此安排最柔和的光线与清幽路线。" },
          { title: "自然引导，绝不僵硬", body: "大多数客户都不是专业模特。我会轻柔引导走位与动作，为自然互动留出呼吸感。" }
        ],
        organizeTitle: "拍摄如何筹备",
        expectTitle: "您将获得的体验",
        expectItems: [
          "从第一条 WhatsApp 咨询到画廊交付，全程与 Oussama 本人直接沟通。",
          "关于取景地、光线时段、服装配色与入场安排的真诚本地建议。",
          "不赶时间、轻松自在的专业引导拍摄过程。",
          "每一张照片均经精细调色，以高清格式通过私密线上画廊交付。"
        ],
        btsTitle: "在马拉喀什",
        reviewsTitle: "客户评价",
        reviewsNote: "直接访问我们的 Google 商家主页查看真实客户评价。"
      },
      servicesPage: {
        seoTitle: "马拉喀什摄影服务 — 专属定制报价 | Marrakech Photography",
        seoDesc: "摩洛哥马拉喀什婚礼、情侣、孕妈、求婚、家庭、人像、活动与商业旅拍服务，欢迎获取专属报价。",
        title: "拍摄服务",
        lead: "每场马拉喀什拍摄都独一无二。我们不设僵化套餐，而是依据您的取景地、时长与需求提供定制报价。",
        howTitle: "预约与拍摄流程",
        faqTitle: "常见问题",
        includedTitle: "服务包含",
        locationsTitle: "推荐取景地",
        portfolioTitle: "相关作品系列",
        steps: [
          { number: "1", title: "在 WhatsApp 分享您的想法", body: "选择服务、马拉喀什取景地与日期，Oussama 将亲自回复档期与定制报价。" },
          { number: "2", title: "规划光线、路线与穿搭", body: "共同敲定最佳时段、集合点以及与老城建筑或沙漠相得益彰的服装色系。" },
          { number: "3", title: "从容引导，自然拍摄", body: "在柔和自然光下轻松开拍，从第一张开始就能安心放松地展现真实状态。" },
          { number: "4", title: "私密画廊高清交付", body: "所有成片均逐张精细调色，以永恒耐看的自然色调通过线上私密画廊交付。" }
        ],
        faqs: [
          { q: "费用如何计算？", a: "每场拍摄均根据服务类型、地点数量、时长与路程单独报价。发送您的需求至 WhatsApp 即可获得清晰方案。" },
          { q: "可以前往马拉喀什周边拍摄吗？", a: "可以。除麦地那、盖利兹与棕榈林外，我们也常赴阿加菲沙漠、乌里卡山谷、阿特拉斯山与索维拉拍摄。" },
          { q: "拍摄时支持哪些语言沟通？", a: "现场拍摄与沟通流畅支持英语、法语和阿拉伯语，同时欢迎通过中文页面轻松配置您的预约需求。" },
          { q: "需要提前多久预约？", a: "情侣、人像与家庭拍摄建议提前 1–3 周预约，以便锁定日出或日落黄金时段；婚礼与活动建议确定日期后尽早联系。" },
          { q: "可以帮忙推荐地点和时间吗？", a: "当然。拍摄前您会收到关于清幽小巷、传统庭院、花园、沙漠光影及入场事项的本地实用建议。" }
        ]
      },
      locationsPage: {
        seoTitle: "马拉喀什与摩洛哥最佳旅拍取景地 | Marrakech Photography",
        seoDesc: "随本地摄影师探索马拉喀什麦地那、阿加菲沙漠、棕榈林、花园宫殿、乌里卡山谷、阿特拉斯山与索维拉。",
        title: "拍摄地点",
        lead: "马拉喀什将古城建筑、葱郁花园、石漠地平线与山谷风光融于咫尺之间。探索每一处独特取景地。",
        opportunitiesTitle: "光影与构图亮点",
        visitorInfoTitle: "实用出行提示",
        relatedServicesTitle: "适合此地的拍摄类型",
        portfolioTitle: "同风格作品",
        faqTitle: "取景地常见问题"
      },
      journalPage: {
        seoTitle: "马拉喀什摄影指南 — 取景地、光线与穿搭攻略",
        seoDesc: "摄影师 Oussama 撰写的本地指南：马拉喀什最佳拍照地、最佳光线时段、穿搭指南、阿加菲沙漠、情侣与婚礼攻略。",
        title: "拍摄指南",
        lead: "实用真诚的本地攻略：光线时机、取景路线、服装配色以及如何规划一场难忘的摩洛哥拍摄。",
        allCategories: "全部",
        relatedServices: "相关服务",
        relatedLocations: "相关地点",
        moreArticles: "更多指南"
      },
      booking: {
        seoTitle: "预约马拉喀什拍摄 — WhatsApp 定制报价 | Marrakech Photography",
        seoDesc: "在线配置您的马拉喀什拍摄需求，一键通过 WhatsApp 或邮件向摄影师 Oussama 获取专属报价。",
        title: "预约\n拍摄",
        lead: "在下方选择您的拍摄偏好，系统将自动生成发给 Oussama 的清晰 WhatsApp 消息，助您快速获取定制报价。",
        steps: [
          "点击选择拍摄类型、取景地、日期与人数等细节。",
          "核对实时消息预览，一键打开 WhatsApp 发送。",
          "Oussama 亲自回复档期与专属报价方案。"
        ],
        directLabel: "直接联系",
        fields: { service: "拍摄服务类型", location: "心仪拍摄地点", date: "理想拍摄日期", participants: "拍摄人数", duration: "预计时长", name: "您的称呼（选填）", country: "国家/地区（选填）", requirements: "特殊需求（选填）", message: "补充说明" },
        placeholders: { participants: "例如：2", name: "您的名字", country: "例如：中国、新加坡、英国、美国", requirements: "例如：惊喜求婚、更换服装、庭院酒店、沙漠日落", message: "告诉 Oussama 您的拍摄想法、喜欢风格或马拉喀什行程安排。" },
        durations: ["1 小时", "2 小时", "半天（3–4 小时）", "全天", "多日 / 婚礼", "暂未确定"],
        serviceOptions: ["情侣旅拍", "婚礼摄影", "孕妈写真", "求婚纪实", "家庭亲子照", "个人人像", "活动纪实", "商业与酒店摄影", "摩洛哥旅拍", "其他"],
        locationOptions: ["马拉喀什麦地那老城", "阿加菲沙漠", "棕榈林（Palmeraie）", "马拉喀什花园与宫殿", "乌里卡山谷", "阿特拉斯山脉", "索维拉海滨", "其他 / 待定"],
        previewLabel: "WhatsApp 消息实时预览",
        sections: { choose: "选择您的拍摄方案", details: "日期与基本信息", send: "核对并发送" },
        tapHint: "点击选择",
        copyBtn: "复制文字",
        copiedBtn: "已复制 ✓",
        submitWhatsapp: "通过 WhatsApp 获取定制报价",
        submitEmail: "或通过邮件发送",
        validationMsg: "打开 WhatsApp 前，请先选择拍摄服务与地点。",
        privacyHint: "系统不会自动发送任何消息——点击后将打开 WhatsApp，您可在核对后再发送。",
        waGreeting: "你好 Oussama！",
        waIntro: "我想预约在马拉喀什的摄影拍摄。",
        waLabels: { service: "服务", location: "地点", date: "理想日期", participants: "人数", duration: "时长", name: "姓名", country: "国家/地区", requirements: "特殊需求", details: "补充说明" },
        waClosing: "请问您能分享一下档期和定制报价吗？"
      },
      footer: { navHeading: "页面导航", servicesHeading: "拍摄服务", locationsHeading: "拍摄地点", contactHeading: "联系与平台", privacy: "隐私政策", terms: "服务条款", admin: "工作室设置", consentText: "仅在您同意后启用尊重隐私的统计分析，以改进拍摄指南内容。", consentAccept: "同意", consentDecline: "拒绝" }
    }
  };

  const exported = { SERIES_I18N, LEGAL_I18N, FULL_PACKS };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    root.SITE_I18N_EXTRA = exported;
  }
})(typeof window !== "undefined" ? window : globalThis);
