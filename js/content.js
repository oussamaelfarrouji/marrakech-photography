/**
 * MARRAKECH PHOTOGRAPHY — Dedicated SEO Services (9) & Locations (7)
 * Full English, French, and Arabic editorial content.
 * Uses only original photographs from photos/ and custom quotation model (zero invented prices).
 */
(function (root) {
  const SERVICES = [
    {
      slug: "wedding-photography",
      bookingLabel: { en: "Wedding Photography", fr: "Photographie de mariage", ar: "تصوير الأعراس" },
      hero: "photos/couples/candlelit-couples/04.jpg",
      relatedSeries: ["emerald-riad-vows", "candlelit-couples", "marrakech-soiree", "noir-evening-gowns"],
      suitableLocations: ["palmeraie", "marrakech-medina", "agafay-desert", "marrakech-gardens-and-palaces"],
      en: {
        name: "Wedding Photography",
        seoTitle: "Wedding Photographer Marrakech — Destination & Riad Weddings | Marrakech Photography",
        seoDesc: "Documentary and editorial wedding photography in Marrakech, Morocco by Oussama. Intimate riad weddings, Palmeraie celebrations, and Agafay Desert ceremonies.",
        shortDesc: "Intimate riad ceremonies, Palmeraie garden weddings, and multi-day destination celebrations photographed with calm documentary restraint.",
        lead: "From morning preparations in a quiet courtyard riad to candlelit dinner beneath Marrakech palms, every moment is documented naturally without turning your wedding day into a stiff production.",
        included: [
          "Pre-wedding planning call covering light timing, ceremony flow, and family groupings",
          "Discreet, unforced documentary coverage paired with relaxed couple portraits",
          "Flexible half-day, full-day, or multi-day destination coverage across Marrakech and Morocco",
          "Individually edited high-resolution gallery delivered online for easy sharing with guests"
        ],
        faqs: [
          { q: "Do you photograph multi-day destination weddings in Marrakech?", a: "Yes. Coverage can include welcome dinners in the Medina, the ceremony in the Palmeraie or Agafay Desert, and farewell brunches." },
          { q: "How do we receive a wedding photography quote?", a: "Every wedding has its own schedule and guest count. Share your date, venue, and coverage hours via WhatsApp for a tailored quotation." }
        ]
      },
      fr: {
        name: "Photographie de mariage",
        seoTitle: "Photographe Mariage Marrakech — Riads, Palmeraie & Désert | Marrakech Photography",
        seoDesc: "Photographe de mariage à Marrakech par Oussama. Reportage naturel et éditorial pour mariages en riad, Palmeraie et désert d’Agafay.",
        shortDesc: "Cérémonies intimes en riad, mariages dans la Palmeraie et célébrations sur plusieurs jours capturés avec naturel.",
        lead: "Des préparatifs du matin dans un riad paisible au dîner aux chandelles sous les palmiers, chaque instant est raconté avec justesse et discrétion.",
        included: [
          "Appel de préparation autour de la lumière, du déroulé et des moments clés",
          "Reportage documentaire discret allié à des portraits de couple naturels",
          "Couverture modulable : demi-journée, journée complète ou mariage sur plusieurs jours",
          "Galerie haute résolution retouchée avec soin et livrée en ligne"
        ],
        faqs: [
          { q: "Couvrez-vous les mariages sur plusieurs jours à Marrakech ?", a: "Oui, du dîner de bienvenue dans la Médina à la cérémonie en Palmeraie ou à Agafay jusqu’au brunch du lendemain." },
          { q: "Comment obtenir un devis mariage ?", a: "Envoyez votre date, le lieu et le temps de présence souhaité sur WhatsApp pour recevoir un devis personnalisé." }
        ]
      },
      ar: {
        name: "تصوير الأعراس",
        seoTitle: "تصوير الأعراس في مراكش — مصور حفلات زفاف | مراكش فوتوغرافي",
        seoDesc: "تصوير حفلات الزفاف في مراكش والمغرب مع أسامة. توثيق طبيعي وراقٍ لأعراس الرياضات وواحة النخيل وصحراء أكفاي.",
        shortDesc: "توثيق هادئ وطبيعي لحفلات الزفاف في رياضات مراكش، واحة النخيل، والاحتفالات الممتدة لعدة أيام.",
        lead: "من تحضيرات الصباح في فناء الرياض إلى عشاء الشموع تحت النخيل، نُوثّق يومك بعفوية وذوق رفيع دون تصنّع.",
        included: [
          "جلسة تنسيق مسبقة حول توقيت الإضاءة ومسار الحفل واللحظات الأهم",
          "تغطية توثيقية هادئة تجمع بين العفوية وصور الثنائي الطبيعية",
          "مرونة في التغطية: نصف يوم، يوم كامل أو عدة أيام داخل مراكش والمغرب",
          "تسليم معرض إلكتروني خاص بصور عالية الدقة معدّلة بعناية"
        ],
        faqs: [
          { q: "هل تغطي حفلات الزفاف الممتدة لعدة أيام في مراكش؟", a: "نعم، يمكن تغطية عشاء الترحيب، يوم الزفاف الرئيسي، وفعاليات اليوم التالي في مراكش أو صحراء أكفاي." },
          { q: "كيف أحصل على عرض سعر لتصوير الزفاف؟", a: "شارك التاريخ والموقع وساعات التغطية عبر واتساب للحصول على عرض سعر مخصص." }
        ]
      }
    },

    {
      slug: "couple-photoshoots",
      bookingLabel: { en: "Couple Photoshoot", fr: "Séance photo couple", ar: "جلسة تصوير أزواج" },
      hero: "photos/couples/candlelit-couples/01.jpg",
      relatedSeries: ["koutoubia-medina-walk", "ben-youssef-romance", "emerald-riad-vows", "candlelit-couples", "golden-hour-terrace"],
      suitableLocations: ["marrakech-medina", "agafay-desert", "palmeraie", "marrakech-gardens-and-palaces"],
      en: {
        name: "Couple Photoshoots",
        seoTitle: "Couple Photoshoot Marrakech — Honeymoon & Engagement Photographer",
        seoDesc: "Book a natural couple photoshoot in Marrakech Medina, Agafay Desert, or Palmeraie with local photographer Oussama. Request a personalized quotation on WhatsApp.",
        shortDesc: "Natural, editorial sessions for couples, honeymooners, and anniversaries in Marrakech’s Medina, riads, gardens, or Agafay Desert.",
        lead: "Whether you are celebrating a honeymoon, anniversary, or simply traveling through Morocco together, a couple session in Marrakech feels like an unhurried walk through beautiful light.",
        included: [
          "Route planning around Marrakech’s quietest morning corners or golden sunset light",
          "Wardrobe and color palette advice tailored to terracotta walls or desert horizons",
          "Gentle, natural movement direction so nothing feels awkward or over-posed",
          "Edited high-resolution gallery delivered online"
        ],
        faqs: [
          { q: "We feel shy in front of the camera — is that okay?", a: "Almost every couple says that. Sessions start calmly with simple walking and conversation prompts so you relax quickly." },
          { q: "Can we combine the Medina and Agafay Desert?", a: "Yes. Many couples shoot morning portraits in the Medina or their riad and head to Agafay for golden sunset light." }
        ]
      },
      fr: {
        name: "Séances photo couple",
        seoTitle: "Shooting Photo Couple Marrakech — Lune de miel & Fiançailles",
        seoDesc: "Séance photo couple à Marrakech (Médina, désert d’Agafay, Palmeraie) avec Oussama. Photos naturelles et intemporelles. Devis personnalisé sur WhatsApp.",
        shortDesc: "Séances naturelles et élégantes pour couples, lunes de miel et anniversaires dans la Médina, les jardins ou le désert d’Agafay.",
        lead: "Voyage de noces, fiançailles ou escapade à deux au Maroc : la séance se déroule comme une balade calme au fil des plus belles lumières de Marrakech.",
        included: [
          "Choix du parcours selon les ruelles calmes du matin ou la lumière dorée du soir",
          "Conseils de tenues et harmonies de couleurs adaptées au décor marocain",
          "Direction douce et naturelle, sans poses figées",
          "Galerie en ligne haute résolution soigneusement retouchée"
        ],
        faqs: [
          { q: "Nous ne sommes pas habitués à poser, est-ce un problème ?", a: "Pas du tout. La séance commence en douceur par des mouvements simples pour que vous vous sentiez vite à l’aise." },
          { q: "Peut-on combiner Médina et désert d’Agafay ?", a: "Oui, il est tout à fait possible de combiner une séance matinale en Médina et un coucher de soleil à Agafay." }
        ]
      },
      ar: {
        name: "جلسات تصوير الأزواج",
        seoTitle: "جلسة تصوير أزواج في مراكش — شهر العسل والخطوبة | مراكش فوتوغرافي",
        seoDesc: "احجز جلسة تصوير أزواج طبيعية في المدينة العتيقة أو صحراء أكفاي أو النخيل مع المصور أسامة في مراكش. اطلب عرض سعر مخصص عبر واتساب.",
        shortDesc: "جلسات طبيعية وراقية للأزواج وشهر العسل والذكرى السنوية في أزقة مراكش، الرياضات، أو صحراء أكفاي.",
        lead: "سواء كنتما في شهر العسل أو رحلة خاصة إلى المغرب، صُممت جلسة الأزواج لتشعر وكأنها نزهة هادئة في أجمل إضاءة بمراكش.",
        included: [
          "اختيار مسار هادئ يوافق ضوء الصباح الناعم أو غروب الشمس الذهبي",
          "نصائح لتنسيق ألوان الملابس مع جدران مراكش الدافئة أو الصحراء",
          "توجيه طبيعي وبسيط للحركة دون أي تكلف",
          "معرض إلكتروني عالي الدقة معدّل بألوان طبيعية"
        ],
        faqs: [
          { q: "نشعر بالخجل أمام الكاميرا، هل هذا طبيعي؟", a: "نعم تمامًا؛ نبدأ بهدوء وبحركات طبيعية بسيطة لتنسيا وجود الكاميرا خلال دقائق." },
          { q: "هل يمكن الجمع بين المدينة العتيقة وصحراء أكفاي؟", a: "نعم، يمكن تنظيم جلسة صباحية في المدينة أو الرياض وجلسة غروب في صحراء أكفاي." }
        ]
      }
    },

    {
      slug: "maternity-photography",
      bookingLabel: { en: "Maternity Photoshoot", fr: "Séance photo grossesse", ar: "تصوير الحمل" },
      hero: "photos/personal-brand/emerald-ivory/01.jpg",
      relatedSeries: ["emerald-ivory", "moorish-arch-duo", "golden-hour-terrace"],
      suitableLocations: ["marrakech-gardens-and-palaces", "palmeraie", "agafay-desert", "marrakech-medina"],
      en: {
        name: "Maternity Photography",
        seoTitle: "Maternity Photographer Marrakech — Babymoon Photoshoot in Morocco",
        seoDesc: "Calm, elegant maternity photography in Marrakech by Oussama. Photographed in private riads, serene gardens, Palmeraie, or Agafay Desert.",
        shortDesc: "Unhurried, tender maternity and babymoon sessions paced for comfort in private riads, quiet gardens, or sunset desert light.",
        lead: "A babymoon in Marrakech is a remarkable chapter to preserve. Every maternity session is planned with comfort first—minimal walking, gentle light, and serene settings where you feel completely at ease.",
        included: [
          "Comfort-first location planning (private riad courtyard, garden shade, or easy-access Agafay viewpoint)",
          "Styling notes for flowing silhouettes and timeless neutral palettes",
          "Solo portraits and warm partner photographs at a relaxed pace",
          "Retouched high-resolution photographs delivered privately online"
        ],
        faqs: [
          { q: "Which locations require the least walking?", a: "Private riad courtyards, boutique hotels in the Palmeraie, and selected Agafay Desert overlooks offer stunning light with minimal walking." },
          { q: "When is the best stage for a maternity shoot?", a: "Most mothers-to-be choose between weeks 26 and 34, whenever they feel most comfortable traveling." }
        ]
      },
      fr: {
        name: "Photographie de grossesse",
        seoTitle: "Photographe Grossesse Marrakech — Séance Babymoon au Maroc",
        seoDesc: "Séance photo grossesse douce et élégante à Marrakech avec Oussama : riad privé, jardins, Palmeraie ou désert d’Agafay. Devis sur mesure via WhatsApp.",
        shortDesc: "Séances grossesse et babymoon apaisantes, organisées autour de votre confort dans un riad, un jardin ou au coucher du soleil.",
        lead: "Une babymoon à Marrakech mérite des images douces et intemporelles. Chaque séance grossesse privilégie votre confort : peu de marche, lumière flatteuse et cadres sereins.",
        included: [
          "Choix de lieux faciles d’accès (patio de riad, jardin ombragé ou point de vue à Agafay)",
          "Conseils de tenues fluides et teintes naturelles intemporelles",
          "Portraits solo et moments tendres à deux à votre rythme",
          "Galerie privée haute résolution retouchée avec délicatesse"
        ],
        faqs: [
          { q: "Quels lieux demandent le moins de marche ?", a: "Votre riad, les jardins privés de la Palmeraie ou certains points de vue d’Agafay permettent une séance magnifique sans fatigue." },
          { q: "À quel stade réaliser la séance grossesse ?", a: "En général entre la 26e et la 34e semaine, selon votre confort." }
        ]
      },
      ar: {
        name: "تصوير الحمل",
        seoTitle: "تصوير الحمل في مراكش — جلسة تصوير أمومة في المغرب | مراكش فوتوغرافي",
        seoDesc: "جلسات تصوير حمل هادئة وراقية في مراكش مع أسامة في الرياضات والحدائق والنخيل وصحراء أكفاي. اطلب عرض سعر مخصص عبر واتساب.",
        shortDesc: "جلسات تصوير حمل هادئة ومريحة مصممة بعناية في الرياضات الخاصة، الحدائق الهادئة، أو ضوء الغروب.",
        lead: "توثيق مرحلة الحمل في أجواء مراكش الدافئة تجربة لا تُنسى. تُخطط الجلسة براحتك أولًا، بأقل قدر من المشي وفي إضاءة ناعمة ومريحة.",
        included: [
          "اختيار مواقع مريحة وسهلة الوصول مثل فناء الرياض أو واحة النخيل أو إطلالة أكفاي",
          "نصائح للملابس المريحة والألوان الهادئة المناسبة للتصوير",
          "صور فردية ولقطات دافئة مع الشريك بإيقاع مريح",
          "تسليم صور عالية الدقة معدّلة بعناية عبر معرض خاص"
        ],
        faqs: [
          { q: "ما هي الأماكن الأقل إجهادًا للتصوير؟", a: "الرياضات الخاصة، حدائق النخيل، ونقاط مختارة في أكفاي تمنح إضاءة رائعة دون مشي طويل." },
          { q: "ما هو التوقيت الأفضل لجلسة تصوير الحمل؟", a: "غالبًا بين الأسبوع 26 و34، أو أي وقت تشعرين فيه بالراحة أثناء السفر." }
        ]
      }
    },

    {
      slug: "proposal-photography",
      bookingLabel: { en: "Proposal Photography", fr: "Demande en mariage", ar: "تصوير طلب الزواج" },
      hero: "photos/couples/candlelit-couples/02.jpg",
      relatedSeries: ["emerald-riad-vows", "koutoubia-medina-walk", "candlelit-couples", "velvet-tailoring", "botanical-twilight"],
      suitableLocations: ["agafay-desert", "marrakech-gardens-and-palaces", "palmeraie", "marrakech-medina"],
      en: {
        name: "Proposal Photography",
        seoTitle: "Proposal Photographer Marrakech — Surprise Engagement in Morocco",
        seoDesc: "Discreet surprise proposal photography in Marrakech and Agafay Desert by Oussama. Full coordination before the moment plus post-proposal engagement portraits.",
        shortDesc: "Carefully coordinated surprise proposal coverage in Marrakech riads, gardens, or Agafay Desert—capturing the genuine reaction and portraits right after.",
        lead: "A surprise proposal happens once. We coordinate every discreet detail ahead of time—exact spot, sun direction, timing signal, and positioning—so you stay fully in the moment while every emotion is captured.",
        included: [
          "Private WhatsApp planning for location, exact cue, and discreet photographer placement",
          "Unobtrusive capture of the proposal and genuine immediate reactions",
          "Relaxed celebratory engagement portraits right afterward in the same golden light",
          "Fast sneak-peek selection followed by your full high-resolution gallery"
        ],
        faqs: [
          { q: "How do you keep the surprise hidden?", a: "We arrange a natural cover story or discreet vantage point ahead of time and coordinate discreetly via WhatsApp location pins before you arrive." },
          { q: "Where are the most private proposal spots near Marrakech?", a: "Private Agafay Desert hills at sunset, secluded riad rooftops, and quiet corners of the Palmeraie work wonderfully." }
        ]
      },
      fr: {
        name: "Demande en mariage",
        seoTitle: "Photographe Demande en Mariage Marrakech & Désert d’Agafay",
        seoDesc: "Photographe discret pour demande en mariage surprise à Marrakech et dans le désert d’Agafay avec Oussama. Coordination complète et séance fiançailles.",
        shortDesc: "Coordination discrète de votre demande en mariage surprise à Marrakech ou à Agafay, suivie de portraits de fiançailles dans la même lumière.",
        lead: "Une demande en mariage ne se rejoue pas. Nous préparons chaque détail en amont — endroit exact, direction du soleil et signal discret — afin de capturer l’émotion vraie.",
        included: [
          "Organisation confidentielle sur WhatsApp : repérage, placement discret et signal",
          "Capture discrète de l’instant et des réactions spontanées",
          "Séance portraits de fiançailles juste après dans la lumière dorée",
          "Premières images rapidement suivies de la galerie complète en haute résolution"
        ],
        faqs: [
          { q: "Comment préserver l’effet de surprise ?", a: "Nous choisissons ensemble un emplacement discret et coordonnons l’arrivée en toute simplicité via WhatsApp." },
          { q: "Quels lieux offrent le plus d’intimité ?", a: "Les collines du désert d’Agafay au coucher du soleil, une terrasse de riad privée ou un coin calme de la Palmeraie." }
        ]
      },
      ar: {
        name: "تصوير طلب الزواج",
        seoTitle: "تصوير طلب الزواج في مراكش وصحراء أكفاي | مراكش فوتوغرافي",
        seoDesc: "توثيق مفاجئ وسري للحظة طلب الزواج في مراكش أو صحراء أكفاي مع المصور أسامة، يتبعه جلسة صور خطوبة في نفس الإضاءة.",
        shortDesc: "تخطيط سري ودقيق للحظة طلب الزواج في رياضات مراكش أو صحراء أكفاي، مع جلسة صور عفوية بعدها مباشرة.",
        lead: "لحظة طلب الزواج لا تتكرر. ننسّق مسبقًا كل التفاصيل بسرّية — الموقع الدقيق، زاوية الشمس، وإشارة اللحظة — لتعيش اللحظة بالكامل بينما نُوثّق كل مشاعرها.",
        included: [
          "تخطيط خاص وسري عبر واتساب لاختيار الموقع وتحديد الإشارة وموقع المصور",
          "توثيق غير ملحوظ للحظة الطلب وردود الفعل الحقيقية",
          "جلسة صور خطوبة مريحة مباشرة بعد اللحظة في نفس الإضاءة الذهبية",
          "تسليم سريع للقطات مختارة متبوعة بالمعرض الكامل عالي الدقة"
        ],
        faqs: [
          { q: "كيف نحافظ على المفاجأة دون أن تلاحظ شريكتي؟", a: "ننسق نقطة اللقاء والوقوف المسبق عبر موقع واتساب، وأكون في مكان طبيعي غير ملفت للانتباه." },
          { q: "ما أفضل الأماكن الهادئة لطلب الزواج قرب مراكش؟", a: "تلال صحراء أكفاي عند الغروب، سطح رياض خاص، أو زاوية هادئة في واحة النخيل." }
        ]
      }
    },

    {
      slug: "family-photography",
      bookingLabel: { en: "Family Photoshoot", fr: "Séance photo famille", ar: "تصوير العائلات" },
      hero: "photos/events/marrakech-soiree/01.jpg",
      relatedSeries: ["marrakech-soiree", "amber-table-stories", "moorish-arch-duo"],
      suitableLocations: ["marrakech-gardens-and-palaces", "palmeraie", "marrakech-medina", "ourika-valley"],
      en: {
        name: "Family Photography",
        seoTitle: "Family Photographer Marrakech — Natural Family Photoshoots in Morocco",
        seoDesc: "Relaxed family photography in Marrakech by Oussama. Warm, natural portraits for traveling families, multi-generational gatherings, and Marrakech residents.",
        shortDesc: "Warm, patient family sessions designed around kids’ energy—capturing genuine connection in gardens, riads, or palm groves.",
        lead: "The best family photographs capture how everyone actually feels together—not forced smiles in a row. Sessions move at your family’s natural rhythm so children stay comfortable and engaged.",
        included: [
          "Kid-friendly locations with open space, shade, and room to explore",
          "Mix of relaxed group portraits, parent-child moments, and candid interactions",
          "Flexible timing around younger children’s schedules and softer light",
          "High-resolution edited gallery easy to share across generations"
        ],
        faqs: [
          { q: "What if young kids don’t want to sit still?", a: "That’s completely expected. We keep sessions playful and moving so real laughter and natural expressions shine through." },
          { q: "Can we photograph a multi-generational family trip?", a: "Yes. We routinely organize full-group portraits alongside individual family combinations." }
        ]
      },
      fr: {
        name: "Photographie de famille",
        seoTitle: "Photographe Famille Marrakech — Séance Photo Naturelle au Maroc",
        seoDesc: "Séance photo famille à Marrakech avec Oussama. Images vivantes et chaleureuses dans les jardins, riads ou la Palmeraie. Devis personnalisé.",
        shortDesc: "Séances familiales patientes et vivantes adaptées au rythme des enfants, dans un jardin, un riad ou la Palmeraie.",
        lead: "Les meilleures photos de famille reflètent votre complicité réelle plutôt que des sourires figés. La séance suit le rythme des enfants pour des souvenirs authentiques.",
        included: [
          "Lieux adaptés aux familles avec espace, ombre et calme",
          "Portraits de groupe, duos parents-enfants et instants pris sur le vif",
          "Horaires souples selon le rythme des plus jeunes et la belle lumière",
          "Galerie haute résolution facile à partager avec toute la famille"
        ],
        faqs: [
          { q: "Et si les enfants ne tiennent pas en place ?", a: "C’est parfait ainsi : les séances restent dynamiques et ludiques pour capter des sourires sincères." },
          { q: "Photographiez-vous les grandes réunions de famille ?", a: "Oui, nous organisons photos de groupe et portraits par sous-famille en toute fluidité." }
        ]
      },
      ar: {
        name: "تصوير العائلات",
        seoTitle: "تصوير العائلات في مراكش — جلسة عائلية طبيعية | مراكش فوتوغرافي",
        seoDesc: "جلسات تصوير عائلية دافئة ومريحة في مراكش مع أسامة في الحدائق والرياضات والنخيل. صور عفوية لجميع أفراد العائلة.",
        shortDesc: "جلسات عائلية دافئة ومرنة تراعي راحة الأطفال، وتوثق الترابط الحقيقي في الحدائق والرياضات وواحة النخيل.",
        lead: "أجمل الصور العائلية هي التي تعكس دفء العلاقة الحقيقية لا الابتسامات المصطنعة. تسير الجلسة بإيقاع مريح يناسب الأطفال والكبار.",
        included: [
          "أماكن واسعة ومظللة ومناسبة للأطفال والعائلات",
          "مزيج من الصور الجماعية واللقطات العفوية الدافئة بين الآباء والأبناء",
          "توقيت مرن يراعي أوقات الأطفال والإضاءة اللطيفة",
          "معرض إلكتروني عالي الدقة يسهل مشاركته مع جميع أفراد العائلة"
        ],
        faqs: [
          { q: "ماذا لو لم يرغب الأطفال في الجلوس ساكنين؟", a: "هذا طبيعي جدًا، نعتمد الحركة واللعب الخفيف لالتقاط الضحكات والتعابير الصادقة." },
          { q: "هل تصورون العائلات الكبيرة متعددة الأجيال؟", a: "نعم، ننسق صورًا جماعية شاملة إلى جانب صور لكل أسرة على حدة." }
        ]
      }
    },

    {
      slug: "portrait-photography",
      bookingLabel: { en: "Portrait Photography", fr: "Portrait", ar: "تصوير البورتريه" },
      hero: "photos/portraits/banquette-rose/01.jpg",
      relatedSeries: ["banquette-rose", "candlelight-fez-portraits", "atlas-rooftop-light", "chiaroscuro-studio-portraits", "moorish-arch-duo", "men-of-marrakech"],
      suitableLocations: ["marrakech-medina", "marrakech-gardens-and-palaces", "palmeraie", "agafay-desert"],
      en: {
        name: "Portrait Photography",
        seoTitle: "Portrait Photographer Marrakech — Personal Brand & Editorial Portraits",
        seoDesc: "Editorial portraits, solo traveler shoots, and personal brand photography in Marrakech by Oussama. Natural light, calm direction, custom quotation.",
        shortDesc: "Editorial solo portraits, creative headshots, and personal brand sessions in natural Marrakech light.",
        lead: "Whether you are a solo traveler wanting meaningful portraits in Morocco, an artist, or a founder refreshing your personal brand, every portrait session focuses on quiet presence and honest light.",
        included: [
          "Direction tailored to your purpose—editorial, personal brand, creative, or travel portrait",
          "Location curation across Marrakech architecture, riads, studios, or desert light",
          "Calm pacing with room for outfit variations",
          "Finely edited high-resolution portraits ready for web, print, or press"
        ],
        faqs: [
          { q: "Can I change outfits during a portrait session?", a: "Yes. Depending on the session length, bringing one or two complementary outfits adds great variety." },
          { q: "Do you shoot portraits for Moroccan residents and professionals?", a: "Yes—founders, designers, artists, and professionals in Marrakech regularly book personal brand and portrait sessions." }
        ]
      },
      fr: {
        name: "Portrait & Marque personnelle",
        seoTitle: "Photographe Portrait Marrakech — Portraits Éditoriaux & Marque Personnelle",
        seoDesc: "Portraits éditoriaux, voyageurs solo et marque personnelle à Marrakech avec Oussama. Lumière naturelle et direction calme.",
        shortDesc: "Portraits individuels éditoriaux, portraits créatifs et marque personnelle en lumière naturelle à Marrakech.",
        lead: "Voyageur solo, artiste ou entrepreneur souhaitant des images justes et intemporelles : chaque séance portrait privilégie une présence naturelle et une belle lumière.",
        included: [
          "Direction adaptée à votre objectif : portrait éditorial, marque personnelle ou souvenir de voyage",
          "Sélection de décors entre architecture marrakchie, riads, studio ou désert",
          "Rythme posé permettant des changements de tenue",
          "Portraits haute résolution retouchés pour le web, la presse ou le tirage"
        ],
        faqs: [
          { q: "Puis-je prévoir plusieurs tenues ?", a: "Oui, selon la durée choisie, une ou deux tenues complémentaires enrichissent la série." },
          { q: "Travaillez-vous aussi avec les résidents et professionnels à Marrakech ?", a: "Oui, de nombreux créateurs, architectes et fondateurs basés à Marrakech font appel au studio." }
        ]
      },
      ar: {
        name: "تصوير البورتريه",
        seoTitle: "مصور بورتريه في مراكش — صور شخصية وعلامة تجارية | مراكش فوتوغرافي",
        seoDesc: "تصوير بورتريه تحريري وصور شخصية للمسافرين والمبدعين ورواد الأعمال في مراكش مع أسامة بإضاءة طبيعية.",
        shortDesc: "صور بورتريه فردية، صور مهنية، وتصوير العلامة الشخصية في إضاءة مراكش الطبيعية.",
        lead: "سواء كنت مسافرًا بمفردك وتريد صورًا استثنائية في المغرب، أو مبدعًا ورائد أعمال تبحث عن صور شخصية راقية، نركز على حضور طبيعي وإضاءة صادقة.",
        included: [
          "توجيه مناسب لهدفك: بورتريه تحريري، علامة شخصية، أو صور سفر فردية",
          "اختيار مواقع مميزة بين معمار مراكش والرياضات أو الصحراء",
          "إيقاع هادئ يتيح تنويع الإطلالات والملابس",
          "تسليم صور بورتريه عالية الدقة معدّلة بعناية"
        ],
        faqs: [
          { q: "هل يمكنني تغيير الملابس أثناء جلسة البورتريه؟", a: "نعم، بحسب مدة الجلسة يمكن إحضار إطلالة ثانية لإضافة تنوّع جميل للصور." },
          { q: "هل تقدم جلسات بورتريه للمقيمين والمهنيين في مراكش؟", a: "نعم، نعمل مع رواد الأعمال والفنانين والمهنيين المقيمين في مراكش والمغرب." }
        ]
      }
    },

    {
      slug: "event-photography",
      bookingLabel: { en: "Event Photography", fr: "Événement", ar: "تصوير الفعاليات" },
      hero: "photos/events/marrakech-soiree/03.jpg",
      relatedSeries: ["medina-dinner-nights", "palmeraie-desert-safari", "marrakech-soiree", "amber-table-stories", "noir-evening-gowns"],
      suitableLocations: ["marrakech-medina", "palmeraie", "agafay-desert", "marrakech-gardens-and-palaces"],
      en: {
        name: "Event Photography",
        seoTitle: "Event Photographer Marrakech — Private Dinners, Retreats & Celebrations",
        seoDesc: "Discreet editorial event photography in Marrakech for private celebrations, birthday dinners, retreats, and brand gatherings by Oussama.",
        shortDesc: "Atmosphere-led coverage of milestone birthdays, wellness retreats, desert dinners, and private gatherings in Marrakech.",
        lead: "Marrakech hosts unforgettable gatherings—from candlelit riad dinners and desert camp nights to retreats and corporate summits. Coverage captures the architecture, table details, and human warmth without intruding.",
        included: [
          "Full atmosphere coverage: venue, decor details, candid guest moments, and key speeches",
          "Adaptable low-light and natural-light coverage for evening dinners and desert camps",
          "Prompt delivery of select highlights for immediate sharing alongside the full gallery"
        ],
        faqs: [
          { q: "Do you photograph private birthday dinners and Agafay desert events?", a: "Yes—private celebrations, milestone dinners, retreats, and desert camp gatherings are a regular part of our work." },
          { q: "How do we get a quotation for event coverage?", a: "Share your event date, venue, approximate guest count, and hours needed via WhatsApp." }
        ]
      },
      fr: {
        name: "Photographie événementielle",
        seoTitle: "Photographe Événementiel Marrakech — Dîners Privés, Retraites & Soirées",
        seoDesc: "Reportage événementiel éditorial à Marrakech : anniversaires, retraites, dîners dans le désert d’Agafay et événements de marque avec Oussama.",
        shortDesc: "Couverture sensible et discrète d’anniversaires, retraites, dîners à Agafay et réceptions privées à Marrakech.",
        lead: "Dîners aux chandelles en riad, soirées dans le désert ou retraites bien-être : le reportage capture les lieux, les détails et la chaleur humaine en toute discrétion.",
        included: [
          "Couverture complète : lieu, scénographie, moments pris sur le vif et temps forts",
          "Maîtrise de la lumière naturelle comme des ambiances tamisées du soir",
          "Première sélection rapide suivie de la galerie complète en haute résolution"
        ],
        faqs: [
          { q: "Couvrez-vous les dîners d’anniversaire et soirées à Agafay ?", a: "Oui, nous photographions régulièrement des célébrations privées, retraites et soirées dans le désert." },
          { q: "Comment obtenir un devis événementiel ?", a: "Indiquez la date, le lieu et la durée sur WhatsApp pour recevoir une proposition sur mesure." }
        ]
      },
      ar: {
        name: "تصوير الفعاليات",
        seoTitle: "مصور فعاليات في مراكش — حفلات خاصة ومناسبات | مراكش فوتوغرافي",
        seoDesc: "تصوير الفعاليات والحفلات الخاصة وعشاء الصحراء واللقاءات المهنية في مراكش بأسلوب تحريري هادئ مع أسامة.",
        shortDesc: "تغطية راقية للحفلات الخاصة، أعياد الميلاد، الخلوات، وعشاء صحراء أكفاي والفعاليات المهنية.",
        lead: "نوثق أجواء الفعالية وتفاصيل الديكور والضيوف واللحظات الإنسانية بسلاسة ودون إزعاج الحاضرين.",
        included: [
          "تغطية شاملة للمكان والتفاصيل واللقطات العفوية للضيوف واللحظات الرئيسية",
          "احترافية في الإضاءة الطبيعية والإضاءة المسائية الخافتة",
          "تسليم سريع لمختارات أولية متبوعة بالمعرض الكامل عالي الدقة"
        ],
        faqs: [
          { q: "هل تغطي الحفلات الخاصة وعشاء صحراء أكفاي؟", a: "نعم، نغطي باستمرار الحفلات الخاصة واللقاءات والفعاليات في الرياضات وصحراء أكفاي." },
          { q: "كيف أطلب عرض سعر لتصوير فعالية؟", a: "أرسل التاريخ والموقع وساعات التغطية عبر واتساب للحصول على عرض سعر مخصص." }
        ]
      }
    },

    {
      slug: "commercial-photography",
      bookingLabel: { en: "Commercial Photography", fr: "Photographie commerciale", ar: "تصوير تجاري" },
      hero: "photos/editorial/velvet-tailoring/01.jpg",
      relatedSeries: ["morocco-automotive-campaign", "riad-courtyard-architecture", "villa-interiors-gardens", "velvet-tailoring", "moroccan-artisan-craft", "candlelit-salon-interiors"],
      suitableLocations: ["marrakech-medina", "palmeraie", "ourika-valley", "marrakech-gardens-and-palaces"],
      en: {
        name: "Commercial & Hospitality Photography",
        seoTitle: "Commercial & Riad Interior Photographer Marrakech | Marrakech Photography",
        seoDesc: "Architectural interiors, boutique riads, hospitality, restaurants, teams, and artisanal product photography in Marrakech, Morocco by Oussama.",
        shortDesc: "Riads, villas, restaurants, artisan craft, teams, and brand campaigns photographed with refined editorial consistency.",
        lead: "Strong commercial photography lets spaces, food, teams, and objects speak for themselves. We work closely with Marrakech riad owners, architects, chefs, and independent brands to build cohesive visual libraries.",
        included: [
          "Pre-shoot visual brief covering angles, light progression, and usage goals",
          "Architectural interior, culinary, team portrait, or product still-life production",
          "Consistent color grading matched to your brand identity",
          "High-resolution commercial deliverables ready for web, booking platforms, and press"
        ],
        faqs: [
          { q: "Do you photograph riads and villas for boutique hospitality listings?", a: "Yes—capturing natural light across courtyards, suites, architecture, and hospitality details is a core specialty." },
          { q: "How are commercial projects quoted?", a: "Quotations are tailored to the shot list, production time, and intended commercial usage. Share your brief via WhatsApp or email." }
        ]
      },
      fr: {
        name: "Photographie commerciale & Hôtellerie",
        seoTitle: "Photographe Commercial, Riad & Intérieurs Marrakech | Marrakech Photography",
        seoDesc: "Photographie de riads, villas, restaurants, artisanat, équipes et marques à Marrakech avec Oussama. Devis personnalisé sur brief.",
        shortDesc: "Riads, villas, tables, artisanat marocain, équipes et campagnes de marque photographiés avec cohérence éditoriale.",
        lead: "Nous accompagnons propriétaires de riads, architectes, chefs et marques basées ou en tournage à Marrakech pour créer des images sobres, lumineuses et durables.",
        included: [
          "Préparation du brief visuel : cadrages, course de la lumière et supports d’utilisation",
          "Production architecture & intérieurs, gastronomie, portraits d’équipe ou natures mortes",
          "Étalonnage cohérent avec votre identité visuelle",
          "Fichiers haute résolution prêts pour votre site, la presse et vos plateformes"
        ],
        faqs: [
          { q: "Photographiez-vous les riads et villas pour l’hôtellerie ?", a: "Oui, nous mettons en valeur les patios, suites, matières et atmosphères lumineuses tout au long de la journée." },
          { q: "Comment est établi un devis commercial ?", a: "Sur la base de votre brief, du temps de prise de vue et des usages prévus." }
        ]
      },
      ar: {
        name: "التصوير التجاري والضيافة",
        seoTitle: "تصوير تجاري ورياضات وفنادق في مراكش | مراكش فوتوغرافي",
        seoDesc: "تصوير الرياضات والفلل والمطاعم والمنتجات الحرفية وفرق العمل في مراكش بأسلوب تحريري متقن مع أسامة.",
        shortDesc: "تصوير الرياضات، الفلل، المطاعم، الحرف المغربية، فرق العمل والعلامات التجارية بهوية بصرية متناسقة.",
        lead: "نعمل مع أصحاب الرياضات والمهندسين والمطاعم والعلامات التجارية لإنتاج مكتبة صور احترافية تبرز جمال المكان والمنتج.",
        included: [
          "إعداد تصور مسبق للزوايا وتدرج الضوء الطبيعي وأهداف الاستخدام",
          "تصوير داخلي ومعماري، أطباق، منتجات حرفية، أو صور فرق العمل",
          "معالجة لونية متناسقة تلائم هوية علامتك التجارية",
          "تسليم ملفات عالية الدقة جاهزة للموقع ومنصات الحجز والصحافة"
        ],
        faqs: [
          { q: "هل تصوّرون الرياضات والفلل لمنصات الحجز؟", a: "نعم، نبرز الضوء الطبيعي والعمارة والتفاصيل التي تجعل المكان لا يُنسى." },
          { q: "كيف يتم تسعير المشاريع التجارية؟", a: "يُعد عرض سعر مخصص حسب قائمة اللقطات ومدة التصوير وحقوق الاستخدام." }
        ]
      }
    },

    {
      slug: "travel-photography",
      bookingLabel: { en: "Travel Photography", fr: "Photographie de voyage", ar: "تصوير السفر" },
      hero: "photos/portraits/red-fez-portraits/01.jpg",
      relatedSeries: ["palmeraie-desert-safari", "desert-dusk-horizons", "koutoubia-medina-walk", "atlas-rooftop-light", "red-fez-portraits"],
      suitableLocations: ["marrakech-medina", "agafay-desert", "atlas-mountains", "essaouira", "ourika-valley"],
      en: {
        name: "Travel Photography",
        seoTitle: "Marrakech Travel Photographer — Vacation & Guided Photo Sessions in Morocco",
        seoDesc: "Capture your Morocco trip with a local Marrakech travel photographer. Guided photo walks, desert excursions, and natural travel portraits by Oussama.",
        shortDesc: "Story-driven vacation photography and guided photo routes across Marrakech, Agafay, the Atlas Mountains, and Essaouira.",
        lead: "Return home from Morocco with photographs that truly feel like the trip you lived—real light, rich textures, and natural portraits of you immersed in Marrakech instead of hurried phone selfies.",
        included: [
          "Curated walking route or day-trip itinerary with a local Marrakech photographer",
          "Candid storytelling paired with composed environmental portraits",
          "Practical local tips along the way for light, neighborhoods, and atmosphere",
          "High-resolution travel story gallery delivered online"
        ],
        faqs: [
          { q: "Is this suitable for solo travelers and groups of friends?", a: "Absolutely. Solo travelers, friends, and families love combining local discovery with relaxed, editorial photographs." },
          { q: "Can we book a day trip to Essaouira or the Atlas Mountains?", a: "Yes—half-day and full-day travel photography sessions beyond Marrakech are available on request." }
        ]
      },
      fr: {
        name: "Photographie de voyage",
        seoTitle: "Photographe Voyage Marrakech — Séance Photo Vacances & Balade Guidée",
        seoDesc: "Immortalisez votre séjour au Maroc avec un photographe local à Marrakech : balade photo guidée, désert d’Agafay, Atlas et Essaouira.",
        shortDesc: "Séances souvenirs de voyage et parcours photo guidés à travers Marrakech, Agafay, l’Atlas et Essaouira.",
        lead: "Repartez du Maroc avec des images qui reflètent vraiment l’atmosphère de votre voyage — vraie lumière, textures locales et portraits naturels au cœur de Marrakech.",
        included: [
          "Itinéraire photo sur mesure accompagné par un photographe basé à Marrakech",
          "Mélange de récits pris sur le vif et de portraits environnementaux",
          "Conseils locaux sur les quartiers, la lumière et l’ambiance",
          "Galerie haute résolution prête à conserver et imprimer"
        ],
        faqs: [
          { q: "Est-ce adapté aux voyageurs solo ou entre amis ?", a: "Oui, totalement. C’est une manière idéale de découvrir la ville tout en repartant avec des photos durables." },
          { q: "Proposez-vous des journées vers Essaouira ou l’Atlas ?", a: "Oui, des séances à la demi-journée ou journée entière hors de Marrakech sont possibles sur demande." }
        ]
      },
      ar: {
        name: "تصوير السفر",
        seoTitle: "مصور سفر في مراكش — جولة تصوير سياحية في المغرب | مراكش فوتوغرافي",
        seoDesc: "وثّق رحلتك إلى مراكش والمغرب مع مصور محلي: جولات تصوير موجّهة في المدينة العتيقة، صحراء أكفاي، جبال الأطلس والصويرة.",
        shortDesc: "توثيق سينمائي لرحلتك في المغرب مع جولات تصوير في مراكش، صحراء أكفاي، الأطلس والصويرة.",
        lead: "عُد من رحلتك إلى المغرب بصور تحكي الأجواء الحقيقية التي عشتها — إضاءة حقيقية وتفاصيل أصيلة وصور طبيعية لك داخل مراكش.",
        included: [
          "مسار تصوير مختار بعناية برفقة مصور مقيم في مراكش",
          "توازن بين اللقطات العفوية وصور البورتريه داخل البيئة المغربية",
          "نصائح محلية حول الأحياء والإضاءة وأجمل الزوايا",
          "معرض صور عالية الدقة لرحلتك يُسلّم عبر الإنترنت"
        ],
        faqs: [
          { q: "هل الخدمة مناسبة للمسافرين الأفراد والأصدقاء؟", a: "نعم بالتأكيد، إنها طريقة رائعة لاكتشاف مراكش والحصول على صور احترافية." },
          { q: "هل يمكن تنظيم يوم تصوير في الصويرة أو جبال الأطلس؟", a: "نعم، تتوفر جلسات نصف يوم أو يوم كامل خارج مراكش حسب الطلب." }
        ]
      }
    }
  ];

  const LOCATIONS = [
    {
      slug: "marrakech-medina",
      bookingLabel: { en: "Marrakech Medina", fr: "Médina de Marrakech", ar: "المدينة العتيقة بمراكش" },
      hero: "photos/portraits/red-fez-portraits/01.jpg",
      relatedServices: ["couple-photoshoots", "portrait-photography", "travel-photography", "family-photography"],
      relatedSeries: ["koutoubia-medina-walk", "ben-youssef-romance", "medina-personal-brand", "riad-courtyard-architecture", "red-fez-portraits", "banquette-rose"],
      en: {
        name: "Marrakech Medina",
        seoTitle: "Marrakech Medina Photoshoot — Best Alleys, Riads & Morning Light",
        seoDesc: "Plan a photoshoot in the historic Marrakech Medina with local photographer Oussama. Warm terracotta walls, carved cedar doors, quiet morning alleys, and riad courtyards.",
        shortDesc: "Ochre plaster alleys, carved cedar doors, sunbeams cutting across historic lanes, and serene hidden riad courtyards.",
        description: "The historic Medina is the visual heartbeat of Marrakech. Between sunrise and 9:30 AM, its ochre alleyways, tiled fountains, and arched passages are remarkably calm—letting warm raking sunlight highlight centuries-old textures without crowds.",
        opportunities: [
          "Soft morning sunbeams slanting across terracotta walls and timber overhangs",
          "Intricate carved cedar doorways, brass knockers, and zellige tile frames",
          "Seamless pairing with a private riad courtyard or rooftop terrace for intimate portraits"
        ],
        visitorInfo: [
          "Best time: 7:30–10:00 AM for peaceful alleys and gentle directional light",
          "Footwear: Comfortable shoes for walking cobblestone and narrow historic lanes",
          "Etiquette: Respecting local shopkeepers and private doorways keeps every session smooth and welcoming"
        ],
        faqs: [
          { q: "Is the Medina too busy for a photoshoot?", a: "Midday can be lively, which is why we schedule Medina routes early in the morning or combine quieter residential derbs with a private riad." },
          { q: "Do we need permits for street portraits in the Medina?", a: "Casual small-footprint walking sessions in public alleys are straightforward; certain historic monuments or private riads require advance permission or entry tickets, which we help plan." }
        ]
      },
      fr: {
        name: "Médina de Marrakech",
        seoTitle: "Séance Photo Médina de Marrakech — Ruelles, Riads & Lumière du Matin",
        seoDesc: "Organisez votre séance photo dans la Médina historique de Marrakech avec Oussama : murs ocre, portes sculptées, lumière matinale et patios de riads.",
        shortDesc: "Ruelles ocre, portes en cèdre sculpté, rayons de soleil matinaux et patios de riads cachés.",
        description: "La Médina est le cœur visuel de Marrakech. Tôt le matin, ses ruelles ocre, fontaines et passages voûtés retrouvent un calme saisissant, révélant les textures sous une lumière rasante.",
        opportunities: [
          "Rayons matinaux doux sur les murs en terre cuite et boiseries anciennes",
          "Portes en cèdre sculpté, ferronneries et détails de zellige",
          "Association idéale avec un patio ou un rooftop de riad pour plus d’intimité"
        ],
        visitorInfo: [
          "Meilleur créneau : 7h30–10h00 pour des ruelles calmes et une lumière douce",
          "Chaussures : prévoir une paire confortable pour marcher entre les derbs",
          "Respect local : une approche discrète et respectueuse garantit une séance fluide"
        ],
        faqs: [
          { q: "La Médina n’est-elle pas trop fréquentée ?", a: "Tôt le matin et dans les quartiers calmes, la Médina offre une atmosphère paisible idéale pour photographier." },
          { q: "Peut-on photographier dans notre riad ?", a: "Oui, démarrer ou terminer dans votre riad ajoute une magnifique variété architecturale." }
        ]
      },
      ar: {
        name: "المدينة العتيقة بمراكش",
        seoTitle: "جلسة تصوير في المدينة العتيقة بمراكش — الأزقة والرياضات | مراكش فوتوغرافي",
        seoDesc: "خطّط لجلسة تصوير في المدينة العتيقة بمراكش مع المصور أسامة: جدران الطين الدافئة، الأبواب الخشبية المنحوتة، وأشعة الصباح الهادئة.",
        shortDesc: "أزقة الطين الدافئة، الأبواب المنحوتة من خشب الأرز، أشعة الصباح الهادئة وفناء الرياضات.",
        description: "تمثل المدينة العتيقة القلب البصري لمراكش. في ساعات الصباح الباكر تكون الأزقة والأقواس هادئة بشكل مذهل، حيث يكشف ضوء الشمس المائل جمال التفاصيل المعمارية دون ازدحام.",
        opportunities: [
          "أشعة صباحية ناعمة على الجدران الترابية والأقواس التاريخية",
          "أبواب خشب الأرز المنحوتة وتفاصيل الزليج المغربي الأصيل",
          "إمكانية الدمج السلس مع فناء أو سطح الرياض لصور أكثر خصوصية"
        ],
        visitorInfo: [
          "أفضل وقت: بين 7:30 و10:00 صباحًا لهدوء الأزقة ونعومة الضوء",
          "الحذاء: يُفضّل ارتداء حذاء مريح للمشي في الأزقة التاريخية",
          "الاحترام المحلي: الأسلوب الهادئ والمهذب يجعل الجلسة سلسة ومحببة"
        ],
        faqs: [
          { q: "هل المدينة العتيقة مزدحمة جدًا للتصوير؟", a: "في الصباح الباكر وداخل الأزقة الهادئة تكون الأجواء مثالية وهادئة جدًا للتصوير." },
          { q: "هل يمكن التصوير داخل الرياض الذي نقيم فيه؟", a: "نعم بالتأكيد، الجمع بين الرياض وأزقة المدينة يعطي تنوعًا رائعًا." }
        ]
      }
    },

    {
      slug: "agafay-desert",
      bookingLabel: { en: "Agafay Desert", fr: "Désert d’Agafay", ar: "صحراء أكفاي" },
      hero: "photos/editorial/velvet-tailoring/02.jpg",
      relatedServices: ["couple-photoshoots", "proposal-photography", "maternity-photography", "wedding-photography"],
      relatedSeries: ["desert-dusk-horizons", "palmeraie-desert-safari", "velvet-tailoring", "candlelit-couples"],
      en: {
        name: "Agafay Desert",
        seoTitle: "Agafay Desert Photoshoot — Sunset Photographer Near Marrakech",
        seoDesc: "Book an Agafay Desert photoshoot 40 minutes from Marrakech with Oussama. Golden-hour couple shoots, surprise proposals, maternity, and editorial desert photography.",
        shortDesc: "Sculpted stone dunes, vast golden horizons, and Atlas silhouettes just forty minutes from Marrakech.",
        description: "Only 40 minutes southwest of Marrakech, the Agafay Desert unfolds in sweeping ochre stone hills with the High Atlas Mountains rising along the horizon. Unlike distant sand seas, Agafay gives you dramatic desert light, solitude, and cinematic scale in a single afternoon.",
        opportunities: [
          "Sculpted ridge lines and wide minimal horizons that make silhouettes stand out effortlessly",
          "Warm amber and rose-gold sunset transitions over the Atlas range",
          "Private hillside spots ideal for surprise proposals, couples, and maternity shoots"
        ],
        visitorInfo: [
          "Travel time: Approximately 40–50 minutes by car from central Marrakech",
          "Best time: The final 90 minutes before sunset through twilight blue hour",
          "What to bring: A light wrap or jacket for cooler desert breezes after sundown, plus comfortable shoes for rocky slopes"
        ],
        faqs: [
          { q: "Is Agafay a sand desert or a rocky desert?", a: "Agafay is a stone desert (reg) with sweeping dune-like hills—giving dramatic lunar textures, warm golden tones, and zero long multi-hour drive." },
          { q: "How should we get to Agafay for the shoot?", a: "Most clients arrange a private driver through their riad or hotel, or coordinate transport planning with us in advance." }
        ]
      },
      fr: {
        name: "Désert d’Agafay",
        seoTitle: "Séance Photo Désert d’Agafay — Photographe Coucher de Soleil Marrakech",
        seoDesc: "Séance photo dans le désert d’Agafay à 40 minutes de Marrakech avec Oussama : couple, demande en mariage, grossesse et portraits au coucher du soleil.",
        shortDesc: "Collines minérales sculptées, horizons dorés et silhouette de l’Atlas à 40 minutes de Marrakech.",
        description: "À seulement 40 minutes au sud-ouest de Marrakech, le désert minéral d’Agafay déploie ses collines ocre face aux sommets du Haut Atlas. Un cadre grandiose et calme pour la lumière dorée.",
        opportunities: [
          "Lignes de crête épurées et horizons vastes parfaits pour les portraits cinématographiques",
          "Lumière ambrée puis rosée au coucher du soleil face à l’Atlas",
          "Intimité naturelle idéale pour les demandes en mariage, couples et grossesses"
        ],
        visitorInfo: [
          "Trajet : environ 40 à 50 minutes en voiture depuis Marrakech",
          "Meilleur moment : les 90 dernières minutes avant le coucher du soleil",
          "À prévoir : une veste légère pour la fraîcheur du soir et des chaussures adaptées aux pierres"
        ],
        faqs: [
          { q: "Agafay est-il un désert de sable ou de pierre ?", a: "C’est un désert minéral aux collines sculpturales dorées, accessible en moins d’une heure depuis Marrakech." },
          { q: "Comment s’y rendre ?", a: "En chauffeur privé depuis votre riad ou en coordonnant le trajet lors de la préparation." }
        ]
      },
      ar: {
        name: "صحراء أكفاي",
        seoTitle: "جلسة تصوير في صحراء أكفاي — مصور غروب قرب مراكش | مراكش فوتوغرافي",
        seoDesc: "احجز جلسة تصوير في صحراء أكفاي على بُعد 40 دقيقة من مراكش مع أسامة: أزواج، طلب زواج، حمل وصور غروب ذهبية.",
        shortDesc: "تلال صخرية منحوتة، أفق ذهبي واسع وإطلالة جبال الأطلس على بُعد 40 دقيقة فقط من مراكش.",
        description: "تقع صحراء أكفاي على مسافة 40 دقيقة فقط من مراكش، وتمنحك تلالًا ذهبية مفتوحة مع خلفية جبال الأطلس الكبير وهدوءًا استثنائيًا لصور الغروب.",
        opportunities: [
          "خطوط تلال واسعة وأفق مفتوح يبرز الأشخاص بأسلوب سينمائي",
          "تدرجات لونية ذهبية ودافئة عند الغروب مقابل جبال الأطلس",
          "خصوصية عالية مثالية لطلب الزواج وجلسات الأزواج والحمل"
        ],
        visitorInfo: [
          "المسافة: حوالي 40 إلى 50 دقيقة بالسيارة من وسط مراكش",
          "أفضل وقت: آخر 90 دقيقة قبل غروب الشمس وحتى الشفق",
          "نصيحة: أحضر قطعة ملابس خفيفة للنسيم البارد بعد الغروب وحذاءً مريحًا للأرض الصخرية"
        ],
        faqs: [
          { q: "هل صحراء أكفاي رملية أم صخرية؟", a: "هي صحراء صخرية ذات تلال متموجة ذهبية تمنح إحساس الصحراء الواسع دون سفر لساعات طويلة." },
          { q: "كيف نصل إلى موقع التصوير في أكفاي؟", a: "يمكن التنقل بسيارة خاصة من الرياض أو تنسيق المواصلات معنا مسبقًا." }
        ]
      }
    },

    {
      slug: "palmeraie",
      bookingLabel: { en: "Palmeraie", fr: "Palmeraie", ar: "واحة النخيل (بالموري)" },
      hero: "photos/portraits/moorish-arch-duo/01.jpg",
      relatedServices: ["wedding-photography", "couple-photoshoots", "family-photography", "maternity-photography"],
      relatedSeries: ["palmeraie-desert-safari", "villa-interiors-gardens", "moorish-arch-duo", "marrakech-soiree"],
      en: {
        name: "Palmeraie",
        seoTitle: "Palmeraie Marrakech Photoshoot — Palm Groves, Villas & Sunset Light",
        seoDesc: "Photoshoot in the Palmeraie of Marrakech with Oussama. Filtered light through tall palm canopies, serene gardens, boutique villas, and warm dust-gold afternoons.",
        shortDesc: "Towering palm groves, filtered golden sunlight, tranquil gardens, and open space just minutes from central Marrakech.",
        description: "Stretching along the northern edge of Marrakech, the Palmeraie blends historic date-palm groves with tranquil architectural villas and gardens. In late afternoon, sunbeams filter horizontally between tall trunks for an effortlessly warm, organic look.",
        opportunities: [
          "Dappled golden light filtering through soaring date palms",
          "Open, uncrowded ground ideal for families with children and flowing wedding attire",
          "Easy pairing with private Palmeraie villas and boutique hotels"
        ],
        visitorInfo: [
          "Travel time: 15–25 minutes from central Marrakech",
          "Best time: Morning or late afternoon two hours before sunset",
          "Terrain: Flat sandy paths and garden lawns—very accessible for maternity and family sessions"
        ],
        faqs: [
          { q: "Is the Palmeraie good for family and maternity shoots?", a: "Yes—it is flat, quiet, shaded in spots, and only a short drive from central Marrakech." }
        ]
      },
      fr: {
        name: "La Palmeraie",
        seoTitle: "Séance Photo Palmeraie Marrakech — Palmiers, Villas & Lumière Dorée",
        seoDesc: "Séance photo dans la Palmeraie de Marrakech avec Oussama : lumière dorée entre les palmiers, jardins calmes, mariages et familles.",
        shortDesc: "Palmiers majestueux, lumière filtrée dorée, jardins paisibles et grands espaces à quelques minutes du centre.",
        description: "Au nord de Marrakech, la Palmeraie marie palmeraies historiques et jardins paisibles. En fin d’après-midi, la lumière traverse les troncs pour une atmosphère douce et lumineuse.",
        opportunities: [
          "Lumière dorée filtrée entre les grands palmiers",
          "Espaces calmes parfaits pour les familles et les robes de mariage",
          "Accès simple depuis les villas et hôtels de la Palmeraie"
        ],
        visitorInfo: [
          "Trajet : 15 à 25 minutes depuis le centre de Marrakech",
          "Meilleur moment : matin ou deux heures avant le coucher du soleil",
          "Accès : terrain plat, très confortable pour grossesse et jeunes enfants"
        ],
        faqs: [
          { q: "La Palmeraie convient-elle aux familles et séances grossesse ?", a: "Oui, l’accès est facile, plat et calme, à quelques minutes seulement de la ville." }
        ]
      },
      ar: {
        name: "واحة النخيل (بالموري)",
        seoTitle: "جلسة تصوير في واحة النخيل بمراكش — حدائق وفلل وضوء الغروب",
        seoDesc: "تصوير فوتوغرافي في واحة النخيل (بالموري) بمراكش مع أسامة: إضاءة ذهبية بين أشجار النخيل، جلسات أعراس وعائلات وحمل.",
        shortDesc: "أشجار النخيل الشاهقة، ضوء الشمس الذهبي المتسلل بين السعف، وحدائق هادئة على بُعد دقائق من وسط المدينة.",
        description: "تمتد واحة النخيل على أطراف مراكش، وتجمع بين النخيل التاريخي والحدائق الهادئة والفلل الفاخرة. في آخر النهار تتسلل أشعة الشمس أفقيًا بين الجذوع في مشهد دافئ وطبيعي.",
        opportunities: [
          "ضوء ذهبي دافئ يتسلل بين أشجار النخيل العالية",
          "مساحات مفتوحة وهادئة مثالية للعائلات والأطفال وجلسات الأعراس",
          "سهولة الدمج مع الفلل الخاصة والفنادق المحيطة"
        ],
        visitorInfo: [
          "المسافة: 15 إلى 25 دقيقة من وسط مراكش",
          "أفضل وقت: الصباح أو آخر ساعتين قبل الغروب",
          "المكان: مسارات مستوية وسهلة الحركة لجلسات الحمل والعائلات"
        ],
        faqs: [
          { q: "هل واحة النخيل مناسبة لجلسات العائلات والحمل؟", a: "نعم، أرضها مستوية وهادئة وقريبة جدًا من وسط مراكش." }
        ]
      }
    },

    {
      slug: "marrakech-gardens-and-palaces",
      bookingLabel: { en: "Marrakech Gardens & Palaces", fr: "Jardins & Palais de Marrakech", ar: "حدائق وقصور مراكش" },
      hero: "photos/portraits/botanical-twilight/01.jpg",
      relatedServices: ["couple-photoshoots", "portrait-photography", "maternity-photography", "family-photography"],
      relatedSeries: ["ben-youssef-romance", "emerald-riad-vows", "riad-courtyard-architecture", "botanical-twilight", "vintage-library-notes"],
      en: {
        name: "Marrakech Gardens and Palaces",
        seoTitle: "Marrakech Gardens & Palaces Photoshoot — Courtyard & Heritage Photography",
        seoDesc: "Architectural portraits and couple photography across Marrakech’s historic gardens, reflecting pools, carved arches, and botanical courtyards with Oussama.",
        shortDesc: "Reflecting pools, geometric zellige courtyards, botanical shade, and historic Moroccan palace architecture.",
        description: "Marrakech’s heritage gardens and palatial courtyards—such as Menara’s tranquil pavilion pool, historic madrasas, and lush botanical spaces—offer extraordinary symmetry, cool shade, and refined architectural framing.",
        opportunities: [
          "Symmetrical archways, carved stucco, and serene water reflections",
          "Lush citrus, olive, and cactus greenery that flatters neutral and earth-tone clothing",
          "Soft open shade even when midday sunlight is strong"
        ],
        visitorInfo: [
          "Timing: Opening hour is strongly recommended before tour groups arrive",
          "Access: Some historic monuments and private gardens have entry tickets or camera policies—we confirm current rules before your shoot",
          "Style: Classic, timeless attire pairs beautifully with ornate tilework and stone"
        ],
        faqs: [
          { q: "Can we shoot at every garden or palace with a professional camera?", a: "Each heritage site has its own access and photography rules. During planning we recommend the best open options and handle timing so there are no surprises." }
        ]
      },
      fr: {
        name: "Jardins & Palais de Marrakech",
        seoTitle: "Séance Photo Jardins & Palais de Marrakech — Architecture & Patrimoine",
        seoDesc: "Portraits et séances couple dans les jardins historiques, bassins et cours architecturales de Marrakech avec Oussama.",
        shortDesc: "Bassins miroirs, cours en zellige géométrique, ombre botanique et architecture patrimoniale marocaine.",
        description: "Les jardins historiques et cours palatiales de Marrakech — bassins de la Ménara, patios sculptés et jardins botaniques — offrent symétrie, fraîcheur et cadrages architecturaux remarquables.",
        opportunities: [
          "Arches symétriques, stucs ciselés et reflets sur l’eau",
          "Végétation d’oliviers, agrumes et palmiers qui sublime les tenues sobres",
          "Ombre douce même lorsque le soleil est haut"
        ],
        visitorInfo: [
          "Horaire : dès l’ouverture pour profiter du calme avant l’affluence",
          "Accès : certains monuments ou jardins ont des billets d’entrée ou règles photo spécifiques que nous vérifions ensemble avant la séance"
        ],
        faqs: [
          { q: "Peut-on photographier librement dans tous les palais ?", a: "Les règles varient selon chaque site ; nous vous orientons vers les plus beaux lieux accessibles et adaptés à votre séance." }
        ]
      },
      ar: {
        name: "حدائق وقصور مراكش",
        seoTitle: "جلسة تصوير في حدائق وقصور مراكش — عمارة وتراث مغربي",
        seoDesc: "تصوير بورتريه وأزواج في حدائق وقصور مراكش التاريخية بأقواسها المزخرفة ومياهها العاكسة مع أسامة.",
        shortDesc: "برك مائية عاكسة، أفنية الزليج الهندسي، ظلال الحدائق والعمارة المغربية العريقة.",
        description: "تمنحك حدائق وقصور مراكش التاريخية مثل حدائق المنارة والمدارس والأفنية المعمارية تناظرًا بصريًا بديعًا وظلًا لطيفًا يبرز جمال الأزياء والوجوه.",
        opportunities: [
          "أقواس متناسقة، نقوش جبسية دقيقة وانعكاسات هادئة على الماء",
          "أشجار الزيتون والحمضيات التي تنسجم مع الألوان الطبيعية الهادئة",
          "ظل مفتوح ومريح حتى في ساعات النهار المشرقة"
        ],
        visitorInfo: [
          "التوقيت: يُنصح بالحضور عند وقت الافتتاح للاستمتاع بالهدوء",
          "الدخول: بعض المعالم تتطلب تذاكر دخول أو لها قواعد تصوير خاصة نتحقق منها معًا قبل الجلسة"
        ],
        faqs: [
          { q: "هل يُسمح بالتصوير الاحترافي في جميع القصور والحدائق؟", a: "تختلف القواعد من موقع لآخر، وخلال التخطيط نختار لك أجمل المواقع المتاحة بسلاسة." }
        ]
      }
    },

    {
      slug: "ourika-valley",
      bookingLabel: { en: "Ourika Valley", fr: "Vallée de l’Ourika", ar: "وادي أوريكا" },
      hero: "photos/portraits/golden-hour-terrace/02.jpg",
      relatedServices: ["couple-photoshoots", "family-photography", "travel-photography", "commercial-photography"],
      relatedSeries: ["golden-hour-terrace", "red-fez-portraits"],
      en: {
        name: "Ourika Valley",
        seoTitle: "Ourika Valley Photoshoot — Mountain & Villa Photography Near Marrakech",
        seoDesc: "Natural photography in the Ourika Valley near Marrakech by Oussama. Lush river foothills, terracotta earth, architectural villas, and Atlas Mountain backdrops.",
        shortDesc: "Green foothills, terracotta hillsides, river light, and serene architectural retreats at the foot of the Atlas.",
        description: "Less than an hour south of Marrakech, the Ourika Valley trades urban energy for terraced olive groves, terracotta villages, crisp mountain air, and serene countryside villas framed by Atlas peaks.",
        opportunities: [
          "Warm red-earth slopes contrasting with olive trees and crisp mountain skies",
          "Intimate countryside villas and gardens along the Ourika road",
          "Peaceful riverbanks and panoramic foothills for natural travel and couple stories"
        ],
        visitorInfo: [
          "Travel time: 45–60 minutes from Marrakech depending on your chosen valley stop",
          "Best season: Crisp and lush in spring and autumn; cool escape during Marrakech summers",
          "Clothing: Layered earth tones and comfortable walking footwear"
        ],
        faqs: [
          { q: "Can we combine an Ourika Valley shoot with lunch or a countryside excursion?", a: "Yes—many travelers plan a relaxed half-day trip combining photography along the valley with lunch by the foothills." }
        ]
      },
      fr: {
        name: "Vallée de l’Ourika",
        seoTitle: "Séance Photo Vallée de l’Ourika — Contreforts de l’Atlas près de Marrakech",
        seoDesc: "Photographie naturelle dans la vallée de l’Ourika près de Marrakech avec Oussama : oliveraies, terre rouge, villas et contreforts de l’Atlas.",
        shortDesc: "Contreforts verdoyants, terre rouge, lumière de rivière et villas paisibles au pied de l’Atlas.",
        description: "À moins d’une heure de Marrakech, la vallée de l’Ourika offre oliveraies en terrasses, villages de terre ocre et villas architecturales face aux sommets de l’Atlas.",
        opportunities: [
          "Contraste saisissant entre terre rouge, oliviers et sommets de l’Atlas",
          "Villas et jardins paisibles le long de la route de l’Ourika",
          "Ambiance naturelle idéale pour couples, familles et récits de voyage"
        ],
        visitorInfo: [
          "Trajet : 45 à 60 minutes depuis Marrakech",
          "Saison : particulièrement lumineuse au printemps et à l’automne, agréable en été",
          "Tenue : tons naturels et chaussures confortables"
        ],
        faqs: [
          { q: "Peut-on combiner la séance avec une escapade demi-journée ?", a: "Oui, c’est une sortie très appréciée pour allier découverte de la vallée et séance photo." }
        ]
      },
      ar: {
        name: "وادي أوريكا",
        seoTitle: "جلسة تصوير في وادي أوريكا قرب مراكش | مراكش فوتوغرافي",
        seoDesc: "تصوير فوتوغرافي طبيعي في وادي أوريكا قرب مراكش مع أسامة: بساتين الزيتون، التلال الحمراء، الفلل وإطلالات الأطلس.",
        shortDesc: "سفوح خضراء، تلال ترابية حمراء، هواء جبلي نقي وفلل هادئة عند أقدام الأطلس.",
        description: "على بُعد أقل من ساعة من مراكش، يمنحك وادي أوريكا بساتين زيتون وقرى طينية وفللًا هادئة محاطة بقمم جبال الأطلس.",
        opportunities: [
          "تباين رائع بين التربة الحمراء وأشجار الزيتون وسماء الجبال",
          "فلل وحدائق هادئة على طريق أوريكا للتصوير التحريري والمعماري",
          "أجواء ريفية طبيعية لجلسات الأزواج والعائلات والسفر"
        ],
        visitorInfo: [
          "المسافة: 45 إلى 60 دقيقة من مراكش",
          "أفضل فصل: مشرق وخضرة رائعة في الربيع والخريف ولطيف في الصيف",
          "الملابس: ألوان ترابية متدرجة وحذاء مريح للمشي"
        ],
        faqs: [
          { q: "هل يمكن دمج التصوير مع نزهة نصف يوم في الوادي؟", a: "نعم، يفضل الكثير من الزوار الجمع بين التصوير وتجربة غداء هادئ في الوادي." }
        ]
      }
    },

    {
      slug: "atlas-mountains",
      bookingLabel: { en: "Atlas Mountains", fr: "Montagnes de l’Atlas", ar: "جبال الأطلس" },
      hero: "photos/personal-brand/men-of-marrakech/01.jpg",
      relatedServices: ["travel-photography", "couple-photoshoots", "proposal-photography", "wedding-photography"],
      relatedSeries: ["atlas-rooftop-light", "desert-dusk-horizons", "men-of-marrakech", "golden-hour-terrace"],
      en: {
        name: "Atlas Mountains",
        seoTitle: "Atlas Mountains Photoshoot — Epic Mountain Photography in Morocco",
        seoDesc: "Editorial couple, proposal, and travel photography in Morocco’s High Atlas Mountains with Marrakech photographer Oussama.",
        shortDesc: "Dramatic high-altitude ridges, Berber stone villages, terraced valleys, and sweeping cinematic scale.",
        description: "Rising dramatically south of Marrakech, the High Atlas Mountains offer a completely different face of Morocco—winding mountain passes, terraced walnut groves, stone villages, and vast crisp air where couples and travelers look effortlessly timeless.",
        opportunities: [
          "Expansive ridge vistas and layered mountain peaks catching late-day light",
          "Authentic stone architecture and quiet winding mountain trails",
          "Snow-dusted peaks in winter and lush terraced valleys in spring"
        ],
        visitorInfo: [
          "Travel time: 60–90 minutes from Marrakech toward Imlil, Asni, or Kik Plateau",
          "Weather: Always cooler than Marrakech—bring a warm layer even in spring or autumn",
          "Pacing: Best planned as a relaxed half-day or full-day excursion"
        ],
        faqs: [
          { q: "Is hiking required for an Atlas Mountains shoot?", a: "Not at all. Scenic overlooks near Kik Plateau and Asni offer huge mountain backdrops within steps of the car." }
        ]
      },
      fr: {
        name: "Montagnes de l’Atlas",
        seoTitle: "Séance Photo Montagnes de l’Atlas — Photographe Maroc",
        seoDesc: "Séances couple, demande en mariage et voyage dans le Haut Atlas marocain avec Oussama, photographe basé à Marrakech.",
        shortDesc: "Crêtes spectaculaires, villages de pierre, vallées en terrasses et souffle cinématographique.",
        description: "Au sud de Marrakech, le Haut Atlas dévoile cols panoramiques, villages amazighs et sommets majestueux — un décor grandiose et intemporel pour vos images.",
        opportunities: [
          "Panoramas vastes sur les crêtes sous la lumière rasante",
          "Architecture de pierre authentique et sentiers paisibles",
          "Sommets enneigés l’hiver et vallées verdoyantes au printemps"
        ],
        visitorInfo: [
          "Trajet : 60 à 90 minutes vers le plateau du Kik, Asni ou Imlil",
          "Météo : plus frais qu’à Marrakech, prévoir une couche chaude",
          "Format : idéal en demi-journée ou journée complète"
        ],
        faqs: [
          { q: "Faut-il faire une longue randonnée ?", a: "Non, de superbes panoramas près du plateau du Kik ou d’Asni sont accessibles très facilement." }
        ]
      },
      ar: {
        name: "جبال الأطلس",
        seoTitle: "جلسة تصوير في جبال الأطلس بالمغرب | مراكش فوتوغرافي",
        seoDesc: "تصوير أزواج، طلب زواج وسفر في جبال الأطلس الكبير انطلاقًا من مراكش مع المصور أسامة.",
        shortDesc: "قمم شاهقة، قرى حجرية أمازيغية، مدرجات خضراء وإطلالات سينمائية واسعة.",
        description: "تمنحك جبال الأطلس الكبير جنوب مراكش وجهًا مغايرًا تمامًا للمغرب: ممرات جبلية مهيبة، قرى حجرية أصيلة، وهواء نقي يجعل كل صورة خالدة.",
        opportunities: [
          "إطلالات جبلية واسعة تتلألأ تحت ضوء آخر النهار",
          "قرى حجرية أصيلة ومسارات جبلية هادئة",
          "قمم مكسوة بالثلج شتاءً ووديان خضراء ربيعًا"
        ],
        visitorInfo: [
          "المسافة: 60 إلى 90 دقيقة من مراكش نحو هضبة كيك أو أسني أو إمليل",
          "الطقس: أبرد من مراكش دائمًا — يُنصح بإحضار قطعة دافئة",
          "المدة: يُفضّل تخصيص نصف يوم أو يوم كامل للاستمتاع بالرحلة"
        ],
        faqs: [
          { q: "هل تتطلب الجلسة تسلقًا أو مشيًا طويلًا؟", a: "لا أبدًا، توجد إطلالات مذهلة قرب هضبة كيك وأسني على بُعد خطوات من السيارة." }
        ]
      }
    },

    {
      slug: "essaouira",
      bookingLabel: { en: "Essaouira", fr: "Essaouira", ar: "الصويرة" },
      hero: "photos/personal-brand/vintage-library-notes/01.jpg",
      relatedServices: ["couple-photoshoots", "travel-photography", "wedding-photography", "portrait-photography"],
      relatedSeries: ["morocco-automotive-campaign", "medina-personal-brand", "vintage-library-notes", "banquette-rose"],
      en: {
        name: "Essaouira",
        seoTitle: "Essaouira Photoshoot — Coastal Medina & Atlantic Beach Photographer",
        seoDesc: "Book a coastal photoshoot in Essaouira with Marrakech photographer Oussama. Whitewashed medina lanes, Atlantic ocean wind, historic ramparts, and soft coastal light.",
        shortDesc: "Whitewashed medina streets, cobalt shutters, historic sea ramparts, and wide Atlantic beaches.",
        description: "On Morocco’s Atlantic coast, Essaouira offers luminous whitewashed lanes, weathered stone ramparts, wooden fishing boats, and wide windswept beaches where ocean mist diffuses the sunlight into soft editorial tones.",
        opportunities: [
          "Crisp white walls, blue doors, and historic stone ramparts overlooking the ocean",
          "Wide, poetic Atlantic beach portraits in soft diffused coastal light",
          "Natural wind movement that brings effortless energy to dresses and portraits"
        ],
        visitorInfo: [
          "Travel time: Roughly 2.5–3 hours west of Marrakech—ideal for a full-day coastal shoot or overnight stay",
          "Weather: Breezier and cooler than Marrakech; flowing fabrics and light layers shine here",
          "Best time: Morning inside the ramparts and late afternoon along the Atlantic shore"
        ],
        faqs: [
          { q: "Do you travel from Marrakech to Essaouira for shoots?", a: "Yes—full-day couple, travel, portrait, and intimate coastal wedding sessions in Essaouira can be arranged on request." }
        ]
      },
      fr: {
        name: "Essaouira",
        seoTitle: "Séance Photo Essaouira — Médina Côtière & Plage Atlantique",
        seoDesc: "Photographe à Essaouira depuis Marrakech avec Oussama : médina blanche, remparts historiques, océan Atlantique et lumière côtière douce.",
        shortDesc: "Médina blanchie à la chaux, volets bleus, remparts face à l’océan et grandes plages atlantiques.",
        description: "Sur la côte atlantique, Essaouira séduit par ses ruelles lumineuses, ses remparts historiques et ses plages infinies où la brume marine adoucit naturellement la lumière.",
        opportunities: [
          "Murs blancs, portes bleues et remparts face à l’Atlantique",
          "Portraits poétiques sur de vastes plages en lumière douce",
          "Mouvement naturel du vent qui donne vie aux silhouettes"
        ],
        visitorInfo: [
          "Trajet : environ 2h30 à 3h depuis Marrakech — idéal sur une journée ou un séjour",
          "Météo : plus venteux et frais qu’à Marrakech ; privilégier les matières fluides",
          "Timing : matin dans la médina et fin d’après-midi sur la plage"
        ],
        faqs: [
          { q: "Vous déplacez-vous de Marrakech à Essaouira ?", a: "Oui, nous organisons des séances couple, voyage et mariages côtiers à Essaouira sur demande." }
        ]
      },
      ar: {
        name: "الصويرة",
        seoTitle: "جلسة تصوير في الصويرة — المدينة الساحلية وشاطئ الأطلسي",
        seoDesc: "احجز جلسة تصوير ساحلية في الصويرة مع المصور أسامة: أزقة بيضاء، أسوار تاريخية مطلة على المحيط الأطلسي وشواطئ واسعة.",
        shortDesc: "أزقة بيضاء مضيئة، نوافذ زرقاء، أسوار بحرية تاريخية وشواطئ أطلسية واسعة.",
        description: "على ساحل المحيط الأطلسي، تمنح الصويرة إضاءة بحرية ناعمة وجدرانًا بيضاء وأسوارًا حجرية عريقة وشواطئ مفتوحة تضفي حركة شاعرية على الصور.",
        opportunities: [
          "جدران بيضاء وأبواب زرقاء وأسوار تاريخية مطلة على البحر",
          "صور شاطئية واسعة بإضاءة بحرية ناعمة ومتوازنة",
          "نسيم المحيط الذي يضيف حركة طبيعية جميلة للملابس والصور"
        ],
        visitorInfo: [
          "المسافة: حوالي ساعتين ونصف إلى ثلاث ساعات غرب مراكش — مثالية ليوم كامل",
          "الطقس: ألطف وأكثر نسمات من مراكش، وتناسبه الأقمشة الانسيابية",
          "أفضل وقت: الصباح داخل الأسوار وآخر النهار على الشاطئ"
        ],
        faqs: [
          { q: "هل تسافر من مراكش إلى الصويرة للتصوير؟", a: "نعم، نرتّب جلسات أزواج وسفر وأعراس ساحلية في الصويرة عند الطلب." }
        ]
      }
    }
  ];

  const exported = { SERVICES, LOCATIONS };
  if (typeof module !== "undefined" && module.exports) {
    try {
      require("./content-i18n.js").applyToContent(exported);
    } catch (_) {}
    module.exports = exported;
  } else {
    root.SITE_CONTENT = exported;
    if (root.SITE_CONTENT_I18N) root.SITE_CONTENT_I18N.applyToContent(exported);
  }
})(typeof window !== "undefined" ? window : globalThis);
