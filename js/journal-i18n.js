/**
 * MARRAKECH PHOTOGRAPHY — Full Multilingual Journal Guides Pack (ES, DE, IT, PT, ZH)
 * Extends js/journal.js so all 10 SEO photography guides render natively in all 8 languages.
 */
(function (root) {
  const JOURNAL_DATA = {
    "best-places-for-a-photoshoot-in-marrakech": {
      es: {
        title: "Los Mejores Lugares para una Sesión de Fotos en Marrakech",
        seoTitle: "Mejores Lugares para Sesión de Fotos en Marrakech | Guía Local",
        seoDesc: "Descubre los rincones más fotogénicos de Marrakech: Medina, patios de riads, Palmeraie, jardines y Desierto de Agafay.",
        excerpt: "Una guía local por callejones tranquilos de la Medina, riads luminosos, terrazas y horizontes abiertos del desierto.",
        sections: [
          { h: "1. Callejones tranquilos de la Medina al amanecer", p: "Entre las 07:30 y las 09:30 la Medina regala luz cálida, muros ocres y puertas talladas sin multitudes." },
          { h: "2. El patio o la azotea de un riad", p: "La luz que cae suavemente sobre un patio de tadelakt y zellige ofrece intimidad y un acabado editorial natural." },
          { h: "3. Desierto de Agafay al atardecer", p: "A solo 40 minutos del centro, las colinas minerales se tiñen de oro y rosa frente al Alto Atlas." }
        ]
      },
      de: {
        title: "Die schönsten Orte für ein Fotoshooting in Marrakesch",
        seoTitle: "Beste Fotospots in Marrakesch | Lokaler Guide",
        seoDesc: "Entdecken Sie die fotogensten Orte in Marrakesch: ruhige Medina-Gassen, Riad-Innenhöfe, Palmeraie, Gärten und Agafay-Wüste.",
        excerpt: "Ein ehrlicher lokaler Guide zu stillen Altstadtgassen, Riads, Dachterrassen und der goldenen Agafay-Wüste.",
        sections: [
          { h: "1. Ruhige Medina-Gassen am frühen Morgen", p: "Zwischen 07:30 und 09:30 Uhr leuchten Terrakottawände und geschnitzte Tore im weichen Morgenlicht ohne Gedränge." },
          { h: "2. Privater Riad-Innenhof oder Dachterrasse", p: "Sanftes Oberlicht im Innenhof hebt Zellige-Fliesen und Tadelakt wunderbar hervor und bietet viel Privatsphäre." },
          { h: "3. Agafay-Wüste zum Sonnenuntergang", p: "Nur 40 Minuten vor Marrakesch verwandeln sich die Steindünen in warmes Abendgold vor dem Atlasgebirge." }
        ]
      },
      it: {
        title: "I Migliori Posti per uno Shooting Fotografico a Marrakech",
        seoTitle: "Migliori Location Foto a Marrakech | Guida Locale",
        seoDesc: "Scopri i luoghi più fotogenici di Marrakech: vicoli tranquilli della Medina, cortili di riad, Palmeraie, giardini e Deserto di Agafay.",
        excerpt: "Una guida locale tra vicoli silenziosi della Medina, riad luminosi, terrazze panoramiche e deserto di Agafay.",
        sections: [
          { h: "1. Vicoli silenziosi della Medina all’alba", p: "Tra le 07:30 e le 09:30 la Medina offre pareti ocra, portoni intagliati e luce morbida senza folla." },
          { h: "2. Il patio o la terrazza di un riad", p: "La luce diffusa dei cortili esalta zellige e tadelakt creando ritratti intimi e curati." },
          { h: "3. Deserto di Agafay al tramonto", p: "A soli 40 minuti dalla città, le colline di pietra si accendono di ambra davanti all’Alto Atlante." }
        ]
      },
      pt: {
        title: "Os Melhores Lugares para um Ensaio Fotográfico em Marrakech",
        seoTitle: "Melhores Lugares para Fotos em Marrakech | Guia Local",
        seoDesc: "Descubra os cenários mais fotogênicos de Marrakech: vielas da Medina, pátios de riads, Palmeraie, jardins e Deserto de Agafay.",
        excerpt: "Um guia local pelas vielas tranquilas da Medina, riads iluminados, terraços e dunas de pedra de Agafay.",
        sections: [
          { h: "1. Vielas tranquilas da Medina pela manhã", p: "Entre 07:30 e 09:30 a Medina revela luz suave, muros ocre e portas entalhadas com ruas calmas." },
          { h: "2. Pátio ou terraço de um riad", p: "A luz difusa dos pátios realça os azulejos zellige e o tadelakt, garantindo fotos intimistas." },
          { h: "3. Deserto de Agafay ao pôr do sol", p: "A apenas 40 minutos de Marrakech, as colinas douradas oferecem um horizonte aberto diante do Atlas." }
        ]
      },
      zh: {
        title: "马拉喀什最佳旅拍取景地指南",
        seoTitle: "马拉喀什最佳拍照与旅拍地点 | 本地摄影师攻略",
        seoDesc: "本地摄影师私藏马拉喀什拍照地：清晨麦地那小巷、传统庭院 Riad、棕榈林与阿加菲沙漠日落。",
        excerpt: "带你避开人潮，发现马拉喀什最上镜的静谧老城小巷、庭院天井、屋顶露台与阿加菲石漠。",
        sections: [
          { h: "1. 清晨静谧的麦地那老城小巷", p: "早上 07:30 至 09:30 是老城最温柔的时刻，赤陶墙面与雕花木门在斜阳下干净而宁静。" },
          { h: "2. 传统庭院酒店（Riad）天井与露台", p: "柔和的天井漫射光能完美呈现马赛克瓷砖与手工灰泥质感，私密又具高级感。" },
          { h: "3. 日落时分的阿加菲沙漠", p: "距市区仅 40 分钟，连绵石丘在夕阳下化作暖金色，背景直望壮丽阿特拉斯山脉。" }
        ]
      }
    },
    "marrakech-couple-photoshoot-guide": {
      es: {
        title: "Guía para una Sesión de Pareja en Marrakech",
        seoTitle: "Guía Sesión de Fotos en Pareja en Marrakech | Marrakech Photography",
        seoDesc: "Cómo planear una sesión romántica en pareja en Marrakech: ritmo, luz, vestuario y localizaciones.",
        excerpt: "Todo lo que ayuda a lograr fotos de pareja naturales y atemporales durante vuestro viaje a Marruecos.",
        sections: [
          { h: "Elegid un ritmo tranquilo", p: "Es mejor combinar dos lugares cercanos que cruzar toda la ciudad con prisas; así las expresiones salen auténticas." },
          { h: "Coordinar tonos sin vestir idéntico", p: "Lino crudo, arena, oliva, terracota o negro elegante combinan a la perfección con Marrakech." },
          { h: "Confiad en el movimiento natural", p: "Caminar juntos, mirar una terraza o conversar en calma siempre produce imágenes más emotivas que posar rígidamente." }
        ]
      },
      de: {
        title: "Guide für ein Paarshooting in Marrakesch",
        seoTitle: "Paarshooting Marrakesch planen — Tipps & Ideen | Marrakech Photography",
        seoDesc: "So gelingen natürliche Paarfotos in Marrakesch: Ablauf, beste Lichtzeit, Outfits und Location-Kombinationen.",
        excerpt: "Alles für entspannte, emotionale und zeitlose Paarfotos während Ihrer Reise nach Marokko.",
        sections: [
          { h: "Entspanntes Tempo wählen", p: "Zwei gut abgestimmte Orte ergeben deutlich echtere Fotos als hektische Fahrten durch die halbe Stadt." },
          { h: "Farben harmonisch abstimmen", p: "Leinen, Creme, Sand, Oliv, Terrakotta oder klassisches Schwarz harmonieren ideal mit Marrakesch." },
          { h: "Bewegung statt starrer Posen", p: "Gemeinsames Schlendern, Lachen und echte Nähe sorgen für lebendige, natürliche Bilder." }
        ]
      },
      it: {
        title: "Guida al Servizio Fotografico di Coppia a Marrakech",
        seoTitle: "Guida Shooting di Coppia a Marrakech | Marrakech Photography",
        seoDesc: "Come organizzare uno shooting romantico a Marrakech: orari, luce naturale, abiti e luoghi ideali.",
        excerpt: "I consigli essenziali per ottenere fotografie di coppia spontanee, eleganti e senza tempo in Marocco.",
        sections: [
          { h: "Scegliete un ritmo rilassato", p: "Due tappe ben scelte valgono molto più di una corsa tra cinque luoghi affollati." },
          { h: "Armonia nei colori degli abiti", p: "Lino avorio, sabbia, verde oliva, terracotta o nero classico risaltano splendidamente contro i toni caldi della città." },
          { h: "Spazio alla naturalezza", p: "Camminare mano nella mano o condividere un tè su una terrazza crea sempre ricordi più autentici." }
        ]
      },
      pt: {
        title: "Guia para um Ensaio de Casal em Marrakech",
        seoTitle: "Guia de Ensaio de Casal em Marrakech | Marrakech Photography",
        seoDesc: "Como planejar um ensaio romântico em Marrakech: melhores horários, roupas e roteiros sem pressa.",
        excerpt: "Dicas práticas para garantir fotos de casal espontâneas, elegantes e cheias de emoção no Marrocos.",
        sections: [
          { h: "Priorize um ritmo leve", p: "Combinar dois cenários próximos permite fotos muito mais naturais do que correr pela cidade." },
          { h: "Paleta harmoniosa sem uniformes", p: "Linho off-white, areia, verde-oliva, terracota e preto clássico ficam incríveis com a luz local." },
          { h: "Movimento traz naturalidade", p: "Caminhar juntos, conversar e aproveitar o momento sempre gera as imagens mais verdadeiras." }
        ]
      },
      zh: {
        title: "马拉喀什情侣旅拍完全指南",
        seoTitle: "马拉喀什情侣旅拍攻略：路线、光线与穿搭 | Marrakech Photography",
        seoDesc: "如何规划一场自然松弛的马拉喀什情侣或蜜月旅拍：节奏、配色与取景建议。",
        excerpt: "从时间节奏、服装配色到自然互动，助你们在摩洛哥收获充满爱意与质感的情侣大片。",
        sections: [
          { h: "留出从容不赶路的节奏", p: "精选两处风格互补的就近场景，远比匆忙打卡多个景点更能拍出松弛真挚的情绪。" },
          { h: "色系呼应而非刻意情侣装", p: "亚麻米白、沙色、橄榄绿、赤陶与经典黑在马拉喀什光影下极具高级感。" },
          { h: "用自然互动代替僵硬摆拍", p: "牵手散步、露台相视而笑，真实流动的瞬间永远最耐看。" }
        ]
      }
    },
    "best-time-of-day-for-a-photoshoot-in-marrakech": {
      es: {
        title: "La Mejor Hora del Día para Hacer Fotos en Marrakech",
        seoTitle: "Mejor Hora para Sesión de Fotos en Marrakech | Luz y Clima",
        seoDesc: "Cuándo fotografiar en la Medina, jardines y Desierto de Agafay según la estación y la luz del sol en Marrakech.",
        excerpt: "Cómo aprovechar la luz suave del amanecer, los patios al mediodía y el atardecer dorado según cada lugar.",
        sections: [
          { h: "Amanecer (07:30 – 09:30): perfecto para la Medina", p: "Aire fresco, sombras largas y callejones despejados antes de que abran las tiendas." },
          { h: "Mediodía: patios privados e interiores", p: "El sol vertical se transforma en luz suave y envolvente dentro de riads y salones con arcos." },
          { h: "Atardecer (últimas 2 horas): Agafay y terrazas", p: "La hora dorada envuelve el desierto y los tejados ocres en un resplandor cálido inconfundible." }
        ]
      },
      de: {
        title: "Die beste Tageszeit für ein Fotoshooting in Marrakesch",
        seoTitle: "Beste Uhrzeit für Fotos in Marrakesch | Licht-Guide",
        seoDesc: "Wann das Licht in Medina, Riads, Gärten und Agafay-Wüste am schönsten ist — inklusive Saison-Tipps.",
        excerpt: "Wie Sie Morgenlicht, Innenhof-Schatten und goldene Abendstunde optimal für Ihr Shooting nutzen.",
        sections: [
          { h: "Morgens (07:30 – 09:30): ideal für die Medina", p: "Angenehme Temperaturen, weiches Seitenlicht und ruhige Gassen vor dem Trubel." },
          { h: "Mittags: Riads, Arkaden & Salons", p: "Hohes Sonnenlicht wird in Innenhöfen und unter Bögen sanft gestreut." },
          { h: "Sonnenuntergang (letzte 2 Stunden): Agafay & Dachterrassen", p: "Warmes goldenes Licht über den Dächern der Medina und den Steindünen von Agafay." }
        ]
      },
      it: {
        title: "L’Orario Migliore del Giorno per uno Shooting a Marrakech",
        seoTitle: "Orario Migliore per Foto a Marrakech | Guida alla Luce",
        seoDesc: "Quando scattare nella Medina, nei riad, nei giardini e ad Agafay per ottenere la luce più bella.",
        excerpt: "Come sfruttare luce dell’alba, cortili interni e ora d’oro in base alla location e alla stagione.",
        sections: [
          { h: "Mattina presto (07:30 – 09:30): ideale per la Medina", p: "Luce soffusa, temperatura gradevole e vicoli quasi deserti." },
          { h: "Ore centrali: riad e interni storici", p: "Nei cortili e nei saloni la luce dall’alto diventa morbida e raffinata." },
          { h: "Tramonto (ultime 2 ore): Agafay e terrazze", p: "Il cielo caldo del tramonto valorizza sia i tetti ocra sia il deserto di pietra." }
        ]
      },
      pt: {
        title: "O Melhor Horário do Dia para Fotografar em Marrakech",
        seoTitle: "Melhor Horário para Ensaio em Marrakech | Guia de Luz",
        seoDesc: "Descubra quando a luz é mais bonita na Medina, riads, jardins e Deserto de Agafay em cada estação.",
        excerpt: "Como combinar luz da manhã, sombra suave de riads e pôr do sol dourado para fotos incríveis.",
        sections: [
          { h: "Início da manhã (07:30 – 09:30): ideal para a Medina", p: "Temperatura agradável, luz suave e ruas tranquilas antes do movimento." },
          { h: "Meio do dia: pátios de riads e interiores", p: "A luz que entra filtrada nos pátios cria retratos suaves mesmo sob sol forte." },
          { h: "Pôr do sol (últimas 2 horas): Agafay e terraços", p: "A hora dourada aquece tanto os terraços da cidade quanto as colinas do deserto." }
        ]
      },
      zh: {
        title: "马拉喀什拍照最佳时间段攻略",
        seoTitle: "马拉喀什旅拍几点光线最好？| 摄影师光线指南",
        seoDesc: "麦地那老城、传统庭院与阿加菲沙漠的最佳光线时段解析，助您拍出高级质感。",
        excerpt: "根据场景与季节选对清晨、正午庭院光与日落黄金两小时，让每一帧都自带电影滤镜。",
        sections: [
          { h: "清晨（07:30 – 09:30）：麦地那老城黄金档", p: "气温舒适、光线柔和、街巷静谧，轻松避开集市人流。" },
          { h: "午间：传统庭院 Riad 与室内沙龙", p: "头顶日光经过庭院与拱廊柔和漫射，适合拍出静谧高级的室内人像。" },
          { h: "日落前两小时：阿加菲沙漠与屋顶露台", p: "温暖琥珀色夕阳勾勒出绝美轮廓，是沙漠与老城天际线的巅峰时刻。" }
        ]
      }
    },
    "what-to-wear-for-a-marrakech-photoshoot": {
      es: {
        title: "Qué Vestir para una Sesión de Fotos en Marrakech",
        seoTitle: "Qué Vestir en una Sesión de Fotos en Marrakech | Guía de Estilo",
        seoDesc: "Paletas de colores, tejidos ligeros y consejos prácticos de vestuario para la Medina, riads y el desierto de Agafay.",
        excerpt: "Tejidos con movimiento y paletas que armonizan con el ocre, el zellige y el dorado del atardecer.",
        sections: [
          { h: "Tonos que brillan en Marrakech", p: "Crema, marfil, arena, verde esmeralda, terracota, burdeos y negro elegante siempre lucen atemporales." },
          { h: "Tejidos con movimiento", p: "Lino, seda y algodón ligero se mueven con la brisa y aportan dinamismo a las fotografías." },
          { h: "Evita logotipos llamativos", p: "Las prendas lisas o de textura sutil mantienen la atención en vuestros rostros y en la arquitectura." }
        ]
      },
      de: {
        title: "Was anziehen für ein Fotoshooting in Marrakesch?",
        seoTitle: "Outfit-Guide für Fotoshootings in Marrakesch | Marrakech Photography",
        seoDesc: "Farbpaletten, leichte Stoffe und praktische Styling-Tipps für Medina, Riads und die Agafay-Wüste.",
        excerpt: "Fließende Stoffe und zeitlose Farben, die perfekt mit Ocker, Smaragdgrün und Wüstenlicht harmonieren.",
        sections: [
          { h: "Farben, die in Marrakesch strahlen", p: "Elfenbein, Sand, Smaragdgrün, Terrakotta, Bordeaux und klassisches Schwarz wirken stets edel." },
          { h: "Stoffe mit Bewegung", p: "Leinen, Seide und leichte Kleider fangen Licht und Wind wunderbar ein." },
          { h: "Große Logos vermeiden", p: "Schlichte Schnitte und feine Texturen lassen Sie und die Kulisse im Mittelpunkt stehen." }
        ]
      },
      it: {
        title: "Cosa Indossare per uno Shooting Fotografico a Marrakech",
        seoTitle: "Cosa Indossare per Foto a Marrakech | Guida Outfit",
        seoDesc: "Colori consigliati, tessuti leggeri e idee di stile per scattare nella Medina, nei riad e nel deserto di Agafay.",
        excerpt: "Palette cromatiche e tessuti fluidi che valorizzano luce dorata, architetture ocra e saloni marocchini.",
        sections: [
          { h: "Colori ideali per Marrakech", p: "Avorio, sabbia, verde smeraldo, terracotta, bordeaux e nero sartoriale risultano sempre eleganti." },
          { h: "Tessuti che si muovono con la luce", p: "Lino, seta e cotone leggero creano naturalezza e raffinatezza in ogni scatto." },
          { h: "Semplicità senza loghi evidenti", p: "Linee pulite e texture naturali tengono l’attenzione sulle espressioni e sull’atmosfera." }
        ]
      },
      pt: {
        title: "O Que Vestir para um Ensaio Fotográfico em Marrakech",
        seoTitle: "O Que Vestir em um Ensaio em Marrakech | Guia de Looks",
        seoDesc: "Cores ideais, tecidos leves e dicas de estilo para fotografar na Medina, riads e Deserto de Agafay.",
        excerpt: "Paletas e tecidos fluidos que harmonizam com os muros terracota, jardins e pores do sol do Marrocos.",
        sections: [
          { h: "Cores que valorizam o cenário", p: "Off-white, areia, verde-esmeralda, terracota, vinho e preto clássico criam um visual atemporal." },
          { h: "Tecidos com caimento leve", p: "Linho, seda e algodão trazem movimento natural às fotos." },
          { h: "Evite estampas com logotipos grandes", p: "Peças lisas e texturas naturais mantêm o foco em vocês e na arquitetura." }
        ]
      },
      zh: {
        title: "马拉喀什旅拍穿搭与配色指南",
        seoTitle: "马拉喀什拍照穿什么？色彩与面料搭配攻略 | Marrakech Photography",
        seoDesc: "本地摄影师分享马拉喀什老城、庭院与沙漠最上镜的服装色系与面料建议。",
        excerpt: "选对与赭红老城、祖母绿庭院及金色沙漠相得益彰的面料与配色，轻松提升成片高级感。",
        sections: [
          { h: "最上镜的摩洛哥色系", p: "象牙白、沙色、祖母绿、赤陶红、酒红与剪裁利落的黑色在本地光影下极其耐看。" },
          { h: "自带飘逸感的自然面料", p: "亚麻、真丝与轻薄长裙随微风轻轻摆动，能瞬间赋予画面电影感。" },
          { h: "避开大面积醒目 Logo", p: "简洁剪裁与细腻纹理能让视线始终聚焦在人物情绪与建筑光影之上。" }
        ]
      }
    },
    "agafay-desert-photoshoot-guide": {
      es: {
        title: "Guía para una Sesión en el Desierto de Agafay",
        seoTitle: "Guía Sesión de Fotos en el Desierto de Agafay | Marrakech Photography",
        seoDesc: "Cómo organizar un shooting al atardecer en el Desierto de Agafay: transporte, horarios, luz y vestuario.",
        excerpt: "Todo lo necesario para disfrutar del desierto de piedra más fotogénico a 40 minutos de Marrakech.",
        sections: [
          { h: "Planifica la salida 2,5 horas antes del ocaso", p: "Así llegamos con calma, exploramos las colinas más tranquilas y aprovechamos desde la luz dorada hasta la hora azul." },
          { h: "Calzado y abrigo ligero", p: "Al ser un desierto mineral conviene llevar calzado estable y una prenda ligera para cuando baja el sol." }
        ]
      },
      de: {
        title: "Guide für ein Fotoshooting in der Agafay-Wüste",
        seoTitle: "Agafay-Wüste Fotoshooting Guide | Marrakech Photography",
        seoDesc: "Alles für Ihr Sonnenuntergangs-Shooting in Agafay: Anfahrt ab Marrakesch, bestes Licht und Kleidungstipps.",
        excerpt: "Praxistipps für eindrucksvolle Wüstenbilder nur 40 Minuten außerhalb von Marrakesch.",
        sections: [
          { h: "2,5 Stunden vor Sonnenuntergang starten", p: "So erreichen wir entspannt die schönsten Hügel und nutzen das gesamte goldene Licht bis zur blauen Stunde." },
          { h: "Schuhwerk & leichte Jacke", p: "Feste Schuhe für den Weg über die Steindünen und ein leichter Überwurf für die kühle Abendluft." }
        ]
      },
      it: {
        title: "Guida allo Shooting nel Deserto di Agafay",
        seoTitle: "Guida Servizio Fotografico Deserto di Agafay | Marrakech Photography",
        seoDesc: "Come organizzare uno shooting al tramonto ad Agafay: distanza da Marrakech, orario ideale e consigli pratici.",
        excerpt: "Consigli pratici per catturare la luce dorata del deserto di pietra a 40 minuti da Marrakech.",
        sections: [
          { h: "Partire 2 ore e mezza prima del tramonto", p: "Arriviamo con calma sulle colline migliori per sfruttare luce dorata e crepuscolo." },
          { h: "Scarpe comode e uno strato leggero", p: "Sul terreno minerale sono utili scarpe stabili e una giacca leggera dopo il tramonto." }
        ]
      },
      pt: {
        title: "Guia para Ensaio no Deserto de Agafay",
        seoTitle: "Guia de Ensaio Fotográfico no Deserto de Agafay | Marrakech Photography",
        seoDesc: "Como planejar um ensaio ao pôr do sol em Agafay: deslocamento desde Marrakech, luz e vestuário.",
        excerpt: "Dicas práticas para fotos cinematográficas no deserto rochoso a 40 minutos de Marrakech.",
        sections: [
          { h: "Saia 2h30 antes do pôr do sol", p: "Assim chegamos sem pressa às colinas mais bonitas e aproveitamos da luz dourada até o crepúsculo." },
          { h: "Calçados estáveis e casaco leve", p: "Por ser um deserto de pedra, calçados confortáveis e uma camada leve para a noite fazem toda diferença." }
        ]
      },
      zh: {
        title: "阿加菲沙漠旅拍实用攻略",
        seoTitle: "阿加菲沙漠日落拍摄攻略：交通、时间与穿搭 | Marrakech Photography",
        seoDesc: "从马拉喀什出发前往阿加菲沙漠拍摄黄金日落的完整时间线与实用贴士。",
        excerpt: "距老城仅 40 分钟的电影感石漠大片全攻略：出发时间、鞋履准备与日落光影。",
        sections: [
          { h: "日落前 2.5 小时从市区出发", p: "留出充裕车程与选点时间，完整捕捉暖金落日至浪漫蓝调时刻。" },
          { h: "舒适鞋履与轻薄防风外套", p: "石丘地面建议准备便于行走的鞋子，太阳落山后气温下降可随时披上外套。" }
        ]
      }
    },
    "marrakech-wedding-photography-guide": {
      es: {
        title: "Guía de Fotografía de Bodas en Marrakech",
        seoTitle: "Guía de Fotografía de Bodas en Marrakech | Marrakech Photography",
        seoDesc: "Consejos locales para parejas que celebran su boda en un riad, la Palmeraie o el Desierto de Agafay.",
        excerpt: "Cómo planificar horarios de luz, retratos íntimos y celebraciones bajo velas en Marrakech.",
        sections: [
          { h: "Reserva 25 minutos en la hora dorada", p: "Escaparse brevemente justo antes de la cena regala vuestros retratos más serenos y luminosos sin faltar a la fiesta." },
          { h: "Iluminación de velas y faroles", p: "Las velas cálidas y faroles marroquíes crean un ambiente mágico que luce increíble con un enfoque documental." }
        ]
      },
      de: {
        title: "Guide für Hochzeitsfotografie in Marrakesch",
        seoTitle: "Hochzeitsfotografie Marrakesch planen | Marrakech Photography",
        seoDesc: "Lokale Tipps für Paare, die in einem Riad, in der Palmeraie oder in der Agafay-Wüste heiraten.",
        excerpt: "So planen Sie Lichtzeiten, Paarporträts und Candlelight-Dinner für zeitlose Hochzeitsbilder.",
        sections: [
          { h: "25 Minuten zur Goldenen Stunde einplanen", p: "Eine kurze Auszeit kurz vor dem Dinner schenkt die ruhigsten, lichtvollsten Paarbilder." },
          { h: "Kerzen & Laternen bewusst nutzen", p: "Warmes Kerzenlicht verleiht marokkanischen Abendfeiern eine einzigartige Tiefe." }
        ]
      },
      it: {
        title: "Guida alla Fotografia di Matrimonio a Marrakech",
        seoTitle: "Guida Fotografia di Matrimonio a Marrakech | Marrakech Photography",
        seoDesc: "Consigli pratici per coppie che si sposano in riad, nella Palmeraie o nel Deserto di Agafay.",
        excerpt: "Come organizzare luce del tramonto, ritratti di coppia e cene a lume di candela a Marrakech.",
        sections: [
          { h: "Ritagliate 25 minuti all’ora d’oro", p: "Una breve pausa prima di cena regala i ritratti più emozionanti senza allontanarvi dagli ospiti." },
          { h: "L’atmosfera delle candele e lanterne", p: "La luce calda delle candele dona alle serate marocchine un fascino fotografico unico." }
        ]
      },
      pt: {
        title: "Guia de Fotografia de Casamento em Marrakech",
        seoTitle: "Guia de Fotografia de Casamento em Marrakech | Marrakech Photography",
        seoDesc: "Dicas locais para casais planejando um destination wedding em riads, Palmeraie ou Agafay.",
        excerpt: "Como alinhar luz natural, retratos dos noivos e jantares à luz de velas em Marrakech.",
        sections: [
          { h: "Separe 25 minutos na hora dourada", p: "Uma pausa rápida antes do jantar garante os retratos mais bonitos do dia sem perder a festa." },
          { h: "Velas e lanternas marroquinas", p: "A iluminação quente de velas cria uma atmosfera cinematográfica inesquecível." }
        ]
      },
      zh: {
        title: "马拉喀什目的地婚礼摄影攻略",
        seoTitle: "马拉喀什婚礼摄影规划指南 | Marrakech Photography",
        seoDesc: "为计划在马拉喀什传统庭院、棕榈林或阿加菲沙漠举办婚礼的新人整理的拍摄建议。",
        excerpt: "如何在婚礼日程中安排黄金日落肖像、烛光晚宴与自然纪实跟拍。",
        sections: [
          { h: "预留 25 分钟日落双人肖像时段", p: "晚宴前抽出短暂的二十余分钟，即可在不离开宾客太久的前提下收获整日最惊艳的柔光大片。" },
          { h: "拥抱烛光与摩洛哥灯笼氛围", p: "摇曳烛火与黄铜灯笼能为晚宴赋予独一无二的温暖电影质感。" }
        ]
      }
    },
    "planning-a-maternity-photoshoot-in-morocco": {
      es: {
        title: "Cómo Planear una Sesión de Maternidad en Marruecos",
        seoTitle: "Sesión de Maternidad en Marruecos y Marrakech | Guía",
        seoDesc: "Comodidad, mejores semanas, ubicaciones tranquilas y ropa fluida para fotos de embarazo en Marrakech.",
        excerpt: "Ideas prácticas para celebrar tu embarazo con calma, luz suave y elegancia en Marrakech.",
        sections: [
          { h: "Prioriza comodidad y sombra", p: "Un riad privado, un jardín tranquilo o el atardecer suave de Agafay permiten fotografiar sin cansancio." },
          { h: "Siluetas fluidas y atemporales", p: "Vestidos vaporosos en tonos neutros o cálidos destacan la silueta con delicadeza." }
        ]
      },
      de: {
        title: "Ein Schwangerschaftsshooting in Marokko planen",
        seoTitle: "Babybauch-Shooting in Marokko & Marrakesch planen | Guide",
        seoDesc: "Komfort, bester Zeitpunkt, ruhige Orte und Outfit-Tipps für zeitlose Schwangerschaftsfotos in Marrakesch.",
        excerpt: "So gestalten Sie ein entspanntes, stilvolles Babybauch-Shooting im weichen Licht Marokkos.",
        sections: [
          { h: "Komfort und Schatten zuerst", p: "Ein ruhiges Riad, schattige Gärten oder späte Nachmittagssonne in Agafay sorgen für ein angenehmes Erlebnis." },
          { h: "Fließende, zeitlose Silhouetten", p: "Sanfte Naturtöne und weiche Stoffe betonen den Babybauch besonders elegant." }
        ]
      },
      it: {
        title: "Organizzare uno Shooting Maternità in Marocco",
        seoTitle: "Servizio Fotografico Maternità in Marocco e Marrakech | Guida",
        seoDesc: "Comfort, periodo ideale, location tranquille e abiti leggeri per foto di gravidanza a Marrakech.",
        excerpt: "Consigli dolci e pratici per celebrare la gravidanza con calma ed eleganza nella luce di Marrakech.",
        sections: [
          { h: "Comfort, ombra e zero fretta", p: "Un riad riservato, un giardino silenzioso o il tramonto ad Agafay garantiscono serenità e bellezza." },
          { h: "Abiti morbidi e toni naturali", p: "Tessuti fluidi color crema, sabbia o terracotta valorizzano la silhouette con grazia." }
        ]
      },
      pt: {
        title: "Planejando um Ensaio Gestante no Marrocos",
        seoTitle: "Ensaio Gestante no Marrocos e Marrakech | Guia Completo",
        seoDesc: "Conforto, melhor fase, locais serenos e roupas leves para um ensaio de gravidez em Marrakech.",
        excerpt: "Como planejar um ensaio gestante tranquilo, luminoso e elegante durante sua viagem a Marrakech.",
        sections: [
          { h: "Conforto e sombra em primeiro lugar", p: "Riads privados, jardins tranquilos ou o fim de tarde em Agafay garantem leveza e zero cansaço." },
          { h: "Tecidos fluidos e cores suaves", p: "Vestidos leves em tons neutros realçam a silhueta com delicadeza." }
        ]
      },
      zh: {
        title: "摩洛哥孕妈写真筹备指南",
        seoTitle: "摩洛哥马拉喀什孕妈写真攻略 | Marrakech Photography",
        seoDesc: "在马拉喀什轻松优雅地完成孕期写真：最佳孕周、舒适取景地与服装推荐。",
        excerpt: "在柔和日光与静谧庭院中，以最舒适从容的节奏定格孕期温柔时光。",
        sections: [
          { h: "舒适、遮阴与慢节奏优先", p: "优先选择私密庭院酒店、安静花园或微凉的阿加菲日落，避免长时间步行与暴晒。" },
          { h: "垂坠柔和的优雅轮廓", p: "米白、燕麦色或大地色系的轻盈长裙最能温柔勾勒孕期线条。" }
        ]
      }
    },
    "best-photography-locations-in-morocco": {
      es: {
        title: "Los Mejores Lugares Fotográficos de Marruecos desde Marrakech",
        seoTitle: "Mejores Lugares para Fotografía en Marruecos | Guía Local",
        seoDesc: "De Marrakech a Agafay, Valle de Ourika, Alto Atlas y Essaouira: escenarios diversos a poca distancia.",
        excerpt: "Una ruta por la increíble variedad visual de Marruecos accesible desde Marrakech.",
        sections: [
          { h: "Ciudad histórica, desierto, montaña y océano", p: "Desde Marrakech puedes fotografiar arquitectura de la Medina por la mañana y el desierto de Agafay al atardecer, o sumar Atlas y Essaouira en un día." }
        ]
      },
      de: {
        title: "Die besten Fotolocations in Marokko ab Marrakesch",
        seoTitle: "Schönste Foto-Orte in Marokko | Guide ab Marrakesch",
        seoDesc: "Von Marrakesch nach Agafay, Ourika-Tal, Hoher Atlas und Essaouira: einzigartige Vielfalt auf kurzen Wegen.",
        excerpt: "Welche beeindruckenden Landschaften sich ideal mit einem Aufenthalt in Marrakesch verbinden lassen.",
        sections: [
          { h: "Altstadt, Wüste, Gebirge und Atlantik", p: "Starten Sie morgens in der Medina und erleben Sie abends die Agafay-Wüste — oder planen Sie Tagesausflüge ins Atlasgebirge und nach Essaouira." }
        ]
      },
      it: {
        title: "Le Migliori Location Fotografiche del Marocco da Marrakech",
        seoTitle: "Migliori Luoghi per Fotografia in Marocco | Guida Locale",
        seoDesc: "Da Marrakech ad Agafay, Valle dell’Ourika, Alto Atlante ed Essaouira: scenari straordinari a breve distanza.",
        excerpt: "Un viaggio nella varietà visiva del Marocco facilmente raggiungibile partendo da Marrakech.",
        sections: [
          { h: "Medina, deserto, montagna e oceano", p: "Partendo da Marrakech puoi unire l’architettura storica al mattino e il deserto di Agafay al tramonto, oppure dedicare una giornata ad Atlante ed Essaouira." }
        ]
      },
      pt: {
        title: "Os Melhores Locais Fotográficos do Marrocos a partir de Marrakech",
        seoTitle: "Melhores Locais para Fotos no Marrocos | Guia Local",
        seoDesc: "De Marrakech a Agafay, Vale de Ourika, Alto Atlas e Essaouira: diversidade visual a poucas horas.",
        excerpt: "Conheça os cenários mais impressionantes do Marrocos acessíveis em bate-volta desde Marrakech.",
        sections: [
          { h: "Medina, deserto, montanha e oceano", p: "Saindo de Marrakech você pode fotografar a Medina cedo e o Deserto de Agafay ao pôr do sol, ou incluir Atlas e Essaouira no roteiro." }
        ]
      },
      zh: {
        title: "从马拉喀什出发的摩洛哥绝美摄影地推荐",
        seoTitle: "摩洛哥最佳旅拍地点推荐（马拉喀什周边）| Marrakech Photography",
        seoDesc: "以马拉喀什为起点，串联麦地那老城、阿加菲沙漠、乌里卡山谷、阿特拉斯雪山与索维拉海滨。",
        excerpt: "一篇文章看懂摩洛哥从古城、沙漠、高山到大西洋的多元旅拍地貌。",
        sections: [
          { h: "古城、石漠、雪山与大西洋尽在咫尺", p: "清晨拍摄马拉喀什老城光影、傍晚奔赴阿加菲沙漠看日落，或安排阿特拉斯山与索维拉一日深度旅拍。" }
        ]
      }
    },
    "how-to-prepare-for-a-professional-photoshoot": {
      es: {
        title: "Cómo Prepararte para una Sesión de Fotos Profesional",
        seoTitle: "Cómo Prepararse para una Sesión de Fotos en Marrakech | Consejos",
        seoDesc: "Lista práctica antes de tu sesión: descanso, accesorios, hidratación y cómo relajarte frente a la cámara.",
        excerpt: "Pequeños hábitos previos que marcan una gran diferencia en la naturalidad de tus fotografías.",
        sections: [
          { h: "Prepara la ropa la noche anterior", p: "Planchar y probar las prendas antes te permite llegar tranquilo y disfrutar desde el primer minuto." },
          { h: "Trae agua y calzado cómodo para caminar", p: "Puedes cambiar a tus zapatos de foto en el punto exacto y caminar con comodidad entre paradas." }
        ]
      },
      de: {
        title: "So bereiten Sie sich optimal auf ein Fotoshooting vor",
        seoTitle: "Vorbereitung auf ein professionelles Fotoshooting | Marrakesch Guide",
        seoDesc: "Praktische Checkliste vor Ihrem Shooting: Outfits, bequeme Schuhe, Wasser und entspannte Haltung vor der Kamera.",
        excerpt: "Kleine Vorbereitungen, die für spürbar entspanntere und ausdrucksstärkere Bilder sorgen.",
        sections: [
          { h: "Outfits am Vorabend bereitlegen", p: "So starten Sie stressfrei ins Shooting und können den Moment voll genießen." },
          { h: "Bequeme Schuhe & Wasser einpacken", p: "Zwischen den Spots laufen Sie entspannt und wechseln erst am Motiv zu Ihren Shooting-Schuhen." }
        ]
      },
      it: {
        title: "Come Prepararsi a uno Shooting Fotografico Professionale",
        seoTitle: "Come Prepararsi per uno Shooting a Marrakech | Consigli Pratici",
        seoDesc: "Checklist semplice prima del servizio: abiti pronti, scarpe comode, acqua e come sentirsi naturali davanti all’obiettivo.",
        excerpt: "Piccoli accorgimenti prima dello scatto che rendono il servizio fluido e le foto più autentiche.",
        sections: [
          { h: "Prepara gli abiti la sera prima", p: "Arrivare senza fretta si riflette subito nella calma e nella luminosità delle espressioni." },
          { h: "Porta acqua e scarpe comode per gli spostamenti", p: "Puoi indossare scarpe pratiche tra una tappa e l’altra e cambiarle al momento dello scatto." }
        ]
      },
      pt: {
        title: "Como se Preparar para um Ensaio Fotográfico Profissional",
        seoTitle: "Como se Preparar para um Ensaio em Marrakech | Dicas Práticas",
        seoDesc: "Checklist simples antes da sessão: roupas prontas, calçados confortáveis, hidratação e leveza diante da câmera.",
        excerpt: "Pequenos cuidados antes do ensaio que deixam tudo mais leve e garantem fotos naturais.",
        sections: [
          { h: "Deixe os looks prontos na noite anterior", p: "Chegar sem pressa faz toda diferença na expressão e no clima do ensaio." },
          { h: "Leve água e um calçado confortável para caminhar", p: "Entre um ponto e outro você caminha bem à vontade e troca apenas na hora da foto." }
        ]
      },
      zh: {
        title: "专业人像拍摄前的实用准备清单",
        seoTitle: "拍摄前如何准备？马拉喀什旅拍行前清单 | Marrakech Photography",
        seoDesc: "拍摄前一晚的服装整理、步行鞋履、防晒补水与镜头前放松小技巧。",
        excerpt: "几个简单却极管用的行前准备，让您在马拉喀什的拍摄全程从容自在、出片率倍增。",
        sections: [
          { h: "前一晚提前熨烫并搭配好服装", p: "出发前从容不慌张，松弛的好心情会直接体现在每一张照片的眼神里。" },
          { h: "随身携带饮用水与舒适平底鞋", p: "转场步行时穿舒适鞋子，抵达取景机位再换上搭配鞋履，轻松又体面。" }
        ]
      }
    },
    "marrakech-proposal-photography-guide": {
      es: {
        title: "Guía para una Pedida de Mano Sorpresa en Marrakech",
        seoTitle: "Guía Pedida de Mano en Marrakech — Lugares e Ideas | Marrakech Photography",
        seoDesc: "Cómo organizar una pedida de mano secreta en Marrakech o el Desierto de Agafay y capturar su reacción real.",
        excerpt: "Coordinación discreta, mejores escenarios privados y cómo convertir el momento en recuerdos eternos.",
        sections: [
          { h: "Elige privacidad y buena luz", p: "Una terraza tranquila, un patio privado de riad o una colina reservada en Agafay al atardecer aseguran intimidad y fotos espectaculares." },
          { h: "Coordinamos una señal sencilla por WhatsApp", p: "Antes del día fijamos el punto exacto y una señal discreta para que el fotógrafo pase totalmente desapercibido hasta el instante del sí." }
        ]
      },
      de: {
        title: "Guide für einen Überraschungs-Heiratsantrag in Marrakesch",
        seoTitle: "Heiratsantrag in Marrakesch planen — Spots & Tipps | Marrakech Photography",
        seoDesc: "Wie Sie einen geheimen Heiratsantrag in Marrakesch oder der Agafay-Wüste perfekt planen und diskret fotografieren lassen.",
        excerpt: "Diskrete Abstimmung, private Kulissen und ungestellte Emotionen für den großen Moment.",
        sections: [
          { h: "Privatsphäre und perfektes Licht wählen", p: "Eine ruhige Dachterrasse, ein privates Riad oder ein abgelegener Hügel in Agafay sorgen für echte Intimität." },
          { h: "Ein einfaches Signal vorab per WhatsApp", p: "Wir legen Position und Zeichen diskret fest, damit der Moment eine echte Überraschung bleibt." }
        ]
      },
      it: {
        title: "Guida alla Proposta di Matrimonio a Sorpresa a Marrakech",
        seoTitle: "Proposta di Matrimonio a Marrakech — Idee e Location | Marrakech Photography",
        seoDesc: "Come organizzare una proposta segreta a Marrakech o ad Agafay catturando l’emozione autentica.",
        excerpt: "Coordinamento discreto, location riservate e luce ideale per immortalare il momento del sì.",
        sections: [
          { h: "Scegli privacy e luce dorata", p: "Una terrazza riservata, un cortile di riad o una collina tranquilla ad Agafay offrono intimità e scenari indimenticabili." },
          { h: "Un segnale discreto concordato su WhatsApp", p: "Definiamo in anticipo punto esatto e segnale così da restare invisibile fino al grande momento." }
        ]
      },
      pt: {
        title: "Guia para Pedido de Casamento Surpresa em Marrakech",
        seoTitle: "Pedido de Casamento em Marrakech — Dicas e Locais | Marrakech Photography",
        seoDesc: "Como planejar um pedido secreto em Marrakech ou no Deserto de Agafay e registrar a reação genuína.",
        excerpt: "Coordenação discreta, cenários privativos e luz perfeita para eternizar o sim.",
        sections: [
          { h: "Priorize privacidade e boa luz", p: "Um terraço reservado, um riad íntimo ou uma colina tranquila em Agafay ao pôr do sol criam o clima perfeito." },
          { h: "Sinal simples combinado antes pelo WhatsApp", p: "Definimos ponto exato e sinal discreto para que a surpresa seja 100% autêntica." }
        ]
      },
      zh: {
        title: "马拉喀什惊喜求婚拍摄全攻略",
        seoTitle: "马拉喀什求婚地点推荐与隐蔽跟拍指南 | Marrakech Photography",
        seoDesc: "如何在马拉喀什露台、庭院或阿加菲沙漠策划私密惊喜求婚并定格真实感动瞬间。",
        excerpt: "从私密取景地挑选到暗号配合，帮您零破绽记录一生难忘的求婚时刻。",
        sections: [
          { h: "兼顾私密感与黄金落日光线", p: "私密屋顶露台、安静庭院或阿加菲日落山丘既能保留二人世界的纯粹感动，又极具大片氛围。" },
          { h: "提前通过 WhatsApp 约定专属暗号", p: "拍摄前我们会确认精确站位与自然暗号，在您单膝跪地前完全隐蔽不被察觉。" }
        ]
      }
    }
  };

  function applyToJournal(journalArr) {
    if (!Array.isArray(journalArr)) return;
    journalArr.forEach((art) => {
      const tr = JOURNAL_DATA[art.slug];
      if (!tr) return;
      Object.keys(tr).forEach((lang) => {
        art[lang] = tr[lang];
      });
    });
  }

  if (typeof window !== "undefined" && window.SITE_JOURNAL) {
    applyToJournal(window.SITE_JOURNAL);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { applyToJournal, JOURNAL_DATA };
  } else {
    root.SITE_JOURNAL_I18N = { applyToJournal, JOURNAL_DATA };
  }
})(typeof window !== "undefined" ? window : globalThis);
