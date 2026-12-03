/**
 * MARRAKECH PHOTOGRAPHY — Full Multilingual Services & Locations Pack (ES, DE, IT, PT, ZH)
 * Extends js/content.js so every Service and Location page renders natively in all 8 SEO languages.
 */
(function (root) {
  const SERVICE_DATA = {
    "wedding-photography": {
      es: {
        name: "Fotografía de Boda en Marrakech",
        bookingLabel: "Fotografía de boda",
        seoTitle: "Fotógrafo de Bodas en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Fotografía de boda editorial y documental en Marrakech, riads, Palmeraie y Desierto de Agafay. Presupuesto personalizado con Oussama.",
        shortDesc: "Cobertura documental y editorial para bodas íntimas en riads, jardines de la Palmeraie y desierto de Agafay.",
        lead: "Desde los preparativos tranquilos en un riad hasta la cena bajo faroles en la Palmeraie o el desierto de Agafay, tu boda se documenta con calma, autenticidad y luz atemporal.",
        included: ["Reunión previa para planificar luz, horarios y momentos clave", "Cobertura discreta de preparativos, ceremonia, retratos y celebración", "Edición cuidada en tonos naturales y atemporales", "Galería privada online en alta resolución fácil de compartir"],
        faqs: [{ q: "¿Cubres bodas de varios días en Marrakech?", a: "Sí, desde cenas de bienvenida y ceremonias de henna hasta el día de la boda y el brunch posterior." }, { q: "¿Cómo se presupuesta una boda?", a: "Cada boda tiene horarios y desplazamientos únicos; comparte fecha y lugar por WhatsApp para recibir tu presupuesto a medida." }]
      },
      de: {
        name: "Hochzeitsfotografie in Marrakesch",
        bookingLabel: "Hochzeitsfotografie",
        seoTitle: "Hochzeitsfotograf Marrakesch — Marrakech Photography | Oussama",
        seoDesc: "Natürliche, zeitlose Hochzeitsfotografie in Riads, der Palmeraie und der Agafay-Wüste in Marrakesch. Individuelles Angebot von Oussama.",
        shortDesc: "Ruhige, dokumentarische Hochzeitsbegleitung für Riad-Zeremonien, Palmeraie-Gärten und Agafay-Wüstenfeiern.",
        lead: "Von entspannten Vorbereitungen im Riad bis zum Dinner unter Laternen in der Palmeraie oder Agafay-Wüste begleite ich Ihren Tag unaufdringlich und zeitlos.",
        included: ["Persönliche Vorbesprechung zu Licht, Ablauf und wichtigen Momenten", "Unaufdringliche Begleitung von Getting Ready, Trauung, Porträts und Feier", "Sorgfältige Einzelbearbeitung in natürlichen Farben", "Private Online-Galerie in voller Auflösung"],
        faqs: [{ q: "Begleiten Sie auch mehrtägige Hochzeiten?", a: "Ja, inklusive Welcome-Dinner, Henna-Abend, Hochzeitstag und Brunch." }, { q: "Wie wird eine Hochzeit kalkuliert?", a: "Senden Sie Datum, Ort und Gästezahl per WhatsApp für ein klares, individuelles Angebot." }]
      },
      it: {
        name: "Fotografia di Matrimonio a Marrakech",
        bookingLabel: "Fotografia di matrimonio",
        seoTitle: "Fotografo di Matrimoni a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Fotografia di matrimonio editoriale e spontanea in riad, Palmeraie e Deserto di Agafay a Marrakech. Preventivo su misura da Oussama.",
        shortDesc: "Racconto autentico ed editoriale per matrimoni in riad, giardini della Palmeraie e feste nel deserto di Agafay.",
        lead: "Dai preparativi nel silenzio di un riad alla cena sotto le lanterne nella Palmeraie o nel deserto di Agafay, ogni istante viene raccontato con luce naturale.",
        included: ["Consulenza su orari, luce naturale e scaletta della giornata", "Copertura discreta di preparativi, cerimonia, ritratti e ricevimento", "Post-produzione accurata con toni naturali e duraturi", "Galleria online privata in alta risoluzione"],
        faqs: [{ q: "Segui matrimoni di più giorni a Marrakech?", a: "Sì, dalle cene di benvenuto e feste pre-matrimonio fino al brunch finale." }, { q: "Come funziona il preventivo?", a: "Scrivici su WhatsApp con data e location per ricevere una proposta chiara su misura." }]
      },
      pt: {
        name: "Fotografia de Casamento em Marrakech",
        bookingLabel: "Fotografia de casamento",
        seoTitle: "Fotógrafo de Casamento em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Fotografia documental e editorial de casamentos em riads, Palmeraie e Deserto de Agafay em Marrakech. Orçamento sob medida com Oussama.",
        shortDesc: "Cobertura documental e editorial para casamentos íntimos em riads, Palmeraie e Deserto de Agafay.",
        lead: "Dos preparativos serenos em um riad ao jantar sob lanternas na Palmeraie ou em Agafay, cada detalhe do seu casamento é registrado com luz atemporal.",
        included: ["Planejamento prévio de luz, cronograma e momentos especiais", "Cobertura discreta de preparativos, cerimônia, retratos e festa", "Edição cuidadosa em tons naturais e elegantes", "Galeria online privada em alta resolução"],
        faqs: [{ q: "Você cobre casamentos de vários dias?", a: "Sim, incluindo jantar de boas-vindas, celebrações tradicionais, dia do casamento e brunch." }, { q: "Como solicitar orçamento?", a: "Envie data e local pelo WhatsApp para receber um orçamento transparente sob medida." }]
      },
      zh: {
        name: "马拉喀什婚礼摄影",
        bookingLabel: "婚礼摄影",
        seoTitle: "马拉喀什婚礼摄影师 — Marrakech Photography | Oussama",
        seoDesc: "摩洛哥马拉喀什传统庭院、棕榈林与阿加菲沙漠婚礼纪实与时尚摄影，联系摄影师 Oussama 获取定制报价。",
        shortDesc: "专注庭院婚礼、棕榈林庄园与阿加菲沙漠庆典的自然纪实与杂志感婚礼跟拍。",
        lead: "从静谧庭院的晨间准备，到棕榈林与阿加菲沙漠摇曳灯笼下的晚宴，我们以柔和自然光为您珍藏婚礼的每一份感动。",
        included: ["前期沟通婚礼流程、自然光时段与关键画面清单", "克制自然的纪实跟拍：准备、仪式、双人肖像与晚宴", "逐张精细调色，呈现历久弥新的自然色彩", "高清私密线上画廊交付，便捷分享给亲友"],
        faqs: [{ q: "支持马拉喀什多日目的地婚礼拍摄吗？", a: "支持，包括欢迎晚宴、海娜仪式、婚礼正日与次日早午餐。" }, { q: "婚礼拍摄如何报价？", a: "每场婚礼日程与场地各异，欢迎通过 WhatsApp 告知日期与场地获取透明定制报价。" }]
      }
    },
    "couple-photoshoots": {
      es: {
        name: "Sesiones de Fotos en Pareja",
        bookingLabel: "Sesión en pareja",
        seoTitle: "Sesión de Fotos en Pareja en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Sesión romántica en pareja y luna de miel en la Medina de Marrakech, riads, jardines y Desierto de Agafay con fotógrafo local.",
        shortDesc: "Sesiones naturales y relajadas para parejas, lunas de miel y aniversarios en la Medina, jardines o Agafay.",
        lead: "Ya sea tu luna de miel, un aniversario o un viaje especial a Marruecos, caminamos con calma por rincones auténticos con la luz más favorecedora para retratos espontáneos.",
        included: ["Asesoramiento en ruta, hora dorada y combinación de vestuario", "Dirección cercana y natural para que olvidéis la cámara", "Paradas cuidadosamente elegidas entre arquitectura, patios o desierto", "Galería privada online en alta resolución"],
        faqs: [{ q: "¿Cuál es la mejor hora para fotos en pareja?", a: "Primera hora de la mañana en la Medina para calles tranquilas, o las dos últimas horas antes del atardecer en Agafay y terrazas." }, { q: "¿Y si nunca nos hemos hecho fotos profesionales?", a: "Es lo más habitual; os guiaré con movimientos sencillos para que todo se sienta cómodo y natural." }]
      },
      de: {
        name: "Paarshootings in Marrakesch",
        bookingLabel: "Paarshooting",
        seoTitle: "Paarshooting Marrakesch & Flitterwochen — Marrakech Photography | Oussama",
        seoDesc: "Romantisches Paarshooting in der Medina von Marrakesch, in Riads, Gärten und der Agafay-Wüste mit lokalem Fotografen.",
        shortDesc: "Entspannte, natürliche Paarshootings für Flitterwochen, Jahrestage und Reisen in Medina, Gärten oder Agafay.",
        lead: "Ob Flitterwochen, Jahrestag oder gemeinsamer Kurztrip nach Marokko — wir spazieren entspannt durch das schönste Licht für echte, zeitlose Paarfotos.",
        included: ["Empfehlungen für Route, bestes Licht und abgestimmte Outfits", "Lockere, natürliche Anleitung ohne steife Posen", "Ausgewählte Kulissen in Medina, Riads oder Wüste", "Private hochauflösende Online-Galerie"],
        faqs: [{ q: "Wann ist die beste Uhrzeit?", a: "Frühmorgens für ruhige Gassen in der Medina oder am späten Nachmittag zum Sonnenuntergang in Agafay." }, { q: "Wir standen noch nie vor der Kamera — klappt das?", a: "Absolut. Mit kleinen Bewegungs-Impulsen entstehen ganz entspannt natürliche Bilder." }]
      },
      it: {
        name: "Servizi Fotografici di Coppia",
        bookingLabel: "Servizio di coppia",
        seoTitle: "Servizio Fotografico di Coppia a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Shooting romantico di coppia e luna di miele nella Medina di Marrakech, riad, giardini e Deserto di Agafay.",
        shortDesc: "Sessioni spontanee e romantiche per coppie, lune di miele e anniversari tra Medina, giardini e Agafay.",
        lead: "Per una luna di miele, un anniversario o un viaggio speciale in Marocco, esploriamo angoli autentici nella luce migliore per ritratti naturali e intimi.",
        included: ["Consigli su percorso, luce migliore e abbinamento colori", "Direzione dolce e naturale senza pose forzate", "Tappe curate tra architettura storica, terrazze o deserto", "Galleria online privata in alta risoluzione"],
        faqs: [{ q: "Qual è l’orario migliore?", a: "La mattina presto per la calma della Medina oppure il tardo pomeriggio al tramonto nel deserto di Agafay." }, { q: "Non siamo abituati a posare: è un problema?", a: "Per niente: vi guiderò con gesti semplici e naturali." }]
      },
      pt: {
        name: "Ensaios de Casal em Marrakech",
        bookingLabel: "Ensaio de casal",
        seoTitle: "Ensaio de Casal em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Ensaio romântico de casal e lua de mel na Medina de Marrakech, riads, jardins e Deserto de Agafay com fotógrafo local.",
        shortDesc: "Ensaios leves e autênticos para casais, lua de mel e aniversários na Medina, jardins ou Agafay.",
        lead: "Seja na lua de mel, em um aniversário ou em uma viagem inesquecível ao Marrocos, caminhamos sem pressa pela melhor luz para fotos espontâneas.",
        included: ["Dicas de roteiro, melhor horário de luz e paleta de roupas", "Direção tranquila para fotos naturais sem poses rígidas", "Cenários escolhidos entre arquitetura histórica, riads ou deserto", "Galeria online privada em alta resolução"],
        faqs: [{ q: "Qual o melhor horário para fotos de casal?", a: "Início da manhã na Medina para ruas calmas, ou fim de tarde para o pôr do sol em Agafay." }, { q: "Nunca fizemos ensaio antes — tudo bem?", a: "Totalmente! Conduzo tudo com leveza para vocês se sentirem super à vontade." }]
      },
      zh: {
        name: "马拉喀什情侣旅拍",
        bookingLabel: "情侣旅拍",
        seoTitle: "马拉喀什情侣旅拍与蜜月摄影 — Marrakech Photography | Oussama",
        seoDesc: "摩洛哥马拉喀什麦地那、传统庭院与阿加菲沙漠浪漫情侣与蜜月旅拍，自然光轻松抓拍。",
        shortDesc: "为蜜月、纪念日与摩洛哥旅途打造自然松弛的老城、庭院与沙漠情侣写真。",
        lead: "无论是蜜月旅行、纪念日还是难忘的双人假期，我们将在最柔和的光线里悠闲漫步，定格自然亲密的真挚瞬间。",
        included: ["本地路线规划、黄金光线时间与服装配色建议", "轻松自然的动作引导，告别僵硬摆拍", "精选老城建筑、花园庭院或阿加菲沙漠取景", "高清私密线上画廊交付"],
        faqs: [{ q: "情侣拍摄几点光线最好？", a: "麦地那老城推荐清晨以避开人流，阿加菲沙漠与露台则推荐日落前两小时的黄金光线。" }, { q: "平时不太会面对镜头怎么办？", a: "完全不用担心，我会用轻松的散步与互动引导，让你们自然放松。" }]
      }
    },
    "maternity-photography": {
      es: {
        name: "Fotografía de Maternidad",
        bookingLabel: "Sesión de maternidad",
        seoTitle: "Sesión de Maternidad en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Fotografía de embarazo elegante y natural en riads tranquilos, jardines y Desierto de Agafay en Marrakech.",
        shortDesc: "Retratos serenos y luminosos de embarazo en patios privados de riads, jardines o el atardecer de Agafay.",
        lead: "Un ritmo pausado, espacios cómodos y luz suave para celebrar esta etapa en total tranquilidad — en pareja o en solitario.",
        included: ["Ritmo cómodo con descansos y lugares accesibles", "Consejos de tejidos fluidos y tonos cálidos", "Opción de patios privados, jardines tranquilos o Agafay", "Galería privada online en alta resolución"],
        faqs: [{ q: "¿Cuál es la mejor semana para la sesión?", a: "Normalmente entre las semanas 28 y 34, cuando la silueta destaca con comodidad." }]
      },
      de: {
        name: "Schwangerschaftsfotografie",
        bookingLabel: "Schwangerschaftsshooting",
        seoTitle: "Babybauch-Shooting in Marrakesch — Marrakech Photography | Oussama",
        seoDesc: "Sanfte, zeitlose Schwangerschaftsfotografie in ruhigen Riads, Gärten und der Agafay-Wüste in Marrakesch.",
        shortDesc: "Ruhige, lichtdurchflutete Babybauch-Porträts in privaten Riad-Innenhöfen, Gärten oder der Agafay-Wüste.",
        lead: "In entspanntem Tempo, an komfortablen Orten und im weichen marokkanischen Licht halten wir diese besondere Zeit feinfühlig fest.",
        included: ["Angenehmes Tempo mit Pausen und leicht erreichbaren Orten", "Tipps für fließende Stoffe und harmonische Farbtöne", "Wahlweise private Riads, Gärten oder Agafay", "Private Online-Galerie in hoher Auflösung"],
        faqs: [{ q: "Wann ist der beste Zeitraum?", a: "Ideal sind meist die 28. bis 34. Schwangerschaftswoche." }]
      },
      it: {
        name: "Fotografia di Maternità",
        bookingLabel: "Servizio maternità",
        seoTitle: "Servizio Fotografico Maternità a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Fotografia di gravidanza elegante e naturale in riad riservati, giardini e Deserto di Agafay a Marrakech.",
        shortDesc: "Ritratti dolci e luminosi di maternità in riad privati, giardini silenziosi o al tramonto ad Agafay.",
        lead: "Un ritmo sereno, spazi confortevoli e luce morbida per celebrare l’attesa con eleganza naturale, da sola o in coppia.",
        included: ["Ritmo rilassato con pause e location comode", "Consigli su tessuti morbidi e palette cromatiche", "Cortili di riad privati, giardini o Agafay", "Galleria online privata in alta risoluzione"],
        faqs: [{ q: "Qual è il periodo ideale?", a: "Di solito tra la 28ª e la 34ª settimana di gravidanza." }]
      },
      pt: {
        name: "Fotografia Gestante em Marrakech",
        bookingLabel: "Ensaio gestante",
        seoTitle: "Ensaio Gestante em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Fotografia de gestante delicada e natural em riads tranquilos, jardins e Deserto de Agafay em Marrakech.",
        shortDesc: "Retratos serenos e luminosos de gestação em pátios privados, jardins ou no pôr do sol de Agafay.",
        lead: "Ritmo calmo, locais confortáveis e luz suave para eternizar a espera com leveza, sozinha ou com seu par.",
        included: ["Ritmo tranquilo com pausas e fácil acesso", "Dicas de tecidos fluidos e cores que valorizam a luz local", "Pátios de riads, jardins ou Agafay", "Galeria online privada em alta resolução"],
        faqs: [{ q: "Qual a melhor fase para fotografar?", a: "Geralmente entre a 28ª e a 34ª semana de gestação." }]
      },
      zh: {
        name: "马拉喀什孕妈写真",
        bookingLabel: "孕妈写真",
        seoTitle: "马拉喀什孕期写真摄影 — Marrakech Photography | Oussama",
        seoDesc: "在马拉喀什静谧庭院、花园或阿加菲沙漠拍摄优雅温柔的孕妈写真与情侣孕照。",
        shortDesc: "在私密庭院、花园或柔和落日中，以从容舒缓的节奏定格孕期优雅时刻。",
        lead: "全程舒适慢节奏、精选交通便捷的安静场景与柔和光线，为您记录这段珍贵而温暖的等待时光。",
        included: ["贴心舒缓的拍摄节奏与休息安排", "轻盈面料与大地色系穿搭建议", "可选私密庭院、花园或阿加菲沙漠取景", "高清私密线上画廊交付"],
        faqs: [{ q: "孕期第几周拍摄最合适？", a: "通常推荐在孕 28 至 34 周之间，既能清晰展现柔和曲线又体感舒适。" }]
      }
    },
    "proposal-photography": {
      es: {
        name: "Fotografía de Pedida de Mano",
        bookingLabel: "Pedida de mano",
        seoTitle: "Fotógrafo para Pedida de Mano en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Pedidas de mano sorpresa en Marrakech, Desierto de Agafay, terrazas y riads con planificación discreta y retratos posteriores.",
        shortDesc: "Planificación discreta para capturar el gran momento sorpresa seguida de retratos en pareja.",
        lead: "Coordinamos cada detalle por WhatsApp — ubicación exacta, ángulo de luz y señal discreta — para inmortalizar su reacción real y celebrar después con una sesión de compromiso.",
        included: ["Planificación confidencial previa con mapa, hora y señal", "Cobertura discreta del momento exacto del sí", "Sesión de retratos de compromiso justo después", "Selección rápida de avances en 24–48 horas"],
        faqs: [{ q: "¿Ayudas a elegir el sitio más privado?", a: "Sí, recomendamos rincones tranquilos en Agafay, terrazas privadas o jardines con luz perfecta." }]
      },
      de: {
        name: "Heiratsantrag-Fotografie",
        bookingLabel: "Heiratsantrag",
        seoTitle: "Überraschungs-Heiratsantrag Fotograf Marrakesch — Marrakech Photography | Oussama",
        seoDesc: "Diskrete Planung und Fotografie für Ihren Heiratsantrag in Marrakesch, der Agafay-Wüste oder einem privaten Riad.",
        shortDesc: "Vertrauliche Planung für den Überraschungsmoment plus entspanntes Verlobungsshooting direkt danach.",
        lead: "Wir stimmen Ort, Lichtwinkel und Signal diskret über WhatsApp ab, damit ich die echte Reaktion einfange und wir danach wunderschöne Verlobungsfotos machen.",
        included: ["Vertrauliche Planung von Ort, Timing und Zeichen", "Unauffällige Dokumentation des Antrags", "Verlobungsshooting unmittelbar im Anschluss", "Erste Vorschau-Bilder innerhalb von 24–48 Stunden"],
        faqs: [{ q: "Helfen Sie bei der Suche nach einem privaten Spot?", a: "Ja, ich schlage ruhige Plätze in Agafay, auf Dachterrassen oder in Riads vor." }]
      },
      it: {
        name: "Fotografia di Proposta di Matrimonio",
        bookingLabel: "Proposta di matrimonio",
        seoTitle: "Fotografo Proposta di Matrimonio a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Proposte di matrimonio a sorpresa a Marrakech, Deserto di Agafay, terrazze e riad con pianificazione discreta.",
        shortDesc: "Pianificazione discreta per catturare il momento del sì seguita da un servizio di fidanzamento.",
        lead: "Organizziamo insieme su WhatsApp luogo, luce e segnale riservato per cogliere la sua vera emozione e proseguire con ritratti di coppia.",
        included: ["Coordinamento riservato su luogo, luce e segnale", "Scatto discreto dell’istante esatto della proposta", "Sessione fotografica di coppia subito dopo", "Anteprima veloce entro 24–48 ore"],
        faqs: [{ q: "Suggerisci luoghi riservati a Marrakech?", a: "Sì, consigliamo angoli tranquilli ad Agafay, riad e terrazze con luce splendida." }]
      },
      pt: {
        name: "Fotografia de Pedido de Casamento",
        bookingLabel: "Pedido de casamento",
        seoTitle: "Fotógrafo para Pedido de Casamento em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Pedidos de casamento surpresa em Marrakech, Deserto de Agafay, terraços e riads com planejamento discreto.",
        shortDesc: "Planejamento discreto para registrar a reação genuína seguido de ensaio romântico de noivado.",
        lead: "Combinamos cada detalhe pelo WhatsApp — local exato, luz e sinal discreto — para capturar a surpresa real e celebrar logo depois com um ensaio do casal.",
        included: ["Planejamento sigiloso de local, horário e sinal", "Registro discreto do momento exato do pedido", "Ensaio de noivado logo após o sim", "Prévia rápida em 24–48 horas"],
        faqs: [{ q: "Você indica locais privativos?", a: "Sim, sugerimos pontos tranquilos em Agafay, terraços ou riads com luz ideal." }]
      },
      zh: {
        name: "马拉喀什求婚纪实摄影",
        bookingLabel: "求婚纪实",
        seoTitle: "马拉喀什惊喜求婚跟拍 — Marrakech Photography | Oussama",
        seoDesc: "摩洛哥马拉喀什庭院、屋顶露台与阿加菲沙漠私密惊喜求婚策划与纪实跟拍。",
        shortDesc: "隐蔽周密的前期踩点与暗号配合，定格最真实的惊喜瞬间及随后的订婚双人写真。",
        lead: "我们通过 WhatsApp 提前悄悄确认精确位置、落日角度与暗号，悄然捕捉对方最真实的感动瞬间，并在求婚后顺势拍摄订婚大片。",
        included: ["一对一保密策划：机位、光线与暗号配合", "隐蔽抓拍求婚瞬间与真挚反应", "紧接拍摄订婚情侣人像", "24–48 小时内抢先交付精选预告图"],
        faqs: [{ q: "可以推荐私密安静的求婚地点吗？", a: "可以，我会根据您的偏好推荐阿加菲沙漠、私人露台或庭院等私密绝美机位。" }]
      }
    },
    "family-photography": {
      es: {
        name: "Fotografía Familiar en Marrakech",
        bookingLabel: "Sesión familiar",
        seoTitle: "Fotógrafo de Familias en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Sesiones familiares cálidas y espontáneas en jardines, Palmeraie y riads de Marrakech para vacaciones en Marruecos.",
        shortDesc: "Retratos familiares naturales y sin rigidez donde niños y adultos disfrutan juntos del paseo.",
        lead: "Las mejores fotos en familia llegan cuando los niños pueden moverse con libertad. Elegimos jardines y patios seguros y luminosos para recuerdos genuinos.",
        included: ["Rutas cómodas y seguras ideales para niños y abuelos", "Combinación de retratos grupales e instantes espontáneos", "Ritmo flexible adaptado a la energía familiar", "Galería privada online en alta resolución"],
        faqs: [{ q: "¿Dónde es mejor fotografiar con niños?", a: "La Palmeraie, jardines amplios o patios privados de riads permiten moverse con calma y sombra." }]
      },
      de: {
        name: "Familienfotografie in Marrakesch",
        bookingLabel: "Familienshooting",
        seoTitle: "Familienfotograf Marrakesch — Marrakech Photography | Oussama",
        seoDesc: "Herzliche, ungestellte Familienshootings in Gärten, der Palmeraie und Riads in Marrakesch.",
        shortDesc: "Lebendige Familienporträts ohne Zwang, bei denen Kinder sich frei bewegen können.",
        lead: "Die schönsten Familienfotos entstehen, wenn Kinder einfach sie selbst sein dürfen — in entspannten Gärten, Palmenhainen oder privaten Riads.",
        included: ["Kinderfreundliche, ruhige Locations mit Schatten", "Mischung aus Familienporträts und lebendigen Momenten", "Flexibles Tempo ohne Stress", "Private Online-Galerie in hoher Auflösung"],
        faqs: [{ q: "Welche Orte eignen sich mit Kindern am besten?", a: "Palmeraie, ruhige Gärten oder private Riad-Innenhöfe bieten Platz und entspannte Atmosphäre." }]
      },
      it: {
        name: "Fotografia di Famiglia a Marrakech",
        bookingLabel: "Servizio famiglia",
        seoTitle: "Fotografo di Famiglia a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Servizi fotografici di famiglia spontanei nei giardini, nella Palmeraie e nei riad di Marrakech.",
        shortDesc: "Ritratti di famiglia caldi e autentici dove grandi e piccoli si sentono subito a proprio agio.",
        lead: "Le foto di famiglia più belle nascono quando i bambini sono liberi di giocare e muoversi. Scegliamo giardini e cortili accoglienti per ricordi sinceri.",
        included: ["Location sicure e comode per bambini e nonni", "Mix di ritratti di gruppo e attimi spontanei", "Ritmo flessibile e rilassato", "Galleria online privata in alta risoluzione"],
        faqs: [{ q: "Dove consigli di scattare con bambini?", a: "Palmeraie, giardini tranquilli e riad privati offrono spazio e luce dolce." }]
      },
      pt: {
        name: "Fotografia de Família em Marrakech",
        bookingLabel: "Ensaio família",
        seoTitle: "Fotógrafo de Família em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Ensaios familiares espontâneos e afetuosos em jardins, Palmeraie e riads de Marrakech.",
        shortDesc: "Retratos familiares leves e verdadeiros em locais tranquilos onde crianças e adultos aproveitam juntos.",
        lead: "As melhores fotos em família surgem quando as crianças ficam à vontade. Escolhemos jardins e pátios seguros para memórias genuínas da viagem.",
        included: ["Locais confortáveis e seguros para todas as idades", "Equilíbrio entre retratos de família e momentos espontâneos", "Ritmo leve adaptado às crianças", "Galeria online privada em alta resolução"],
        faqs: [{ q: "Quais os melhores locais com crianças?", a: "Palmeraie, jardins amplos e pátios de riads garantem conforto, sombra e liberdade." }]
      },
      zh: {
        name: "马拉喀什家庭亲子摄影",
        bookingLabel: "家庭亲子照",
        seoTitle: "马拉喀什家庭亲子旅拍 — Marrakech Photography | Oussama",
        seoDesc: "在马拉喀什花园、棕榈林与庭院拍摄温暖自然的家庭合影与亲子旅行记忆。",
        shortDesc: "轻松有趣的家庭与亲子跟拍，让孩子自在玩耍、记录一家人真实的摩洛哥假期。",
        lead: "最动人的家庭照总在孩子自在奔跑与欢笑时产生。我们精选安全开阔的花园、棕榈林或庭院，记录一家人温馨自然的互动。",
        included: ["适合长辈与儿童的安全舒适拍摄路线", "经典全家福与自然互动抓拍相结合", "灵活照顾孩子状态的轻松节奏", "高清私密线上画廊交付"],
        faqs: [{ q: "带小朋友在哪里拍最合适？", a: "棕榈林、静谧花园或私人庭院空间宽敞且有遮阴，最适合轻松亲子拍摄。" }]
      }
    },
    "portrait-photography": {
      es: {
        name: "Fotografía de Retratos y Marca Personal",
        bookingLabel: "Retratos",
        seoTitle: "Fotógrafo de Retratos en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Retratos editoriales, viajeros solos y marca personal en Marrakech con luz natural y dirección serena.",
        shortDesc: "Retratos editoriales y de marca personal para viajeros solos, creativos, fundadores y artistas.",
        lead: "Retratos con luz natural, carácter arquitectónico y dirección tranquila para que tus imágenes proyecten confianza, elegancia y naturalidad.",
        included: ["Elección de escenarios acordes a tu estética o marca", "Dirección clara de postura, mirada y movimiento", "Espacio para cambios de vestuario si lo deseas", "Galería privada en alta resolución lista para web y prensa"],
        faqs: [{ q: "¿Puedo hacer cambios de vestuario?", a: "Sí, planificamos pausas cómodas si deseas 2 o 3 estilos diferentes." }]
      },
      de: {
        name: "Porträt- & Personal-Brand-Fotografie",
        bookingLabel: "Porträtfotografie",
        seoTitle: "Porträtfotograf Marrakesch — Marrakech Photography | Oussama",
        seoDesc: "Ausdrucksstarke Porträts für Alleinreisende, Kreative und Personal Brands in Marrakesch.",
        shortDesc: "Editorial-Porträts und Personal-Brand-Serien für Alleinreisende, Unternehmer und Kreative.",
        lead: "Klare Bildsprache, natürliches Licht und ruhige Führung für Porträts, die authentisch, stark und zeitlos wirken.",
        included: ["Location-Auswahl passend zu Ihrem Stil oder Ihrer Marke", "Natürliche Anleitung für Ausdruck und Haltung", "Zeit für Outfitwechsel nach Wunsch", "Hochauflösende Galerie für Web, Presse & Social Media"],
        faqs: [{ q: "Sind Outfitwechsel möglich?", a: "Ja, wir planen gern kurze Pausen für verschiedene Looks ein." }]
      },
      it: {
        name: "Ritratti & Personal Brand",
        bookingLabel: "Ritratti",
        seoTitle: "Fotografo Ritratti a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Ritratti editoriali per viaggiatori singoli, creativi e personal brand a Marrakech con luce naturale.",
        shortDesc: "Ritratti editoriali e personal brand per viaggiatori, fondatori, artisti e professionisti.",
        lead: "Luce naturale, architetture marocchine e direzione calma per ritratti espressivi, curati e autentici.",
        included: ["Scelta location in linea con il tuo stile o brand", "Indicazioni naturali su posa e movimento", "Possibilità di cambi d’abito", "Galleria ad alta risoluzione pronta per web e stampa"],
        faqs: [{ q: "Posso portare più outfit?", a: "Certo, organizziamo il percorso per facilitare 2 o 3 cambi." }]
      },
      pt: {
        name: "Retratos e Marca Pessoal",
        bookingLabel: "Retratos",
        seoTitle: "Fotógrafo de Retratos em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Retratos editoriais para viajantes solo, criativos e marca pessoal em Marrakech com luz natural.",
        shortDesc: "Retratos editoriais e de marca pessoal para viajantes solo, empreendedores e criadores.",
        lead: "Luz natural, arquitetura autêntica e direção serena para retratos marcantes, elegantes e verdadeiros.",
        included: ["Escolha de cenários alinhados à sua estética ou marca", "Orientação leve de postura, olhar e movimento", "Tempo para trocas de look se desejar", "Galeria privada em alta resolução pronta para web e imprensa"],
        faqs: [{ q: "Posso trocar de roupa durante o ensaio?", a: "Sim, planejamos pausas práticas para 2 ou 3 produções." }]
      },
      zh: {
        name: "马拉喀什个人人像与品牌写真",
        bookingLabel: "个人人像",
        seoTitle: "马拉喀什个人人像与品牌摄影师 — Marrakech Photography | Oussama",
        seoDesc: "面向独行旅者、创作者与品牌主理人的马拉喀什杂志感人像与个人品牌摄影。",
        shortDesc: "为独行旅者、创业者与创意人打造的杂志质感自然光人像与个人品牌视觉。",
        lead: "结合摩洛哥建筑美学、柔和自然光与从容引导，为您打造兼具辨识度、松弛感与高级质感的专属人像。",
        included: ["契合您个人气质或品牌调性的取景策划", "细致自然的动作与神态引导", "支持多套服装造型切换", "高清私密画廊交付，适用于官网、媒体与社交平台"],
        faqs: [{ q: "拍摄期间可以换装吗？", a: "可以，我们会提前规划便捷的换装节点，轻松完成 2–3 套造型。" }]
      }
    },
    "event-photography": {
      es: {
        name: "Fotografía de Eventos en Marrakech",
        bookingLabel: "Eventos",
        seoTitle: "Fotógrafo de Eventos en Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Cobertura profesional para cenas privadas, cumpleaños, retiros y eventos corporativos en Marrakech.",
        shortDesc: "Cobertura elegante de cumpleaños, cenas a la luz de las velas, retiros y celebraciones privadas.",
        lead: "Capturamos la energía, los detalles de decoración y las emociones reales de tus invitados — incluso en salones con luz de velas y veladas nocturnas.",
        included: ["Cobertura de ambiente, detalles, discursos e invitados", "Dominio de luz baja y salones con velas", "Presencia discreta y profesional", "Selección rápida para compartir tras el evento"],
        faqs: [{ q: "¿Fotografías eventos nocturnos con poca luz?", a: "Sí, gran parte de mi portfolio está realizado en cenas con velas y salones nocturnos de Marrakech." }]
      },
      de: {
        name: "Eventfotografie in Marrakesch",
        bookingLabel: "Eventfotografie",
        seoTitle: "Eventfotograf Marrakesch — Marrakech Photography | Oussama",
        seoDesc: "Hochwertige Eventfotografie für private Dinner, Geburtstage, Retreats und Firmenveranstaltungen in Marrakesch.",
        shortDesc: "Atmosphärische Begleitung von Geburtstagen, Candlelight-Dinnern, Retreats und Feiern.",
        lead: "Stimmung, Details und echte Begegnungen souverän festgehalten — auch bei warmem Kerzenschein und Abendveranstaltungen.",
        included: ["Atmosphäre, Dekoration, Reden und authentische Gästemomente", "Erfahrung mit schwachem Licht und Abend-Salons", "Diskrete, professionelle Arbeitsweise", "Schnelle Highlight-Auswahl nach dem Event"],
        faqs: [{ q: "Sind Abendevents bei Kerzenlicht möglich?", a: "Ja, Abend- und Candlelight-Fotografie ist eine meiner besonderen Stärken." }]
      },
      it: {
        name: "Fotografia di Eventi a Marrakech",
        bookingLabel: "Eventi",
        seoTitle: "Fotografo di Eventi a Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Copertura professionale per cene private, compleanni, retreat ed eventi aziendali a Marrakech.",
        shortDesc: "Racconto curato di cene a lume di candela, compleanni, retreat e feste private a Marrakech.",
        lead: "Catturiamo l’atmosfera, gli allestimenti e i momenti autentici dei tuoi ospiti anche in saloni serali illuminati solo da candele.",
        included: ["Dettagli, atmosfera, brindisi e ritratti spontanei degli ospiti", "Piena padronanza di luce soffusa e ambienti serali", "Presenza discreta ed elegante", "Selezione rapida pronta da condividere"],
        faqs: [{ q: "Lavori anche su eventi serali a bassa luce?", a: "Sì, gran parte del mio lavoro è realizzato proprio in cene e saloni serali di Marrakech." }]
      },
      pt: {
        name: "Fotografia de Eventos em Marrakech",
        bookingLabel: "Eventos",
        seoTitle: "Fotógrafo de Eventos em Marrakech — Marrakech Photography | Oussama",
        seoDesc: "Cobertura editorial para jantares privados, aniversários, retiros e eventos corporativos em Marrakech.",
        shortDesc: "Registro elegante de jantares à luz de velas, aniversários, retiros e celebrações privadas.",
        lead: "Capturamos o clima, a decoração e as conexões reais dos seus convidados — inclusive em salões noturnos à luz de velas.",
        included: ["Cobertura de decoração, clima, brindes e convidados", "Domínio de baixa luz e ambientes noturnos", "Presença discreta e atenta", "Entrega ágil de destaques pós-evento"],
        faqs: [{ q: "Você fotografa eventos noturnos com pouca luz?", a: "Sim, grande parte do meu portfólio é justamente em jantares e festas à luz de velas em Marrakech." }]
      },
      zh: {
        name: "马拉喀什活动与晚宴摄影",
        bookingLabel: "活动纪实",
        seoTitle: "马拉喀什活动与晚宴摄影师 — Marrakech Photography | Oussama",
        seoDesc: "摩洛哥马拉喀什私人晚宴、生日派对、疗愈静修与企业活动的专业纪实跟拍。",
        shortDesc: "擅长烛光晚宴、生日派对、高端静修营与私人庆典的氛围感活动纪实。",
        lead: "精准捕捉现场氛围、空间陈设与宾客间的真挚互动——尤其擅长摇曳烛光与昏暗沙龙的质感呈现。",
        included: ["空间细节、氛围、致辞与宾客自然瞬间全覆盖", "出色的暗光与烛光场景掌控力", "克制低调的现场工作方式", "活动后快速精选预告交付"],
        faqs: [{ q: "昏暗的夜间烛光晚宴可以拍清晰吗？", a: "完全可以，作品集中大量作品均拍摄于马拉喀什烛光晚宴与夜间沙龙。" }]
      }
    },
    "commercial-photography": {
      es: {
        name: "Fotografía Comercial y Editorial",
        bookingLabel: "Fotografía comercial",
        seoTitle: "Fotografía Comercial, Hoteles y Moda en Marrakech — Marrakech Photography",
        seoDesc: "Fotografía editorial para riads, hoteles boutique, restaurantes, marcas de moda y creadores en Marrakech.",
        shortDesc: "Campañas editoriales para hoteles boutique, restaurantes, moda y marcas de estilo de vida en Marrakech.",
        lead: "Imágenes con dirección de arte coherente para webs, prensa y campañas de hospitalidad, gastronomía y moda en Marruecos.",
        included: ["Briefing creativo y lista de tomas alineada a tu marca", "Fotografía de espacios, retratos, gastronomía o lookbook", "Edición uniforme con acabado editorial", "Licencias comerciales claras según uso"],
        faqs: [{ q: "¿Trabajas con riads y restaurantes en Marrakech?", a: "Sí, realizamos campañas completas de atmósfera, retratos y hospitalidad." }]
      },
      de: {
        name: "Kommerzielle & Editorial-Fotografie",
        bookingLabel: "Kommerzielle Fotografie",
        seoTitle: "Kommerzielle Fotografie, Riads & Mode in Marrakesch — Marrakech Photography",
        seoDesc: "Editorial- und Werbefotografie für Riads, Boutique-Hotels, Restaurants und Modemarken in Marrakesch.",
        shortDesc: "Markenstarke Bildwelten für Boutique-Hotels, Gastronomie, Mode-Lookbooks und Lifestyle-Brands.",
        lead: "Stimmige visuelle Geschichten für Websites, Presse und Kampagnen von Hospitality- und Modemarken in Marokko.",
        included: ["Kreativbriefing und strukturierte Shotlist", "Architektur-, Gastronomie-, Porträt- oder Lookbook-Produktion", "Einheitlicher Editorial-Look in der Bearbeitung", "Klare kommerzielle Nutzungsrechte"],
        faqs: [{ q: "Fotografieren Sie für Riads und Restaurants?", a: "Ja, inklusive Atmosphäre, Interior-Details und Hospitality-Porträts." }]
      },
      it: {
        name: "Fotografia Commerciale & Editoriale",
        bookingLabel: "Fotografia commerciale",
        seoTitle: "Fotografia Commerciale, Riad e Moda a Marrakech — Marrakech Photography",
        seoDesc: "Servizi editoriali per riad, boutique hotel, ristoranti e brand moda a Marrakech.",
        shortDesc: "Campagne visive per boutique hotel, ristoranti, moda e brand lifestyle a Marrakech.",
        lead: "Immagini coerenti e raffinate per siti web, stampa e campagne di ospitalità, ristorazione e moda in Marocco.",
        included: ["Brief creativo e lista scatti su misura per il brand", "Produzione per ospitalità, moda, interni o ritratti", "Post-produzione editoriale uniforme", "Licenze commerciali chiare"],
        faqs: [{ q: "Collabori con riad e ristoranti a Marrakech?", a: "Sì, realizziamo servizi completi di atmosfera, dettagli e ospitalità." }]
      },
      pt: {
        name: "Fotografia Comercial e Editorial",
        bookingLabel: "Fotografia comercial",
        seoTitle: "Fotografia Comercial, Riads e Moda em Marrakech — Marrakech Photography",
        seoDesc: "Campanhas editoriais para riads, hotéis boutique, restaurantes e marcas de moda em Marrakech.",
        shortDesc: "Produções editoriais para hotéis boutique, restaurantes, moda e marcas de lifestyle.",
        lead: "Imagens com direção consistente para sites, imprensa e campanhas de hotelaria, gastronomia e moda no Marrocos.",
        included: ["Briefing criativo e roteiro de fotos alinhado à marca", "Fotografia de hotelaria, moda, retratos ou gastronomia", "Tratamento editorial uniforme", "Licenciamento comercial transparente"],
        faqs: [{ q: "Você atende riads e restaurantes?", a: "Sim, produzimos narrativas completas de atmosfera, espaços e hospitalidade." }]
      },
      zh: {
        name: "马拉喀什商业与时尚杂志摄影",
        bookingLabel: "商业与酒店摄影",
        seoTitle: "马拉喀什酒店、餐饮与时尚商业摄影 — Marrakech Photography",
        seoDesc: "面向精品庭院酒店、餐厅、时尚品牌与生活方式主理人的马拉喀什商业与杂志感视觉拍摄。",
        shortDesc: "为精品酒店、餐厅、时尚画册与生活方式品牌打造高级杂志感视觉资产。",
        lead: "以统一克制的视觉美学，为摩洛哥酒店空间、餐饮氛围与时尚品牌呈现适合官网、媒体与广告投放的成片。",
        included: ["契合品牌调性的创意梳理与分镜规划", "空间氛围、时尚 Lookbook 或人物肖像拍摄", "统一高级的杂志感后期调色", "清晰透明的商业版权授权"],
        faqs: [{ q: "承接精品酒店与餐厅宣传拍摄吗？", a: "承接，擅长捕捉空间光影、餐桌美学与宾客氛围。" }]
      }
    },
    "travel-photography": {
      es: {
        name: "Fotografía de Viaje en Marruecos",
        bookingLabel: "Fotografía de viaje",
        seoTitle: "Fotógrafo de Viajes en Marrakech y Marruecos — Marrakech Photography | Oussama",
        seoDesc: "Sesiones de viaje guiadas por Marrakech, Agafay, Valle de Ourika, Atlas y Essaouira con un fotógrafo local.",
        shortDesc: "Sesiones fotográficas narrativas para viajeros que quieren recuerdos auténticos de Marrakech y Marruecos.",
        lead: "Explora callejuelas, terrazas, jardines o el desierto junto a un fotógrafo local que conoce dónde cae la mejor luz a cada hora.",
        included: ["Ruta personalizada por lugares icónicos y rincones ocultos", "Asesoramiento cultural y logístico local", "Retratos espontáneos y fotografía narrativa del recorrido", "Galería privada online en alta resolución"],
        faqs: [{ q: "¿Organizas salidas de día completo fuera de Marrakech?", a: "Sí, a Agafay, Valle de Ourika, Atlas y Essaouira." }]
      },
      de: {
        name: "Reisefotografie in Marokko",
        bookingLabel: "Reisefotografie",
        seoTitle: "Reisefotograf Marrakesch & Marokko — Marrakech Photography | Oussama",
        seoDesc: "Geführte Foto-Sessions für Reisende in Marrakesch, Agafay, Ourika-Tal, Atlasgebirge und Essaouira.",
        shortDesc: "Authentische Reise-Shootings für Gäste, die echte Erinnerungen aus Marrakesch mitnehmen möchten.",
        lead: "Entdecken Sie Gassen, Dachterrassen, Gärten oder die Wüste gemeinsam mit einem lokalen Fotografen, der das beste Licht jeder Stunde kennt.",
        included: ["Individuelle Route zu Highlights und versteckten Winkeln", "Lokale Tipps zu Timing und Kultur", "Natürliche Porträts und lebendige Reisemomente", "Private Online-Galerie in voller Auflösung"],
        faqs: [{ q: "Bieten Sie auch Tagestouren außerhalb von Marrakesch an?", a: "Ja, unter anderem nach Agafay, ins Ourika-Tal, ins Atlasgebirge und nach Essaouira." }]
      },
      it: {
        name: "Fotografia di Viaggio in Marocco",
        bookingLabel: "Fotografia di viaggio",
        seoTitle: "Fotografo di Viaggio a Marrakech e Marocco — Marrakech Photography | Oussama",
        seoDesc: "Sessioni fotografiche di viaggio a Marrakech, Agafay, Valle dell’Ourika, Atlante ed Essaouira con fotografo locale.",
        shortDesc: "Servizi narrativi per viaggiatori che desiderano ricordi autentici di Marrakech e del Marocco.",
        lead: "Esplora vicoli, terrazze, giardini o deserto insieme a un fotografo locale che conosce la luce migliore di ogni ora.",
        included: ["Itinerario su misura tra icone e angoli nascosti", "Consigli locali su orari e logistica", "Ritratti spontanei lungo tutto il percorso", "Galleria online privata in alta risoluzione"],
        faqs: [{ q: "Realizzi anche sessioni di un giorno fuori Marrakech?", a: "Sì, ad Agafay, Valle dell’Ourika, Atlante ed Essaouira." }]
      },
      pt: {
        name: "Fotografia de Viagem no Marrocos",
        bookingLabel: "Fotografia de viagem",
        seoTitle: "Fotógrafo de Viagem em Marrakech e Marrocos — Marrakech Photography | Oussama",
        seoDesc: "Ensaios de viagem em Marrakech, Agafay, Vale de Ourika, Atlas e Essaouira com fotógrafo local.",
        shortDesc: "Ensaios leves e narrativos para viajantes que querem memórias autênticas de Marrakech e do Marrocos.",
        lead: "Explore vielas, terraços, jardins ou o deserto com um fotógrafo local que conhece a melhor luz de cada horário.",
        included: ["Roteiro personalizado por cartões-postais e cantos secretos", "Dicas locais de horários e deslocamento", "Retratos espontâneos durante todo o passeio", "Galeria online privada em alta resolução"],
        faqs: [{ q: "Você faz ensaios de dia inteiro fora de Marrakech?", a: "Sim, em Agafay, Vale de Ourika, Atlas e Essaouira." }]
      },
      zh: {
        name: "摩洛哥与马拉喀什旅拍",
        bookingLabel: "摩洛哥旅拍",
        seoTitle: "马拉喀什与摩洛哥本地旅拍摄影师 — Marrakech Photography | Oussama",
        seoDesc: "随马拉喀什本地摄影师深入老城、阿加菲沙漠、乌里卡山谷、阿特拉斯山与索维拉，定格地道摩洛哥旅拍。",
        shortDesc: "为渴望真实旅行记忆的旅人量身定制的马拉喀什及摩洛哥全域叙事旅拍。",
        lead: "跟着熟悉每一小时光影变化的本地摄影师，漫步老城巷弄、屋顶露台、花园与沙漠，留下充满故事感的旅行影像。",
        included: ["融合经典地标与小众秘境的定制路线", "本地光线、交通与文化礼仪贴心建议", "沿途自然人像与纪实故事感抓拍", "高清私密线上画廊交付"],
        faqs: [{ q: "可以安排马拉喀什周边的全天旅拍吗？", a: "可以，涵盖阿加菲沙漠、乌里卡山谷、阿特拉斯山与索维拉。" }]
      }
    }
  };

  const LOCATION_DATA = {
    "marrakech-medina": {
      es: {
        name: "Medina de Marrakech", bookingLabel: "Medina de Marrakech",
        seoTitle: "Sesión de Fotos en la Medina de Marrakech — Marrakech Photography",
        seoDesc: "Fotografía en los callejones ocres, puertas talladas, azoteas y riads históricos de la Medina de Marrakech con fotógrafo local.",
        shortDesc: "Muros terracota, celosías, terrazas al atardecer y la luz matinal de la ciudad histórica.",
        description: "La Medina histórica ofrece texturas únicas en cada esquina: arcos tallados, yeso ocre, patios luminosos y terrazas con vistas sobre los tejados.",
        opportunities: ["Luz suave de primera hora en callejones casi vacíos", "Retratos cálidos en terrazas durante la hora dorada", "Detalles arquitectónicos de zellige, madera de cedro y faroles"],
        visitorInfo: ["Recomendado comenzar temprano (07:30–09:30) o al atardecer", "Calzado cómodo para caminar por calles empedradas", "Oussama te guía por rutas tranquilas evitando aglomeraciones"],
        faqs: [{ q: "¿Hay mucha gente en la Medina?", a: "Por la mañana temprano y eligiendo rutas locales conseguimos callejones serenos y fondos limpios." }]
      },
      de: {
        name: "Medina von Marrakesch", bookingLabel: "Medina von Marrakesch",
        seoTitle: "Fotoshooting in der Medina von Marrakesch — Marrakech Photography",
        seoDesc: "Authentische Fotos in den ockerfarbenen Gassen, historischen Riads und Dachterrassen der Medina von Marrakesch.",
        shortDesc: "Terrakottawände, geschnitzte Tore, Dachterrassen und sanftes Morgenlicht der Altstadt.",
        description: "Die historische Medina bietet an jeder Ecke unverwechselbare Texturen: handgefertigte Bögen, warmes Ocker, ruhige Innenhöfe und weite Dachterrassen.",
        opportunities: ["Weiches Morgenlicht in stillen Altstadtgassen", "Goldene Stunde auf Dachterrassen über den Dächern", "Architekturdetails aus Zellige, Zedernholz und Messinglaternen"],
        visitorInfo: ["Ideal zwischen 07:30 und 09:30 Uhr oder zum Sonnenuntergang", "Bequeme Schuhe für historische Gassen empfehlenswert", "Lokale Routenführung abseits der Hauptströme"],
        faqs: [{ q: "Ist die Medina nicht sehr voll?", a: "Am frühen Morgen und in ausgewählten Nebenstraßen fotografieren wir ganz entspannt." }]
      },
      it: {
        name: "Medina di Marrakech", bookingLabel: "Medina di Marrakech",
        seoTitle: "Shooting Fotografico nella Medina di Marrakech — Marrakech Photography",
        seoDesc: "Fotografie tra vicoli ocra, portoni intagliati, terrazze e riad storici nella Medina di Marrakech.",
        shortDesc: "Muri terracotta, archi moreschi, terrazze al tramonto e luce mattutina nella città antica.",
        description: "La Medina storica racchiude texture straordinarie: archi in legno di cedro, intonaci caldi, cortili silenziosi e terrazze panoramiche.",
        opportunities: ["Luce morbida del mattino tra vicoli silenziosi", "Ritratti dorati sulle terrazze al tramonto", "Dettagli autentici di zellige, lanterne e cortili"],
        visitorInfo: ["Consigliato al mattino presto (07:30–09:30) o al tramonto", "Scarpe comode per camminare nella città antica", "Percorsi locali lontani dalla folla"],
        faqs: [{ q: "La Medina è troppo affollata per scattare?", a: "Al mattino presto e scegliendo vicoli conosciuti solo ai locali lavoriamo in piena tranquillità." }]
      },
      pt: {
        name: "Medina de Marrakech", bookingLabel: "Medina de Marrakech",
        seoTitle: "Ensaio Fotográfico na Medina de Marrakech — Marrakech Photography",
        seoDesc: "Fotos nas vielas ocre, portas entalhadas, terraços e riads históricos da Medina de Marrakech com fotógrafo local.",
        shortDesc: "Muros terracota, arcos esculpidos, terraços ao pôr do sol e luz suave da cidade histórica.",
        description: "A Medina histórica oferece texturas ricas a cada esquina: arcos de cedro, paredes ocre, pátios silenciosos e terraços panorâmicos.",
        opportunities: ["Luz suave da manhã em vielas tranquilas", "Retratos na hora dourada nos terraços sobre a cidade", "Detalhes autênticos de azulejos zellige e lanternas"],
        visitorInfo: ["Ideal no início da manhã (07:30–09:30) ou fim de tarde", "Calçados confortáveis para caminhar pelas ruas antigas", "Roteiro guiado por cantos tranquilos"],
        faqs: [{ q: "A Medina fica muito cheia?", a: "Começando cedo e seguindo rotas locais garantimos cenários limpos e tranquilos." }]
      },
      zh: {
        name: "马拉喀什麦地那老城", bookingLabel: "马拉喀什麦地那老城",
        seoTitle: "马拉喀什麦地那老城旅拍取景地 — Marrakech Photography",
        seoDesc: "深入马拉喀什麦地那赭红巷弄、雕花拱门、传统庭院与日落露台的本地人像旅拍。",
        shortDesc: "赭红色古城墙、摩尔雕花拱门、传统庭院与老城屋顶日落光影。",
        description: "历史悠久的麦地那老城步步皆景：手工雕花雪松木门、温暖赤陶墙面、静谧庭院与俯瞰全城的屋顶露台。",
        opportunities: ["清晨柔和光线下的宁静小巷", "屋顶露台的金色日落人像", "马赛克瓷砖、黄铜灯笼与古典建筑细节"],
        visitorInfo: ["建议清晨 07:30–09:30 或日落时段拍摄", "建议穿着便于老城步行的舒适鞋履", "本地摄影师带路避开喧闹人潮"],
        faqs: [{ q: "老城人多会影响拍照吗？", a: "清晨出发并走本地清幽小巷，可以轻松获得干净从容的背景。" }]
      }
    },
    "agafay-desert": {
      es: {
        name: "Desierto de Agafay", bookingLabel: "Desierto de Agafay",
        seoTitle: "Sesión de Fotos en el Desierto de Agafay — Marrakech Photography | Oussama",
        seoDesc: "Sesiones al atardecer en las dunas de piedra de Agafay, a 40 minutos de Marrakech, con vistas al Atlas.",
        shortDesc: "Colinas minerales doradas, horizontes abiertos y atardeceres inolvidables a 40 minutos de Marrakech.",
        description: "A menos de una hora de Marrakech, el desierto rocoso de Agafay ofrece colinas escultóricas que se tiñen de oro y rosa al caer el sol frente al Atlas.",
        opportunities: ["Atardeceres amplios con luz lateral cinematográfica", "Siluetas minimalistas en pareja, maternidad o editorial", "Cenas y veladas bajo faroles al caer la noche"],
        visitorInfo: ["A 40–45 minutos en coche desde Marrakech", "La mejor franja son las 2 horas previas al ocaso", "Lleva una capa ligera: al caer el sol refresca"],
        faqs: [{ q: "¿Es un desierto de arena?", a: "Agafay es un desierto mineral de dunas de piedra muy fotogénico, cercano a Marrakech y con vistas al Atlas." }]
      },
      de: {
        name: "Agafay-Wüste", bookingLabel: "Agafay-Wüste",
        seoTitle: "Fotoshooting in der Agafay-Wüste bei Marrakesch — Marrakech Photography",
        seoDesc: "Sonnenuntergangs-Shootings in den goldenen Steindünen von Agafay, nur 40 Minuten von Marrakesch entfernt.",
        shortDesc: "Goldene Steinhügel, weite Horizonte und dramatische Sonnenuntergänge 40 Minuten vor Marrakesch.",
        description: "Nur rund 40 Minuten außerhalb der Stadt verwandeln sich die skulpturalen Hügel von Agafay bei tiefstehender Sonne in warmes Gold vor der Kulisse des Atlas.",
        opportunities: ["Weites, filmisches Gegenlicht zum Sonnenuntergang", "Minimalistische Silhouetten für Paare, Babybauch & Editorial", "Stimmungsvolle Dämmerung in Wüstencamps"],
        visitorInfo: ["Ca. 40–45 Autominuten von Marrakesch", "Beste Zeit: 2 Stunden vor Sonnenuntergang", "Abends wird es schnell kühler — leichte Jacke einpacken"],
        faqs: [{ q: "Ist Agafay eine Sandwüste?", a: "Agafay ist eine sehr fotogene Steinwüste mit weichen Hügeln und freiem Blick bis zum Atlasgebirge." }]
      },
      it: {
        name: "Deserto di Agafay", bookingLabel: "Deserto di Agafay",
        seoTitle: "Servizio Fotografico nel Deserto di Agafay — Marrakech Photography",
        seoDesc: "Shooting al tramonto tra le dune di pietra di Agafay a 40 minuti da Marrakech con vista sull’Atlante.",
        shortDesc: "Colline dorate di pietra, orizzonti sconfinati e tramonti spettacolari a 40 minuti da Marrakech.",
        description: "A meno di un’ora dalla città, il deserto roccioso di Agafay regala profili scolpiti che si accendono d’ambra e rosa davanti alle vette dell’Atlante.",
        opportunities: ["Luce radente cinematografica al tramonto", "Silhouette minimaliste per coppie, maternità e moda", "Atmosfera a lume di lanterna al crepuscolo"],
        visitorInfo: ["40–45 minuti d’auto da Marrakech", "Orario ideale: 2 ore prima del tramonto", "Porta uno strato leggero per la brezza serale"],
        faqs: [{ q: "Agafay è un deserto di sabbia?", a: "È un deserto roccioso con morbide dune di pietra, facilissimo da raggiungere da Marrakech." }]
      },
      pt: {
        name: "Deserto de Agafay", bookingLabel: "Deserto de Agafay",
        seoTitle: "Ensaio Fotográfico no Deserto de Agafay — Marrakech Photography",
        seoDesc: "Ensaios ao pôr do sol nas dunas de pedra de Agafay, a 40 minutos de Marrakech, com vista para o Atlas.",
        shortDesc: "Colinas minerais douradas, horizontes abertos e pores do sol cinematográficos perto de Marrakech.",
        description: "A cerca de 40 minutos de Marrakech, o deserto rochoso de Agafay ganha tons dourados e rosados ao entardecer com as montanhas do Atlas ao fundo.",
        opportunities: ["Luz lateral dourada de fim de tarde", "Silhuetas minimalistas para casais, gestantes e editorial", "Clima intimista de lanternas ao anoitecer"],
        visitorInfo: ["40–45 minutos de carro desde Marrakech", "Melhor horário: 2 horas antes do pôr do sol", "Leve um casaco leve para depois que o sol se põe"],
        faqs: [{ q: "Agafay tem dunas de areia?", a: "É um deserto de pedra com colinas suaves e super fotogênicas, muito próximo de Marrakech." }]
      },
      zh: {
        name: "阿加菲沙漠", bookingLabel: "阿加菲沙漠",
        seoTitle: "摩洛哥阿加菲沙漠日落旅拍 — Marrakech Photography | Oussama",
        seoDesc: "距马拉喀什仅 40 分钟车程的阿加菲石漠黄金日落大片，远眺阿特拉斯雪山，适合情侣、求婚与时尚拍摄。",
        shortDesc: "距马拉喀什仅 40 分钟的金色石漠丘陵、辽阔地平线与绝美阿特拉斯日落。",
        description: "驱车不到一小时即可抵达阿加菲沙漠，连绵起伏的矿物丘陵在落日余晖下染成暖金与玫瑰色，极具电影质感。",
        opportunities: ["极具戏剧感的日落侧逆光大片", "情侣、求婚、孕妈与高级感极简剪影", "夜幕降临后的沙漠营地烛光氛围"],
        visitorInfo: ["距马拉喀什市区约 40–45 分钟车程", "最佳拍摄时间为日落前 2 小时", "日落后降温较快，建议备一件轻薄外套"],
        faqs: [{ q: "阿加菲沙漠是细沙还是石漠？", a: "阿加菲是极具雕塑感的石丘荒漠，交通极其便利且视野直望阿特拉斯山脉。" }]
      }
    },
    "palmeraie": {
      es: {
        name: "La Palmeraie", bookingLabel: "Palmeraie",
        seoTitle: "Fotografía en la Palmeraie de Marrakech — Marrakech Photography",
        seoDesc: "Sesiones bajo palmeras centenarias, jardines de villas y luz filtrada en la Palmeraie de Marrakech.",
        shortDesc: "Palmeras centenarias, villas tranquilas y luz dorada filtrada a 15 minutos del centro.",
        description: "Un oasis sereno en las afueras de Marrakech donde miles de palmeras filtran la luz de la tarde creando un entorno cálido para bodas, parejas y familias.",
        opportunities: ["Luz cálida filtrada entre palmeras", "Amplio espacio tranquilo para familias y niños", "Jardines privados para bodas y cenas al aire libre"],
        visitorInfo: ["A 15–20 minutos de la Medina", "Ideal al final de la tarde", "Fácil acceso en vehículo"],
        faqs: [{ q: "¿Es buena opción para familias?", a: "Excelente: ofrece espacio abierto, calma y sombra natural." }]
      },
      de: {
        name: "Palmeraie", bookingLabel: "Palmeraie",
        seoTitle: "Fotoshooting in der Palmeraie Marrakesch — Marrakech Photography",
        seoDesc: "Porträts, Hochzeiten und Familienshootings unter Palmen und in ruhigen Villengärten der Palmeraie.",
        shortDesc: "Alte Palmenhaine, ruhige Villen und weiches Nachmittagslicht 15 Minuten vom Zentrum.",
        description: "Eine ruhige Oase am Stadtrand von Marrakesch mit warm gefiltertem Licht zwischen Palmen — perfekt für Hochzeiten, Familien und Paare.",
        opportunities: ["Weiches Gegenlicht durch Palmwedel", "Viel Platz für entspannte Familienshootings", "Private Gärten für Hochzeiten und Dinner"],
        visitorInfo: ["15–20 Minuten von der Medina", "Besonders schön am späten Nachmittag", "Bequeme Anfahrt mit dem Auto"],
        faqs: [{ q: "Eignet sich die Palmeraie für Familien?", a: "Hervorragend — ruhig, weitläufig und schattig." }]
      },
      it: {
        name: "Palmeraie", bookingLabel: "Palmeraie",
        seoTitle: "Servizio Fotografico nella Palmeraie di Marrakech — Marrakech Photography",
        seoDesc: "Ritratti, matrimoni e servizi di famiglia tra palme secolari e giardini privati nella Palmeraie.",
        shortDesc: "Palmeti storici, ville tranquille e luce filtrata a 15 minuti dal centro.",
        description: "Un’oasi quieta alle porte di Marrakech dove la luce pomeridiana filtra tra migliaia di palme creando un’atmosfera calda per matrimoni e famiglie.",
        opportunities: ["Controluce dorato tra le palme", "Ampi spazi tranquilli per famiglie e bambini", "Giardini privati ideali per ricevimenti"],
        visitorInfo: ["A 15–20 minuti dalla Medina", "Ideale nel tardo pomeriggio", "Facilmente raggiungibile in auto"],
        faqs: [{ q: "È adatta alle famiglie?", a: "Perfetta: spazio, calma e luce naturale soffusa." }]
      },
      pt: {
        name: "Palmeraie", bookingLabel: "Palmeraie",
        seoTitle: "Ensaio na Palmeraie de Marrakech — Marrakech Photography",
        seoDesc: "Ensaios sob palmeiras centenárias, jardins de vilas e luz suave na Palmeraie de Marrakech.",
        shortDesc: "Palmeiras históricas, vilas serenas e luz filtrada a 15 minutos do centro.",
        description: "Um oásis tranquilo nos arredores de Marrakech onde a luz de fim de tarde atravessa palmeiras criando um cenário suave para casamentos, casais e famílias.",
        opportunities: ["Luz dourada filtrada pelas palmeiras", "Espaço amplo e seguro para famílias", "Jardins privados para cerimônias e celebrações"],
        visitorInfo: ["A 15–20 minutos da Medina", "Ideal no fim da tarde", "Acesso muito prático de carro"],
        faqs: [{ q: "É indicada para famílias com crianças?", a: "Sim, é uma das áreas mais tranquilas e confortáveis de Marrakech." }]
      },
      zh: {
        name: "棕榈林（Palmeraie）", bookingLabel: "棕榈林（Palmeraie）",
        seoTitle: "马拉喀什棕榈林旅拍与婚礼摄影 — Marrakech Photography",
        seoDesc: "距老城 15 分钟的马拉喀什百年棕榈绿洲与私密庄园花园，适合婚礼、情侣与家庭拍摄。",
        shortDesc: "百年棕榈树林、静谧别墅庄园与午后斑驳金光，距老城仅 15 分钟。",
        description: "位于马拉喀什近郊的宁静绿洲，午后暖阳穿过茂密棕榈叶洒下柔和光斑，非常适合婚礼、家庭亲子与松弛情侣大片。",
        opportunities: ["穿过棕榈叶的温柔金色逆光", "适合家庭与孩子的开阔安静空间", "高端庄园花园婚礼与户外晚宴场景"],
        visitorInfo: ["距麦地那老城约 15–20 分钟车程", "推荐午后至日落前拍摄", "乘车直达，交通便捷"],
        faqs: [{ q: "适合带孩子拍家庭照吗？", a: "非常适合，空间开阔、安静且有自然树荫。" }]
      }
    },
    "marrakech-gardens-and-palaces": {
      es: {
        name: "Jardines y Palacios de Marrakech", bookingLabel: "Jardines y Palacios de Marrakech",
        seoTitle: "Fotografía en Jardines y Palacios de Marrakech — Marrakech Photography",
        seoDesc: "Retratos refinados entre arquitectura marroquí, estanques, arcos y jardines botánicos de Marrakech.",
        shortDesc: "Arcos históricos, estanques reflectantes, patios de naranjos y vegetación botánica.",
        description: "Los jardines históricos y palacios de Marrakech combinan simetría arquitectónica, sombras frescas y vegetación exuberante para retratos atemporales.",
        opportunities: ["Simetría de arcos, columnas y azulejos artesanales", "Sombra botánica ideal incluso en días luminosos", "Escenarios elegantes para retratos, parejas y maternidad"],
        visitorInfo: ["Algunos recintos requieren entrada o normas específicas de cámara", "Conviene llegar a primera hora de apertura", "Te asesoramos sobre permisos y mejores alternativas"],
        faqs: [{ q: "¿Todos los jardines permiten cámara profesional?", a: "Las normas varían según el recinto; siempre confirmamos antes las mejores opciones sin contratiempos." }]
      },
      de: {
        name: "Gärten & Paläste von Marrakesch", bookingLabel: "Gärten & Paläste",
        seoTitle: "Fotoshooting in Gärten & Palästen von Marrakesch — Marrakech Photography",
        seoDesc: "Zeitlose Porträts zwischen marokkanischer Palastarchitektur, Wasserbecken und botanischen Gärten.",
        shortDesc: "Historische Bögen, spiegelnde Wasserbecken, Orangenhöfe und üppige Gärten.",
        description: "Marrakeschs historische Gärten und Paläste verbinden kunstvolle Symmetrie, kühlen Schatten und reiche Botanik zu einer stilvollen Kulisse.",
        opportunities: ["Architektonische Symmetrie aus Bögen und Zellige", "Angenehmer Schatten auch an sonnigen Tagen", "Ideal für Paare, Porträts und Babybauch"],
        visitorInfo: ["Manche Orte haben Eintritts- oder Kameraregeln", "Früher Besuch direkt zur Öffnung empfohlen", "Ich berate vorab zu Genehmigungen und ruhigen Alternativen"],
        faqs: [{ q: "Sind Profikameras in allen Gärten erlaubt?", a: "Die Regeln unterscheiden sich je nach Garten; wir stimmen die passenden Orte vorab genau ab." }]
      },
      it: {
        name: "Giardini e Palazzi di Marrakech", bookingLabel: "Giardini e Palazzi di Marrakech",
        seoTitle: "Shooting nei Giardini e Palazzi di Marrakech — Marrakech Photography",
        seoDesc: "Ritratti raffinati tra architetture marocchine, vasche d’acqua, archi e giardini botanici a Marrakech.",
        shortDesc: "Archi storici, specchi d’acqua, cortili d’aranci e rigogliosi giardini botanici.",
        description: "I giardini e i palazzi di Marrakech uniscono geometrie storiche, ombra naturale e verde rigoglioso per fotografie eleganti e senza tempo.",
        opportunities: ["Simmetrie di archi, zellige e cortili", "Luce morbida all’ombra anche nelle ore centrali", "Cornice elegante per ritratti, coppie e maternità"],
        visitorInfo: ["Alcuni siti prevedono biglietti o regole fotografiche", "Ideale arrivare all’orario di apertura", "Ti aiutiamo a scegliere le location migliori"],
        faqs: [{ q: "È sempre consentita la fotocamera professionale?", a: "Ogni sito ha regole proprie: verifichiamo insieme le scelte più fluide prima del servizio." }]
      },
      pt: {
        name: "Jardins e Palácios de Marrakech", bookingLabel: "Jardins e Palácios de Marrakech",
        seoTitle: "Ensaio nos Jardins e Palácios de Marrakech — Marrakech Photography",
        seoDesc: "Retratos refinados entre arquitetura marroquina, espelhos d’água, arcos e jardins botânicos em Marrakech.",
        shortDesc: "Arcos históricos, espelhos d’água, pátios com laranjeiras e jardins exuberantes.",
        description: "Os jardins e palácios de Marrakech unem simetria arquitetônica, sombra agradável e natureza exuberante para fotos clássicas e sofisticadas.",
        opportunities: ["Simetria de arcos, azulejos e pátios", "Sombra botânica agradável mesmo em dias ensolarados", "Cenário sofisticado para casais, retratos e gestantes"],
        visitorInfo: ["Alguns locais exigem ingresso ou regras específicas de câmera", "Melhor chegar no horário de abertura", "Orientamos sobre regras e alternativas tranquilas"],
        faqs: [{ q: "Todos os jardins permitem câmera profissional?", a: "As políticas variam conforme o local; confirmamos sempre as melhores opções antes do ensaio." }]
      },
      zh: {
        name: "马拉喀什花园与宫殿", bookingLabel: "马拉喀什花园与宫殿",
        seoTitle: "马拉喀什花园与宫殿建筑人像摄影 — Marrakech Photography",
        seoDesc: "在马拉喀什历史宫殿拱廊、静谧水景与植物花园中拍摄典雅耐看的建筑人像与情侣写真。",
        shortDesc: "历史雕花拱廊、倒影水池、柑橘庭院与葱郁植物花园。",
        description: "马拉喀什的古典宫殿与花园将精致对称的摩洛哥建筑美学与葱郁绿意融为一体，自带优雅静谧的画面层次。",
        opportunities: ["拱门、立柱与手工马赛克瓷砖的几何美感", "绿植树荫下全天柔和不刺眼的光线", "极适合情侣、人像与孕妈优雅风格"],
        visitorInfo: ["部分景点需购票或对专业相机有入场规定", "建议刚开园时前往以享安静画面", "拍摄前会为您清晰核对许可与最佳替代方案"],
        faqs: [{ q: "所有花园都允许使用专业相机吗？", a: "各景点规定有所不同，我们会在行程规划阶段提前帮您确认最顺畅的拍摄地。" }]
      }
    },
    "ourika-valley": {
      es: {
        name: "Valle de Ourika", bookingLabel: "Valle de Ourika",
        seoTitle: "Sesión de Fotos en el Valle de Ourika — Marrakech Photography",
        seoDesc: "Fotografía natural entre ríos, colinas verdes y pueblos bereberes al pie del Atlas a 1 hora de Marrakech.",
        shortDesc: "Colinas verdes, terrazas sobre el río y aire fresco de montaña a una hora de Marrakech.",
        description: "Al pie del Alto Atlas, el Valle de Ourika contrasta con el ocre de la ciudad gracias a sus arboledas, terrazas de adobe y vistas de montaña.",
        opportunities: ["Paisajes verdes y luz clara de montaña", "Arquitectura rural en tierra y terrazas junto al río", "Ideal para sesiones de viaje, parejas y familias"],
        visitorInfo: ["A unos 50–60 minutos desde Marrakech", "Temperatura más fresca que en la ciudad", "Calzado cómodo para caminos naturales"],
        faqs: [{ q: "¿Se puede combinar con una excursión de medio día?", a: "Sí, es perfecto para una salida fotográfica relajada de medio día desde Marrakech." }]
      },
      de: {
        name: "Ourika-Tal", bookingLabel: "Ourika-Tal",
        seoTitle: "Fotoshooting im Ourika-Tal bei Marrakesch — Marrakech Photography",
        seoDesc: "Natürliche Outdoor-Fotografie zwischen grünen Tälern, Flussterrassen und dem Vorgebirge des Hohen Atlas.",
        shortDesc: "Grüne Bergtäler, Flussterrassen und klare Gebirgsluft eine Stunde südlich von Marrakesch.",
        description: "Am Fuße des Hohen Atlas bietet das Ourika-Tal eine grüne, lebendige Berglandschaft mit traditionellen Lehmdörfern und klarer Luft.",
        opportunities: ["Grüne Landschaften und klares Berglicht", "Authentische Dörfer und Terrassen am Fluss", "Perfekt für Reise-, Paar- und Familienshootings"],
        visitorInfo: ["Ca. 50–60 Minuten von Marrakesch", "Angenehm kühler als in der Stadt", "Festes Schuhwerk empfohlen"],
        faqs: [{ q: "Passt das Ourika-Tal in einen Halbtagesausflug?", a: "Ja, ideal für einen entspannten Halbtagestrip ab Marrakesch." }]
      },
      it: {
        name: "Valle dell’Ourika", bookingLabel: "Valle dell’Ourika",
        seoTitle: "Servizio Fotografico nella Valle dell’Ourika — Marrakech Photography",
        seoDesc: "Fotografie naturali tra colline verdi, terrazze sul fiume e villaggi ai piedi dell’Atlante vicino a Marrakech.",
        shortDesc: "Colline verdi, terrazze sul fiume e aria fresca di montagna a un’ora da Marrakech.",
        description: "Ai piedi dell’Alto Atlante, la Valle dell’Ourika offre un contrasto verde e luminoso rispetto alla città, tra villaggi berberi e scorci montani.",
        opportunities: ["Paesaggi verdi e luce limpida di montagna", "Villaggi tradizionali in terra e terrazze sul fiume", "Ideale per servizi di viaggio, coppie e famiglie"],
        visitorInfo: ["50–60 minuti da Marrakech", "Clima più fresco rispetto alla Medina", "Scarpe comode consigliate"],
        faqs: [{ q: "È fattibile in mezza giornata?", a: "Sì, perfetta per una gita fotografica rilassata di mezza giornata." }]
      },
      pt: {
        name: "Vale de Ourika", bookingLabel: "Vale de Ourika",
        seoTitle: "Ensaio no Vale de Ourika, Marrocos — Marrakech Photography",
        seoDesc: "Fotografia natural entre montanhas verdes, rios e vilarejos berberes a 1 hora de Marrakech.",
        shortDesc: "Montanhas verdes, terraços sobre o rio e ar fresco aos pés do Atlas.",
        description: "Aos pés do Alto Atlas, o Vale de Ourika cria um contraste verde e tranquilo com a cidade, unindo natureza, rios e arquitetura tradicional.",
        opportunities: ["Paisagens verdes com luz límpida de montanha", "Vilarejos de terra e vistas panorâmicas", "Perfeito para ensaios de viagem, casais e famílias"],
        visitorInfo: ["50–60 minutos de carro desde Marrakech", "Clima mais ameno que no centro", "Calçados confortáveis recomendados"],
        faqs: [{ q: "Dá para fazer em meio período?", a: "Sim, encaixa perfeitamente em um passeio fotográfico de meio dia." }]
      },
      zh: {
        name: "乌里卡山谷", bookingLabel: "乌里卡山谷",
        seoTitle: "摩洛哥乌里卡山谷自然旅拍 — Marrakech Photography",
        seoDesc: "距马拉喀什一小时车程的乌里卡山谷绿意溪流与柏柏尔山村自然旅拍。",
        shortDesc: "阿特拉斯山脚下的葱郁河谷、溪畔露台与清凉山风，距马拉喀什约一小时。",
        description: "位于高阿特拉斯山麓的乌里卡山谷绿意盎然，红土山村与清澈溪流勾勒出与老城截然不同的自然风光。",
        opportunities: ["清透山地光线下的绿意河谷", "传统柏柏尔村落与溪边露台", "非常适合旅拍、情侣与家庭出游"],
        visitorInfo: ["距马拉喀什约 50–60 分钟车程", "气温较市区更为凉爽宜人", "建议穿着轻便防滑鞋履"],
        faqs: [{ q: "半天时间够往返拍摄吗？", a: "完全足够，非常适合安排一场轻松的半日自然旅拍。" }]
      }
    },
    "atlas-mountains": {
      es: {
        name: "Montañas del Atlas", bookingLabel: "Montañas del Atlas",
        seoTitle: "Fotografía en las Montañas del Atlas, Marruecos — Marrakech Photography",
        seoDesc: "Sesiones épicas entre crestas del Alto Atlas, miradores panorámicos y valles tranquilos desde Marrakech.",
        shortDesc: "Crestas monumentales, pueblos de piedra y horizontes de montaña para sesiones inolvidables.",
        description: "El Alto Atlas ofrece escala cinematográfica: crestas escarpadas, valles de nogales y luz cristalina para parejas aventureras y reportajes de viaje.",
        opportunities: ["Panorámicas monumentales con gran profundidad", "Pueblos tradicionales de montaña con tonos tierra", "Atardeceres dramáticos sobre las cumbres"],
        visitorInfo: ["Entre 1 y 1,5 horas desde Marrakech según el valle", "Lleva ropa de abrigo ligera según la estación", "Ideal para sesiones de medio día o día completo"],
        faqs: [{ q: "¿Cuándo se ven las cumbres nevadas?", a: "Generalmente en invierno y principios de primavera, añadiendo un contraste espectacular." }]
      },
      de: {
        name: "Atlasgebirge", bookingLabel: "Atlasgebirge",
        seoTitle: "Fotoshooting im Atlasgebirge Marokko — Marrakech Photography",
        seoDesc: "Ausdrucksstarke Berg-Shootings im Hohen Atlas mit weiten Panoramen und ruhigen Tälern ab Marrakesch.",
        shortDesc: "Monumentale Gipfel, Steindörfer und klare Gebirgshorizonte für außergewöhnliche Bilder.",
        description: "Der Hohe Atlas beeindruckt mit filmischer Weite, traditionellen Bergdörfern und kristallklarem Licht — perfekt für Paare und Reisefotografie.",
        opportunities: ["Weite Gebirgspanoramen voller Tiefe", "Authentische Bergdörfer in warmen Erdtönen", "Dramatische Abendstimmung über den Gipfeln"],
        visitorInfo: ["Etwa 1 bis 1,5 Stunden ab Marrakesch", "Je nach Saison eine warme Schicht einpacken", "Ideal für Halb- oder Ganztagesshootings"],
        faqs: [{ q: "Wann liegt Schnee auf den Gipfeln?", a: "Meist im Winter und zeitigen Frühjahr — eine besonders eindrucksvolle Kulisse." }]
      },
      it: {
        name: "Montagne dell’Atlante", bookingLabel: "Montagne dell’Atlante",
        seoTitle: "Servizio Fotografico sulle Montagne dell’Atlante — Marrakech Photography",
        seoDesc: "Shooting panoramici tra le vette dell’Alto Atlante e villaggi berberi partendo da Marrakech.",
        shortDesc: "Vette maestose, villaggi in pietra e orizzonti montani per immagini dal respiro cinematografico.",
        description: "L’Alto Atlante regala scenari di grande respiro: creste scolpite, valli tranquille e luce cristallina per coppie e viaggiatori.",
        opportunities: ["Panorami montani di straordinaria profondità", "Villaggi tradizionali dai toni caldi", "Tramonti scenografici sulle cime"],
        visitorInfo: ["1 – 1,5 ore da Marrakech a seconda della valle", "Consigliato un capo caldo a seconda della stagione", "Ideale per mezza giornata o giornata intera"],
        faqs: [{ q: "Quando si vedono le cime innevate?", a: "In genere tra inverno e inizio primavera, con un contrasto splendido." }]
      },
      pt: {
        name: "Montanhas do Atlas", bookingLabel: "Montanhas do Atlas",
        seoTitle: "Ensaio nas Montanhas do Atlas, Marrocos — Marrakech Photography",
        seoDesc: "Ensaios cinematográficos entre as montanhas do Alto Atlas e vilarejos tradicionais saindo de Marrakech.",
        shortDesc: "Picos imponentes, vilarejos de pedra e horizontes de montanha para ensaios memoráveis.",
        description: "O Alto Atlas traz grandiosidade cinematográfica: vales serenos, vilarejos autênticos e luz nítida para casais e viajantes.",
        opportunities: ["Panoramas grandiosos com profundidade natural", "Vilarejos tradicionais em tons terrosos", "Pores do sol marcantes sobre as cordilheiras"],
        visitorInfo: ["1h a 1h30 de Marrakech conforme o vale", "Leve agasalho leve dependendo da época", "Ideal para meio período ou dia inteiro"],
        faqs: [{ q: "Quando há neve nos picos?", a: "Normalmente no inverno e início da primavera, criando um visual incrível." }]
      },
      zh: {
        name: "阿特拉斯山脉", bookingLabel: "阿特拉斯山脉",
        seoTitle: "摩洛哥阿特拉斯山脉风光人像旅拍 — Marrakech Photography",
        seoDesc: "从马拉喀什出发探索高阿特拉斯壮阔山脊、柏柏尔村落与辽阔山谷的电影感旅拍。",
        shortDesc: "壮阔山脊、石砌古村与清澈高原地平线，呈现史诗感摩洛哥大片。",
        description: "高阿特拉斯山脉拥有震撼的电影级尺度：巍峨山峰、核桃树谷与通透阳光，是情侣与旅拍爱好者的梦中取景地。",
        opportunities: ["层次深远的壮阔高山全景", "温暖大地色系的传统山间村落", "群峰之上的戏剧感日落云影"],
        visitorInfo: ["距马拉喀什约 1 至 1.5 小时车程", "视季节携带保暖外衣", "建议安排半天或全天深度拍摄"],
        faqs: [{ q: "什么季节可以看到雪顶？", a: "通常在冬季至初春，皑皑雪峰与红土山谷形成绝美对比。" }]
      }
    },
    "essaouira": {
      es: {
        name: "Essaouira", bookingLabel: "Essaouira",
        seoTitle: "Fotógrafo en Essaouira, Marruecos — Marrakech Photography | Oussama",
        seoDesc: "Sesiones junto al océano Atlántico, murallas históricas y medina blanca y azul de Essaouira.",
        shortDesc: "Brisa atlántica, medina blanca y azul, murallas históricas y playas abiertas al atardecer.",
        description: "A dos horas y media de Marrakech, Essaouira combina calma costera, fachadas encaladas con puertas azules y playas infinitas batidas por la brisa del Atlántico.",
        opportunities: ["Contraste luminoso entre blanco, azul y piedra costera", "Paseos románticos en playas amplias al atardecer", "Ambiente relajado y poético en murallas y puerto"],
        visitorInfo: ["Excursión de día completo desde Marrakech (2h30 cada trayecto)", "El viento atlántico da movimiento natural a vestidos y cabello", "Lleva una chaqueta ligera para el atardecer junto al mar"],
        faqs: [{ q: "¿Viajas a Essaouira para sesiones de pareja o boda?", a: "Sí, organizamos sesiones de día completo o bodas costeras en Essaouira." }]
      },
      de: {
        name: "Essaouira", bookingLabel: "Essaouira",
        seoTitle: "Fotograf in Essaouira, Marokko — Marrakech Photography | Oussama",
        seoDesc: "Küsten-Shootings am Atlantik, in der weiß-blauen Medina und an historischen Festungsmauern von Essaouira.",
        shortDesc: "Atlantikbrise, weiß-blaue Medina, alte Stadtmauern und weite Strände im Abendlicht.",
        description: "Rund zweieinhalb Stunden von Marrakesch entfernt verbindet Essaouira entspanntes Küstenflair, weiß getünchte Gassen und endlose Atlantikstrände.",
        opportunities: ["Frischer Kontrast aus Weiß, Blau und Naturstein", "Weite Strandspaziergänge im goldenen Abendlicht", "Poetische Stimmung an Festungsmauern und Hafen"],
        visitorInfo: ["Ganztagsausflug ab Marrakesch (ca. 2,5 Std. pro Strecke)", "Die Atlantikbrise bringt wunderbare Bewegung ins Bild", "Leichte Jacke für den Abend am Meer mitnehmen"],
        faqs: [{ q: "Reisen Sie für Shootings nach Essaouira?", a: "Ja, gern für Ganztagesshootings, Paare oder intime Hochzeiten am Meer." }]
      },
      it: {
        name: "Essaouira", bookingLabel: "Essaouira",
        seoTitle: "Fotografo a Essaouira, Marocco — Marrakech Photography | Oussama",
        seoDesc: "Servizi fotografici sull’Atlantico, tra la medina bianca e blu, le mura storiche e le spiagge di Essaouira.",
        shortDesc: "Brezza atlantica, medina bianca e blu, bastioni storici e spiagge infinite al tramonto.",
        description: "A due ore e mezza da Marrakech, Essaouira unisce calma costiera, vicoli bianchi con porte blu e grandi spiagge illuminate dal tramonto sull’oceano.",
        opportunities: ["Contrasto luminoso tra bianco, blu e pietra marina", "Passeggiate romantiche sulla spiaggia al tramonto", "Fascino autentico dei bastioni e del porto"],
        visitorInfo: ["Giornata intera da Marrakech (2h30 a tratta)", "La brezza atlantica dona movimento naturale agli abiti", "Consigliata una giacca leggera per la sera"],
        faqs: [{ q: "Ti sposti a Essaouira per shooting o matrimoni?", a: "Sì, organizziamo servizi di una giornata e matrimoni sulla costa." }]
      },
      pt: {
        name: "Essaouira", bookingLabel: "Essaouira",
        seoTitle: "Fotógrafo em Essaouira, Marrocos — Marrakech Photography | Oussama",
        seoDesc: "Ensaios à beira do Atlântico, na medina branca e azul, muralhas históricas e praias de Essaouira.",
        shortDesc: "Brisa atlântica, medina branca e azul, muralhas históricas e praias abertas ao pôr do sol.",
        description: "A cerca de 2h30 de Marrakech, Essaouira reúne charme costeiro, vielas brancas com portas azuis e praias extensas banhadas pela luz do Atlântico.",
        opportunities: ["Contraste luminoso de branco, azul e pedra histórica", "Caminhadas românticas na praia ao entardecer", "Atmosfera poética nas muralhas e no porto"],
        visitorInfo: ["Passeio de dia inteiro saindo de Marrakech (2h30 cada trecho)", "A brisa do oceano dá movimento natural às fotos", "Leve um casaco leve para o fim de tarde à beira-mar"],
        faqs: [{ q: "Você viaja para Essaouira para ensaios?", a: "Sim, realizamos ensaios de dia inteiro e casamentos na costa." }]
      },
      zh: {
        name: "索维拉海滨", bookingLabel: "索维拉海滨",
        seoTitle: "摩洛哥索维拉大西洋海滨旅拍 — Marrakech Photography | Oussama",
        seoDesc: "摩洛哥索维拉蓝白古城、历史海防城墙与大西洋日落海滩浪漫旅拍。",
        shortDesc: "大西洋海风、蓝白老城、古海防城墙与开阔日落海滩。",
        description: "距马拉喀什约两小时半车程，索维拉将松弛的海滨气息、蓝白门窗老城与一望无际的大西洋海岸完美融合。",
        opportunities: ["白墙、海蓝木门与古石城墙的清爽配色", "大西洋日落海滩的浪漫漫步大片", "极具诗意的港口、城墙与海鸥画面"],
        visitorInfo: ["建议从马拉喀什安排全天往返拍摄（单程约 2.5 小时）", "海风能让裙摆与发丝充满灵动美感", "傍晚海风微凉，建议携带薄外套"],
        faqs: [{ q: "可以赴索维拉拍摄情侣或海边婚礼吗？", a: "可以，支持索维拉全天旅拍及海滨目的地婚礼。" }]
      }
    }
  };

  function applyToContent(contentObj) {
    if (!contentObj) return;
    (contentObj.SERVICES || []).forEach((svc) => {
      const tr = SERVICE_DATA[svc.slug];
      if (!tr) return;
      Object.keys(tr).forEach((lang) => {
        const entry = tr[lang];
        svc.bookingLabel = svc.bookingLabel || {};
        svc.bookingLabel[lang] = entry.bookingLabel || entry.name;
        svc[lang] = {
          name: entry.name,
          seoTitle: entry.seoTitle,
          seoDesc: entry.seoDesc,
          shortDesc: entry.shortDesc,
          lead: entry.lead,
          included: entry.included,
          faqs: entry.faqs
        };
      });
    });
    (contentObj.LOCATIONS || []).forEach((loc) => {
      const tr = LOCATION_DATA[loc.slug];
      if (!tr) return;
      Object.keys(tr).forEach((lang) => {
        const entry = tr[lang];
        loc.bookingLabel = loc.bookingLabel || {};
        loc.bookingLabel[lang] = entry.bookingLabel || entry.name;
        loc[lang] = {
          name: entry.name,
          seoTitle: entry.seoTitle,
          seoDesc: entry.seoDesc,
          shortDesc: entry.shortDesc,
          description: entry.description,
          opportunities: entry.opportunities,
          visitorInfo: entry.visitorInfo,
          faqs: entry.faqs
        };
      });
    });
  }

  if (typeof window !== "undefined" && window.SITE_CONTENT) {
    applyToContent(window.SITE_CONTENT);
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { applyToContent, SERVICE_DATA, LOCATION_DATA };
  } else {
    root.SITE_CONTENT_I18N = { applyToContent, SERVICE_DATA, LOCATION_DATA };
  }
})(typeof window !== "undefined" ? window : globalThis);
