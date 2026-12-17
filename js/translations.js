// Complete EN / SQ / MK / TR / ZH / RU / IT / DE / FR / ES translation engine & live DOM translator
(function (global) {
  'use strict';

  var LANG_STORAGE_KEY = 'giveback_lang_v1';
  var DYN_CACHE_KEY = 'giveback_dyn_i18n_v4';
  var VALID_LANGS = ['en', 'sq', 'mk', 'tr', 'zh', 'ru', 'it', 'de', 'fr', 'es'];

  var LANGUAGE_LABELS = {
    en: 'EN',
    sq: 'SQ',
    mk: 'MK',
    tr: 'TR',
    zh: 'ZH',
    ru: 'RU',
    it: 'IT',
    de: 'DE',
    fr: 'FR',
    es: 'ES'
  };

  var LANGUAGE_NAMES = {
    en: 'English',
    sq: 'Shqip',
    mk: 'Македонски',
    tr: 'Türkçe',
    zh: '中文',
    ru: 'Русский',
    it: 'Italiano',
    de: 'Deutsch',
    fr: 'Français',
    es: 'Español'
  };

  var REMOTE_LANG_CODES = {
    zh: 'zh-CN'
  };

  var SQ_TRANSLATIONS = {
    'Home': 'Kryefaqja',
    'About Us': 'Rreth Nesh',
    'Opportunities': 'Mundësitë',
    'Store': 'Dyqani',
    'Donate': 'Dhuro',
    'Contact': 'Kontakti',
    'Sign Up': 'Regjistrohu',
    'Sign In': 'Hyr',
    'Sign Out': 'Dil',
    'Request Help': 'Kërko Ndihmë',
    'Request Volunteers': 'Kërko Vullnetarë',
    'Connecting Goodwill & Community Need': 'Lidh Vullnetin e Mirë me Nevojat e Komunitetit',
    'Signed in as': 'Kyçur si',
    'Verified Member': 'Anëtar i Verifikuar',
    'Sign Up / Switch Account': 'Regjistrohu / Ndërro Llogarinë',
    'My Dashboard & Hours': 'Paneli Im & Orët',
    'My Applications': 'Aplikimet e Mia',
    'Manage Posted Requests': 'Menaxho Kërkesat e Publikuara',
    'Gift Card Store': 'Dyqani i Kartave Dhuratë',
    'Gift Card Rewards Store': 'Dyqani i Shpërblimeve me Karta Dhuratë',
    'Copyright & Legal Policy': 'E Drejta e Autorit & Politika Ligjore',
    'Request Volunteers (Post Need)': 'Kërko Vullnetarë (Publiko Nevojë)',
    'Language': 'Gjuha',
    'Select Language': 'Zgjidh Gjuhën',
    'cr': 'kr',

    // Blendy Volunteering Hero
    'Food': 'Ushqim',
    'Nature': 'Natyra',
    'Learning': 'Mësimi',
    'Care': 'Kujdesi',
    'FIND OPPORTUNITIES': 'GJEJ MUNDËSI',

    // Causes
    'Cause': 'Qëllim',
    'Causes': 'Qëllime',
    'All Causes': 'Të Gjitha Qëllimet',
    'Community Causes': 'Qëllime Komunitare',
    'Volunteer cause categories': 'Kategoritë e qëllimeve vullnetare',
    'Previous cause': 'Qëllimi i mëparshëm',
    'Next cause': 'Qëllimi tjetër',
    'Hunger & Food Relief': 'Ndihmë Ushqimore & Kundër Urisë',
    'Animals & Wildlife': 'Kafshët & Bota e Egër',
    'Animal Welfare': 'Mirëqenia e Kafshëve',
    'Education & Tutoring': 'Arsimi & Mentorimi',
    'Youth & Education': 'Rinia & Arsimi',
    'Environment & Nature': 'Mjedisi & Natyra',
    'Elderly & Senior Care': 'Kujdesi për të Moshuarit',
    'Senior & Disability Care': 'Kujdesi për të Moshuarit & Personat me Aftësi të Kufizuara',
    'Community & Social': 'Komuniteti & Shoqëria',
    'Community & Neighbors': 'Komuniteti & Fqinjët',
    'Health & Wellness': 'Shëndeti & Mirëqenia',
    'Disaster & Crisis Aid': 'Ndihmë në Fatkeqësi & Kriza',
    'Crisis & Disaster Relief': 'Ndihmë në Kriza & Fatkeqësi',
    'Technology & Digital Aid': 'Teknologji & Ndihmë Digjitale',
    'Tech & Digital Literacy': 'Teknologji & Aftësi Digjitale',
    'Arts & Culture': 'Art & Kulturë',

    // HomePage
    'Global Mutual Aid & Volunteer Exchange': 'Ndihmë e Ndërsjellë Globale & Shkëmbim Vullnetarësh',
    '100% Free': '100% Falas',
    'Connect goodwill with urgent community need.': 'Lidhni vullnetin e mirë me nevojat urgjente të komunitetit.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ bashkon vullnetarë të përkushtuar me organizata të verifikuara, nisma lokale dhe fqinjë që kanë nevojë për një dorë ndihme — me hartë GPS drejtpërdrejt dhe certifikata shërbimi të verifikuara.',
    'Explore Opportunities': 'Shfleto Mundësitë',
    'How It Works': 'Si Funksionon',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Kërko role, aftësi ose qytete (p.sh. Shkup, Tiranë, Berlin)...',
    'Search': 'Kërko',
    'Vetted Nonprofits & Requests': 'Organizata & Kërkesa të Verifikuara',
    'Unified Volunteer/Organizer Account': 'Llogari e Unifikuar Vullnetar/Organizator',
    'Printable Service Certificates': 'Certifikata Shërbimi të Printueshme',
    'Causes That Matter': 'Qëllime që Kanë Rëndësi',
    'Find Your Cause in Seconds': 'Gjej Qëllimin Tënd në Sekonda',
    'Browse all opportunities': 'Shfleto të gjitha mundësitë',
    'Explore': 'Shfleto',
    'How GiveBack™ Works': 'Si Funksionon GiveBack™',
    'One Account to Give Help or Ask for Support': 'Një Llogari për të Dhënë Ndihmë ose për të Kërkuar Mbështetje',
    'Full guide & FAQ': 'Udhëzuesi i plotë & Pyetjet e Shpeshta',
    'For Volunteers': 'Për Vullnetarët',
    'Lend Your Time, Skills & Compassion': 'Dhuroni Kohën, Aftësitë dhe Dhembshurinë Tuaj',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Filtro sipas qëllimit, disponueshmërisë në distancë ose fizike, ose distancës së saktë GPS.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Dërgo një aplikim të shpejtë me një klikim me disponueshmërinë dhe motivimin tënd.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Ndiq statusin e pranimit dhe printo Certifikata Shërbimi të nënshkruara për shkollë ose punë.',
    'Browse Volunteer Roles': 'Shfleto Rolet Vullnetare',
    'For Organizers & Neighbors': 'Për Organizatorët & Fqinjët',
    'Mobilize Trusted Local Helpers Fast': 'Mobilizo Shpejt Ndihmës Lokalë të Besueshëm',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'E hapur për organizata të regjistruara, shkolla, klinika, grupe komunitare dhe individë.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Publiko orarin, vendet e nevojshme dhe etiketat Urgjente në më pak se dy minuta.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Shqyrto aplikantët dhe prano ose refuzo vullnetarët nga Paneli yt i Organizatorit.',
    'Post a Volunteer Need': 'Publiko një Nevojë për Vullnetarë',
    'Immediate Support Needed': 'Nevojitet Mbështetje e Menjëhershme',
    'Urgent Volunteer Opportunities': 'Mundësi Urgjente Vullnetarizmi',
    'View all urgent': 'Shiko të gjitha urgjentet',
    'Read all impact stories': 'Lexo të gjitha historitë e ndikimit',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Themeluar nga Ron Osmani (14) & Anik Ademi (14)',
    'Ready to Make Your Hours Count?': 'Gati t’i Bësh Orët e Tua të Vlefshme?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ heq burokracinë mes dhembshurisë dhe veprimit komunitar. Krijo një llogari falas për të bërë vullnetarizëm në mbarë botën ose për të kërkuar ndihmë sot.',
    'Open My Dashboard': 'Hap Panelin Tim',
    'Create Free Account': 'Krijo Llogari Falas',
    'Read Our Story': 'Lexo Historinë Tonë',

    // Cookie Consent & Auth / Apply Modals
    'Cookie & Privacy Notice': 'Njoftimi i Cookies & Privatësisë',
    'Cookie Preferences': 'Preferencat e Cookies',
    'Manage your privacy and cookie settings': 'Menaxho cilësimet e privatësisë dhe cookies',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Ne përdorim cookies thelbësore për të ruajtur sesionet e sigurta dhe cookies opsionale për të mbajtur mend gjuhën dhe preferencat tuaja.',
    'Accept all': 'Prano të gjitha',
    'Essential only': 'Vetëm thelbësoret',
    'Preferences': 'Preferencat',
    'Save preferences': 'Ruaj preferencat',
    'Strictly Necessary Cookies': 'Cookies Strikt të Nevojshme',
    'Always Active': 'Gjithmonë Aktive',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'E nevojshme për funksionalitetin bazë të platformës si autentifikimi, siguria dhe gjendja e aplikimeve vullnetare.',
    'Functional & Language Preferences': 'Cookies Funksionale & të Gjuhës',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Mban mend gjuhën e zgjedhur, filtrat dhe mundësitë e ruajtura.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Mban mend gjuhën e zgjedhur, filtrat dhe mundësitë e ruajtura.',
    'Performance & Analytics': 'Performanca & Analitika',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Ofron statistika anonime dhe të përmbledhura për të përmirësuar reagimin ndaj nevojave urgjente.',
    'Cancel': 'Anulo',
    'Close': 'Mbyll',
    'Welcome Back': 'Mirë se u Ktheve',
    'Create Your Unified Account': 'Krijo Llogarinë Tënde të Unifikuar',
    'Reset Your Password': 'Rivendos Fjalëkalimin',
    'Send Verification Code': 'Dërgo Kodin e Verifikimit',
    'Back to Sign In': 'Kthehu te Hyrja',
    'Volunteer Application': 'Aplikim Vullnetar',
    'Send Application': 'Dërgo Aplikimin',
    'Personal Message / Motivation Note': 'Mesazh Personal / Shënim Motivimi',
    'Optional': 'Opsionale',
    'Your Contact Phone Number': 'Numri Juaj i Telefonit',
    'When are you usually available?': 'Kur jeni zakonisht të disponueshëm?',
    'Application Submitted!': 'Aplikimi u Dërgua!',
    'Save opportunity': 'Ruaj mundësinë',
    'Toggle Menu': 'Hap / Mbyll Menunë',

    // DonatePage
    'Select Charity Partner': 'Zgjidh Partnerin Humanitar',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Zgjidhni një nga partnerët tanë të verifikuar humanitarë më poshtë për të dhuruar drejtpërdrejt në portalin e tyre zyrtar.',
    'Emergency Relief': 'Ndihmë Emergjente',
    'Food Security': 'Siguri Ushqimore',
    'Children & Education': 'Fëmijët & Arsimi',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Ofron ndihmë urgjente mjekësore, strehim emergjent dhe mbrojtje për familjet e prekura nga krizat në mbarë botën.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Shpëton tepricat ushqimore dhe furnizon qindra banka ushqimore evropiane që mbështesin komunitetet në nevojë.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Mbron fëmijët në nevojë në Evropë dhe më gjerë me kujdes shëndetësor, ujë të pastër dhe qasje në arsim.',
    'International Red Cross': 'Kryqi i Kuq Ndërkombëtar',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — Ndihmë Humanitare & Emergjente Globale',
    'ICRC — Global Humanitarian Relief': 'ICRC — Ndihmë Humanitare Globale',
    'FEBA (European Food Banks Federation)': 'FEBA (Federata Evropiane e Bankave Ushqimore)',
    'Food Security & Hunger Relief Across Europe': 'Siguri Ushqimore & Ndihmë Kundër Urisë në Evropë',
    'European Food Banks Federation': 'Federata Evropiane e Bankave Ushqimore',
    'UNICEF Europe': 'UNICEF Evropa',
    'Children’s Rights, Health & Education': 'Të Drejtat, Shëndeti & Arsimi i Fëmijëve',
    'Children & Education Relief': 'Ndihmë për Fëmijët & Arsimin',
    'Selected': 'E Zgjedhur',
    'Selected Partner': 'Partneri i Zgjedhur',
    'Verified Partner': 'Partner i Verifikuar',
    'Official Portal': 'Portali Zyrtar',
    'Donate Now': 'Dhuro Tani',
    'Redirecting to Official Partner...': 'Duke ridrejtuar te Partneri Zyrtar...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      '100% e donacionit tuaj shkon drejtpërdrejt te organizata e zgjedhur përmes portalit të tyre zyrtar dhe të sigurt.',

    // ContactPage
    'Contact & Support': 'Kontakti & Mbështetja',
    'Support & Assistance': 'Mbështetje & Asistencë',
    'We’re Here to Help': 'Jemi Këtu për t’ju Ndihmuar',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Keni pyetje rreth regjistrimit, verifikimit të një organizate apo organizimit të një fushate vullnetare? Na dërgoni një email direkt më poshtë.',
    'Your Full Name': 'Emri Juaj i Plotë',
    'Email Address': 'Adresa e Email-it',
    'Topic / Subject': 'Tema / Subjekti',
    'Message': 'Mesazhi',
    'General Support & Account Assistance': 'Mbështetje e Përgjithshme & Ndihmë me Llogarinë',
    '501(c)(3) Organization Verification': 'Verifikimi i Organizatës Jofitimprurëse',
    'Report a Safety or Conduct Concern': 'Raporto një Shqetësim Sigurie ose Sjelljeje',
    'Corporate Volunteering & Partnership': 'Vullnetarizëm Korporativ & Partneritete',
    'Press, Media & Copyright Inquiries': 'Pyetje për Shtyp, Media & të Drejtën e Autorit',
    'Send Inquiry to GiveBack': 'Dërgo Kërkesën te GiveBack',
    'Sending Email...': 'Duke dërguar email-in...',
    'Email Sent!': 'Email-i u Dërgua!',
    'Send Another Message': 'Dërgo një Mesazh Tjetër',

    // Footer
    'Platform': 'Platforma',
    'About & Legal': 'Rreth Nesh & Ligjore',
    'Stay Connected': 'Qëndroni të Lidhur',
    'Browse Volunteer Work': 'Shfleto Punë Vullnetare',
    'Sign Up & Register': 'Regjistrohu',
    'Volunteer Hours Tracker': 'Ndjekësi i Orëve Vullnetare',
    'Donate & Support Causes': 'Dhuro & Mbështet Qëllime',
    'Our Mission & Team': 'Misioni & Ekipi Ynë',
    'Copyright & Legal Notice': 'Njoftimi Ligjor & i Autorit',
    'Terms of Service': 'Kushtet e Shërbimit',
    'Privacy Policy & GDPR': 'Politika e Privatësisë & GDPR',
    'Contact & Support Center': 'Qendra e Kontaktit & Mbështetjes',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Njoftohuni për thirrjet urgjente vullnetare dhe arritjet komunitare në rajonin tuaj.',
    'Enter your email': 'Shkruani email-in tuaj',
    'Subscribe': 'Abonohu',
    'Official Humanitarian Partners': 'Partnerët Zyrtarë Humanitarë',
    'Vetted 501(c)(3) Charities': 'Organizata të Verifikuara',
    '256-Bit SSL Protection': 'Mbrojtje 256-Bit SSL',
    'Copyright Notice': 'E Drejta e Autorit',
    'Terms & Conditions': 'Kushtet e Përdorimit',
    'Privacy Policy': 'Politika e Privatësisë',
    'Security & EU Copyright': 'Siguria & E Drejta e Autorit në BE',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ dhe logoja e GiveBack janë marka të mbrojtura të GiveBack Global Foundation Inc. E gjithë përmbajtja, asetet e markës, arkitektura softuerike dhe dizajnet e kësaj faqeje mbrohen sipas së drejtës ndërkombëtare të autorit dhe Direktivës së BE-së për të Drejtën e Autorit në Tregun e Vetëm Digjital (Direktiva (BE) 2019/790).',
    'Registered Nonprofit Platform & Trademark': 'Platformë Jofitimprurëse & Markë e Regjistruar',
    'Crafted with compassion &': 'Ndërtuar me dhembshuri &',
    'for communities worldwide.': 'për komunitetet mbarë botës.',

    // Common App Strings
    'Find Opportunities': 'Gjej Mundësi',
    'Find Volunteer Opportunities': 'Gjej Mundësi Vullnetarizmi',
    'Filters': 'Filtrat',
    'Clear All': 'Pastro të Gjitha',
    'Reset Filters': 'Rivendos Filtrat',
    'All': 'Të Gjitha',
    'In-Person': 'Fizikisht',
    'Remote': 'Në Distancë',
    'Hybrid': 'Hibrid',
    'Urgent': 'Urgjente',
    'Urgent Only': 'Vetëm Urgjente',
    'Sort by: Newest': 'Rendit: Më të Rejat',
    'Sort by: Urgent': 'Rendit: Urgjente',
    'Sort by: Spots Open': 'Rendit: Vende të Lira',
    'Grid View': 'Pamje Rrjetë',
    'Map View': 'Pamje Harte',
    'View Details': 'Shiko Detajet',
    'Apply Now': 'Apliko Tani',
    'Remove Post': 'Fshi Postimin',
    'Back to Opportunities': 'Kthehu te Mundësitë',
    'About This Opportunity': 'Rreth Kësaj Mundësie',
    'Responsibilities': 'Përgjegjësitë',
    'Requirements': 'Kërkesat',
    'Volunteer Perks & Verification': 'Përfitimet & Verifikimi',
    'Organization Details': 'Detajet e Organizatës',
    'Redeem Gift Cards with Your Hours': 'Shkëmbe Kartat Dhuratë me Orët Tuaja',
    'Redeem Reward': 'Shkëmbe Shpërblimin',
    'Redeem': 'Shkëmbe',
    'Available Credits': 'Kredite të Disponueshme',
    'Total Hours': 'Orët Totale',
    'Full Name': 'Emri i Plotë',
    'Password': 'Fjalëkalimi',
    'Organization Name (Optional)': 'Emri i Organizatës (Opsional)',
    'City / Location': 'Qyteti / Vendndodhja',
    'Volunteer Skills & Interests': 'Aftësitë & Interesat Vullnetare',
    'Create Account': 'Krijo Llogari',
    'Already have an account?': 'Keni tashmë një llogari?',
    'Don’t have an account?': 'Nuk keni një llogari?',

    // Homepage Hero, Causes, Map, Spotlight & CTA (HTML pages)
    'volunteering': 'vullnetarizmi',
    '100% Free Mutual Aid & Community Impact Network': 'Rrjet 100% Falas për Ndihmë të Ndërsjellë & Ndikim Komunitar',
    'Make a Difference,': 'Bëj Ndryshimin,',
    'Together in Real Time': 'Së Bashku në Kohë Reale',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Zbulo nevojat e verifikuara vullnetare pranë teje ose në mbarë botën, koordino ndihmë të drejtpërdrejtë në lagje brenda sekondash dhe fito kredite për karta dhuratë për çdo orë të regjistruar.',
    'Volunteer Now': 'Bëhu Vullnetar Tani',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Kërko aftësi, qëllim ose qytet (p.sh. Shkup, Tiranë, Në Distancë)...',
    'Find Roles': 'Gjej Role',
    'Verified Local Projects': 'Projekte Lokale të Verifikuara',
    '1-Minute Sign Up': 'Regjistrim për 1 Minutë',
    'Earn Gift Card Credits': 'Fito Kredite Kartash Dhuratë',
    'Browse by Mission': 'Shfleto sipas Misionit',
    '10 Community Cause Categories': '10 Kategori të Qëllimeve Komunitare',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Zgjidh një qëllim që ka rëndësi për ty dhe zbulo mundësi reale vullnetarizmi në qytete ose në distancë.',
    'View All Causes': 'Shiko të Gjitha Qëllimet',
    'Want to Give Your Time?': 'Dëshiron të Dhurosh Kohën Tënde?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Filtro sipas lagjes, mundësive në distancë ose nevojave urgjente. Apliko me një klikim, regjistro orët e verifikuara dhe zhblloko kredite evropiane me 1 orë = 10 kredite.',
    'Need Helping Hands?': 'Ke Nevojë për Ndihmë?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'Organizatat jofitimprurëse, shkollat, organizatorët dhe familjet mund të publikojnë kërkesa ndihme falas, të pranojnë vullnetarë dhe të ndajnë orë shërbimi nga një panel i vetë.',
    'Post a Volunteer Request': 'Publiko një Kërkesë Vullnetare',
    'Donate to Partners': 'Dhuro te Partnerët',
    'Immediate Action Needed': 'Nevojitet Veprim i Menjëhershëm',
    'Urgent Volunteer Needs': 'Nevoja Urgjente Vullnetare',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Këto kërkesa aktive kanë nevojë urgjente për ndihmës. Kliko Apliko Tani ose Shiko Detajet për t’u bashkuar.',
    'See All Urgent Needs': 'Shiko të Gjitha Urgjentet',
    'Community Impact Spotlight': 'Histori e Ndikimit Komunitar',
    'Volunteers': 'Vullnetarë',
    'Service Hours': 'Orë Shërbimi',
    'Read Community Stories': 'Lexo Historitë e Komunitetit',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack heq burokracinë mes dhembshurisë dhe veprimit komunitar. Krijo një llogari falas për të bërë vullnetarizëm në mbarë botën ose për të kërkuar ndihmë sot.',

    // Interactive Map
    'Interactive Global Volunteer Explorer': 'Eksploruesi Interaktiv Global i Vullnetarëve',
    'Discover Opportunities Near You or Worldwide': 'Zbulo Mundësi Pranë Teje ose në Mbarë Botën',
    'Use My GPS': 'Përdor GPS-in Tim',
    'Show All Worldwide': 'Shfaq të Gjitha Globalisht',
    'Search city, country, or cause...': 'Kërko qytet, shtet ose qëllim...',
    'Search city, country, cause, or initiative...': 'Kërko qytet, shtet, qëllim ose nismë...',
    'All Distances': 'Të Gjitha Distancat',
    'Focus Pin': 'Fokuso në Hartë',
    'Details': 'Detajet',

    // Explore / Opportunities Page
    'Explore Volunteer Opportunities': 'Shfleto Mundësitë Vullnetare',
    'Filter Listings': 'Filtro Listimet',
    'Reset all': 'Rivendos të gjitha',
    'Urgent Needs Only': 'Vetëm Nevoja Urgjente',
    'Location Type': 'Lloji i Vendndodhjes',
    'All Locations': 'Të Gjitha Vendndodhjet',
    'In-Person Only': 'Vetëm Fizikisht',
    '100% Remote': '100% Në Distancë',
    'Cause & Category': 'Qëllimi & Kategoria',
    'Cause & Category *': 'Qëllimi & Kategoria *',
    'Browse Causes & Live Map': 'Shfleto Qëllimet & Hartën Drejtpërdrejt',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Filtro sipas qytetit, punës në distancë, kategorisë së qëllimit ose urgjencës në mbi 50 listime globale.',
    'Share why you would like to support this cause...':
      'Ndaj arsyen pse dëshiron të mbështesësh këtë qëllim...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Bashkohu me rrjetin tonë komunitar brenda sekondash. Bëhu vullnetar për qëllime urgjente lokale ose kërko ndihmë kur të duhet.',
    'Grid': 'Rrjetë',
    'Map & Closest': 'Harta & Më të Afërtat',
    'Sort by:': 'Rendit:',
    'Recently Added': 'Të Shtuara Së Fundmi',
    'Urgent Priority': 'Prioritet Urgjent',
    'Most Spots Remaining': 'Më Shumë Vende të Lira',
    'No matching opportunities found': 'Nuk u gjetën mundësi që përputhen',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Provoni të zgjeroni termat e kërkimit, të ndryshoni kategorinë ose të hiqni filtrin urgjent.',
    'Clear All Filters': 'Pastro të Gjithë Filtrat',
    'Search roles, causes, cities (e.g. Skopje)...': 'Kërko role, цели, qytete (p.sh. Shkup)...',
    'Urgent Need': 'Nevojë Urgjente',
    'Citizen Request': 'Kërkesë Qytetare',

    // Opportunity Detail Page
    'Confirm Remove': 'Konfirmo Fshirjen',
    'Share': 'Shpërnda',
    'Copied Link': 'Lidhja u Kopjua',
    'Save': 'Ruaj',
    'Saved': 'E Ruajtur',
    'Location': 'Vendndodhja',
    'Start Date': 'Data e Fillimit',
    'Commitment': 'Angazhimi',
    'Availability': 'Disponueshmëria',
    'About this Volunteer Initiative': 'Rreth Kësaj Nisme Vullnetare',
    'Key Volunteer Responsibilities': 'Përgjegjësitë Kryesore të Vullnetarit',
    'Requirements & Qualifications': 'Kërkesat & Kualifikimet',
    'Volunteer Perks & Amenities': 'Përfitimet & Lehtësitë për Vullnetarin',
    'Desired Skills & Experience': 'Aftësitë & Përvoja e Dëshiruar',
    'Roster Capacity': 'Kapaciteti i Ekipit',
    'Apply for this Opportunity': 'Apliko për Këtë Mundësi',
    'Verified Registered Initiator': 'Organizator i Regjistruar & i Verifikuar',
    'Service hour certificate granted upon completion': 'Certifikatë e orëve të shërbimit jepet pas përfundimit',
    'Hosted by': 'Organizuar nga',

    // Donate Page
    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Zgjidhni një nga partnerët tanë zyrtarë humanitarë më poshtë dhe vazhdoni drejtpërdrejt në faqen e tyre të sigurt të donacioneve.',
    'Continue to Official Donation Page': 'Vazhdo te Faqja Zyrtare e Donacioneve',
    'External Official Site': 'Faqja Zyrtare e Jashtme',
    'ICRC Global Humanitarian Relief': 'ICRC Ndihmë Humanitare Globale',
    'Emergency & Conflict Aid': 'Ndihmë Emergjente & në Konflikte',
    'Food Security Across Europe': 'Siguri Ushqimore në të Gjithë Evropën',
    'Children Relief & Education Programs': 'Проgrame Ndihme & Arsimi për Fëmijë',
    'Child Protection & Relief': 'Mbrojtje & Ndihmë për Fëmijët',

    // Store Page
    'Store Is Closed': 'Dyqani Është i Mbyllur',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Hyni në llogarinë tuaj GiveBack për të hyrë në Dyqanin Evropian të Kartave Dhuratë dhe për të shfrytëzuar kreditet tuaja.',
    'Sign In to Open Store': 'Hyr për të Hapur Dyqanin',
    'GiveBack European Rewards Store': 'Dyqani Evropian i Shpërblimeve GiveBack',
    'Redeem Credits for European Gift Cards': 'Shkëmbe Kreditet për Karta Dhuratë Evropiane',
    'Your Credit Balance': 'Bilanci Juaj i Krediteve',
    'My Hours': 'Orët e Mia',
    'Earn More': 'Fito Më Shumë',
    'Shopping': 'Blerje',
    'Food & Groceries': 'Ushqim & Produkte',
    'Sports & Leisure': 'Sport & Kohë e Lirë',
    'Gaming & Tech': 'Lojëra & Teknologji',
    'Search brands...': 'Kërko marka...',
    'Affordable Only': 'Vetëm të Përballueshmet',
    'Select Amount': 'Zgjidh Vlerën',
    'Copy Code': 'Kopjo Kodin',
    'Copied!': 'U Kopjua!',
    'Confirm Gift Card Redemption': 'Konfirmo Shkëmbimin e Kartës Dhuratë',
    'Current Balance': 'Bilanci Aktual',
    'Redemption Cost': 'Kostoja e Shkëmbimit',
    'Remaining Balance': 'Bilanci i Mbetur',
    'Confirm & Get Code': 'Konfirmo & Merr Kodin',

    // Dashboard & Signup & Request Help & About & Legal & Contact
    'Sign In to Access Dashboard': 'Hyr për të Hapur Panelin',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Ndiq aplikimet, verifiko orët, menaxho nevojat e publikuara dhe shkarko certifikatat e shërbimit.',
    'Unified Account': 'Llogari e Unifikuar',
    'Post a Need': 'Publiko Nevojë',
    'Browse Needs': 'Shfleto Nevojat',
    'Badges & Hours': 'Medaljet & Orët',
    'Total Hours Logged': 'Totali i Orëve të Regjistruara',
    'Your Applications': 'Aplikimet Tuaja',
    'Your Posted Requests': 'Kërkesat e Publikuara prej Jush',
    'Incoming Volunteer Applicants': 'Aplikantët e Ardhur Vullnetarë',
    'Accept': 'Prano',
    'Decline': 'Refuzo',
    'Award Verified Hours:': 'Ndaj Orë të Verifikuara:',
    'Update Hours & Credits': 'Përditëso Orët & Kreditet',
    'Target Hours Goal:': 'Objektivi i Orëve:',
    'Save Target': 'Ruaj Objektivin',
    'Official GiveBack Volunteer Certificate': 'Certifikatë Zyrtare Vullnetare GiveBack',
    'Print Service Certificate': 'Printo Certifikatën e Shërbimit',
    'Create Your Free Account': 'Krijo Llogarinë Tënde Falas',
    'Welcome Back to GiveBack': 'Mirë se u Ktheve në GiveBack',
    'One Account for Giving & Receiving Aid': 'Një Llogari për Dhënie & Marrje Ndihme',
    'Sign Up (New Member)': 'Regjistrohu (Anëtar i Ri)',
    'Forgot password?': 'Keni harruar fjalëkalimin?',
    'Contact GiveBack': 'Kontakto GiveBack',
    'Send Message': 'Dërgo Mesazhin',
    'Community Impact Stories': 'Historitë e Ndikimit Komunitar',
    'Legal, Terms & Privacy': 'Ligjore, Kushtet & Privatësia'
  };

  var MK_TRANSLATIONS = {
    'Home': 'Почетна',
    'About Us': 'За Нас',
    'Opportunities': 'Можности',
    'Store': 'Продавница',
    'Donate': 'Донирај',
    'Contact': 'Контакт',
    'Sign Up': 'Регистрирај се',
    'Sign In': 'Најави се',
    'Sign Out': 'Одјави се',
    'Request Help': 'Побарај Помош',
    'Request Volunteers': 'Побарај Волонтери',
    'Connecting Goodwill & Community Need': 'Поврзување на Добра Волја и Потреби на Заедницата',
    'Signed in as': 'Најавен како',
    'Verified Member': 'Потврден Член',
    'Sign Up / Switch Account': 'Регистрација / Промени Профил',
    'My Dashboard & Hours': 'Моја Табла и Часови',
    'My Applications': 'Мои Апликации',
    'Manage Posted Requests': 'Управувај со Објавени Барања',
    'Gift Card Store': 'Продавница за Подарок Картички',
    'Gift Card Rewards Store': 'Продавница за Наградни Картички',
    'Copyright & Legal Policy': 'Авторски Права и Правна Политика',
    'Request Volunteers (Post Need)': 'Побарај Волонтери (Објави Потреба)',
    'Language': 'Јазик',
    'Select Language': 'Избери Јазик',
    'cr': 'кр',

    // Blendy Volunteering Hero
    'Food': 'Храна',
    'Nature': 'Природа',
    'Learning': 'Учење',
    'Care': 'Грижа',
    'FIND OPPORTUNITIES': 'НАЈДИ МОЖНОСТИ',

    // Causes
    'Cause': 'Цел',
    'Causes': 'Цели',
    'All Causes': 'Сите Цели',
    'Community Causes': 'Општествени Цели',
    'Volunteer cause categories': 'Категории на волонтерски цели',
    'Previous cause': 'Претходна цел',
    'Next cause': 'Следна цел',
    'Hunger & Food Relief': 'Храна и Помош при Глад',
    'Animals & Wildlife': 'Животни и Природен Свет',
    'Animal Welfare': 'Грижа за Животни',
    'Education & Tutoring': 'Образование и Менторство',
    'Youth & Education': 'Млади и Образование',
    'Environment & Nature': 'Животна Средина и Природа',
    'Elderly & Senior Care': 'Грижа за Стари Лица',
    'Senior & Disability Care': 'Грижа за Стари и Лица со Попреченост',
    'Community & Social': 'Заедница и Социјална Помош',
    'Community & Neighbors': 'Заедница и Соседи',
    'Health & Wellness': 'Здравје и Благосостојба',
    'Disaster & Crisis Aid': 'Помош при Кризи и Катастрофи',
    'Crisis & Disaster Relief': 'Помош при Кризи и Катастрофи',
    'Technology & Digital Aid': 'Технологија и Дигитална Помош',
    'Tech & Digital Literacy': 'Технологија и Дигитална Писменост',
    'Arts & Culture': 'Уметност и Култура',

    // HomePage
    'Global Mutual Aid & Volunteer Exchange': 'Глобална Заемна Помош и Размена на Волонтери',
    '100% Free': '100% Бесплатно',
    'Connect goodwill with urgent community need.': 'Поврзете ја добрата волја со итните потреби на заедницата.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ ги обединува посветените волонтери со проверени организации, локални иницијативи и соседи на кои им е потребна помош — со GPS мапа во живо и потврдени сертификати.',
    'Explore Opportunities': 'Разгледај Можности',
    'How It Works': 'Како Функционира',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Пребарај улоги, вештини или градови (пр. Скопје, Тирана, Берлин)...',
    'Search': 'Пребарај',
    'Vetted Nonprofits & Requests': 'Проверени Организации и Барања',
    'Unified Volunteer/Organizer Account': 'Обединет Профил Волонтер/Организатор',
    'Printable Service Certificates': 'Сертификати за Печатење',
    'Causes That Matter': 'Цели што Значат',
    'Find Your Cause in Seconds': 'Најди ја Твојата Цел за Секунди',
    'Browse all opportunities': 'Разгледај ги сите можности',
    'Explore': 'Истражи',
    'How GiveBack™ Works': 'Како Функционира GiveBack™',
    'One Account to Give Help or Ask for Support': 'Еден Профил за Давање Помош или Барање Поддршка',
    'Full guide & FAQ': 'Целосен водич и ЧПП',
    'For Volunteers': 'За Волонтери',
    'Lend Your Time, Skills & Compassion': 'Подарете го Вашето Време, Вештини и Сочувство',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Филтрирај по цел, онлајн или физичко присуство, или точна GPS оддалеченост.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Поднеси брза апликација со еден клик со твојата достапност и мотивација.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Следи го статусот на прифаќање и испечати потпишани сертификати за училиште или работа.',
    'Browse Volunteer Roles': 'Прегледај Волонтерски Улоги',
    'For Organizers & Neighbors': 'За Организатори и Соседи',
    'Mobilize Trusted Local Helpers Fast': 'Брзо Мобилизирајте Доверливи Локални Помагачи',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Отворено за регистрирани организации, училишта, клиники, здруженија и поединци.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Објави распоред, потребни места и ознаки Итно за помалку од две минути.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Прегледај ги апликантите и прифати или одбиј волонтери од твојата Табла за Организатори.',
    'Post a Volunteer Need': 'Објави Потреба за Волонтери',
    'Immediate Support Needed': 'Потребна е Итна Поддршка',
    'Urgent Volunteer Opportunities': 'Итни Волонтерски Можности',
    'View all urgent': 'Види ги сите итни',
    'Read all impact stories': 'Прочитај ги сите приказни',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Основано од Рон Османи (14) и Аник Адеми (14)',
    'Ready to Make Your Hours Count?': 'Подготвени Вашите Часови да Вредат?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ ги отстранува бариерите меѓу сочувството и акцијата. Создадете бесплатен профил за да волонтирате ширум светот или да организирате локална помош денес.',
    'Open My Dashboard': 'Отвори Моја Табла',
    'Create Free Account': 'Создај Бесплатен Профил',
    'Read Our Story': 'Прочитај ја Нашата Приказна',

    // Cookie Consent & Auth / Apply Modals
    'Cookie & Privacy Notice': 'Известување за Колачиња и Приватност',
    'Cookie Preferences': 'Поставки за Колачиња',
    'Manage your privacy and cookie settings': 'Управувајте со поставките за приватност и колачиња',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Користиме неопходни колачиња за безбедни сесии и опционални колачиња за да го зачуваме вашиот јазик и поставки.',
    'Accept all': 'Прифати ги сите',
    'Essential only': 'Само неопходните',
    'Preferences': 'Поставки',
    'Save preferences': 'Зачувај поставки',
    'Strictly Necessary Cookies': 'Строго Неопходни Колачиња',
    'Always Active': 'Секогаш Активно',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Неопходно за основните функции како најавување, безбедност и статус на апликации.',
    'Functional & Language Preferences': 'Функционални и Јазични Колачиња',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Го памети избраниот јазик, филтрите и зачуваните можности.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Го памети избраниот јазик, филтрите и зачуваните можности.',
    'Performance & Analytics': 'Перформанси и Аналитика',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Обезбедува анонимна статистика за побрзо одговарање на итните потреби на заедницата.',
    'Cancel': 'Откажи',
    'Close': 'Затвори',
    'Welcome Back': 'Добредојдовте Назад',
    'Create Your Unified Account': 'Создај Обединет Профил',
    'Reset Your Password': 'Ресетирај Лозинка',
    'Send Verification Code': 'Испрати Код за Потврда',
    'Back to Sign In': 'Назад кон Најава',
    'Volunteer Application': 'Волонтерска Апликација',
    'Send Application': 'Испрати Апликација',
    'Personal Message / Motivation Note': 'Лична Порака / Мотивација',
    'Optional': 'Опционално',
    'Your Contact Phone Number': 'Ваш Контакт Телефон',
    'When are you usually available?': 'Кога сте обично достапни?',
    'Application Submitted!': 'Апликацијата е Испратена!',
    'Save opportunity': 'Зачувај можност',
    'Toggle Menu': 'Отвори / Затвори Мени',

    // DonatePage
    'Select Charity Partner': 'Изберете Хуманитарен Партнер',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Изберете еден од нашите проверени меѓународни хуманитарни партнери подолу за да донирате директно на нивниот официјален портал.',
    'Emergency Relief': 'Итна Помош',
    'Food Security': 'Безбедност на Храна',
    'Children & Education': 'Деца и Образование',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Обезбедува итна медицинска помош, засолниште и заштита за семејствата погодени од кризи ширум светот.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Спасува вишок храна и снабдува стотици европски банки за храна што им помагаат на заедниците соочени со глад.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Ги заштитува ранливите деца низ Европа и пошироко со здравствена заштита, чиста вода и пристап до образование.',
    'International Red Cross': 'Меѓународен Црвен Крст',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — Глобална Хуманитарна и Итна Помош',
    'ICRC — Global Humanitarian Relief': 'ICRC — Глобална Хуманитарна Помош',
    'FEBA (European Food Banks Federation)': 'FEBA (Европска Федерација на Банки за Храна)',
    'Food Security & Hunger Relief Across Europe': 'Безбедност на Храна и Помош при Глад низ Европа',
    'European Food Banks Federation': 'Европска Федерација на Банки за Храна',
    'UNICEF Europe': 'УНИЦЕФ Европа',
    'Children’s Rights, Health & Education': 'Права на Децата, Здравје и Образование',
    'Children & Education Relief': 'Помош за Деца и Образование',
    'Selected': 'Избрано',
    'Selected Partner': 'Избран Партнер',
    'Verified Partner': 'Потврден Партнер',
    'Official Portal': 'Официјален Портал',
    'Donate Now': 'Донирај Сега',
    'Redirecting to Official Partner...': 'Пренасочување кон Официјалниот Партнер...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      '100% од вашата донација оди директно до избраната организација преку нивниот официјален безбеден портал.',

    // ContactPage
    'Contact & Support': 'Контакт и Поддршка',
    'Support & Assistance': 'Поддршка и Помош',
    'We’re Here to Help': 'Тука сме да Помогнеме',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Имате прашања за регистрација, верификација на организација или волонтерска акција? Испратете ни директна порака подолу.',
    'Your Full Name': 'Вашето Име и Презиме',
    'Email Address': 'Е-пошта',
    'Topic / Subject': 'Тема / Наслов',
    'Message': 'Порака',
    'General Support & Account Assistance': 'Општа Поддршка и Помош со Профилот',
    '501(c)(3) Organization Verification': 'Верификација на Непрофитна Организација',
    'Report a Safety or Conduct Concern': 'Пријави Проблем со Безбедност или Однесување',
    'Corporate Volunteering & Partnership': 'Корпоративно Волонтирање и Партнерство',
    'Press, Media & Copyright Inquiries': 'Медиуми, Новинари и Авторски Права',
    'Send Inquiry to GiveBack': 'Испрати Порака до GiveBack',
    'Sending Email...': 'Се испраќа...',
    'Email Sent!': 'Пораката е Испратена!',
    'Send Another Message': 'Испрати Друга Порака',

    // Footer
    'Platform': 'Платформа',
    'About & Legal': 'За Нас и Правно',
    'Stay Connected': 'Останете Поврзани',
    'Browse Volunteer Work': 'Прегледај Волонтерска Работа',
    'Sign Up & Register': 'Регистрирај се',
    'Volunteer Hours Tracker': 'Следење на Волонтерски Часови',
    'Donate & Support Causes': 'Донирај и Поддржи Цели',
    'Our Mission & Team': 'Наша Мисија и Тим',
    'Copyright & Legal Notice': 'Авторски Права и Правно Известување',
    'Terms of Service': 'Услови за Користење',
    'Privacy Policy & GDPR': 'Политика за Приватност и GDPR',
    'Contact & Support Center': 'Центар за Контакт и Поддршка',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Добивајте известувања за итни волонтерски повици во вашиот регион.',
    'Enter your email': 'Внесете ја вашата е-пошта',
    'Subscribe': 'Претплати се',
    'Official Humanitarian Partners': 'Официјални Хуманитарни Партнери',
    'Vetted 501(c)(3) Charities': 'Проверени Организации',
    '256-Bit SSL Protection': '256-Bit SSL Заштита',
    'Copyright Notice': 'Авторски Права',
    'Terms & Conditions': 'Услови и Правила',
    'Registered Nonprofit Platform & Trademark': 'Непрофитна Платформа и Заштитен Знак',
    'Privacy Policy': 'Политика за Приватност',
    'Security & EU Copyright': 'Безбедност и Авторски Права во ЕУ',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ и логото на GiveBack се заштитени трговски марки на GiveBack Global Foundation Inc. Целата содржина, софтверската архитектура и дизајнот на оваа веб-страница се заштитени според меѓународното право и Директивата на ЕУ за авторски права на единствениот дигитален пазар (Директива (ЕУ) 2019/790).',
    'Crafted with compassion &': 'Создадено со сочувство и',
    'for communities worldwide.': 'за заедниците ширум светот.',

    // Common App Strings
    'Find Opportunities': 'Најди Можности',
    'Find Volunteer Opportunities': 'Најди Волонтерски Можности',
    'Filters': 'Филтри',
    'Clear All': 'Исчисти Сè',
    'Reset Filters': 'Ресетирај Филтри',
    'All': 'Сите',
    'In-Person': 'Во Живо',
    'Remote': 'Од Далечина',
    'Hybrid': 'Хибридно',
    'Urgent': 'Итно',
    'Urgent Only': 'Само Итни',
    'Sort by: Newest': 'Подреди: Најнови',
    'Sort by: Urgent': 'Подреди: Итни',
    'Sort by: Spots Open': 'Подреди: Слободни Места',
    'Grid View': 'Мрежен Приказ',
    'Map View': 'Приказ на Мапа',
    'View Details': 'Види Детали',
    'Apply Now': 'Аплицирај Сега',
    'Remove Post': 'Избриши Објава',
    'Back to Opportunities': 'Назад кон Можности',
    'About This Opportunity': 'За Оваа Можност',
    'Responsibilities': 'Одговорности',
    'Requirements': 'Услови',
    'Volunteer Perks & Verification': 'Придобивки и Верификација',
    'Organization Details': 'Детали за Организацијата',
    'Redeem Gift Cards with Your Hours': 'Искористи Подарок Картички со Вашите Часови',
    'Redeem Reward': 'Искористи Награда',
    'Redeem': 'Искористи',
    'Available Credits': 'Достапни Кредити',
    'Total Hours': 'Вкупно Часови',
    'Full Name': 'Име и Презиме',
    'Password': 'Лозинка',
    'Organization Name (Optional)': 'Име на Организација (Опционално)',
    'City / Location': 'Град / Локација',
    'Volunteer Skills & Interests': 'Волонтерски Вештини и Интереси',
    'Create Account': 'Создај Профил',
    'Already have an account?': 'Веќе имате профил?',
    'Don’t have an account?': 'Немате профил?',

    // Homepage Hero, Causes, Map, Spotlight & CTA (HTML pages)
    'volunteering': 'волонтирање',
    '100% Free Mutual Aid & Community Impact Network': '100% Бесплатна Мрежа за Заемна Помош и Влијание',
    'Make a Difference,': 'Направете Разлика,',
    'Together in Real Time': 'Заедно во Реално Време',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Откријте проверени волонтерски потреби близу до вас или ширум светот, координирајте локална помош за секунди и заработете кредити за подарок картички за секој евидентиран час.',
    'Volunteer Now': 'Волонтирај Сега',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Пребарај вештина, цел или град (пр. Скопје, Тирана, Од Далечина)...',
    'Find Roles': 'Најди Улоги',
    'Verified Local Projects': 'Проверени Локални Проекти',
    '1-Minute Sign Up': 'Регистрација за 1 Минута',
    'Earn Gift Card Credits': 'Заработи Подарок Кредити',
    'Browse by Mission': 'Прегледај по Мисија',
    '10 Community Cause Categories': '10 Категории на Општествени Цели',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Изберете цел што ви значи и истражете живи волонтерски можности низ градовите или од далечина.',
    'View All Causes': 'Види ги Сите Цели',
    'Want to Give Your Time?': 'Сакате да Подарите Време?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Филтрирајте по населба, онлајн опции или итни потреби. Аплицирајте со еден клик, евидентирајте часови и отклучете европски подарок картички со 1 час = 10 кредити.',
    'Need Helping Hands?': 'Ви Треба Помош?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'Непрофитните организации, училиштата, организаторите и семејствата можат бесплатно да објават барања за помош, да прифатат волонтери и да доделат часови од една табла.',
    'Post a Volunteer Request': 'Објави Барање за Волонтери',
    'Donate to Partners': 'Донирај кај Партнерите',
    'Immediate Action Needed': 'Потребна е Итна Акција',
    'Urgent Volunteer Needs': 'Итни Волонтерски Потреби',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'На овие активни барања веднаш им требаат дополнителни помагачи. Кликнете Аплицирај Сега или Види Детали за да се вклучите.',
    'See All Urgent Needs': 'Види ги Сите Итни Потреби',
    'Community Impact Spotlight': 'Истакната Приказна за Влијание',
    'Volunteers': 'Волонтери',
    'Service Hours': 'Часови Служба',
    'Read Community Stories': 'Прочитај Приказни од Заедницата',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack ги отстранува бариерите меѓу сочувството и акцијата. Создадете бесплатен профил за да волонтирате ширум светот или да организирате локална помош денес.',

    // Interactive Map
    'Interactive Global Volunteer Explorer': 'Интерактивен Глобален Истражувач за Волонтери',
    'Discover Opportunities Near You or Worldwide': 'Откријте Можности Близу до Вас или Ширум Светот',
    'Use My GPS': 'Користи Мој GPS',
    'Show All Worldwide': 'Прикажи Сè Ширум Светот',
    'Search city, country, or cause...': 'Пребарај град, земја или цел...',
    'Search city, country, cause, or initiative...': 'Пребарај град, земја, цел или иницијатива...',
    'All Distances': 'Сите Растојанија',
    'Focus Pin': 'Фокусирај на Мапа',
    'Details': 'Детали',

    // Explore / Opportunities Page
    'Explore Volunteer Opportunities': 'Истражи Волонтерски Можности',
    'Filter Listings': 'Филтрирај Огласи',
    'Reset all': 'Ресетирај сè',
    'Urgent Needs Only': 'Само Итни Потреби',
    'Location Type': 'Тип на Локација',
    'All Locations': 'Сите Локации',
    'In-Person Only': 'Само во Живо',
    '100% Remote': '100% Од Далечина',
    'Cause & Category': 'Цел и Категорија',
    'Cause & Category *': 'Цел и Категорија *',
    'Browse Causes & Live Map': 'Прегледај Цели и Мапа во Живо',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Филтрирајте по град, работа од далечина, категорија на цел или итност низ повеќе од 50 глобални огласи.',
    'Share why you would like to support this cause...':
      'Споделете зошто сакате да ја поддржите оваа цел...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Приклучете се на нашата мрежа за секунди. Волонтирајте за итни локални цели или побарајте помош кога ви треба.',
    'Grid': 'Мрежа',
    'Map & Closest': 'Мапа и Најблиски',
    'Sort by:': 'Подреди по:',
    'Recently Added': 'Неодамна Додадени',
    'Urgent Priority': 'Итен Приоритет',
    'Most Spots Remaining': 'Најмногу Слободни Места',
    'No matching opportunities found': 'Не се пронајдени соодветни можности',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Обидете се да ги проширите зборовите за пребарување, сменете ја категоријата или исклучете го итниот филтер.',
    'Clear All Filters': 'Исчисти ги Сите Филтри',
    'Search roles, causes, cities (e.g. Skopje)...': 'Пребарај улоги, цели, градови (пр. Скопје)...',
    'Urgent Need': 'Итна Потреба',
    'Citizen Request': 'Граѓанско Барање',

    // Opportunity Detail Page
    'Confirm Remove': 'Потврди Бришење',
    'Share': 'Сподели',
    'Copied Link': 'Линкот е Копиран',
    'Save': 'Зачувај',
    'Saved': 'Зачувано',
    'Location': 'Локација',
    'Start Date': 'Почетен Датум',
    'Commitment': 'Ангажман',
    'Availability': 'Достапност',
    'About this Volunteer Initiative': 'За Оваа Волонтерска Иницијатива',
    'Key Volunteer Responsibilities': 'Клучни Волонтерски Одговорности',
    'Requirements & Qualifications': 'Услови и Квалификации',
    'Volunteer Perks & Amenities': 'Волонтерски Погодности',
    'Desired Skills & Experience': 'Посакувани Вештини и Искуство',
    'Roster Capacity': 'Капацитет на Тимот',
    'Apply for this Opportunity': 'Аплицирај за Оваа Можност',
    'Verified Registered Initiator': 'Потврден Регистриран Иницијатор',
    'Service hour certificate granted upon completion': 'Сертификат за волонтерски часови се доделува по завршување',
    'Hosted by': 'Организирано од',

    // Donate Page
    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Изберете еден од нашите официјални хуманитарни партнери подолу и продолжете директно на нивната безбедна страница за донации.',
    'Continue to Official Donation Page': 'Продолжи до Официјалната Страница за Донации',
    'External Official Site': 'Официјална Надворешна Страница',
    'ICRC Global Humanitarian Relief': 'ICRC Глобална Хуманитарна Помош',
    'Emergency & Conflict Aid': 'Итна и Кризна Помош',
    'Food Security Across Europe': 'Безбедност на Храна низ Европа',
    'Children Relief & Education Programs': 'Програми за Помош и Образование на Деца',
    'Child Protection & Relief': 'Заштита и Помош за Деца',

    // Store Page
    'Store Is Closed': 'Продавницата е Затворена',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Најавете се на вашиот профил на GiveBack за пристап до Европската Продавница за Подарок Картички.',
    'Sign In to Open Store': 'Најави се за Отворање',
    'GiveBack European Rewards Store': 'Европска Продавница за Награди GiveBack',
    'Redeem Credits for European Gift Cards': 'Искористи Кредити за Европски Подарок Картички',
    'Your Credit Balance': 'Вашиот Баланс на Кредити',
    'My Hours': 'Мои Часови',
    'Earn More': 'Заработи Повеќе',
    'Shopping': 'Шопинг',
    'Food & Groceries': 'Храна и Намирници',
    'Sports & Leisure': 'Спорт и Слободно Време',
    'Gaming & Tech': 'Игри и Технологија',
    'Search brands...': 'Пребарај брендови...',
    'Affordable Only': 'Само Достапни со Кредити',
    'Select Amount': 'Избери Износ',
    'Copy Code': 'Копирај Код',
    'Copied!': 'Копирано!',
    'Confirm Gift Card Redemption': 'Потврди Искористување на Картичка',
    'Current Balance': 'Тековен Баланс',
    'Redemption Cost': 'Цена за Искористување',
    'Remaining Balance': 'Преостанат Баланс',
    'Confirm & Get Code': 'Потврди и Земи Код',

    // Dashboard & Signup & Request Help & About & Legal & Contact
    'Sign In to Access Dashboard': 'Најави се за Пристап до Таблата',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Следете апликации, потврдете часови, управувајте со објавени потреби и преземете сертификати.',
    'Unified Account': 'Обединет Профил',
    'Post a Need': 'Објави Потреба',
    'Browse Needs': 'Прегледај Потреби',
    'Badges & Hours': 'Значки и Часови',
    'Total Hours Logged': 'Вкупно Евидентирани Часови',
    'Your Applications': 'Ваши Апликации',
    'Your Posted Requests': 'Ваши Објавени Барања',
    'Incoming Volunteer Applicants': 'Пристигнати Волонтери',
    'Accept': 'Прифати',
    'Decline': 'Одбиј',
    'Award Verified Hours:': 'Додели Потврдени Часови:',
    'Update Hours & Credits': 'Ажурирај Часови и Кредити',
    'Target Hours Goal:': 'Целни Часови:',
    'Save Target': 'Зачувај Цел',
    'Official GiveBack Volunteer Certificate': 'Официјален Волонтерски Сертификат GiveBack',
    'Print Service Certificate': 'Печати Сертификат',
    'Create Your Free Account': 'Создадете Бесплатен Профил',
    'Welcome Back to GiveBack': 'Добредојдовте Назад на GiveBack',
    'One Account for Giving & Receiving Aid': 'Еден Профил за Давање и Примање Помош',
    'Sign Up (New Member)': 'Регистрирај се (Нов Член)',
    'Forgot password?': 'Заборавена лозинка?',
    'Contact GiveBack': 'Контактирај го GiveBack',
    'Send Message': 'Испрати Порака',
    'Community Impact Stories': 'Приказни за Влијанието во Заедницата',
    'Legal, Terms & Privacy': 'Правно, Услови и Приватност'
  };

  var TR_TRANSLATIONS = {
    'Home': 'Ana Sayfa',
    'About Us': 'Hakkımızda',
    'Opportunities': 'Fırsatlar',
    'Store': 'Mağaza',
    'Donate': 'Bağış Yap',
    'Contact': 'İletişim',
    'Sign Up': 'Kayıt Ol',
    'Sign In': 'Giriş Yap',
    'Sign Out': 'Çıkış Yap',
    'Request Help': 'Yardım İste',
    'Request Volunteers': 'Gönüllü Talep Et',
    'Connecting Goodwill & Community Need': 'İyi Niyeti Toplum İhtiyaçlarıyla Buluşturuyoruz',
    'Signed in as': 'Giriş yapan',
    'Verified Member': 'Doğrulanmış Üye',
    'Sign Up / Switch Account': 'Kayıt Ol / Hesap Değiştir',
    'My Dashboard & Hours': 'Panelim & Saatlerim',
    'My Applications': 'Başvurularım',
    'Manage Posted Requests': 'Yayınlanan Talepleri Yönet',
    'Gift Card Store': 'Hediye Kartı Mağazası',
    'Gift Card Rewards Store': 'Hediye Kartı Ödül Mağazası',
    'Copyright & Legal Policy': 'Telif Hakkı & Yasal Politika',
    'Request Volunteers (Post Need)': 'Gönüllü Talep Et (İhtiyaç Paylaş)',
    'Language': 'Dil',
    'Select Language': 'Dil Seçin',
    'cr': 'kr',

    'Food': 'Gıda',
    'Nature': 'Doğa',
    'Learning': 'Eğitim',
    'Care': 'Bakım',
    'FIND OPPORTUNITIES': 'FIRSATLARI KEŞFET',

    'Cause': 'Alan',
    'Causes': 'Alanlar',
    'All Causes': 'Tüm Alanlar',
    'Community Causes': 'Topluluk Alanları',
    'Volunteer cause categories': 'Gönüllülük alanı kategorileri',
    'Previous cause': 'Önceki alan',
    'Next cause': 'Sonraki alan',
    'Hunger & Food Relief': 'Açlık & Gıda Yardımı',
    'Animals & Wildlife': 'Hayvanlar & Yaban Hayatı',
    'Animal Welfare': 'Hayvan Refahı',
    'Education & Tutoring': 'Eğitim & Özel Ders',
    'Youth & Education': 'Gençlik & Eğitim',
    'Environment & Nature': 'Çevre & Doğa',
    'Elderly & Senior Care': 'Yaşlı Bakımı & Destek',
    'Senior & Disability Care': 'Yaşlı & Engelli Bakımı',
    'Community & Social': 'Topluluk & Sosyal Destek',
    'Community & Neighbors': 'Topluluk & Komşular',
    'Health & Wellness': 'Sağlık & Esenlik',
    'Disaster & Crisis Aid': 'Afet & Kriz Yardımı',
    'Crisis & Disaster Relief': 'Kriz & Afet Yardımı',
    'Technology & Digital Aid': 'Teknoloji & Dijital Destek',
    'Tech & Digital Literacy': 'Teknoloji & Dijital Okuryazarlık',
    'Arts & Culture': 'Sanat & Kültür',

    'Global Mutual Aid & Volunteer Exchange': 'Küresel Dayanışma & Gönüllü Ağı',
    '100% Free': '%100 Ücretsiz',
    'Connect goodwill with urgent community need.': 'İyi niyeti acil topluluk ihtiyaçlarıyla buluşturun.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™, tutkulu gönüllüleri onaylı sivil toplum kuruluşları, yerel girişimler ve desteğe ihtiyaç duyan komşularla canlı GPS haritası ve doğrulanmış hizmet sertifikalarıyla buluşturur.',
    'Explore Opportunities': 'Fırsatları Keşfet',
    'How It Works': 'Nasıl Çalışır',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Rol, beceri veya şehir ara (örn. Üsküp, Tiran, Berlin)...',
    'Search': 'Ara',
    'Vetted Nonprofits & Requests': 'Onaylı Kurumlar & Talepler',
    'Unified Volunteer/Organizer Account': 'Birleşik Gönüllü/Organizatör Hesabı',
    'Printable Service Certificates': 'Yazdırılabilir Hizmet Sertifikaları',
    'Causes That Matter': 'Önem Taşıyan Alanlar',
    'Find Your Cause in Seconds': 'Saniyeler İçinde Alanını Bul',
    'Browse all opportunities': 'Tüm fırsatlara göz at',
    'Explore': 'Keşfet',
    'How GiveBack™ Works': 'GiveBack™ Nasıl Çalışır',
    'One Account to Give Help or Ask for Support': 'Yardım Etmek veya Destek İstemek İçin Tek Hesap',
    'Full guide & FAQ': 'Tam rehber & SSS',
    'For Volunteers': 'Gönüllüler İçin',
    'Lend Your Time, Skills & Compassion': 'Zamanınızı, Becerilerinizi ve Şefkatinizi Paylaşın',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Alana, uzaktan veya yüz yüze katılıma ya da kesin GPS mesafesine göre filtreleyin.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Uygunluğunuz ve motivasyon notunuzla tek tıkla hızlı başvuru gönderin.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Kabul durumunu takip edin ve okul veya iş için imzalı Hizmet Sertifikaları yazdırın.',
    'Browse Volunteer Roles': 'Gönüllü Rollerine Göz At',
    'For Organizers & Neighbors': 'Organizatörler & Komşular İçin',
    'Mobilize Trusted Local Helpers Fast': 'Güvenilir Yerel Yardımcıları Hızla Harekete Geçirin',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Kayıtlı derneklere, okullara, kliniklere, yerel gruplara ve bireylere açıktır.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Takvimi, gereken kontenjanı ve Acil etiketlerini iki dakikadan kısa sürede yayınlayın.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Başvuranları inceleyin ve Organizatör Panelinizden gönüllüleri kabul veya reddedin.',
    'Post a Volunteer Need': 'Gönüllü İhtiyacı Yayınla',
    'Immediate Support Needed': 'Acil Destek Gerekiyor',
    'Urgent Volunteer Opportunities': 'Acil Gönüllülük Fırsatları',
    'View all urgent': 'Tüm acilleri gör',
    'Read all impact stories': 'Tüm etki hikâyelerini oku',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Ron Osmani (14) & Anik Ademi (14) tarafından kuruldu',
    'Ready to Make Your Hours Count?': 'Saatlerinizi Değerlendirmeye Hazır mısınız?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™, şefkat ile topluluk eylemi arasındaki bürokrasiyi kaldırır. Dünya genelinde gönüllü olmak veya bugün yerel bir amaç için destek toplamak üzere ücretsiz tek bir hesap oluşturun.',
    'Open My Dashboard': 'Panelimi Aç',
    'Create Free Account': 'Ücretsiz Hesap Oluştur',
    'Read Our Story': 'Hikâyemizi Oku',

    'Cookie & Privacy Notice': 'Çerez & Gizlilik Bildirimi',
    'Cookie Preferences': 'Çerez Tercihleri',
    'Manage your privacy and cookie settings': 'Gizlilik ve çerez ayarlarınızı yönetin',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Güvenli oturumları sürdürmek için zorunlu çerezler, dilinizi ve tercihlerinizi hatırlamak için isteğe bağlı çerezler kullanıyoruz.',
    'Accept all': 'Tümünü kabul et',
    'Essential only': 'Yalnızca zorunlu',
    'Preferences': 'Tercihler',
    'Save preferences': 'Tercihleri kaydet',
    'Strictly Necessary Cookies': 'Kesinlikle Gerekli Çerezler',
    'Always Active': 'Her Zaman Aktif',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Kimlik doğrulama, güvenlik ve gönüllü başvuru durumu gibi temel platform işlevleri için gereklidir.',
    'Functional & Language Preferences': 'İşlevsel & Dil Tercihleri',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Seçtiğiniz dili, filtreleri ve kaydedilen fırsatları hatırlar.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Seçtiğiniz dili, filtreleri ve kaydedilen fırsatları hatırlar.',
    'Performance & Analytics': 'Performans & Analitik',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Acil topluluk ihtiyaçlarına daha hızlı yanıt verebilmemiz için toplu ve anonim içgörüler sağlar.',
    'Cancel': 'İptal',
    'Close': 'Kapat',
    'Welcome Back': 'Tekrar Hoş Geldiniz',
    'Create Your Unified Account': 'Birleşik Hesabınızı Oluşturun',
    'Reset Your Password': 'Şifrenizi Sıfırlayın',
    'Send Verification Code': 'Doğrulama Kodu Gönder',
    'Back to Sign In': 'Girişe Dön',
    'Volunteer Application': 'Gönüllü Başvurusu',
    'Send Application': 'Başvuruyu Gönder',
    'Personal Message / Motivation Note': 'Kişisel Mesaj / Motivasyon Notu',
    'Optional': 'İsteğe bağlı',
    'Your Contact Phone Number': 'İletişim Telefon Numaranız',
    'When are you usually available?': 'Genellikle ne zaman müsaitsiniz?',
    'Application Submitted!': 'Başvuru Gönderildi!',
    'Save opportunity': 'Fırsatı kaydet',
    'Toggle Menu': 'Menüyü Aç/Kapat',

    'Select Charity Partner': 'Yardım Ortağı Seçin',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Doğrudan resmi portalları üzerinden bağış yapmak için aşağıdaki doğrulanmış uluslararası insani yardım ortaklarımızdan birini seçin.',
    'Emergency Relief': 'Acil Yardım',
    'Food Security': 'Gıda Güvenliği',
    'Children & Education': 'Çocuklar & Eğitim',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Dünya genelinde krizlerden etkilenen ailelere acil tıbbi yardım, geçici barınma ve koruma sağlar.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Fazla gıdaları kurtarır ve açlıkla mücadele eden toplulukları destekleyen yüzlerce Avrupa gıda bankasına ulaştırır.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Avrupa ve ötesindeki savunmasız çocukları sağlık hizmeti, temiz su ve eğitime erişimle korur.',
    'International Red Cross': 'Uluslararası Kızılhaç',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — Küresel İnsani Yardım & Acil Destek',
    'ICRC — Global Humanitarian Relief': 'ICRC — Küresel İnsani Yardım',
    'FEBA (European Food Banks Federation)': 'FEBA (Avrupa Gıda Bankaları Federasyonu)',
    'Food Security & Hunger Relief Across Europe': 'Avrupa Genelinde Gıda Güvenliği & Açlıkla Mücadele',
    'European Food Banks Federation': 'Avrupa Gıda Bankaları Federasyonu',
    'UNICEF Europe': 'UNICEF Avrupa',
    'Children’s Rights, Health & Education': 'Çocuk Hakları, Sağlık & Eğitim',
    'Children & Education Relief': 'Çocuk & Eğitim Yardımı',
    'Selected': 'Seçildi',
    'Selected Partner': 'Seçilen Ortak',
    'Verified Partner': 'Doğrulanmış Ortak',
    'Official Portal': 'Resmi Portal',
    'Donate Now': 'Şimdi Bağış Yap',
    'Redirecting to Official Partner...': 'Resmi Ortağa Yönlendiriliyor...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      'Bağışınızın %100’ü seçilen kuruluşa resmi şifreli bağış portalları aracılığıyla doğrudan ulaşır.',

    'Contact & Support': 'İletişim & Destek',
    'Support & Assistance': 'Destek & Yardım',
    'We’re Here to Help': 'Yardım Etmek İçin Buradayız',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Kayıt olma, kuruluş doğrulama veya geniş çaplı gönüllü kampanyası düzenleme hakkında sorularınız mı var? Aşağıdan bize doğrudan e-posta gönderin.',
    'Your Full Name': 'Adınız Soyadınız',
    'Email Address': 'E-posta Adresi',
    'Topic / Subject': 'Konu / Başlık',
    'Message': 'Mesaj',
    'General Support & Account Assistance': 'Genel Destek & Hesap Yardımı',
    '501(c)(3) Organization Verification': 'Kâr Amacı Gütmeyen Kuruluş Doğrulaması',
    'Report a Safety or Conduct Concern': 'Güvenlik veya Davranış Sorunu Bildir',
    'Corporate Volunteering & Partnership': 'Kurumsal Gönüllülük & Ortaklık',
    'Press, Media & Copyright Inquiries': 'Basın, Medya & Telif Hakkı Talepleri',
    'Send Inquiry to GiveBack': 'GiveBack’e Mesaj Gönder',
    'Sending Email...': 'E-posta Gönderiliyor...',
    'Email Sent!': 'E-posta Gönderildi!',
    'Send Another Message': 'Başka Bir Mesaj Gönder',

    'Platform': 'Platform',
    'About & Legal': 'Hakkında & Yasal',
    'Stay Connected': 'Bağlantıda Kalın',
    'Browse Volunteer Work': 'Gönüllü İşlere Göz At',
    'Sign Up & Register': 'Kayıt Ol',
    'Volunteer Hours Tracker': 'Gönüllü Saat Takipçisi',
    'Donate & Support Causes': 'Bağış Yap & Alanları Destekle',
    'Our Mission & Team': 'Misyonumuz & Ekibimiz',
    'Copyright & Legal Notice': 'Telif Hakkı & Yasal Bildirim',
    'Terms of Service': 'Hizmet Şartları',
    'Privacy Policy & GDPR': 'Gizlilik Politikası & KVKK/GDPR',
    'Contact & Support Center': 'İletişim & Destek Merkezi',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Bölgenizdeki acil gönüllü çağrılarından ve topluluk gelişmelerinden haberdar olun.',
    'Enter your email': 'E-postanızı girin',
    'Subscribe': 'Abone Ol',
    'Official Humanitarian Partners': 'Resmi İnsani Yardım Ortakları',
    'Vetted 501(c)(3) Charities': 'Onaylı Yardım Kuruluşları',
    '256-Bit SSL Protection': '256-Bit SSL Koruması',
    'Copyright Notice': 'Telif Hakkı Bildirimi',
    'Terms & Conditions': 'Şartlar & Koşullar',
    'Privacy Policy': 'Gizlilik Politikası',
    'Security & EU Copyright': 'Güvenlik & AB Telif Hakkı',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ ve GiveBack logosu, GiveBack Global Foundation Inc.’in tescilli ticari markalarıdır. Bu web sitesindeki tüm içerik, marka varlıkları, yazılım mimarisi ve arayüz tasarımları uluslararası telif hakkı yasaları ve Dijital Tek Pazarda Telif Hakkı AB Direktifi (2019/790) kapsamında korunmaktadır.',
    'Registered Nonprofit Platform & Trademark': 'Kayıtlı Kâr Amacı Gütmeyen Platform & Marka',
    'Crafted with compassion &': 'Şefkat ve sevgiyle,',
    'for communities worldwide.': 'dünya genelindeki topluluklar için üretildi.',

    'Find Opportunities': 'Fırsatları Bul',
    'Find Volunteer Opportunities': 'Gönüllülük Fırsatlarını Bul',
    'Filters': 'Filtreler',
    'Clear All': 'Tümünü Temizle',
    'Reset Filters': 'Filtreleri Sıfırla',
    'All': 'Tümü',
    'In-Person': 'Yüz Yüze',
    'Remote': 'Uzaktan',
    'Hybrid': 'Hibrit',
    'Urgent': 'Acil',
    'Urgent Only': 'Sadece Acil',
    'Sort by: Newest': 'Sırala: En Yeni',
    'Sort by: Urgent': 'Sırala: Acil',
    'Sort by: Spots Open': 'Sırala: Açık Kontenjan',
    'Grid View': 'Izgara Görünümü',
    'Map View': 'Harita Görünümü',
    'View Details': 'Detayları Gör',
    'Apply Now': 'Hemen Başvur',
    'Remove Post': 'İlanı Kaldır',
    'Back to Opportunities': 'Fırsatlara Dön',
    'About This Opportunity': 'Bu Fırsat Hakkında',
    'Responsibilities': 'Sorumluluklar',
    'Requirements': 'Gereksinimler',
    'Volunteer Perks & Verification': 'Gönüllü Avantajları & Doğrulama',
    'Organization Details': 'Kuruluş Detayları',
    'Redeem Gift Cards with Your Hours': 'Saatlerinizle Hediye Kartı Alın',
    'Redeem Reward': 'Ödülü Kullan',
    'Redeem': 'Kullan',
    'Available Credits': 'Kullanılabilir Kredi',
    'Total Hours': 'Toplam Saat',
    'Full Name': 'Ad Soyad',
    'Password': 'Şifre',
    'Organization Name (Optional)': 'Kuruluş Adı (İsteğe Bağlı)',
    'City / Location': 'Şehir / Konum',
    'Volunteer Skills & Interests': 'Gönüllü Becerileri & İlgi Alanları',
    'Create Account': 'Hesap Oluştur',
    'Already have an account?': 'Zaten bir hesabınız var mı?',
    'Don’t have an account?': 'Hesabınız yok mu?',

    'volunteering': 'gönüllülük',
    '100% Free Mutual Aid & Community Impact Network': '%100 Ücretsiz Dayanışma & Topluluk Etki Ağı',
    'Make a Difference,': 'Fark Yaratın,',
    'Together in Real Time': 'Gerçek Zamanlı Olarak Birlikte',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Yakınınızdaki veya dünya çapındaki doğrulanmış gönüllü ihtiyaçlarını keşfedin, saniyeler içinde doğrudan mahalle yardımı koordine edin ve kaydettiğiniz her saat için hediye kartı kredisi kazanın.',
    'Volunteer Now': 'Şimdi Gönüllü Ol',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Beceri, alan veya şehir ara (örn. Üsküp, Tiran, Uzaktan)...',
    'Find Roles': 'Rolleri Bul',
    'Verified Local Projects': 'Doğrulanmış Yerel Projeler',
    '1-Minute Sign Up': '1 Dakikada Kayıt',
    'Earn Gift Card Credits': 'Hediye Kartı Kredisi Kazan',
    'Browse by Mission': 'Misyona Göre Göz At',
    '10 Community Cause Categories': '10 Topluluk Alanı Kategorisi',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Sizin için önemli bir alan seçin ve şehirlerdeki veya uzaktan canlı gönüllülük fırsatlarını keşfedin.',
    'View All Causes': 'Tüm Alanları Gör',
    'Want to Give Your Time?': 'Zamanınızı Vermek İster misiniz?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Mahalleye, uzaktan seçeneklere veya acil ihtiyaçlara göre filtreleyin. Tek tıkla başvurun, doğrulanmış saatleri kaydedin ve 1 saat = 10 kredi oranıyla Avrupa hediye kartı kredilerinin kilidini açın.',
    'Need Helping Hands?': 'Yardımcı Ellere mi İhtiyacınız Var?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'Dernekler, okullar, yerel organizatörler ve aileler tek bir panelden ücretsiz yardım talepleri yayınlayabilir, gönüllüleri kabul edebilir ve hizmet saati verebilir.',
    'Post a Volunteer Request': 'Gönüllü Talebi Yayınla',
    'Donate to Partners': 'Ortaklara Bağış Yap',
    'Immediate Action Needed': 'Acil Eylem Gerekiyor',
    'Urgent Volunteer Needs': 'Acil Gönüllü İhtiyaçları',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Bu aktif talepler hemen ek yardımcılara ihtiyaç duyuyor. Katılmak için Hemen Başvur veya Detayları Gör’e tıklayın.',
    'See All Urgent Needs': 'Tüm Acil İhtiyaçları Gör',
    'Community Impact Spotlight': 'Topluluk Etkisi Öne Çıkanlar',
    'Volunteers': 'Gönüllüler',
    'Service Hours': 'Hizmet Saatleri',
    'Read Community Stories': 'Topluluk Hikâyelerini Oku',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack, şefkat ile topluluk eylemi arasındaki bürokrasiyi kaldırır. Dünya genelinde gönüllü olmak veya bugün yerel bir amaç için destek toplamak üzere ücretsiz tek bir hesap oluşturun.',

    'Interactive Global Volunteer Explorer': 'Etkileşimli Küresel Gönüllü Haritası',
    'Discover Opportunities Near You or Worldwide': 'Yakınınızdaki veya Dünya Genelindeki Fırsatları Keşfedin',
    'Use My GPS': 'GPS’imi Kullan',
    'Show All Worldwide': 'Tüm Dünyayı Göster',
    'Search city, country, or cause...': 'Şehir, ülke veya alan ara...',
    'Search city, country, cause, or initiative...': 'Şehir, ülke, alan veya girişim ara...',
    'All Distances': 'Tüm Mesafeler',
    'Focus Pin': 'Haritada Odakla',
    'Details': 'Detaylar',

    'Explore Volunteer Opportunities': 'Gönüllülük Fırsatlarını Keşfet',
    'Filter Listings': 'İlanları Filtrele',
    'Reset all': 'Tümünü sıfırla',
    'Urgent Needs Only': 'Yalnızca Acil İhtiyaçlar',
    'Location Type': 'Konum Türü',
    'All Locations': 'Tüm Konumlar',
    'In-Person Only': 'Yalnızca Yüz Yüze',
    '100% Remote': '%100 Uzaktan',
    'Cause & Category': 'Alan & Kategori',
    'Cause & Category *': 'Alan & Kategori *',
    'Browse Causes & Live Map': 'Alanlara & Canlı Haritaya Göz At',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      '50’den fazla küresel ilanda şehir, uzaktan çalışma, kategori veya aciliyet durumuna göre filtreleyin.',
    'Share why you would like to support this cause...':
      'Bu amacı neden desteklemek istediğinizi paylaşın...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Topluluk ağımıza saniyeler içinde katılın. Acil yerel amaçlar için gönüllü olun veya desteğe ihtiyaç duyduğunuzda yardım isteyin.',
    'Grid': 'Izgara',
    'Map & Closest': 'Harita & En Yakınlar',
    'Sort by:': 'Sırala:',
    'Recently Added': 'Son Eklenenler',
    'Urgent Priority': 'Acil Öncelik',
    'Most Spots Remaining': 'En Çok Boş Kontenjan',
    'No matching opportunities found': 'Eşleşen fırsat bulunamadı',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Arama terimlerinizi genişletmeyi, kategoriyi değiştirmeyi veya acil filtresini kaldırmayı deneyin.',
    'Clear All Filters': 'Tüm Filtreleri Temizle',
    'Search roles, causes, cities (e.g. Skopje)...': 'Rol, alan, şehir ara (örn. Üsküp)...',
    'Urgent Need': 'Acil İhtiyaç',
    'Citizen Request': 'Vatandaş Talebi',

    'Confirm Remove': 'Silmeyi Onayla',
    'Share': 'Paylaş',
    'Copied Link': 'Bağlantı Kopyalandı',
    'Save': 'Kaydet',
    'Saved': 'Kaydedildi',
    'Location': 'Konum',
    'Start Date': 'Başlangıç Tarihi',
    'Commitment': 'Katılım Süresi',
    'Availability': 'Uygunluk',
    'About this Volunteer Initiative': 'Bu Gönüllülük Girişimi Hakkında',
    'Key Volunteer Responsibilities': 'Temel Gönüllü Sorumlulukları',
    'Requirements & Qualifications': 'Gereksinimler & Nitelikler',
    'Volunteer Perks & Amenities': 'Gönüllü Avantajları & İmkânlar',
    'Desired Skills & Experience': 'Aranan Beceriler & Deneyim',
    'Roster Capacity': 'Ekip Kapasitesi',
    'Apply for this Opportunity': 'Bu Fırsata Başvur',
    'Verified Registered Initiator': 'Doğrulanmış Kayıtlı Başlatıcı',
    'Service hour certificate granted upon completion': 'Tamamlandığında hizmet saati sertifikası verilir',
    'Hosted by': 'Düzenleyen',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Aşağıdaki resmi insani yardım ortaklarımızdan birini seçin ve doğrudan güvenli harici bağış sayfalarına geçin.',
    'Continue to Official Donation Page': 'Resmi Bağış Sayfasına Devam Et',
    'External Official Site': 'Resmi Dış Site',
    'ICRC Global Humanitarian Relief': 'ICRC Küresel İnsani Yardım',
    'Emergency & Conflict Aid': 'Acil Durum & Çatışma Yardımı',
    'Food Security Across Europe': 'Avrupa Genelinde Gıda Güvenliği',
    'Children Relief & Education Programs': 'Çocuk Yardım & Eğitim Programları',
    'Child Protection & Relief': 'Çocuk Koruma & Yardım',

    'Store Is Closed': 'Mağaza Kapalı',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Avrupa Hediye Kartı Mağazasına erişmek ve gönüllü kredilerinizi kullanmak için GiveBack hesabınıza giriş yapın.',
    'Sign In to Open Store': 'Mağazayı Açmak İçin Giriş Yap',
    'GiveBack European Rewards Store': 'GiveBack Avrupa Ödül Mağazası',
    'Redeem Credits for European Gift Cards': 'Kredilerinizi Avrupa Hediye Kartlarıyla Değiştirin',
    'Your Credit Balance': 'Kredi Bakiyeniz',
    'My Hours': 'Saatlerim',
    'Earn More': 'Daha Fazla Kazan',
    'Shopping': 'Alışveriş',
    'Food & Groceries': 'Gıda & Market',
    'Sports & Leisure': 'Spor & Eğlence',
    'Gaming & Tech': 'Oyun & Teknoloji',
    'Search brands...': 'Marka ara...',
    'Affordable Only': 'Yalnızca Karşılanabilirler',
    'Select Amount': 'Tutar Seçin',
    'Copy Code': 'Kodu Kopyala',
    'Copied!': 'Kopyalandı!',
    'Confirm Gift Card Redemption': 'Hediye Kartı Kullanımını Onayla',
    'Current Balance': 'Mevcut Bakiye',
    'Redemption Cost': 'Kullanım Bedeli',
    'Remaining Balance': 'Kalan Bakiye',
    'Confirm & Get Code': 'Onayla & Kodu Al',

    'Sign In to Access Dashboard': 'Panele Erişmek İçin Giriş Yap',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Başvuruları takip edin, saatleri doğrulayın, yayınladığınız gönüllü ihtiyaçlarını yönetin ve hizmet sertifikalarını indirin.',
    'Unified Account': 'Birleşik Hesap',
    'Post a Need': 'İhtiyaç Paylaş',
    'Browse Needs': 'İhtiyaçlara Göz At',
    'Badges & Hours': 'Rozetler & Saatler',
    'Total Hours Logged': 'Toplam Kayıtlı Saat',
    'Your Applications': 'Başvurularınız',
    'Your Posted Requests': 'Yayınladığınız Talepler',
    'Incoming Volunteer Applicants': 'Gelen Gönüllü Başvuruları',
    'Accept': 'Kabul Et',
    'Decline': 'Reddet',
    'Award Verified Hours:': 'Doğrulanmış Saat Ver:',
    'Update Hours & Credits': 'Saat & Kredileri Güncelle',
    'Target Hours Goal:': 'Hedef Saat:',
    'Save Target': 'Hedefi Kaydet',
    'Official GiveBack Volunteer Certificate': 'Resmi GiveBack Gönüllü Sertifikası',
    'Print Service Certificate': 'Hizmet Sertifikasını Yazdır',
    'Create Your Free Account': 'Ücretsiz Hesabınızı Oluşturun',
    'Welcome Back to GiveBack': 'GiveBack’e Tekrar Hoş Geldiniz',
    'One Account for Giving & Receiving Aid': 'Yardım Vermek & Almak İçin Tek Hesap',
    'Sign Up (New Member)': 'Kayıt Ol (Yeni Üye)',
    'Forgot password?': 'Şifrenizi mi unuttunuz?',
    'Contact GiveBack': 'GiveBack ile İletişime Geç',
    'Send Message': 'Mesaj Gönder',
    'Community Impact Stories': 'Topluluk Etki Hikâyeleri',
    'Legal, Terms & Privacy': 'Yasal, Şartlar & Gizlilik'
  };

  var ZH_TRANSLATIONS = {
    'Home': '首页',
    'About Us': '关于我们',
    'Opportunities': '志愿机会',
    'Store': '积分商店',
    'Donate': '捐赠',
    'Contact': '联系我们',
    'Sign Up': '注册',
    'Sign In': '登录',
    'Sign Out': '退出登录',
    'Request Help': '请求帮助',
    'Request Volunteers': '招募志愿者',
    'Connecting Goodwill & Community Need': '连接善意与社区需求',
    'Signed in as': '当前登录',
    'Verified Member': '认证成员',
    'Sign Up / Switch Account': '注册 / 切换账号',
    'My Dashboard & Hours': '我的控制台与工时',
    'My Applications': '我的申请',
    'Manage Posted Requests': '管理已发布需求',
    'Gift Card Store': '礼品卡商店',
    'Gift Card Rewards Store': '礼品卡奖励商店',
    'Copyright & Legal Policy': '版权与法律政策',
    'Request Volunteers (Post Need)': '招募志愿者（发布需求）',
    'Language': '语言',
    'Select Language': '选择语言',
    'cr': '积分',

    'Food': '食品',
    'Nature': '自然',
    'Learning': '学习',
    'Care': '关怀',
    'FIND OPPORTUNITIES': '查找志愿机会',

    'Cause': '公益领域',
    'Causes': '公益领域',
    'All Causes': '全部领域',
    'Community Causes': '社区公益领域',
    'Volunteer cause categories': '志愿服务分类',
    'Previous cause': '上一个领域',
    'Next cause': '下一个领域',
    'Hunger & Food Relief': '饥饿与食品援助',
    'Animals & Wildlife': '动物与野生生物',
    'Animal Welfare': '动物保护',
    'Education & Tutoring': '教育与辅导',
    'Youth & Education': '青少年与教育',
    'Environment & Nature': '环境与自然',
    'Elderly & Senior Care': '长者关怀与照护',
    'Senior & Disability Care': '长者与残障关怀',
    'Community & Social': '社区与社会服务',
    'Community & Neighbors': '社区与邻里互助',
    'Health & Wellness': '健康与福祉',
    'Disaster & Crisis Aid': '灾害与危机救援',
    'Crisis & Disaster Relief': '危机与灾害救援',
    'Technology & Digital Aid': '科技与数字援助',
    'Tech & Digital Literacy': '科技与数字素养',
    'Arts & Culture': '艺术与文化',

    'Global Mutual Aid & Volunteer Exchange': '全球互助与志愿服务交换平台',
    '100% Free': '100% 免费',
    'Connect goodwill with urgent community need.': '将善意与紧迫的社区需求相连。',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ 将热心志愿者与经过认证的非营利组织、本地项目以及需要帮助的邻里连接在一起——配备实时 GPS 地图与认证服务证书。',
    'Explore Opportunities': '浏览志愿机会',
    'How It Works': '运作方式',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      '搜索岗位、技能或城市（如 Skopje、Tirana、Berlin）...',
    'Search': '搜索',
    'Vetted Nonprofits & Requests': '认证机构与需求',
    'Unified Volunteer/Organizer Account': '志愿者/组织者统一账号',
    'Printable Service Certificates': '可打印服务证书',
    'Causes That Matter': '重要公益领域',
    'Find Your Cause in Seconds': '几秒钟找到你关心的领域',
    'Browse all opportunities': '浏览全部机会',
    'Explore': '探索',
    'How GiveBack™ Works': 'GiveBack™ 如何运作',
    'One Account to Give Help or Ask for Support': '一个账号，即可提供帮助或寻求支持',
    'Full guide & FAQ': '完整指南与常见问题',
    'For Volunteers': '志愿者入口',
    'Lend Your Time, Skills & Compassion': '奉献你的时间、技能与爱心',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      '按公益领域、远程或线下参与、或精确 GPS 距离筛选。',
    'Submit a quick 1-click application with your availability and motivation note.':
      '填写可用时间与申请理由，一键快速提交申请。',
    'Track acceptance status and print signed Service Certificates for school or work.':
      '追踪审核状态，并打印可用于学校或求职的签名服务证书。',
    'Browse Volunteer Roles': '浏览志愿岗位',
    'For Organizers & Neighbors': '组织者与邻里入口',
    'Mobilize Trusted Local Helpers Fast': '快速召集可信赖的本地帮手',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      '面向注册公益组织、学校、诊所、基层团队及个人开放。',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      '不到两分钟即可发布日程、所需名额和紧急徽章。',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      '在组织者控制台中审核申请人并接受或拒绝志愿者。',
    'Post a Volunteer Need': '发布志愿需求',
    'Immediate Support Needed': '急需支持',
    'Urgent Volunteer Opportunities': '紧急志愿机会',
    'View all urgent': '查看全部紧急需求',
    'Read all impact stories': '阅读全部影响力故事',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': '由 Ron Osmani (14岁) 与 Anik Ademi (14岁) 创立',
    'Ready to Make Your Hours Count?': '准备好让你的志愿时间更有价值了吗？',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ 消除善意与行动之间的繁琐门槛。立即免费注册统一账号，参与全球志愿服务或为本地公益号召支援。',
    'Open My Dashboard': '打开我的控制台',
    'Create Free Account': '免费创建账号',
    'Read Our Story': '阅读我们的故事',

    'Cookie & Privacy Notice': 'Cookie 与隐私声明',
    'Cookie Preferences': 'Cookie 偏好设置',
    'Manage your privacy and cookie settings': '管理您的隐私与 Cookie 设置',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      '我们使用必要 Cookie 以维持安全会话，并使用可选 Cookie 来记住您的语言和偏好设置。',
    'Accept all': '全部接受',
    'Essential only': '仅必要 Cookie',
    'Preferences': '偏好设置',
    'Save preferences': '保存设置',
    'Strictly Necessary Cookies': '严格必要的 Cookie',
    'Always Active': '始终启用',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      '用于身份验证、安全防护和志愿申请状态等核心平台功能。',
    'Functional & Language Preferences': '功能与语言偏好',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      '记住您选择的语言、筛选条件和已收藏的机会。',
    'Remembers your selected language, filters, and saved opportunities.':
      '记住您选择的语言、筛选条件和已收藏的机会。',
    'Performance & Analytics': '性能与分析',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      '提供汇总的匿名数据洞察，帮助我们更快响应紧急社区需求。',
    'Cancel': '取消',
    'Close': '关闭',
    'Welcome Back': '欢迎回来',
    'Create Your Unified Account': '创建您的统一账号',
    'Reset Your Password': '重置密码',
    'Send Verification Code': '发送验证码',
    'Back to Sign In': '返回登录',
    'Volunteer Application': '志愿者申请',
    'Send Application': '提交申请',
    'Personal Message / Motivation Note': '个人留言 / 申请动机',
    'Optional': '选填',
    'Your Contact Phone Number': '您的联系电话',
    'When are you usually available?': '您通常什么时候有空？',
    'Application Submitted!': '申请已提交！',
    'Save opportunity': '收藏机会',
    'Toggle Menu': '切换菜单',

    'Select Charity Partner': '选择慈善合作伙伴',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      '请在下方选择一位经过认证的国际人道主义合作伙伴，直接前往其官方平台捐赠。',
    'Emergency Relief': '紧急救援',
    'Food Security': '粮食安全',
    'Children & Education': '儿童与教育',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      '为全球受危机影响的家庭提供紧急医疗援助、临时庇护所和保护。',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      '挽救剩余食物并供应数百家欧洲食物银行，支持面临饥饿的社区。',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      '通过医疗保健、清洁饮用水和教育机会保护欧洲及世界各地的弱势儿童。',
    'International Red Cross': '红十字国际委员会',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — 全球人道主义与紧急救援',
    'ICRC — Global Humanitarian Relief': 'ICRC — 全球人道主义救援',
    'FEBA (European Food Banks Federation)': 'FEBA（欧洲食物银行联合会）',
    'Food Security & Hunger Relief Across Europe': '全欧洲粮食安全与饥饿援助',
    'European Food Banks Federation': '欧洲食物银行联合会',
    'UNICEF Europe': '联合国儿童基金会欧洲',
    'Children’s Rights, Health & Education': '儿童权利、健康与教育',
    'Children & Education Relief': '儿童与教育援助',
    'Selected': '已选择',
    'Selected Partner': '已选合作伙伴',
    'Verified Partner': '认证伙伴',
    'Official Portal': '官方门户',
    'Donate Now': '立即捐赠',
    'Redirecting to Official Partner...': '正在跳转至官方合作伙伴...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      '您的全部捐款将通过其官方加密捐赠通道直接到达所选机构。',

    'Contact & Support': '联系与支持',
    'Support & Assistance': '支持与协助',
    'We’re Here to Help': '我们随时为您提供帮助',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      '对注册、机构认证或组织大型志愿活动有疑问？请在下方直接给我们发送邮件。',
    'Your Full Name': '您的姓名',
    'Email Address': '电子邮箱',
    'Topic / Subject': '主题',
    'Message': '留言内容',
    'General Support & Account Assistance': '常规支持与账号协助',
    '501(c)(3) Organization Verification': '非营利机构认证',
    'Report a Safety or Conduct Concern': '举报安全或行为问题',
    'Corporate Volunteering & Partnership': '企业志愿服务与合作',
    'Press, Media & Copyright Inquiries': '媒体、新闻与版权咨询',
    'Send Inquiry to GiveBack': '发送咨询至 GiveBack',
    'Sending Email...': '正在发送邮件...',
    'Email Sent!': '邮件已发送！',
    'Send Another Message': '再发送一条消息',

    'Platform': '平台',
    'About & Legal': '关于与法律',
    'Stay Connected': '保持联系',
    'Browse Volunteer Work': '浏览志愿工作',
    'Sign Up & Register': '注册账号',
    'Volunteer Hours Tracker': '志愿工时追踪',
    'Donate & Support Causes': '捐赠与支持公益',
    'Our Mission & Team': '我们的使命与团队',
    'Copyright & Legal Notice': '版权与法律声明',
    'Terms of Service': '服务条款',
    'Privacy Policy & GDPR': '隐私政策与 GDPR',
    'Contact & Support Center': '联系与支持中心',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      '获取您所在地区的紧急志愿号召和社区最新进展通知。',
    'Enter your email': '输入您的邮箱',
    'Subscribe': '订阅',
    'Official Humanitarian Partners': '官方人道主义合作伙伴',
    'Vetted 501(c)(3) Charities': '认证公益组织',
    '256-Bit SSL Protection': '256 位 SSL 加密保护',
    'Copyright Notice': '版权声明',
    'Terms & Conditions': '条款与条件',
    'Privacy Policy': '隐私政策',
    'Security & EU Copyright': '安全与欧盟版权',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ 及 GiveBack 标志均为 GiveBack Global Foundation Inc. 的受保护商标。本网站的所有内容、品牌资产、软件架构与界面设计均受国际版权法及《欧盟数字单一市场版权指令》(Directive (EU) 2019/790) 保护。',
    'Registered Nonprofit Platform & Trademark': '注册非营利平台与商标',
    'Crafted with compassion &': '倾注爱心与关怀，',
    'for communities worldwide.': '献给世界各地的社区。',

    'Find Opportunities': '查找机会',
    'Find Volunteer Opportunities': '查找志愿机会',
    'Filters': '筛选',
    'Clear All': '清除全部',
    'Reset Filters': '重置筛选',
    'All': '全部',
    'In-Person': '线下参与',
    'Remote': '远程',
    'Hybrid': '混合',
    'Urgent': '紧急',
    'Urgent Only': '仅看紧急',
    'Sort by: Newest': '排序：最新',
    'Sort by: Urgent': '排序：紧急优先',
    'Sort by: Spots Open': '排序：剩余名额',
    'Grid View': '网格视图',
    'Map View': '地图视图',
    'View Details': '查看详情',
    'Apply Now': '立即申请',
    'Remove Post': '删除发布',
    'Back to Opportunities': '返回机会列表',
    'About This Opportunity': '关于此志愿机会',
    'Responsibilities': '职责描述',
    'Requirements': '报名要求',
    'Volunteer Perks & Verification': '志愿者福利与认证',
    'Organization Details': '机构详情',
    'Redeem Gift Cards with Your Hours': '用志愿工时兑换礼品卡',
    'Redeem Reward': '兑换奖励',
    'Redeem': '兑换',
    'Available Credits': '可用积分',
    'Total Hours': '总工时',
    'Full Name': '姓名',
    'Password': '密码',
    'Organization Name (Optional)': '机构名称（选填）',
    'City / Location': '城市 / 地点',
    'Volunteer Skills & Interests': '志愿技能与兴趣',
    'Create Account': '创建账号',
    'Already have an account?': '已有账号？',
    'Don’t have an account?': '还没有账号？',

    'volunteering': '志愿服务',
    '100% Free Mutual Aid & Community Impact Network': '100% 免费互助与社区影响力网络',
    'Make a Difference,': '带来改变，',
    'Together in Real Time': '实时携手同行',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      '发现身边或全球经过认证的志愿需求，几秒钟内协调邻里直接援助，每记录一小时即可赚取礼品卡积分。',
    'Volunteer Now': '立即参与志愿',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      '搜索技能、领域或城市（如 Skopje、Tirana、Remote）...',
    'Find Roles': '查找岗位',
    'Verified Local Projects': '认证本地项目',
    '1-Minute Sign Up': '1 分钟极速注册',
    'Earn Gift Card Credits': '赚取礼品卡积分',
    'Browse by Mission': '按使命浏览',
    '10 Community Cause Categories': '10 大社区公益分类',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      '选择您关心的领域，探索各城市或远程的实时志愿机会。',
    'View All Causes': '查看全部领域',
    'Want to Give Your Time?': '想奉献您的时间吗？',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      '按社区、远程方式或紧急需求筛选。一键申请、记录认证工时，并以 1 小时 = 10 积分兑换欧洲礼品卡。',
    'Need Helping Hands?': '需要人手帮忙吗？',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      '公益机构、学校、基层组织者和家庭可在一个控制台免费发布求助需求、接收志愿者并授予服务工时。',
    'Post a Volunteer Request': '发布招募请求',
    'Donate to Partners': '向合作伙伴捐赠',
    'Immediate Action Needed': '急需立即行动',
    'Urgent Volunteer Needs': '紧急志愿需求',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      '这些正在进行的项目急需额外帮手。点击“立即申请”或“查看详情”即可加入。',
    'See All Urgent Needs': '查看全部紧急需求',
    'Community Impact Spotlight': '社区影响力聚焦',
    'Volunteers': '志愿者',
    'Service Hours': '服务工时',
    'Read Community Stories': '阅读社区故事',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack 消除善意与行动之间的繁琐阻碍。立即创建免费统一账号，参与全球志愿服务或为本地公益寻求支援。',

    'Interactive Global Volunteer Explorer': '互动式全球志愿地图浏览器',
    'Discover Opportunities Near You or Worldwide': '发现您身边或世界各地的机会',
    'Use My GPS': '使用我的 GPS',
    'Show All Worldwide': '显示全球所有项目',
    'Search city, country, or cause...': '搜索城市、国家或领域...',
    'Search city, country, cause, or initiative...': '搜索城市、国家、领域或项目...',
    'All Distances': '全部距离',
    'Focus Pin': '定位到地图',
    'Details': '详情',

    'Explore Volunteer Opportunities': '探索志愿机会',
    'Filter Listings': '筛选列表',
    'Reset all': '全部重置',
    'Urgent Needs Only': '仅显示紧急需求',
    'Location Type': '地点类型',
    'All Locations': '全部地点',
    'In-Person Only': '仅限线下',
    '100% Remote': '100% 远程',
    'Cause & Category': '领域与分类',
    'Cause & Category *': '领域与分类 *',
    'Browse Causes & Live Map': '浏览领域与实时地图',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      '在 50+ 全球项目中按城市、远程可用性、领域分类或紧急状态筛选。',
    'Share why you would like to support this cause...':
      '分享您希望支持这项事业的原因...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      '几秒钟加入我们的社区网络。为本地紧急需求贡献力量，或在需要帮手时发布求助。',
    'Grid': '网格',
    'Map & Closest': '地图与最近',
    'Sort by:': '排序：',
    'Recently Added': '最近添加',
    'Urgent Priority': '紧急优先',
    'Most Spots Remaining': '剩余名额最多',
    'No matching opportunities found': '未找到匹配的志愿机会',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      '请尝试放宽搜索关键词、更换分类或取消勾选紧急筛选。',
    'Clear All Filters': '清除全部筛选',
    'Search roles, causes, cities (e.g. Skopje)...': '搜索岗位、领域、城市（如 Skopje）...',
    'Urgent Need': '紧急需求',
    'Citizen Request': '居民求助',

    'Confirm Remove': '确认删除',
    'Share': '分享',
    'Copied Link': '已复制链接',
    'Save': '收藏',
    'Saved': '已收藏',
    'Location': '地点',
    'Start Date': '开始日期',
    'Commitment': '投入时间',
    'Availability': '可用时间',
    'About this Volunteer Initiative': '关于此志愿项目',
    'Key Volunteer Responsibilities': '核心志愿职责',
    'Requirements & Qualifications': '条件与资格要求',
    'Volunteer Perks & Amenities': '志愿者福利与保障',
    'Desired Skills & Experience': '期望技能与经验',
    'Roster Capacity': '人员容量',
    'Apply for this Opportunity': '申请此机会',
    'Verified Registered Initiator': '已认证注册发起方',
    'Service hour certificate granted upon completion': '完成后将颁发志愿服务工时证书',
    'Hosted by': '主办方',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      '在下方选择一位官方人道主义合作伙伴，并直接前往其安全的官方捐赠页面。',
    'Continue to Official Donation Page': '前往官方捐赠页面',
    'External Official Site': '外部官方网站',
    'ICRC Global Humanitarian Relief': 'ICRC 全球人道主义救援',
    'Emergency & Conflict Aid': '紧急与冲突援助',
    'Food Security Across Europe': '全欧粮食安全',
    'Children Relief & Education Programs': '儿童救助与教育项目',
    'Child Protection & Relief': '儿童保护与救助',

    'Store Is Closed': '商店未开放',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      '登录您的 GiveBack 账号以进入欧洲礼品卡商店并兑换您的志愿积分。',
    'Sign In to Open Store': '登录以打开商店',
    'GiveBack European Rewards Store': 'GiveBack 欧洲奖励商店',
    'Redeem Credits for European Gift Cards': '用积分兑换欧洲礼品卡',
    'Your Credit Balance': '您的积分余额',
    'My Hours': '我的工时',
    'Earn More': '赚取更多',
    'Shopping': '购物',
    'Food & Groceries': '食品与百货',
    'Sports & Leisure': '运动与休闲',
    'Gaming & Tech': '游戏与科技',
    'Search brands...': '搜索品牌...',
    'Affordable Only': '仅看可兑换',
    'Select Amount': '选择面额',
    'Copy Code': '复制兑换码',
    'Copied!': '已复制！',
    'Confirm Gift Card Redemption': '确认兑换礼品卡',
    'Current Balance': '当前余额',
    'Redemption Cost': '兑换所需积分',
    'Remaining Balance': '剩余积分',
    'Confirm & Get Code': '确认并获取兑换码',

    'Sign In to Access Dashboard': '登录以访问控制台',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      '追踪申请、确认工时、管理您发布的志愿需求并下载服务证书。',
    'Unified Account': '统一账号',
    'Post a Need': '发布需求',
    'Browse Needs': '浏览需求',
    'Badges & Hours': '徽章与工时',
    'Total Hours Logged': '累计已记录工时',
    'Your Applications': '您的申请',
    'Your Posted Requests': '您发布的需求',
    'Incoming Volunteer Applicants': '收到的志愿者申请',
    'Accept': '接受',
    'Decline': '拒绝',
    'Award Verified Hours:': '授予认证工时：',
    'Update Hours & Credits': '更新工时与积分',
    'Target Hours Goal:': '目标工时：',
    'Save Target': '保存目标',
    'Official GiveBack Volunteer Certificate': 'GiveBack 官方志愿者证书',
    'Print Service Certificate': '打印服务证书',
    'Create Your Free Account': '创建免费账号',
    'Welcome Back to GiveBack': '欢迎回到 GiveBack',
    'One Account for Giving & Receiving Aid': '一个账号，奉献与接收互助',
    'Sign Up (New Member)': '注册（新成员）',
    'Forgot password?': '忘记密码？',
    'Contact GiveBack': '联系 GiveBack',
    'Send Message': '发送消息',
    'Community Impact Stories': '社区影响力故事',
    'Legal, Terms & Privacy': '法律、条款与隐私'
  };

  var RU_TRANSLATIONS = {
    'Home': 'Главная',
    'About Us': 'О нас',
    'Opportunities': 'Возможности',
    'Store': 'Магазин',
    'Donate': 'Пожертвовать',
    'Contact': 'Контакты',
    'Sign Up': 'Регистрация',
    'Sign In': 'Войти',
    'Sign Out': 'Выйти',
    'Request Help': 'Запросить помощь',
    'Request Volunteers': 'Найти волонтёров',
    'Connecting Goodwill & Community Need': 'Объединяем добрую волю и потребности сообщества',
    'Signed in as': 'Вы вошли как',
    'Verified Member': 'Подтверждённый участник',
    'Sign Up / Switch Account': 'Регистрация / Сменить аккаунт',
    'My Dashboard & Hours': 'Мой кабинет и часы',
    'My Applications': 'Мои заявки',
    'Manage Posted Requests': 'Управление заявками',
    'Gift Card Store': 'Магазин подарочных карт',
    'Gift Card Rewards Store': 'Магазин наградных карт',
    'Copyright & Legal Policy': 'Авторские права и политика',
    'Request Volunteers (Post Need)': 'Найти волонтёров (Разместить запрос)',
    'Language': 'Язык',
    'Select Language': 'Выберите язык',
    'cr': 'кр',

    'Food': 'Еда',
    'Nature': 'Природа',
    'Learning': 'Обучение',
    'Care': 'Забота',
    'FIND OPPORTUNITIES': 'НАЙТИ ВОЗМОЖНОСТИ',

    'Cause': 'Направление',
    'Causes': 'Направления',
    'All Causes': 'Все направления',
    'Community Causes': 'Общественные направления',
    'Volunteer cause categories': 'Категории волонтёрства',
    'Previous cause': 'Предыдущее направление',
    'Next cause': 'Следующее направление',
    'Hunger & Food Relief': 'Продовольственная помощь',
    'Animals & Wildlife': 'Животные и дикая природа',
    'Animal Welfare': 'Защита животных',
    'Education & Tutoring': 'Образование и репетиторство',
    'Youth & Education': 'Молодёжь и образование',
    'Environment & Nature': 'Экология и природа',
    'Elderly & Senior Care': 'Помощь пожилым людям',
    'Senior & Disability Care': 'Уход за пожилыми и людьми с ОВЗ',
    'Community & Social': 'Сообщество и соцподдержка',
    'Community & Neighbors': 'Сообщество и соседи',
    'Health & Wellness': 'Здоровье и благополучие',
    'Disaster & Crisis Aid': 'Помощь при ЧС и кризисах',
    'Crisis & Disaster Relief': 'Кризисная помощь',
    'Technology & Digital Aid': 'Технологии и цифровая помощь',
    'Tech & Digital Literacy': 'Цифровая грамотность',
    'Arts & Culture': 'Искусство и культура',

    'Global Mutual Aid & Volunteer Exchange': 'Глобальная взаимопомощь и обмен волонтёрами',
    '100% Free': '100% Бесплатно',
    'Connect goodwill with urgent community need.': 'Соедините добрую волю с неотложными нуждами сообщества.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ объединяет неравнодушных волонтёров с проверенными НКО, местными инициативами и соседями, которым нужна помощь — с интерактивной GPS-картой и официальными сертификатами.',
    'Explore Opportunities': 'Смотреть возможности',
    'How It Works': 'Как это работает',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Поиск ролей, навыков или городов (напр. Скопье, Тирана, Берлин)...',
    'Search': 'Поиск',
    'Vetted Nonprofits & Requests': 'Проверенные НКО и запросы',
    'Unified Volunteer/Organizer Account': 'Единый аккаунт волонтёра и организатора',
    'Printable Service Certificates': 'Сертификаты для печати',
    'Causes That Matter': 'Важные направления',
    'Find Your Cause in Seconds': 'Найдите своё дело за секунды',
    'Browse all opportunities': 'Все возможности',
    'Explore': 'Обзор',
    'How GiveBack™ Works': 'Как работает GiveBack™',
    'One Account to Give Help or Ask for Support': 'Один аккаунт для помощи и запросов поддержки',
    'Full guide & FAQ': 'Полное руководство и FAQ',
    'For Volunteers': 'Для волонтёров',
    'Lend Your Time, Skills & Compassion': 'Подарите своё время, навыки и участие',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Фильтруйте по направлению, формату (очно или удалённо) и точному GPS-расстоянию.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Отправьте быструю заявку в 1 клик, указав свободное время и мотивацию.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Отслеживайте статус заявки и печатайте подписанные сертификаты для учёбы или работы.',
    'Browse Volunteer Roles': 'Выбрать роль волонтёра',
    'For Organizers & Neighbors': 'Для организаторов и соседей',
    'Mobilize Trusted Local Helpers Fast': 'Быстро привлекайте надёжных местных помощников',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Открыто для НКО, школ, клиник, инициативных групп и частных лиц.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Опубликуйте график, число мест и метку «Срочно» менее чем за две минуты.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Рассматривайте заявки и подтверждайте волонтёров в кабинете организатора.',
    'Post a Volunteer Need': 'Разместить запрос',
    'Immediate Support Needed': 'Требуется срочная помощь',
    'Urgent Volunteer Opportunities': 'Срочные волонтёрские задачи',
    'View all urgent': 'Все срочные',
    'Read all impact stories': 'Все истории успеха',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Основано Роном Османи (14) и Аником Адеми (14)',
    'Ready to Make Your Hours Count?': 'Готовы сделать свои часы значимыми?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ убирает лишнюю бюрократию между сочувствием и делом. Создайте бесплатный единый аккаунт, чтобы помогать по всему миру или собрать поддержку рядом с домом.',
    'Open My Dashboard': 'Открыть кабинет',
    'Create Free Account': 'Создать бесплатный аккаунт',
    'Read Our Story': 'Наша история',

    'Cookie & Privacy Notice': 'Уведомление о cookie и конфиденциальности',
    'Cookie Preferences': 'Настройки cookie',
    'Manage your privacy and cookie settings': 'Управляйте настройками конфиденциальности и файлов cookie',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Мы используем обязательные cookie для безопасности сеансов и дополнительные cookie для сохранения выбранного языка и настроек.',
    'Accept all': 'Принять все',
    'Essential only': 'Только обязательные',
    'Preferences': 'Настройки',
    'Save preferences': 'Сохранить настройки',
    'Strictly Necessary Cookies': 'Строго необходимые cookie',
    'Always Active': 'Всегда активно',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Необходимы для работы ключевых функций: входа, безопасности и статуса заявок.',
    'Functional & Language Preferences': 'Функциональные и языковые настройки',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Запоминает выбранный язык, фильтры и сохранённые возможности.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Запоминает выбранный язык, фильтры и сохранённые возможности.',
    'Performance & Analytics': 'Производительность и аналитика',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Предоставляет обезличенную аналитику для ускорения отклика на срочные запросы.',
    'Cancel': 'Отмена',
    'Close': 'Закрыть',
    'Welcome Back': 'С возвращением',
    'Create Your Unified Account': 'Создайте единый аккаунт',
    'Reset Your Password': 'Сброс пароля',
    'Send Verification Code': 'Отправить код подтверждения',
    'Back to Sign In': 'Назад ко входу',
    'Volunteer Application': 'Заявка волонтёра',
    'Send Application': 'Отправить заявку',
    'Personal Message / Motivation Note': 'Сопроводительное письмо',
    'Optional': 'Необязательно',
    'Your Contact Phone Number': 'Ваш контактный телефон',
    'When are you usually available?': 'Когда вы обычно свободны?',
    'Application Submitted!': 'Заявка отправлена!',
    'Save opportunity': 'Сохранить возможность',
    'Toggle Menu': 'Открыть меню',

    'Select Charity Partner': 'Выберите благотворительного партнёра',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Выберите одного из проверенных международных гуманитарных партнёров ниже, чтобы сделать пожертвование напрямую на их официальном сайте.',
    'Emergency Relief': 'Экстренная помощь',
    'Food Security': 'Продовольственная безопасность',
    'Children & Education': 'Дети и образование',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Оказывает срочную медицинскую помощь, предоставляет укрытие и защиту семьям, пострадавшим от кризисов по всему миру.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Спасает излишки продуктов и снабжает сотни европейских продовольственных банков.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Защищает уязвимых детей в Европе и за её пределами, обеспечивая медицину, чистую воду и образование.',
    'International Red Cross': 'Международный Красный Крест',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — Глобальная гуманитарная и экстренная помощь',
    'ICRC — Global Humanitarian Relief': 'ICRC — Глобальная гуманитарная помощь',
    'FEBA (European Food Banks Federation)': 'FEBA (Европейская федерация продовольственных банков)',
    'Food Security & Hunger Relief Across Europe': 'Продовольственная помощь по всей Европе',
    'European Food Banks Federation': 'Европейская федерация продовольственных банков',
    'UNICEF Europe': 'ЮНИСЕФ Европа',
    'Children’s Rights, Health & Education': 'Права детей, здоровье и образование',
    'Children & Education Relief': 'Помощь детям и образование',
    'Selected': 'Выбрано',
    'Selected Partner': 'Выбранный партнёр',
    'Verified Partner': 'Проверенный партнёр',
    'Official Portal': 'Официальный портал',
    'Donate Now': 'Пожертвовать сейчас',
    'Redirecting to Official Partner...': 'Переход на сайт партнёра...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      '100% вашего пожертвования поступает напрямую в выбранную организацию через её официальный защищённый портал.',

    'Contact & Support': 'Контакты и поддержка',
    'Support & Assistance': 'Поддержка и помощь',
    'We’re Here to Help': 'Мы всегда готовы помочь',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Есть вопросы о регистрации, проверке организации или проведении крупной акции? Напишите нам напрямую ниже.',
    'Your Full Name': 'Ваше полное имя',
    'Email Address': 'Электронная почта',
    'Topic / Subject': 'Тема обращения',
    'Message': 'Сообщение',
    'General Support & Account Assistance': 'Общая поддержка и помощь с аккаунтом',
    '501(c)(3) Organization Verification': 'Верификация некоммерческой организации',
    'Report a Safety or Conduct Concern': 'Сообщить о нарушении или угрозе безопасности',
    'Corporate Volunteering & Partnership': 'Корпоративное волонтёрство и партнёрство',
    'Press, Media & Copyright Inquiries': 'Пресса, медиа и авторские права',
    'Send Inquiry to GiveBack': 'Отправить сообщение в GiveBack',
    'Sending Email...': 'Отправка письма...',
    'Email Sent!': 'Письмо отправлено!',
    'Send Another Message': 'Отправить ещё сообщение',

    'Platform': 'Платформа',
    'About & Legal': 'О нас и правовая информация',
    'Stay Connected': 'Оставайтесь на связи',
    'Browse Volunteer Work': 'Найти волонтёрство',
    'Sign Up & Register': 'Регистрация',
    'Volunteer Hours Tracker': 'Учёт волонтёрских часов',
    'Donate & Support Causes': 'Пожертвовать и поддержать',
    'Our Mission & Team': 'Наша миссия и команда',
    'Copyright & Legal Notice': 'Авторские права и правовая информация',
    'Terms of Service': 'Условия использования',
    'Privacy Policy & GDPR': 'Политика конфиденциальности и GDPR',
    'Contact & Support Center': 'Центр поддержки',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Получайте уведомления о срочных волонтёрских сборах и новостях вашего региона.',
    'Enter your email': 'Введите ваш email',
    'Subscribe': 'Подписаться',
    'Official Humanitarian Partners': 'Официальные гуманитарные партнёры',
    'Vetted 501(c)(3) Charities': 'Проверенные благотворительные фонды',
    '256-Bit SSL Protection': '256-битная защита SSL',
    'Copyright Notice': 'Авторские права',
    'Terms & Conditions': 'Условия и положения',
    'Privacy Policy': 'Политика конфиденциальности',
    'Security & EU Copyright': 'Безопасность и авторское право ЕС',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ и логотип GiveBack являются охраняемыми товарными знаками GiveBack Global Foundation Inc. Весь контент, элементы бренда, программная архитектура и дизайн интерфейса защищены международным авторским правом и Директивой ЕС (EU) 2019/790.',
    'Registered Nonprofit Platform & Trademark': 'Зарегистрированная некоммерческая платформа и товарный знак',
    'Crafted with compassion &': 'Создано с заботой и',
    'for communities worldwide.': 'для сообществ по всему миру.',

    'Find Opportunities': 'Найти возможности',
    'Find Volunteer Opportunities': 'Найти волонтёрские проекты',
    'Filters': 'Фильтры',
    'Clear All': 'Очистить всё',
    'Reset Filters': 'Сбросить фильтры',
    'All': 'Все',
    'In-Person': 'Очно',
    'Remote': 'Удалённо',
    'Hybrid': 'Гибридно',
    'Urgent': 'Срочно',
    'Urgent Only': 'Только срочные',
    'Sort by: Newest': 'Сначала новые',
    'Sort by: Urgent': 'Сначала срочные',
    'Sort by: Spots Open': 'По числу свободных мест',
    'Grid View': 'Сетка',
    'Map View': 'Карта',
    'View Details': 'Подробнее',
    'Apply Now': 'Откликнуться',
    'Remove Post': 'Удалить публикацию',
    'Back to Opportunities': 'К списку возможностей',
    'About This Opportunity': 'Об этом проекте',
    'Responsibilities': 'Обязанности',
    'Requirements': 'Требования',
    'Volunteer Perks & Verification': 'Бонусы и подтверждение',
    'Organization Details': 'Об организации',
    'Redeem Gift Cards with Your Hours': 'Обменяйте часы на подарочные карты',
    'Redeem Reward': 'Получить награду',
    'Redeem': 'Обменять',
    'Available Credits': 'Доступные кредиты',
    'Total Hours': 'Всего часов',
    'Full Name': 'Полное имя',
    'Password': 'Пароль',
    'Organization Name (Optional)': 'Название организации (необязательно)',
    'City / Location': 'Город / Местоположение',
    'Volunteer Skills & Interests': 'Навыки и интересы',
    'Create Account': 'Создать аккаунт',
    'Already have an account?': 'Уже есть аккаунт?',
    'Don’t have an account?': 'Ещё нет аккаунта?',

    'volunteering': 'волонтёрство',
    '100% Free Mutual Aid & Community Impact Network': '100% Бесплатная сеть взаимопомощи и общественных инициатив',
    'Make a Difference,': 'Меняйте мир,',
    'Together in Real Time': 'Вместе в реальном времени',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Находите проверенные запросы о помощи рядом или по всему миру, координируйте соседскую поддержку за секунды и получайте кредиты на подарочные карты за каждый учтённый час.',
    'Volunteer Now': 'Стать волонтёром',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Поиск навыка, дела или города (напр. Скопье, Тирана, Удалённо)...',
    'Find Roles': 'Найти роли',
    'Verified Local Projects': 'Проверенные местные проекты',
    '1-Minute Sign Up': 'Регистрация за 1 минуту',
    'Earn Gift Card Credits': 'Получайте подарочные кредиты',
    'Browse by Mission': 'Выбор по миссии',
    '10 Community Cause Categories': '10 категорий общественных дел',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Выберите близкое вам направление и откройте актуальные проекты в городах или удалённо.',
    'View All Causes': 'Все направления',
    'Want to Give Your Time?': 'Хотите поделиться своим временем?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Фильтруйте по району, удалённому формату или срочности. Откликайтесь в 1 клик, фиксируйте часы и получайте европейские подарочные карты по курсу 1 час = 10 кредитов.',
    'Need Helping Hands?': 'Нужны помощники?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'НКО, школы, организаторы и семьи могут бесплатно публиковать запросы о помощи, принимать волонтёров и начислять часы из единого кабинета.',
    'Post a Volunteer Request': 'Разместить запрос',
    'Donate to Partners': 'Помочь партнёрам',
    'Immediate Action Needed': 'Требуется немедленное участие',
    'Urgent Volunteer Needs': 'Срочные запросы о помощи',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Этим активным проектам прямо сейчас нужны дополнительные руки. Нажмите «Откликнуться» или «Подробнее».',
    'See All Urgent Needs': 'Все срочные запросы',
    'Community Impact Spotlight': 'Истории влияния сообщества',
    'Volunteers': 'Волонтёры',
    'Service Hours': 'Часы помощи',
    'Read Community Stories': 'Читать истории сообщества',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack убирает барьеры между заботой и действием. Создайте бесплатный аккаунт, чтобы помогать по всему миру или организовать помощь рядом.',

    'Interactive Global Volunteer Explorer': 'Интерактивная глобальная карта волонтёров',
    'Discover Opportunities Near You or Worldwide': 'Откройте возможности рядом с вами или по всему миру',
    'Use My GPS': 'Мой GPS',
    'Show All Worldwide': 'Показать весь мир',
    'Search city, country, or cause...': 'Поиск города, страны или дела...',
    'Search city, country, cause, or initiative...': 'Поиск города, страны, дела или инициативы...',
    'All Distances': 'Любое расстояние',
    'Focus Pin': 'Показать на карте',
    'Details': 'Подробнее',

    'Explore Volunteer Opportunities': 'Поиск волонтёрских проектов',
    'Filter Listings': 'Фильтр объявлений',
    'Reset all': 'Сбросить все',
    'Urgent Needs Only': 'Только срочные запросы',
    'Location Type': 'Формат участия',
    'All Locations': 'Все локации',
    'In-Person Only': 'Только очно',
    '100% Remote': '100% удалённо',
    'Cause & Category': 'Направление и категория',
    'Cause & Category *': 'Направление и категория *',
    'Browse Causes & Live Map': 'Направления и живая карта',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Фильтруйте 50+ глобальных проектов по городу, удалённому формату, категории или срочности.',
    'Share why you would like to support this cause...':
      'Расскажите, почему вы хотите поддержать это направление...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Присоединяйтесь за секунды. Помогайте в срочных делах или запрашивайте поддержку, когда нужна рука помощи.',
    'Grid': 'Сетка',
    'Map & Closest': 'Карта и ближайшие',
    'Sort by:': 'Сортировка:',
    'Recently Added': 'Недавно добавленные',
    'Urgent Priority': 'Высокая срочность',
    'Most Spots Remaining': 'Больше свободных мест',
    'No matching opportunities found': 'Подходящие проекты не найдены',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Попробуйте расширить поисковый запрос, сменить категорию или снять фильтр срочности.',
    'Clear All Filters': 'Сбросить все фильтры',
    'Search roles, causes, cities (e.g. Skopje)...': 'Поиск ролей, дел, городов (напр. Скопье)...',
    'Urgent Need': 'Срочно нужно',
    'Citizen Request': 'Запрос жителя',

    'Confirm Remove': 'Подтвердить удаление',
    'Share': 'Поделиться',
    'Copied Link': 'Ссылка скопирована',
    'Save': 'Сохранить',
    'Saved': 'Сохранено',
    'Location': 'Местоположение',
    'Start Date': 'Дата начала',
    'Commitment': 'Занятость',
    'Availability': 'Доступность',
    'About this Volunteer Initiative': 'Об этой инициативе',
    'Key Volunteer Responsibilities': 'Основные задачи волонтёра',
    'Requirements & Qualifications': 'Требования и квалификация',
    'Volunteer Perks & Amenities': 'Условия и преимущества',
    'Desired Skills & Experience': 'Желаемые навыки и опыт',
    'Roster Capacity': 'Набор участников',
    'Apply for this Opportunity': 'Подать заявку',
    'Verified Registered Initiator': 'Проверенный инициатор',
    'Service hour certificate granted upon completion': 'По завершении выдаётся сертификат о часах помощи',
    'Hosted by': 'Организатор',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Выберите одного из официальных гуманитарных партнёров ниже и перейдите на его защищённую страницу пожертвований.',
    'Continue to Official Donation Page': 'Перейти на страницу пожертвования',
    'External Official Site': 'Официальный внешний сайт',
    'ICRC Global Humanitarian Relief': 'ICRC Глобальная гуманитарная помощь',
    'Emergency & Conflict Aid': 'Экстренная помощь',
    'Food Security Across Europe': 'Продовольственная помощь в Европе',
    'Children Relief & Education Programs': 'Помощь детям и образование',
    'Child Protection & Relief': 'Защита и поддержка детей',

    'Store Is Closed': 'Магазин закрыт',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Войдите в аккаунт GiveBack, чтобы открыть Европейский магазин подарочных карт и обменять кредиты.',
    'Sign In to Open Store': 'Войти в магазин',
    'GiveBack European Rewards Store': 'Европейский магазин наград GiveBack',
    'Redeem Credits for European Gift Cards': 'Обмен кредитов на подарочные карты Европы',
    'Your Credit Balance': 'Ваш баланс кредитов',
    'My Hours': 'Мои часы',
    'Earn More': 'Заработать больше',
    'Shopping': 'Покупки',
    'Food & Groceries': 'Еда и продукты',
    'Sports & Leisure': 'Спорт и отдых',
    'Gaming & Tech': 'Игры и технологии',
    'Search brands...': 'Поиск брендов...',
    'Affordable Only': 'Только доступные',
    'Select Amount': 'Выберите номинал',
    'Copy Code': 'Скопировать код',
    'Copied!': 'Скопировано!',
    'Confirm Gift Card Redemption': 'Подтвердите обмен карты',
    'Current Balance': 'Текущий баланс',
    'Redemption Cost': 'Стоимость обмена',
    'Remaining Balance': 'Остаток на балансе',
    'Confirm & Get Code': 'Подтвердить и получить код',

    'Sign In to Access Dashboard': 'Войдите для доступа к кабинету',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Отслеживайте заявки, подтверждайте часы, управляйте запросами и скачивайте сертификаты.',
    'Unified Account': 'Единый аккаунт',
    'Post a Need': 'Создать запрос',
    'Browse Needs': 'Смотреть запросы',
    'Badges & Hours': 'Значки и часы',
    'Total Hours Logged': 'Всего учтённых часов',
    'Your Applications': 'Ваши заявки',
    'Your Posted Requests': 'Ваши объявления',
    'Incoming Volunteer Applicants': 'Входящие заявки волонтёров',
    'Accept': 'Принять',
    'Decline': 'Отклонить',
    'Award Verified Hours:': 'Начислить подтверждённые часы:',
    'Update Hours & Credits': 'Обновить часы и кредиты',
    'Target Hours Goal:': 'Цель по часам:',
    'Save Target': 'Сохранить цель',
    'Official GiveBack Volunteer Certificate': 'Официальный сертификат волонтёра GiveBack',
    'Print Service Certificate': 'Печать сертификата',
    'Create Your Free Account': 'Создайте бесплатный аккаунт',
    'Welcome Back to GiveBack': 'С возвращением в GiveBack',
    'One Account for Giving & Receiving Aid': 'Один аккаунт для оказания и получения помощи',
    'Sign Up (New Member)': 'Регистрация (Новый участник)',
    'Forgot password?': 'Забыли пароль?',
    'Contact GiveBack': 'Связаться с GiveBack',
    'Send Message': 'Отправить сообщение',
    'Community Impact Stories': 'Истории влияния сообщества',
    'Legal, Terms & Privacy': 'Право, условия и конфиденциальность'
  };

  var IT_TRANSLATIONS = {
    'Home': 'Home',
    'About Us': 'Chi Siamo',
    'Opportunities': 'Opportunità',
    'Store': 'Negozio',
    'Donate': 'Dona',
    'Contact': 'Contatti',
    'Sign Up': 'Registrati',
    'Sign In': 'Accedi',
    'Sign Out': 'Esci',
    'Request Help': 'Richiedi Aiuto',
    'Request Volunteers': 'Richiedi Volontari',
    'Connecting Goodwill & Community Need': 'Connettiamo Buona Volontà e Bisogni della Comunità',
    'Signed in as': 'Connesso come',
    'Verified Member': 'Membro Verificato',
    'Sign Up / Switch Account': 'Registrati / Cambia Account',
    'My Dashboard & Hours': 'La Mia Bacheca & Ore',
    'My Applications': 'Le Mie Candidature',
    'Manage Posted Requests': 'Gestisci Richieste Pubblicate',
    'Gift Card Store': 'Negozio Buoni Regalo',
    'Gift Card Rewards Store': 'Negozio Premi & Buoni Regalo',
    'Copyright & Legal Policy': 'Copyright & Note Legali',
    'Request Volunteers (Post Need)': 'Richiedi Volontari (Pubblica Bisogno)',
    'Language': 'Lingua',
    'Select Language': 'Seleziona Lingua',
    'cr': 'cr',

    'Food': 'Cibo',
    'Nature': 'Natura',
    'Learning': 'Istruzione',
    'Care': 'Cura',
    'FIND OPPORTUNITIES': 'TROVA OPPORTUNITÀ',

    'Cause': 'Causa',
    'Causes': 'Cause',
    'All Causes': 'Tutte le Cause',
    'Community Causes': 'Cause della Comunità',
    'Volunteer cause categories': 'Categorie di volontariato',
    'Previous cause': 'Causa precedente',
    'Next cause': 'Causa successiva',
    'Hunger & Food Relief': 'Fame & Aiuto Alimentare',
    'Animals & Wildlife': 'Animali & Fauna',
    'Animal Welfare': 'Benessere Animale',
    'Education & Tutoring': 'Istruzione & Tutoraggio',
    'Youth & Education': 'Giovani & Istruzione',
    'Environment & Nature': 'Ambiente & Natura',
    'Elderly & Senior Care': 'Assistenza Anziani',
    'Senior & Disability Care': 'Assistenza Anziani & Disabilità',
    'Community & Social': 'Comunità & Sociale',
    'Community & Neighbors': 'Comunità & Vicinato',
    'Health & Wellness': 'Salute & Benessere',
    'Disaster & Crisis Aid': 'Emergenze & Crisi',
    'Crisis & Disaster Relief': 'Soccorso Crisi & Disastri',
    'Technology & Digital Aid': 'Tecnologia & Aiuto Digitale',
    'Tech & Digital Literacy': 'Tecnologia & Alfabetizzazione Digitale',
    'Arts & Culture': 'Arte & Cultura',

    'Global Mutual Aid & Volunteer Exchange': 'Rete Globale di Mutuo Aiuto & Volontariato',
    '100% Free': '100% Gratuito',
    'Connect goodwill with urgent community need.': 'Unisci la buona volontà ai bisogni urgenti della comunità.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ unisce volontari appassionati con associazioni verificate, iniziative locali e vicini in difficoltà—con mappa GPS in tempo reale e certificati di servizio verificati.',
    'Explore Opportunities': 'Esplora Opportunità',
    'How It Works': 'Come Funziona',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Cerca ruoli, competenze o città (es. Skopje, Tirana, Berlino)...',
    'Search': 'Cerca',
    'Vetted Nonprofits & Requests': 'Enti & Richieste Verificate',
    'Unified Volunteer/Organizer Account': 'Account Unico Volontario/Organizzatore',
    'Printable Service Certificates': 'Certificati di Servizio Stampabili',
    'Causes That Matter': 'Cause che Contano',
    'Find Your Cause in Seconds': 'Trova la Tua Causa in Pochi Secondi',
    'Browse all opportunities': 'Sfoglia tutte le opportunità',
    'Explore': 'Esplora',
    'How GiveBack™ Works': 'Come Funziona GiveBack™',
    'One Account to Give Help or Ask for Support': 'Un Solo Account per Offrire Aiuto o Chiedere Supporto',
    'Full guide & FAQ': 'Guida completa & FAQ',
    'For Volunteers': 'Per i Volontari',
    'Lend Your Time, Skills & Compassion': 'Dona il Tuo Tempo, le Tue Competenze e Solidarietà',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Filtra per causa, disponibilità da remoto o in presenza, o distanza GPS esatta.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Invia una candidatura rapida in 1 clic con la tua disponibilità e motivazione.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Monitora lo stato di accettazione e stampa certificati firmati per scuola o lavoro.',
    'Browse Volunteer Roles': 'Sfoglia i Ruoli Volontari',
    'For Organizers & Neighbors': 'Per Organizzatori & Vicini',
    'Mobilize Trusted Local Helpers Fast': 'Coinvolgi Rapidamente Aiutanti Locali Affidabili',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Aperto a organizzazioni no-profit, scuole, cliniche, gruppi locali e privati.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Pubblica orari, posti necessari e badge Urgente in meno di due minuti.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Esamina i candidati e accetta o rifiuta i volontari dalla tua Bacheca Organizzatore.',
    'Post a Volunteer Need': 'Pubblica un Bisogno',
    'Immediate Support Needed': 'Serve Supporto Immediato',
    'Urgent Volunteer Opportunities': 'Opportunità di Volontariato Urgenti',
    'View all urgent': 'Vedi tutte le urgenze',
    'Read all impact stories': 'Leggi tutte le storie',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Fondato da Ron Osmani (14) & Anik Ademi (14)',
    'Ready to Make Your Hours Count?': 'Pronto a Dare Valore alle Tue Ore?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ elimina la burocrazia tra solidarietà e azione. Crea un account gratuito per fare volontariato nel mondo o raccogliere aiuto locale oggi stesso.',
    'Open My Dashboard': 'Apri la Mia Bacheca',
    'Create Free Account': 'Crea Account Gratuito',
    'Read Our Story': 'Leggi la Nostra Storia',

    'Cookie & Privacy Notice': 'Informativa Cookie & Privacy',
    'Cookie Preferences': 'Preferenze Cookie',
    'Manage your privacy and cookie settings': 'Gestisci le impostazioni di privacy e cookie',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Utilizziamo cookie essenziali per sessioni sicure e cookie opzionali per ricordare la tua lingua e le tue preferenze.',
    'Accept all': 'Accetta tutti',
    'Essential only': 'Solo essenziali',
    'Preferences': 'Preferenze',
    'Save preferences': 'Salva preferenze',
    'Strictly Necessary Cookies': 'Cookie Strettamente Necessari',
    'Always Active': 'Sempre Attivi',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Necessari per le funzioni essenziali come autenticazione, sicurezza e stato delle candidature.',
    'Functional & Language Preferences': 'Preferenze Funzionali & Lingua',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Ricorda la lingua scelta, i filtri e le opportunità salvate.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Ricorda la lingua scelta, i filtri e le opportunità salvate.',
    'Performance & Analytics': 'Prestazioni & Analisi',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Fornisce statistiche aggregate e anonime per migliorare la risposta ai bisogni urgenti.',
    'Cancel': 'Annulla',
    'Close': 'Chiudi',
    'Welcome Back': 'Bentornato',
    'Create Your Unified Account': 'Crea il Tuo Account Unico',
    'Reset Your Password': 'Reimposta Password',
    'Send Verification Code': 'Invia Codice di Verifica',
    'Back to Sign In': 'Torna all’Accesso',
    'Volunteer Application': 'Candidatura Volontario',
    'Send Application': 'Invia Candidatura',
    'Personal Message / Motivation Note': 'Messaggio Personale / Motivazione',
    'Optional': 'Opzionale',
    'Your Contact Phone Number': 'Il Tuo Numero di Telefono',
    'When are you usually available?': 'Quando sei generalmente disponibile?',
    'Application Submitted!': 'Candidatura Inviata!',
    'Save opportunity': 'Salva opportunità',
    'Toggle Menu': 'Apri/Chiudi Menu',

    'Select Charity Partner': 'Seleziona Partner Umanitario',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Seleziona uno dei nostri partner umanitari internazionali verificati qui sotto per donare direttamente sul loro portale ufficiale.',
    'Emergency Relief': 'Soccorso d’Emergenza',
    'Food Security': 'Sicurezza Alimentare',
    'Children & Education': 'Infanzia & Istruzione',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Fornisce assistenza medica urgente, rifugi di emergenza e protezione alle famiglie colpite da crisi nel mondo.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Recupera eccedenze alimentari e rifornisce centinaia di banchi alimentari europei contro la fame.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Protegge i bambini vulnerabili in Europa e nel mondo con cure sanitarie, acqua pulita e istruzione.',
    'International Red Cross': 'Croce Rossa Internazionale',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — Soccorso Umanitario & d’Emergenza Globale',
    'ICRC — Global Humanitarian Relief': 'ICRC — Soccorso Umanitario Globale',
    'FEBA (European Food Banks Federation)': 'FEBA (Federazione Europea Banchi Alimentari)',
    'Food Security & Hunger Relief Across Europe': 'Sicurezza Alimentare & Lotta alla Fame in Europa',
    'European Food Banks Federation': 'Federazione Europea Banchi Alimentari',
    'UNICEF Europe': 'UNICEF Europa',
    'Children’s Rights, Health & Education': 'Diritti dei Bambini, Salute & Istruzione',
    'Children & Education Relief': 'Aiuto Infanzia & Istruzione',
    'Selected': 'Selezionato',
    'Selected Partner': 'Partner Selezionato',
    'Verified Partner': 'Partner Verificato',
    'Official Portal': 'Portale Ufficiale',
    'Donate Now': 'Dona Ora',
    'Redirecting to Official Partner...': 'Reindirizzamento al Partner Ufficiale...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      'Il 100% della tua donazione va direttamente all’organizzazione scelta tramite il suo portale ufficiale criptato.',

    'Contact & Support': 'Contatti & Supporto',
    'Support & Assistance': 'Supporto & Assistenza',
    'We’re Here to Help': 'Siamo Qui per Aiutarti',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Domande su registrazione, verifica di un ente o organizzazione di iniziative? Inviaci un’email diretta qui sotto.',
    'Your Full Name': 'Il Tuo Nome Completo',
    'Email Address': 'Indirizzo Email',
    'Topic / Subject': 'Argomento / Oggetto',
    'Message': 'Messaggio',
    'General Support & Account Assistance': 'Supporto Generale & Assistenza Account',
    '501(c)(3) Organization Verification': 'Verifica Organizzazione No-Profit',
    'Report a Safety or Conduct Concern': 'Segnala un Problema di Sicurezza o Condotta',
    'Corporate Volunteering & Partnership': 'Volontariato Aziendale & Partnership',
    'Press, Media & Copyright Inquiries': 'Stampa, Media & Richieste Copyright',
    'Send Inquiry to GiveBack': 'Invia Richiesta a GiveBack',
    'Sending Email...': 'Invio in corso...',
    'Email Sent!': 'Email Inviata!',
    'Send Another Message': 'Invia un Altro Messaggio',

    'Platform': 'Piattaforma',
    'About & Legal': 'Info & Note Legali',
    'Stay Connected': 'Resta Connesso',
    'Browse Volunteer Work': 'Sfoglia Attività di Volontariato',
    'Sign Up & Register': 'Registrati',
    'Volunteer Hours Tracker': 'Registro Ore Volontariato',
    'Donate & Support Causes': 'Dona & Sostieni le Cause',
    'Our Mission & Team': 'La Nostra Missione & Team',
    'Copyright & Legal Notice': 'Copyright & Note Legali',
    'Terms of Service': 'Termini di Servizio',
    'Privacy Policy & GDPR': 'Privacy Policy & GDPR',
    'Contact & Support Center': 'Centro Contatti & Supporto',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Ricevi avvisi su appelli urgenti di volontariato e novità nella tua regione.',
    'Enter your email': 'Inserisci la tua email',
    'Subscribe': 'Iscriviti',
    'Official Humanitarian Partners': 'Partner Umanitari Ufficiali',
    'Vetted 501(c)(3) Charities': 'Enti Benefici Verificati',
    '256-Bit SSL Protection': 'Protezione SSL a 256-Bit',
    'Copyright Notice': 'Avviso di Copyright',
    'Terms & Conditions': 'Termini & Condizioni',
    'Privacy Policy': 'Informativa sulla Privacy',
    'Security & EU Copyright': 'Sicurezza & Copyright UE',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ e il logo GiveBack sono marchi protetti di GiveBack Global Foundation Inc. Tutti i contenuti, le risorse del marchio, l’architettura software e il design dell’interfaccia sono protetti dal diritto d’autore internazionale e dalla Direttiva UE 2019/790.',
    'Registered Nonprofit Platform & Trademark': 'Piattaforma No-Profit & Marchio Registrato',
    'Crafted with compassion &': 'Realizzato con passione e',
    'for communities worldwide.': 'per le comunità di tutto il mondo.',

    'Find Opportunities': 'Trova Opportunità',
    'Find Volunteer Opportunities': 'Trova Opportunità di Volontariato',
    'Filters': 'Filtri',
    'Clear All': 'Cancella Tutto',
    'Reset Filters': 'Reimposta Filtri',
    'All': 'Tutte',
    'In-Person': 'In Presenza',
    'Remote': 'Da Remoto',
    'Hybrid': 'Ibrido',
    'Urgent': 'Urgente',
    'Urgent Only': 'Solo Urgenti',
    'Sort by: Newest': 'Ordina: Più Recenti',
    'Sort by: Urgent': 'Ordina: Urgenti',
    'Sort by: Spots Open': 'Ordina: Posti Liberi',
    'Grid View': 'Vista Griglia',
    'Map View': 'Vista Mappa',
    'View Details': 'Vedi Dettagli',
    'Apply Now': 'Candidati Ora',
    'Remove Post': 'Rimuovi Annuncio',
    'Back to Opportunities': 'Torna alle Opportunità',
    'About This Opportunity': 'Informazioni sull’Opportunità',
    'Responsibilities': 'Responsabilità',
    'Requirements': 'Requisiti',
    'Volunteer Perks & Verification': 'Vantaggi & Verifica Volontari',
    'Organization Details': 'Dettagli Organizzazione',
    'Redeem Gift Cards with Your Hours': 'Riscatta Buoni Regalo con le Tue Ore',
    'Redeem Reward': 'Riscatta Premio',
    'Redeem': 'Riscatta',
    'Available Credits': 'Crediti Disponibili',
    'Total Hours': 'Ore Totali',
    'Full Name': 'Nome Completo',
    'Password': 'Password',
    'Organization Name (Optional)': 'Nome Organizzazione (Opzionale)',
    'City / Location': 'Città / Località',
    'Volunteer Skills & Interests': 'Competenze & Interessi',
    'Create Account': 'Crea Account',
    'Already have an account?': 'Hai già un account?',
    'Don’t have an account?': 'Non hai un account?',

    'volunteering': 'volontariato',
    '100% Free Mutual Aid & Community Impact Network': 'Rete 100% Gratuita di Mutuo Aiuto & Impatto Sociale',
    'Make a Difference,': 'Fai la Differenza,',
    'Together in Real Time': 'Insieme in Tempo Reale',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Scopri bisogni verificati vicino a te o nel mondo, coordina assistenza di quartiere in pochi secondi e ottieni crediti per buoni regalo per ogni ora registrata.',
    'Volunteer Now': 'Fai Volontariato Ora',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Cerca competenza, causa o città (es. Skopje, Tirana, Remoto)...',
    'Find Roles': 'Trova Ruoli',
    'Verified Local Projects': 'Progetti Locali Verificati',
    '1-Minute Sign Up': 'Iscrizione in 1 Minuto',
    'Earn Gift Card Credits': 'Guadagna Buoni Regalo',
    'Browse by Mission': 'Sfoglia per Missione',
    '10 Community Cause Categories': '10 Categorie di Cause della Comunità',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Scegli una causa che ti sta a cuore ed esplora opportunità dal vivo nelle città o da remoto.',
    'View All Causes': 'Vedi Tutte le Cause',
    'Want to Give Your Time?': 'Vuoi Donare il Tuo Tempo?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Filtra per quartiere, opzioni da remoto o urgenze. Candidati con un clic, registra le ore e sblocca crediti per buoni europei (1 ora = 10 crediti).',
    'Need Helping Hands?': 'Hai Bisogno di Aiuto?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'Associazioni, scuole, organizzatori e famiglie possono pubblicare richieste gratuitamente, accettare volontari e assegnare ore da un’unica bacheca.',
    'Post a Volunteer Request': 'Pubblica Richiesta Volontari',
    'Donate to Partners': 'Dona ai Partner',
    'Immediate Action Needed': 'Azione Immediata Richiesta',
    'Urgent Volunteer Needs': 'Bisogni di Volontariato Urgenti',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Queste richieste attive cercano aiuto subito. Clicca Candidati Ora o Vedi Dettagli per partecipare.',
    'See All Urgent Needs': 'Vedi Tutte le Urgenze',
    'Community Impact Spotlight': 'Storie d’Impatto della Comunità',
    'Volunteers': 'Volontari',
    'Service Hours': 'Ore di Servizio',
    'Read Community Stories': 'Leggi le Storie della Comunità',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack elimina la burocrazia tra solidarietà e azione. Crea gratuitamente un account unico per fare volontariato nel mondo o chiedere aiuto oggi.',

    'Interactive Global Volunteer Explorer': 'Esploratore Globale Interattivo dei Volontari',
    'Discover Opportunities Near You or Worldwide': 'Scopri Opportunità Vicino a Te o nel Mondo',
    'Use My GPS': 'Usa il Mio GPS',
    'Show All Worldwide': 'Mostra Tutto il Mondo',
    'Search city, country, or cause...': 'Cerca città, paese o causa...',
    'Search city, country, cause, or initiative...': 'Cerca città, paese, causa o iniziativa...',
    'All Distances': 'Tutte le Distanze',
    'Focus Pin': 'Centra sulla Mappa',
    'Details': 'Dettagli',

    'Explore Volunteer Opportunities': 'Esplora Opportunità di Volontariato',
    'Filter Listings': 'Filtra Annunci',
    'Reset all': 'Reimposta tutto',
    'Urgent Needs Only': 'Solo Bisogni Urgenti',
    'Location Type': 'Tipo di Luogo',
    'All Locations': 'Tutte le Località',
    'In-Person Only': 'Solo in Presenza',
    '100% Remote': '100% Da Remoto',
    'Cause & Category': 'Causa & Categoria',
    'Cause & Category *': 'Causa & Categoria *',
    'Browse Causes & Live Map': 'Sfoglia Cause & Mappa Live',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Filtra oltre 50 annunci globali per città, disponibilità da remoto, categoria o urgenza.',
    'Share why you would like to support this cause...':
      'Spiega perché desideri sostenere questa causa...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Unisciti alla nostra rete in pochi secondi. Fai volontariato per cause locali urgenti o chiedi aiuto quando serve.',
    'Grid': 'Griglia',
    'Map & Closest': 'Mappa & Più Vicini',
    'Sort by:': 'Ordina per:',
    'Recently Added': 'Aggiunti di Recente',
    'Urgent Priority': 'Priorità Urgente',
    'Most Spots Remaining': 'Più Posti Disponibili',
    'No matching opportunities found': 'Nessuna opportunità trovata',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Prova ad ampliare i termini di ricerca, cambiare categoria o rimuovere il filtro urgenza.',
    'Clear All Filters': 'Cancella Tutti i Filtri',
    'Search roles, causes, cities (e.g. Skopje)...': 'Cerca ruoli, cause, città (es. Skopje)...',
    'Urgent Need': 'Bisogno Urgente',
    'Citizen Request': 'Richiesta Cittadina',

    'Confirm Remove': 'Conferma Rimozione',
    'Share': 'Condividi',
    'Copied Link': 'Link Copiato',
    'Save': 'Salva',
    'Saved': 'Salvato',
    'Location': 'Posizione',
    'Start Date': 'Data di Inizio',
    'Commitment': 'Impegno',
    'Availability': 'Disponibilità',
    'About this Volunteer Initiative': 'Informazioni sull’Iniziativa',
    'Key Volunteer Responsibilities': 'Responsabilità Principali',
    'Requirements & Qualifications': 'Requisiti & Qualifiche',
    'Volunteer Perks & Amenities': 'Vantaggi & Servizi',
    'Desired Skills & Experience': 'Competenze & Esperienza Richieste',
    'Roster Capacity': 'Capienza Squadra',
    'Apply for this Opportunity': 'Candidati per Questa Opportunità',
    'Verified Registered Initiator': 'Promotore Verificato e Registrato',
    'Service hour certificate granted upon completion': 'Certificato delle ore rilasciato al termine',
    'Hosted by': 'Organizzato da',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Scegli uno dei nostri partner umanitari ufficiali qui sotto e prosegui direttamente sulla loro pagina sicura di donazione.',
    'Continue to Official Donation Page': 'Vai alla Pagina Ufficiale di Donazione',
    'External Official Site': 'Sito Ufficiale Esterno',
    'ICRC Global Humanitarian Relief': 'ICRC Soccorso Umanitario Globale',
    'Emergency & Conflict Aid': 'Aiuti d’Emergenza & Conflitti',
    'Food Security Across Europe': 'Sicurezza Alimentare in Europa',
    'Children Relief & Education Programs': 'Programmi di Aiuto & Istruzione per Bambini',
    'Child Protection & Relief': 'Protezione & Aiuto all’Infanzia',

    'Store Is Closed': 'Negozio Chiuso',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Accedi al tuo account GiveBack per entrare nel Negozio Europeo di Buoni Regalo e riscattare i tuoi crediti.',
    'Sign In to Open Store': 'Accedi per Aprire il Negozio',
    'GiveBack European Rewards Store': 'Negozio Premi Europeo GiveBack',
    'Redeem Credits for European Gift Cards': 'Riscatta Crediti per Buoni Regalo Europei',
    'Your Credit Balance': 'Il Tuo Saldo Crediti',
    'My Hours': 'Le Mie Ore',
    'Earn More': 'Guadagna di Più',
    'Shopping': 'Shopping',
    'Food & Groceries': 'Cibo & Spesa',
    'Sports & Leisure': 'Sport & Tempo Libero',
    'Gaming & Tech': 'Gaming & Tecnologia',
    'Search brands...': 'Cerca marchi...',
    'Affordable Only': 'Solo Riscattabili',
    'Select Amount': 'Seleziona Importo',
    'Copy Code': 'Copia Codice',
    'Copied!': 'Copiato!',
    'Confirm Gift Card Redemption': 'Conferma Riscatto Buono Regalo',
    'Current Balance': 'Saldo Attuale',
    'Redemption Cost': 'Costo Riscatto',
    'Remaining Balance': 'Saldo Rimanente',
    'Confirm & Get Code': 'Conferma & Ottieni Codice',

    'Sign In to Access Dashboard': 'Accedi per Aprire la Bacheca',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Monitora le candidature, verifica le ore, gestisci i bisogni pubblicati e scarica i certificati.',
    'Unified Account': 'Account Unico',
    'Post a Need': 'Pubblica Bisogno',
    'Browse Needs': 'Sfoglia Bisogni',
    'Badges & Hours': 'Badge & Ore',
    'Total Hours Logged': 'Totale Ore Registrate',
    'Your Applications': 'Le Tue Candidature',
    'Your Posted Requests': 'Le Tue Richieste Pubblicate',
    'Incoming Volunteer Applicants': 'Candidature Ricevute',
    'Accept': 'Accetta',
    'Decline': 'Rifiuta',
    'Award Verified Hours:': 'Assegna Ore Verificate:',
    'Update Hours & Credits': 'Aggiorna Ore & Crediti',
    'Target Hours Goal:': 'Obiettivo Ore:',
    'Save Target': 'Salva Obiettivo',
    'Official GiveBack Volunteer Certificate': 'Certificato Ufficiale Volontario GiveBack',
    'Print Service Certificate': 'Stampa Certificato',
    'Create Your Free Account': 'Crea il Tuo Account Gratuito',
    'Welcome Back to GiveBack': 'Bentornato su GiveBack',
    'One Account for Giving & Receiving Aid': 'Un Account per Dare & Ricevere Aiuto',
    'Sign Up (New Member)': 'Registrati (Nuovo Membro)',
    'Forgot password?': 'Password dimenticata?',
    'Contact GiveBack': 'Contatta GiveBack',
    'Send Message': 'Invia Messaggio',
    'Community Impact Stories': 'Storie d’Impatto della Comunità',
    'Legal, Terms & Privacy': 'Note Legali, Termini & Privacy'
  };

  var DE_TRANSLATIONS = {
    'Home': 'Startseite',
    'About Us': 'Über uns',
    'Opportunities': 'Einsätze',
    'Store': 'Prämien-Shop',
    'Donate': 'Spenden',
    'Contact': 'Kontakt',
    'Sign Up': 'Registrieren',
    'Sign In': 'Anmelden',
    'Sign Out': 'Abmelden',
    'Request Help': 'Hilfe anfragen',
    'Request Volunteers': 'Freiwillige suchen',
    'Connecting Goodwill & Community Need': 'Hilfsbereitschaft mit lokalen Bedürfnissen verbinden',
    'Signed in as': 'Angemeldet als',
    'Verified Member': 'Verifiziertes Mitglied',
    'Sign Up / Switch Account': 'Registrieren / Konto wechseln',
    'My Dashboard & Hours': 'Mein Dashboard & Stunden',
    'My Applications': 'Meine Bewerbungen',
    'Manage Posted Requests': 'Veröffentlichte Anfragen verwalten',
    'Gift Card Store': 'Gutschein-Shop',
    'Gift Card Rewards Store': 'Gutschein-Prämienshop',
    'Copyright & Legal Policy': 'Urheberrecht & Rechtliches',
    'Request Volunteers (Post Need)': 'Freiwillige suchen (Bedarf melden)',
    'Language': 'Sprache',
    'Select Language': 'Sprache wählen',
    'cr': 'Pkt',

    'Food': 'Essen',
    'Nature': 'Natur',
    'Learning': 'Bildung',
    'Care': 'Fürsorge',
    'FIND OPPORTUNITIES': 'EINSÄTZE FINDEN',

    'Cause': 'Bereich',
    'Causes': 'Bereiche',
    'All Causes': 'Alle Bereiche',
    'Community Causes': 'Gemeinschaftsbereiche',
    'Volunteer cause categories': 'Kategorien für Ehrenamt',
    'Previous cause': 'Vorheriger Bereich',
    'Next cause': 'Nächster Bereich',
    'Hunger & Food Relief': 'Hunger & Lebensmittelhilfe',
    'Animals & Wildlife': 'Tiere & Naturschutz',
    'Animal Welfare': 'Tierschutz',
    'Education & Tutoring': 'Bildung & Nachhilfe',
    'Youth & Education': 'Jugend & Bildung',
    'Environment & Nature': 'Umwelt & Natur',
    'Elderly & Senior Care': 'Seniorenbetreuung',
    'Senior & Disability Care': 'Senioren- & Behindertenhilfe',
    'Community & Social': 'Gemeinschaft & Soziales',
    'Community & Neighbors': 'Nachbarschaftshilfe',
    'Health & Wellness': 'Gesundheit & Wohlbefinden',
    'Disaster & Crisis Aid': 'Katastrophen- & Krisenhilfe',
    'Crisis & Disaster Relief': 'Krisen- & Katastrophenhilfe',
    'Technology & Digital Aid': 'Technik & Digitale Hilfe',
    'Tech & Digital Literacy': 'Technik & Digitale Kompetenz',
    'Arts & Culture': 'Kunst & Kultur',

    'Global Mutual Aid & Volunteer Exchange': 'Globale Nachbarschaftshilfe & Ehrenamtsbörse',
    '100% Free': '100% Kostenlos',
    'Connect goodwill with urgent community need.': 'Verbinde Hilfsbereitschaft mit dringendem Bedarf.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ verbindet engagierte Freiwillige mit geprüften Organisationen, lokalen Initiativen und hilfesuchenden Nachbarn—inklusive Live-GPS-Karte und verifizierten Einsatzzertifikaten.',
    'Explore Opportunities': 'Einsätze entdecken',
    'How It Works': 'So funktioniert’s',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Rollen, Fähigkeiten oder Städte suchen (z. B. Skopje, Tirana, Berlin)...',
    'Search': 'Suchen',
    'Vetted Nonprofits & Requests': 'Geprüfte Organisationen & Anfragen',
    'Unified Volunteer/Organizer Account': 'Einheitliches Freiwilligen-/Organisator-Konto',
    'Printable Service Certificates': 'Druckbare Einsatzzertifikate',
    'Causes That Matter': 'Wichtige Themen',
    'Find Your Cause in Seconds': 'Finde dein Herzensprojekt in Sekunden',
    'Browse all opportunities': 'Alle Einsätze ansehen',
    'Explore': 'Entdecken',
    'How GiveBack™ Works': 'So funktioniert GiveBack™',
    'One Account to Give Help or Ask for Support': 'Ein Konto zum Helfen und Unterstützung anfragen',
    'Full guide & FAQ': 'Vollständiger Leitfaden & FAQ',
    'For Volunteers': 'Für Freiwillige',
    'Lend Your Time, Skills & Compassion': 'Schenke Zeit, Fähigkeiten und Mitgefühl',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Filtere nach Bereich, Remote- oder Vor-Ort-Einsatz oder genauer GPS-Distanz.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Sende eine schnelle 1-Klick-Bewerbung mit deiner Verfügbarkeit und Motivation.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Verfolge den Bewerbungsstatus und drucke signierte Zertifikate für Schule oder Beruf.',
    'Browse Volunteer Roles': 'Ehrenamtsrollen ansehen',
    'For Organizers & Neighbors': 'Für Organisatoren & Nachbarn',
    'Mobilize Trusted Local Helpers Fast': 'Finde schnell verlässliche Helfer vor Ort',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Offen für gemeinnützige Vereine, Schulen, Kliniken, Initiativen und Privatpersonen.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Veröffentliche Zeitplan, benötigte Plätze und Dringend-Abzeichen in unter zwei Minuten.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Prüfe Bewerbungen und nimm Freiwillige direkt im Organisator-Dashboard an oder lehne sie ab.',
    'Post a Volunteer Need': 'Bedarf veröffentlichen',
    'Immediate Support Needed': 'Sofortige Hilfe benötigt',
    'Urgent Volunteer Opportunities': 'Dringende Einsätze',
    'View all urgent': 'Alle dringenden ansehen',
    'Read all impact stories': 'Alle Erfahrungsberichte lesen',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Gegründet von Ron Osmani (14) & Anik Ademi (14)',
    'Ready to Make Your Hours Count?': 'Bereit, deine Stunden zählen zu lassen?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ beseitigt Bürokratie zwischen Mitgefühl und Tatkraft. Erstelle ein kostenloses Konto, um weltweit zu helfen oder heute lokale Unterstützung zu finden.',
    'Open My Dashboard': 'Mein Dashboard öffnen',
    'Create Free Account': 'Kostenloses Konto erstellen',
    'Read Our Story': 'Unsere Geschichte lesen',

    'Cookie & Privacy Notice': 'Cookie- & Datenschutzhinweis',
    'Cookie Preferences': 'Cookie-Einstellungen',
    'Manage your privacy and cookie settings': 'Verwalte deine Datenschutz- und Cookie-Einstellungen',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Wir verwenden notwendige Cookies für sichere Sitzungen und optionale Cookies, um Sprache und Einstellungen zu speichern.',
    'Accept all': 'Alle akzeptieren',
    'Essential only': 'Nur notwendige',
    'Preferences': 'Einstellungen',
    'Save preferences': 'Einstellungen speichern',
    'Strictly Necessary Cookies': 'Unbedingt erforderliche Cookies',
    'Always Active': 'Immer aktiv',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Erforderlich für Kernfunktionen wie Anmeldung, Sicherheit und Bewerbungsstatus.',
    'Functional & Language Preferences': 'Funktionale & Spracheinstellungen',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Speichert deine gewählte Sprache, Filter und gemerkten Einsätze.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Speichert deine gewählte Sprache, Filter und gemerkten Einsätze.',
    'Performance & Analytics': 'Leistung & Analyse',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Liefert aggregierte, anonyme Erkenntnisse zur schnelleren Reaktion auf dringende Hilfsanfragen.',
    'Cancel': 'Abbrechen',
    'Close': 'Schließen',
    'Welcome Back': 'Willkommen zurück',
    'Create Your Unified Account': 'Einheitliches Konto erstellen',
    'Reset Your Password': 'Passwort zurücksetzen',
    'Send Verification Code': 'Bestätigungscode senden',
    'Back to Sign In': 'Zurück zur Anmeldung',
    'Volunteer Application': 'Freiwilligen-Bewerbung',
    'Send Application': 'Bewerbung absenden',
    'Personal Message / Motivation Note': 'Persönliche Nachricht / Motivation',
    'Optional': 'Optional',
    'Your Contact Phone Number': 'Deine Telefonnummer',
    'When are you usually available?': 'Wann bist du normalerweise verfügbar?',
    'Application Submitted!': 'Bewerbung gesendet!',
    'Save opportunity': 'Einsatz merken',
    'Toggle Menu': 'Menü umschalten',

    'Select Charity Partner': 'Hilfspartner auswählen',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Wähle unten einen unserer geprüften internationalen Hilfspartner aus, um direkt über deren offizielles Portal zu spenden.',
    'Emergency Relief': 'Nothilfe',
    'Food Security': 'Ernährungssicherheit',
    'Children & Education': 'Kinder & Bildung',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Leistet medizinische Nothilfe, bietet Notunterkünfte und Schutz für von Krisen betroffene Familien weltweit.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Rettet überschüssige Lebensmittel und beliefert hunderte europäische Tafeln gegen Hunger.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Schützt gefährdete Kinder in Europa und darüber hinaus mit Gesundheitsversorgung, sauberem Wasser und Bildung.',
    'International Red Cross': 'Internationales Rotes Kreuz',
    'ICRC — Global Humanitarian & Emergency Relief': 'ICRC — Globale Humanitäre Hilfe & Nothilfe',
    'ICRC — Global Humanitarian Relief': 'ICRC — Globale Humanitäre Hilfe',
    'FEBA (European Food Banks Federation)': 'FEBA (Europäischer Verband der Lebensmittelbanken)',
    'Food Security & Hunger Relief Across Europe': 'Ernährungssicherheit & Hungerhilfe in Europa',
    'European Food Banks Federation': 'Europäischer Verband der Lebensmittelbanken',
    'UNICEF Europe': 'UNICEF Europa',
    'Children’s Rights, Health & Education': 'Kinderrechte, Gesundheit & Bildung',
    'Children & Education Relief': 'Kinder- & Bildungshilfe',
    'Selected': 'Ausgewählt',
    'Selected Partner': 'Ausgewählter Partner',
    'Verified Partner': 'Geprüfter Partner',
    'Official Portal': 'Offizielles Portal',
    'Donate Now': 'Jetzt spenden',
    'Redirecting to Official Partner...': 'Weiterleitung zum offiziellen Partner...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      '100 % deiner Spende gehen direkt über das offizielle verschlüsselte Spendenportal an die gewählte Organisation.',

    'Contact & Support': 'Kontakt & Support',
    'Support & Assistance': 'Support & Hilfe',
    'We’re Here to Help': 'Wir helfen dir gerne',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Fragen zur Registrierung, Verifizierung einer Organisation oder Planung einer Aktion? Schreib uns direkt unten.',
    'Your Full Name': 'Dein vollständiger Name',
    'Email Address': 'E-Mail-Adresse',
    'Topic / Subject': 'Thema / Betreff',
    'Message': 'Nachricht',
    'General Support & Account Assistance': 'Allgemeiner Support & Kontohilfe',
    '501(c)(3) Organization Verification': 'Verifizierung gemeinnütziger Organisationen',
    'Report a Safety or Conduct Concern': 'Sicherheits- oder Verhaltensproblem melden',
    'Corporate Volunteering & Partnership': 'Unternehmens-Ehrenamt & Partnerschaft',
    'Press, Media & Copyright Inquiries': 'Presse, Medien & Urheberrechtsanfragen',
    'Send Inquiry to GiveBack': 'Anfrage an GiveBack senden',
    'Sending Email...': 'E-Mail wird gesendet...',
    'Email Sent!': 'E-Mail gesendet!',
    'Send Another Message': 'Weitere Nachricht senden',

    'Platform': 'Plattform',
    'About & Legal': 'Über uns & Rechtliches',
    'Stay Connected': 'In Verbindung bleiben',
    'Browse Volunteer Work': 'Ehrenamt durchsuchen',
    'Sign Up & Register': 'Registrieren',
    'Volunteer Hours Tracker': 'Stundenzähler',
    'Donate & Support Causes': 'Spenden & Projekte fördern',
    'Our Mission & Team': 'Mission & Team',
    'Copyright & Legal Notice': 'Urheberrecht & Impressum',
    'Terms of Service': 'Nutzungsbedingungen',
    'Privacy Policy & GDPR': 'Datenschutz & DSGVO',
    'Contact & Support Center': 'Kontakt- & Support-Center',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Erhalte Benachrichtigungen über dringende Hilfsaufrufe und Neuigkeiten in deiner Region.',
    'Enter your email': 'E-Mail eingeben',
    'Subscribe': 'Abonnieren',
    'Official Humanitarian Partners': 'Offizielle Humanitäre Partner',
    'Vetted 501(c)(3) Charities': 'Geprüfte Hilfsorganisationen',
    '256-Bit SSL Protection': '256-Bit-SSL-Schutz',
    'Copyright Notice': 'Urheberrechtshinweis',
    'Terms & Conditions': 'Allgemeine Geschäftsbedingungen',
    'Privacy Policy': 'Datenschutzerklärung',
    'Security & EU Copyright': 'Sicherheit & EU-Urheberrecht',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ und das GiveBack-Logo sind geschützte Marken der GiveBack Global Foundation Inc. Alle Inhalte, Markenwerte, Softwarearchitekturen und Designs unterliegen dem internationalen Urheberrecht sowie der EU-Richtlinie (EU) 2019/790.',
    'Registered Nonprofit Platform & Trademark': 'Registrierte gemeinnützige Plattform & Marke',
    'Crafted with compassion &': 'Mit Mitgefühl entwickelt &',
    'for communities worldwide.': 'für Gemeinschaften weltweit.',

    'Find Opportunities': 'Einsätze finden',
    'Find Volunteer Opportunities': 'Ehrenamtliche Einsätze finden',
    'Filters': 'Filter',
    'Clear All': 'Alle löschen',
    'Reset Filters': 'Filter zurücksetzen',
    'All': 'Alle',
    'In-Person': 'Vor Ort',
    'Remote': 'Remote',
    'Hybrid': 'Hybrid',
    'Urgent': 'Dringend',
    'Urgent Only': 'Nur dringende',
    'Sort by: Newest': 'Sortieren: Neueste',
    'Sort by: Urgent': 'Sortieren: Dringend',
    'Sort by: Spots Open': 'Sortieren: Freie Plätze',
    'Grid View': 'Kachelansicht',
    'Map View': 'Kartenansicht',
    'View Details': 'Details ansehen',
    'Apply Now': 'Jetzt bewerben',
    'Remove Post': 'Beitrag entfernen',
    'Back to Opportunities': 'Zurück zu den Einsätzen',
    'About This Opportunity': 'Über diesen Einsatz',
    'Responsibilities': 'Aufgaben',
    'Requirements': 'Voraussetzungen',
    'Volunteer Perks & Verification': 'Vorteile & Nachweis',
    'Organization Details': 'Organisationsdetails',
    'Redeem Gift Cards with Your Hours': 'Stunden gegen Gutscheine einlösen',
    'Redeem Reward': 'Prämie einlösen',
    'Redeem': 'Einlösen',
    'Available Credits': 'Verfügbare Punkte',
    'Total Hours': 'Gesamtstunden',
    'Full Name': 'Vollständiger Name',
    'Password': 'Passwort',
    'Organization Name (Optional)': 'Organisationsname (Optional)',
    'City / Location': 'Stadt / Ort',
    'Volunteer Skills & Interests': 'Fähigkeiten & Interessen',
    'Create Account': 'Konto erstellen',
    'Already have an account?': 'Schon ein Konto?',
    'Don’t have an account?': 'Noch kein Konto?',

    'volunteering': 'ehrenamt',
    '100% Free Mutual Aid & Community Impact Network': '100% Kostenloses Netzwerk für Nachbarschaftshilfe',
    'Make a Difference,': 'Etwas bewegen,',
    'Together in Real Time': 'Gemeinsam in Echtzeit',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Entdecke geprüfte Hilfsgesuche in deiner Nähe oder weltweit, koordiniere Nachbarschaftshilfe in Sekunden und sammle Gutscheinguthaben für jede geleistete Stunde.',
    'Volunteer Now': 'Jetzt mithelfen',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Fähigkeit, Bereich oder Stadt suchen (z. B. Skopje, Tirana, Remote)...',
    'Find Roles': 'Rollen finden',
    'Verified Local Projects': 'Geprüfte lokale Projekte',
    '1-Minute Sign Up': 'Anmeldung in 1 Minute',
    'Earn Gift Card Credits': 'Gutscheinguthaben sammeln',
    'Browse by Mission': 'Nach Mission stöbern',
    '10 Community Cause Categories': '10 Kategorien für Engagement',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Wähle ein Anliegen, das dir wichtig ist, und entdecke aktuelle Einsätze vor Ort oder remote.',
    'View All Causes': 'Alle Bereiche ansehen',
    'Want to Give Your Time?': 'Du möchtest Zeit schenken?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Filtere nach Stadtteil, Remote-Optionen oder Dringlichkeit. Bewirb dich mit einem Klick, erfasse Stunden und schalte europäische Gutscheine frei (1 Std. = 10 Pkt.).',
    'Need Helping Hands?': 'Brauchst du helfende Hände?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'Vereine, Schulen, Initiativen und Familien können kostenlos Hilfegesuche posten, Freiwillige annehmen und Stunden zentral bestätigen.',
    'Post a Volunteer Request': 'Hilfegesuch veröffentlichen',
    'Donate to Partners': 'An Partner spenden',
    'Immediate Action Needed': 'Sofortiges Handeln erforderlich',
    'Urgent Volunteer Needs': 'Dringende Hilfegesuche',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Diese aktiven Gesuche brauchen sofort Unterstützung. Klicke auf Jetzt bewerben oder Details ansehen.',
    'See All Urgent Needs': 'Alle dringenden Gesuche',
    'Community Impact Spotlight': 'Geschichten aus der Gemeinschaft',
    'Volunteers': 'Freiwillige',
    'Service Hours': 'Einsatzstunden',
    'Read Community Stories': 'Geschichten lesen',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack beseitigt Hürden zwischen Hilfsbereitschaft und Handeln. Erstelle ein kostenloses Konto und engagiere dich weltweit oder direkt vor Ort.',

    'Interactive Global Volunteer Explorer': 'Interaktiver Globaler Einsatz-Explorer',
    'Discover Opportunities Near You or Worldwide': 'Entdecke Einsätze in deiner Nähe oder weltweit',
    'Use My GPS': 'Mein GPS nutzen',
    'Show All Worldwide': 'Alle weltweit zeigen',
    'Search city, country, or cause...': 'Stadt, Land oder Bereich suchen...',
    'Search city, country, cause, or initiative...': 'Stadt, Land, Bereich oder Projekt suchen...',
    'All Distances': 'Alle Entfernungen',
    'Focus Pin': 'Auf Karte zeigen',
    'Details': 'Details',

    'Explore Volunteer Opportunities': 'Freiwillige Einsätze entdecken',
    'Filter Listings': 'Einträge filtern',
    'Reset all': 'Alle zurücksetzen',
    'Urgent Needs Only': 'Nur dringende Gesuche',
    'Location Type': 'Einsatzort',
    'All Locations': 'Alle Orte',
    'In-Person Only': 'Nur vor Ort',
    '100% Remote': '100% Remote',
    'Cause & Category': 'Bereich & Kategorie',
    'Cause & Category *': 'Bereich & Kategorie *',
    'Browse Causes & Live Map': 'Bereiche & Live-Karte',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Filtere über 50 globale Einsätze nach Stadt, Remote-Option, Kategorie oder Dringlichkeit.',
    'Share why you would like to support this cause...':
      'Erkläre kurz, warum du dieses Projekt unterstützen möchtest...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Tritt unserem Netzwerk in Sekunden bei. Hilf bei dringenden Projekten oder bitte selbst um Unterstützung.',
    'Grid': 'Kacheln',
    'Map & Closest': 'Karte & Nächste',
    'Sort by:': 'Sortieren:',
    'Recently Added': 'Kürzlich hinzugefügt',
    'Urgent Priority': 'Dringlichkeitsstufe',
    'Most Spots Remaining': 'Meiste freie Plätze',
    'No matching opportunities found': 'Keine passenden Einsätze gefunden',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Erweitere die Suchbegriffe, ändere die Kategorie oder deaktiviere den Dringend-Filter.',
    'Clear All Filters': 'Alle Filter löschen',
    'Search roles, causes, cities (e.g. Skopje)...': 'Rollen, Bereiche, Städte suchen (z. B. Skopje)...',
    'Urgent Need': 'Dringender Bedarf',
    'Citizen Request': 'Bürgeranfrage',

    'Confirm Remove': 'Löschen bestätigen',
    'Share': 'Teilen',
    'Copied Link': 'Link kopiert',
    'Save': 'Merken',
    'Saved': 'Gemerkt',
    'Location': 'Standort',
    'Start Date': 'Startdatum',
    'Commitment': 'Zeitaufwand',
    'Availability': 'Verfügbarkeit',
    'About this Volunteer Initiative': 'Über diese Initiative',
    'Key Volunteer Responsibilities': 'Wichtige Aufgaben',
    'Requirements & Qualifications': 'Anforderungen & Qualifikationen',
    'Volunteer Perks & Amenities': 'Vorteile für Freiwillige',
    'Desired Skills & Experience': 'Gewünschte Fähigkeiten & Erfahrung',
    'Roster Capacity': 'Team-Kapazität',
    'Apply for this Opportunity': 'Für diesen Einsatz bewerben',
    'Verified Registered Initiator': 'Verifizierter Initiator',
    'Service hour certificate granted upon completion': 'Einsatzzertifikat nach Abschluss ausgestellt',
    'Hosted by': 'Organisiert von',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Wähle einen unserer offiziellen humanitären Partner aus und gelange direkt zur sicheren externen Spendenseite.',
    'Continue to Official Donation Page': 'Zur offiziellen Spendenseite',
    'External Official Site': 'Offizielle externe Seite',
    'ICRC Global Humanitarian Relief': 'ICRC Globale Humanitäre Hilfe',
    'Emergency & Conflict Aid': 'Not- & Konflikthilfe',
    'Food Security Across Europe': 'Ernährungssicherheit in Europa',
    'Children Relief & Education Programs': 'Kinderhilfe & Bildungsprogramme',
    'Child Protection & Relief': 'Kinderschutz & Hilfe',

    'Store Is Closed': 'Shop geschlossen',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Melde dich bei GiveBack an, um auf den Europäischen Gutschein-Shop zuzugreifen und Punkte einzulösen.',
    'Sign In to Open Store': 'Anmelden & Shop öffnen',
    'GiveBack European Rewards Store': 'GiveBack Europäischer Prämienshop',
    'Redeem Credits for European Gift Cards': 'Punkte gegen europäische Gutscheine einlösen',
    'Your Credit Balance': 'Dein Punktestand',
    'My Hours': 'Meine Stunden',
    'Earn More': 'Mehr sammeln',
    'Shopping': 'Shopping',
    'Food & Groceries': 'Essen & Lebensmittel',
    'Sports & Leisure': 'Sport & Freizeit',
    'Gaming & Tech': 'Gaming & Technik',
    'Search brands...': 'Marken suchen...',
    'Affordable Only': 'Nur einlösbare',
    'Select Amount': 'Betrag wählen',
    'Copy Code': 'Code kopieren',
    'Copied!': 'Kopiert!',
    'Confirm Gift Card Redemption': 'Gutschein-Einlösung bestätigen',
    'Current Balance': 'Aktueller Stand',
    'Redemption Cost': 'Einlösekosten',
    'Remaining Balance': 'Restguthaben',
    'Confirm & Get Code': 'Bestätigen & Code erhalten',

    'Sign In to Access Dashboard': 'Für Dashboard anmelden',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Bewerbungen verfolgen, Stunden bestätigen, eigene Anfragen verwalten und Zertifikate herunterladen.',
    'Unified Account': 'Einheitliches Konto',
    'Post a Need': 'Bedarf melden',
    'Browse Needs': 'Gesuche ansehen',
    'Badges & Hours': 'Abzeichen & Stunden',
    'Total Hours Logged': 'Gesamte erfasste Stunden',
    'Your Applications': 'Deine Bewerbungen',
    'Your Posted Requests': 'Deine veröffentlichten Gesuche',
    'Incoming Volunteer Applicants': 'Eingegangene Bewerbungen',
    'Accept': 'Annehmen',
    'Decline': 'Ablehnen',
    'Award Verified Hours:': 'Bestätigte Stunden vergeben:',
    'Update Hours & Credits': 'Stunden & Punkte aktualisieren',
    'Target Hours Goal:': 'Stundenziel:',
    'Save Target': 'Ziel speichern',
    'Official GiveBack Volunteer Certificate': 'Offizielles GiveBack-Einsatzzertifikat',
    'Print Service Certificate': 'Zertifikat drucken',
    'Create Your Free Account': 'Kostenloses Konto erstellen',
    'Welcome Back to GiveBack': 'Willkommen zurück bei GiveBack',
    'One Account for Giving & Receiving Aid': 'Ein Konto für Hilfe geben & erhalten',
    'Sign Up (New Member)': 'Registrieren (Neues Mitglied)',
    'Forgot password?': 'Passwort vergessen?',
    'Contact GiveBack': 'GiveBack kontaktieren',
    'Send Message': 'Nachricht senden',
    'Community Impact Stories': 'Erfolgsgeschichten aus der Gemeinschaft',
    'Legal, Terms & Privacy': 'Rechtliches, AGB & Datenschutz'
  };

  var FR_TRANSLATIONS = {
    'Home': 'Accueil',
    'About Us': 'À propos',
    'Opportunities': 'Missions',
    'Store': 'Boutique',
    'Donate': 'Faire un don',
    'Contact': 'Contact',
    'Sign Up': 'S’inscrire',
    'Sign In': 'Se connecter',
    'Sign Out': 'Se déconnecter',
    'Request Help': 'Demander de l’aide',
    'Request Volunteers': 'Recruter des bénévoles',
    'Connecting Goodwill & Community Need': 'Relier la générosité aux besoins locaux',
    'Signed in as': 'Connecté en tant que',
    'Verified Member': 'Membre vérifié',
    'Sign Up / Switch Account': 'S’inscrire / Changer de compte',
    'My Dashboard & Hours': 'Mon tableau de bord & heures',
    'My Applications': 'Mes candidatures',
    'Manage Posted Requests': 'Gérer les annonces publiées',
    'Gift Card Store': 'Boutique cartes cadeaux',
    'Gift Card Rewards Store': 'Boutique de récompenses',
    'Copyright & Legal Policy': 'Droits d’auteur & mentions légales',
    'Request Volunteers (Post Need)': 'Recruter des bénévoles (Publier)',
    'Language': 'Langue',
    'Select Language': 'Choisir la langue',
    'cr': 'cr',

    'Food': 'Alimentation',
    'Nature': 'Nature',
    'Learning': 'Éducation',
    'Care': 'Solidarité',
    'FIND OPPORTUNITIES': 'VOIR LES MISSIONS',

    'Cause': 'Cause',
    'Causes': 'Causes',
    'All Causes': 'Toutes les causes',
    'Community Causes': 'Causes solidaires',
    'Volunteer cause categories': 'Catégories de bénévolat',
    'Previous cause': 'Cause précédente',
    'Next cause': 'Cause suivante',
    'Hunger & Food Relief': 'Aide alimentaire',
    'Animals & Wildlife': 'Animaux & faune',
    'Animal Welfare': 'Protection animale',
    'Education & Tutoring': 'Éducation & tutorat',
    'Youth & Education': 'Jeunesse & éducation',
    'Environment & Nature': 'Environnement & nature',
    'Elderly & Senior Care': 'Accompagnement des aînés',
    'Senior & Disability Care': 'Aide aux seniors & handicap',
    'Community & Social': 'Vie locale & lien social',
    'Community & Neighbors': 'Entraide de quartier',
    'Health & Wellness': 'Santé & bien-être',
    'Disaster & Crisis Aid': 'Aide d’urgence & crises',
    'Crisis & Disaster Relief': 'Secours en cas de crise',
    'Technology & Digital Aid': 'Aide numérique & tech',
    'Tech & Digital Literacy': 'Inclusion numérique',
    'Arts & Culture': 'Arts & culture',

    'Global Mutual Aid & Volunteer Exchange': 'Entraide mondiale & échange de bénévolat',
    '100% Free': '100% Gratuit',
    'Connect goodwill with urgent community need.': 'Reliez la bonne volonté aux besoins urgents.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ réunit bénévoles engagés, associations vérifiées, initiatives locales et voisins ayant besoin d’un coup de main—avec carte GPS en direct et certificats vérifiés.',
    'Explore Opportunities': 'Explorer les missions',
    'How It Works': 'Comment ça marche',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Rechercher un rôle, compétence ou ville (ex. Skopje, Tirana, Paris)...',
    'Search': 'Rechercher',
    'Vetted Nonprofits & Requests': 'Associations & demandes vérifiées',
    'Unified Volunteer/Organizer Account': 'Compte unifié bénévole / organisateur',
    'Printable Service Certificates': 'Certificats imprimables',
    'Causes That Matter': 'Des causes essentielles',
    'Find Your Cause in Seconds': 'Trouvez votre cause en quelques secondes',
    'Browse all opportunities': 'Voir toutes les missions',
    'Explore': 'Explorer',
    'How GiveBack™ Works': 'Comment fonctionne GiveBack™',
    'One Account to Give Help or Ask for Support': 'Un seul compte pour aider ou demander du soutien',
    'Full guide & FAQ': 'Guide complet & FAQ',
    'For Volunteers': 'Pour les bénévoles',
    'Lend Your Time, Skills & Compassion': 'Offrez votre temps, vos compétences et votre soutien',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Filtrez par cause, disponibilité à distance ou sur place, ou distance GPS exacte.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Postulez en 1 clic avec vos disponibilités et un court message.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Suivez votre validation et imprimez vos certificats signés pour l’école ou le travail.',
    'Browse Volunteer Roles': 'Parcourir les missions',
    'For Organizers & Neighbors': 'Pour les organisateurs & voisins',
    'Mobilize Trusted Local Helpers Fast': 'Mobilisez rapidement des bénévoles fiables',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Ouvert aux associations, écoles, cliniques, collectifs locaux et particuliers.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Publiez horaires, places nécessaires et badge Urgent en moins de deux minutes.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Consultez les candidatures et acceptez ou refusez depuis votre tableau de bord.',
    'Post a Volunteer Need': 'Publier un besoin',
    'Immediate Support Needed': 'Soutien immédiat requis',
    'Urgent Volunteer Opportunities': 'Missions urgentes',
    'View all urgent': 'Voir toutes les urgences',
    'Read all impact stories': 'Lire tous les récits',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Fondé par Ron Osmani (14 ans) & Anik Ademi (14 ans)',
    'Ready to Make Your Hours Count?': 'Prêt à valoriser vos heures ?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ supprime les barrières entre solidarité et action. Créez gratuitement un compte unique pour agir partout dans le monde ou mobiliser localement.',
    'Open My Dashboard': 'Ouvrir mon tableau de bord',
    'Create Free Account': 'Créer un compte gratuit',
    'Read Our Story': 'Lire notre histoire',

    'Cookie & Privacy Notice': 'Cookies & confidentialité',
    'Cookie Preferences': 'Préférences des cookies',
    'Manage your privacy and cookie settings': 'Gérez vos paramètres de confidentialité et de cookies',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Nous utilisons des cookies essentiels pour sécuriser la session et des cookies optionnels pour mémoriser votre langue et vos préférences.',
    'Accept all': 'Tout accepter',
    'Essential only': 'Essentiels uniquement',
    'Preferences': 'Préférences',
    'Save preferences': 'Enregistrer',
    'Strictly Necessary Cookies': 'Cookies strictement nécessaires',
    'Always Active': 'Toujours actif',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Indispensables aux fonctions clés : connexion, sécurité et suivi des candidatures.',
    'Functional & Language Preferences': 'Préférences fonctionnelles & langue',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Mémorise la langue choisie, vos filtres et vos missions enregistrées.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Mémorise la langue choisie, vos filtres et vos missions enregistrées.',
    'Performance & Analytics': 'Performance & analytique',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Fournit des statistiques anonymes afin d’améliorer la réactivité face aux urgences.',
    'Cancel': 'Annuler',
    'Close': 'Fermer',
    'Welcome Back': 'Bon retour',
    'Create Your Unified Account': 'Créer votre compte unifié',
    'Reset Your Password': 'Réinitialiser le mot de passe',
    'Send Verification Code': 'Envoyer le code',
    'Back to Sign In': 'Retour à la connexion',
    'Volunteer Application': 'Candidature bénévole',
    'Send Application': 'Envoyer la candidature',
    'Personal Message / Motivation Note': 'Message personnel / motivation',
    'Optional': 'Optionnel',
    'Your Contact Phone Number': 'Votre numéro de téléphone',
    'When are you usually available?': 'Quand êtes-vous généralement disponible ?',
    'Application Submitted!': 'Candidature envoyée !',
    'Save opportunity': 'Enregistrer la mission',
    'Toggle Menu': 'Ouvrir/Fermer le menu',

    'Select Charity Partner': 'Choisir un partenaire humanitaire',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Sélectionnez ci-dessous l’un de nos partenaires humanitaires vérifiés pour faire un don directement sur leur portail officiel.',
    'Emergency Relief': 'Secours d’urgence',
    'Food Security': 'Sécurité alimentaire',
    'Children & Education': 'Enfance & éducation',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Fournit une aide médicale d’urgence, des abris et une protection aux familles touchées par les crises.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Sauve les surplus alimentaires et approvisionne des centaines de banques alimentaires européennes.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Protège les enfants vulnérables en Europe et ailleurs grâce aux soins, à l’eau potable et à l’éducation.',
    'International Red Cross': 'Croix-Rouge internationale',
    'ICRC — Global Humanitarian & Emergency Relief': 'CICR — Aide humanitaire & secours d’urgence',
    'ICRC — Global Humanitarian Relief': 'CICR — Aide humanitaire mondiale',
    'FEBA (European Food Banks Federation)': 'FEBA (Fédération européenne des banques alimentaires)',
    'Food Security & Hunger Relief Across Europe': 'Sécurité alimentaire en Europe',
    'European Food Banks Federation': 'Fédération européenne des banques alimentaires',
    'UNICEF Europe': 'UNICEF Europe',
    'Children’s Rights, Health & Education': 'Droits des enfants, santé & éducation',
    'Children & Education Relief': 'Aide à l’enfance & éducation',
    'Selected': 'Sélectionné',
    'Selected Partner': 'Partenaire sélectionné',
    'Verified Partner': 'Partenaire vérifié',
    'Official Portal': 'Portail officiel',
    'Donate Now': 'Faire un don',
    'Redirecting to Official Partner...': 'Redirection vers le site officiel...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      '100 % de votre don est versé directement à l’organisation choisie via son portail officiel sécurisé.',

    'Contact & Support': 'Contact & assistance',
    'Support & Assistance': 'Aide & support',
    'We’re Here to Help': 'Nous sommes là pour vous aider',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      'Une question sur l’inscription, la vérification d’une association ou une grande collecte ? Écrivez-nous ci-dessous.',
    'Your Full Name': 'Votre nom complet',
    'Email Address': 'Adresse e-mail',
    'Topic / Subject': 'Sujet / objet',
    'Message': 'Message',
    'General Support & Account Assistance': 'Support général & aide au compte',
    '501(c)(3) Organization Verification': 'Vérification d’organisation à but non lucratif',
    'Report a Safety or Conduct Concern': 'Signaler un problème de sécurité ou de conduite',
    'Corporate Volunteering & Partnership': 'Mécénat de compétences & partenariat',
    'Press, Media & Copyright Inquiries': 'Presse, médias & droits d’auteur',
    'Send Inquiry to GiveBack': 'Envoyer le message à GiveBack',
    'Sending Email...': 'Envoi en cours...',
    'Email Sent!': 'E-mail envoyé !',
    'Send Another Message': 'Envoyer un autre message',

    'Platform': 'Plateforme',
    'About & Legal': 'À propos & légal',
    'Stay Connected': 'Restez informé',
    'Browse Volunteer Work': 'Parcourir les missions',
    'Sign Up & Register': 'S’inscrire',
    'Volunteer Hours Tracker': 'Suivi des heures bénévoles',
    'Donate & Support Causes': 'Donner & soutenir',
    'Our Mission & Team': 'Notre mission & équipe',
    'Copyright & Legal Notice': 'Mentions légales & copyright',
    'Terms of Service': 'Conditions d’utilisation',
    'Privacy Policy & GDPR': 'Confidentialité & RGPD',
    'Contact & Support Center': 'Centre d’aide & contact',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Recevez les appels urgents aux bénévoles et les actualités de votre région.',
    'Enter your email': 'Entrez votre e-mail',
    'Subscribe': 'S’abonner',
    'Official Humanitarian Partners': 'Partenaires humanitaires officiels',
    'Vetted 501(c)(3) Charities': 'Organisations vérifiées',
    '256-Bit SSL Protection': 'Protection SSL 256 bits',
    'Copyright Notice': 'Droits d’auteur',
    'Terms & Conditions': 'Conditions générales',
    'Privacy Policy': 'Politique de confidentialité',
    'Security & EU Copyright': 'Sécurité & droit d’auteur UE',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ et le logo GiveBack sont des marques protégées de GiveBack Global Foundation Inc. Tous les contenus, éléments de marque, architectures logicielles et interfaces sont protégés par le droit d’auteur international et la directive européenne (UE) 2019/790.',
    'Registered Nonprofit Platform & Trademark': 'Plateforme à but non lucratif & marque déposée',
    'Crafted with compassion &': 'Conçu avec solidarité et',
    'for communities worldwide.': 'pour les communautés du monde entier.',

    'Find Opportunities': 'Trouver des missions',
    'Find Volunteer Opportunities': 'Trouver des missions bénévoles',
    'Filters': 'Filtres',
    'Clear All': 'Tout effacer',
    'Reset Filters': 'Réinitialiser',
    'All': 'Toutes',
    'In-Person': 'Sur place',
    'Remote': 'À distance',
    'Hybrid': 'Hybride',
    'Urgent': 'Urgent',
    'Urgent Only': 'Urgences uniquement',
    'Sort by: Newest': 'Trier : Plus récentes',
    'Sort by: Urgent': 'Trier : Urgentes',
    'Sort by: Spots Open': 'Trier : Places libres',
    'Grid View': 'Vue grille',
    'Map View': 'Vue carte',
    'View Details': 'Voir les détails',
    'Apply Now': 'Postuler',
    'Remove Post': 'Supprimer l’annonce',
    'Back to Opportunities': 'Retour aux missions',
    'About This Opportunity': 'À propos de cette mission',
    'Responsibilities': 'Responsabilités',
    'Requirements': 'Prérequis',
    'Volunteer Perks & Verification': 'Avantages & vérification',
    'Organization Details': 'Détails de l’organisation',
    'Redeem Gift Cards with Your Hours': 'Échangez vos heures contre des cartes cadeaux',
    'Redeem Reward': 'Échanger la récompense',
    'Redeem': 'Échanger',
    'Available Credits': 'Crédits disponibles',
    'Total Hours': 'Heures totales',
    'Full Name': 'Nom complet',
    'Password': 'Mot de passe',
    'Organization Name (Optional)': 'Nom de l’organisation (Optionnel)',
    'City / Location': 'Ville / Lieu',
    'Volunteer Skills & Interests': 'Compétences & centres d’intérêt',
    'Create Account': 'Créer un compte',
    'Already have an account?': 'Vous avez déjà un compte ?',
    'Don’t have an account?': 'Pas encore de compte ?',

    'volunteering': 'bénévolat',
    '100% Free Mutual Aid & Community Impact Network': 'Réseau d’entraide 100% gratuit et solidaire',
    'Make a Difference,': 'Faites la différence,',
    'Together in Real Time': 'Ensemble en temps réel',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Découvrez des besoins vérifiés près de chez vous ou dans le monde, organisez l’entraide locale en quelques secondes et cumulez des crédits cartes cadeaux à chaque heure validée.',
    'Volunteer Now': 'Devenir bénévole',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Rechercher compétence, cause ou ville (ex. Skopje, Paris, À distance)...',
    'Find Roles': 'Trouver un rôle',
    'Verified Local Projects': 'Projets locaux vérifiés',
    '1-Minute Sign Up': 'Inscription en 1 minute',
    'Earn Gift Card Credits': 'Gagnez des crédits cadeaux',
    'Browse by Mission': 'Explorer par mission',
    '10 Community Cause Categories': '10 catégories de causes locales',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Choisissez une cause qui vous tient à cœur et découvrez les missions sur place ou à distance.',
    'View All Causes': 'Voir toutes les causes',
    'Want to Give Your Time?': 'Envie de donner de votre temps ?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Filtrez par quartier, télétravail ou urgence. Postulez en un clic, validez vos heures et débloquez des cartes cadeaux européennes (1 h = 10 crédits).',
    'Need Helping Hands?': 'Besoin d’un coup de main ?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'Associations, écoles, collectifs et familles peuvent publier gratuitement leurs besoins, accepter des bénévoles et attribuer des heures depuis un seul espace.',
    'Post a Volunteer Request': 'Publier une demande',
    'Donate to Partners': 'Donner aux partenaires',
    'Immediate Action Needed': 'Action immédiate requise',
    'Urgent Volunteer Needs': 'Besoins urgents de bénévoles',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Ces demandes actives ont besoin de renfort immédiatement. Cliquez sur Postuler ou Voir les détails.',
    'See All Urgent Needs': 'Voir tous les besoins urgents',
    'Community Impact Spotlight': 'Histoires d’impact solidaire',
    'Volunteers': 'Bénévoles',
    'Service Hours': 'Heures de service',
    'Read Community Stories': 'Lire les récits',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack lève les obstacles entre solidarité et action. Créez gratuitement un compte unique pour agir dans le monde ou mobiliser localement.',

    'Interactive Global Volunteer Explorer': 'Explorateur mondial interactif des bénévoles',
    'Discover Opportunities Near You or Worldwide': 'Découvrez les missions près de chez vous ou dans le monde',
    'Use My GPS': 'Utiliser mon GPS',
    'Show All Worldwide': 'Tout afficher dans le monde',
    'Search city, country, or cause...': 'Rechercher ville, pays ou cause...',
    'Search city, country, cause, or initiative...': 'Rechercher ville, pays, cause ou projet...',
    'All Distances': 'Toutes les distances',
    'Focus Pin': 'Centrer sur la carte',
    'Details': 'Détails',

    'Explore Volunteer Opportunities': 'Explorer les missions bénévoles',
    'Filter Listings': 'Filtrer les annonces',
    'Reset all': 'Tout réinitialiser',
    'Urgent Needs Only': 'Urgences uniquement',
    'Location Type': 'Type de lieu',
    'All Locations': 'Tous les lieux',
    'In-Person Only': 'Sur place uniquement',
    '100% Remote': '100% à distance',
    'Cause & Category': 'Cause & catégorie',
    'Cause & Category *': 'Cause & catégorie *',
    'Browse Causes & Live Map': 'Causes & carte en direct',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Filtrez plus de 50 annonces mondiales par ville, distance, catégorie ou urgence.',
    'Share why you would like to support this cause...':
      'Expliquez pourquoi vous souhaitez soutenir cette cause...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Rejoignez notre réseau en quelques secondes. Aidez sur des causes urgentes ou demandez un coup de main.',
    'Grid': 'Grille',
    'Map & Closest': 'Carte & à proximité',
    'Sort by:': 'Trier par :',
    'Recently Added': 'Ajoutées récemment',
    'Urgent Priority': 'Priorité urgente',
    'Most Spots Remaining': 'Plus de places libres',
    'No matching opportunities found': 'Aucune mission correspondante',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Essayez d’élargir votre recherche, de changer de catégorie ou de désactiver le filtre urgent.',
    'Clear All Filters': 'Effacer tous les filtres',
    'Search roles, causes, cities (e.g. Skopje)...': 'Rechercher rôles, causes, villes (ex. Skopje)...',
    'Urgent Need': 'Besoin urgent',
    'Citizen Request': 'Demande citoyenne',

    'Confirm Remove': 'Confirmer la suppression',
    'Share': 'Partager',
    'Copied Link': 'Lien copié',
    'Save': 'Enregistrer',
    'Saved': 'Enregistré',
    'Location': 'Lieu',
    'Start Date': 'Date de début',
    'Commitment': 'Engagement',
    'Availability': 'Disponibilité',
    'About this Volunteer Initiative': 'À propos de cette initiative',
    'Key Volunteer Responsibilities': 'Missions principales',
    'Requirements & Qualifications': 'Exigences & qualifications',
    'Volunteer Perks & Amenities': 'Avantages bénévoles',
    'Desired Skills & Experience': 'Compétences & expérience souhaitées',
    'Roster Capacity': 'Capacité de l’équipe',
    'Apply for this Opportunity': 'Postuler à cette mission',
    'Verified Registered Initiator': 'Organisateur vérifié et inscrit',
    'Service hour certificate granted upon completion': 'Attestation d’heures délivrée après la mission',
    'Hosted by': 'Organisé par',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Choisissez l’un de nos partenaires humanitaires officiels ci-dessous pour accéder à leur page de don sécurisée.',
    'Continue to Official Donation Page': 'Accéder à la page officielle de don',
    'External Official Site': 'Site officiel externe',
    'ICRC Global Humanitarian Relief': 'CICR Aide humanitaire mondiale',
    'Emergency & Conflict Aid': 'Aide d’urgence & conflits',
    'Food Security Across Europe': 'Sécurité alimentaire en Europe',
    'Children Relief & Education Programs': 'Aide à l’enfance & éducation',
    'Child Protection & Relief': 'Protection & aide à l’enfance',

    'Store Is Closed': 'Boutique fermée',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Connectez-vous à votre compte GiveBack pour accéder à la boutique européenne et échanger vos crédits.',
    'Sign In to Open Store': 'Se connecter pour ouvrir',
    'GiveBack European Rewards Store': 'Boutique européenne de récompenses GiveBack',
    'Redeem Credits for European Gift Cards': 'Échangez vos crédits contre des cartes cadeaux',
    'Your Credit Balance': 'Votre solde de crédits',
    'My Hours': 'Mes heures',
    'Earn More': 'Gagner plus',
    'Shopping': 'Shopping',
    'Food & Groceries': 'Alimentation & courses',
    'Sports & Leisure': 'Sport & loisirs',
    'Gaming & Tech': 'Jeux & tech',
    'Search brands...': 'Rechercher une marque...',
    'Affordable Only': 'Abordables uniquement',
    'Select Amount': 'Choisir le montant',
    'Copy Code': 'Copier le code',
    'Copied!': 'Copié !',
    'Confirm Gift Card Redemption': 'Confirmer l’échange',
    'Current Balance': 'Solde actuel',
    'Redemption Cost': 'Coût de l’échange',
    'Remaining Balance': 'Solde restant',
    'Confirm & Get Code': 'Confirmer & obtenir le code',

    'Sign In to Access Dashboard': 'Connectez-vous pour accéder au tableau',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Suivez vos candidatures, validez vos heures, gérez vos annonces et téléchargez vos certificats.',
    'Unified Account': 'Compte unifié',
    'Post a Need': 'Publier un besoin',
    'Browse Needs': 'Voir les besoins',
    'Badges & Hours': 'Badges & heures',
    'Total Hours Logged': 'Total des heures validées',
    'Your Applications': 'Vos candidatures',
    'Your Posted Requests': 'Vos annonces publiées',
    'Incoming Volunteer Applicants': 'Candidatures reçues',
    'Accept': 'Accepter',
    'Decline': 'Refuser',
    'Award Verified Hours:': 'Attribuer des heures vérifiées :',
    'Update Hours & Credits': 'Mettre à jour heures & crédits',
    'Target Hours Goal:': 'Objectif d’heures :',
    'Save Target': 'Enregistrer l’objectif',
    'Official GiveBack Volunteer Certificate': 'Certificat officiel de bénévolat GiveBack',
    'Print Service Certificate': 'Imprimer le certificat',
    'Create Your Free Account': 'Créer votre compte gratuit',
    'Welcome Back to GiveBack': 'Bon retour sur GiveBack',
    'One Account for Giving & Receiving Aid': 'Un compte pour aider et recevoir de l’aide',
    'Sign Up (New Member)': 'S’inscrire (Nouveau membre)',
    'Forgot password?': 'Mot de passe oublié ?',
    'Contact GiveBack': 'Contacter GiveBack',
    'Send Message': 'Envoyer le message',
    'Community Impact Stories': 'Récits d’impact communautaire',
    'Legal, Terms & Privacy': 'Mentions légales, CGU & confidentialité'
  };

  var ES_TRANSLATIONS = {
    'Home': 'Inicio',
    'About Us': 'Sobre nosotros',
    'Opportunities': 'Oportunidades',
    'Store': 'Tienda',
    'Donate': 'Donar',
    'Contact': 'Contacto',
    'Sign Up': 'Registrarse',
    'Sign In': 'Iniciar sesión',
    'Sign Out': 'Cerrar sesión',
    'Request Help': 'Solicitar ayuda',
    'Request Volunteers': 'Solicitar voluntarios',
    'Connecting Goodwill & Community Need': 'Conectando la buena voluntad con las necesidades locales',
    'Signed in as': 'Sesión iniciada como',
    'Verified Member': 'Miembro verificado',
    'Sign Up / Switch Account': 'Registrarse / Cambiar cuenta',
    'My Dashboard & Hours': 'Mi panel y horas',
    'My Applications': 'Mis solicitudes',
    'Manage Posted Requests': 'Gestionar solicitudes publicadas',
    'Gift Card Store': 'Tienda de tarjetas regalo',
    'Gift Card Rewards Store': 'Tienda de recompensas',
    'Copyright & Legal Policy': 'Derechos de autor y política legal',
    'Request Volunteers (Post Need)': 'Solicitar voluntarios (Publicar)',
    'Language': 'Idioma',
    'Select Language': 'Seleccionar idioma',
    'cr': 'cr',

    'Food': 'Alimentos',
    'Nature': 'Naturaleza',
    'Learning': 'Educación',
    'Care': 'Cuidado',
    'FIND OPPORTUNITIES': 'VER OPORTUNIDADES',

    'Cause': 'Causa',
    'Causes': 'Causas',
    'All Causes': 'Todas las causas',
    'Community Causes': 'Causas comunitarias',
    'Volunteer cause categories': 'Categorías de voluntariado',
    'Previous cause': 'Causa anterior',
    'Next cause': 'Causa siguiente',
    'Hunger & Food Relief': 'Hambre y ayuda alimentaria',
    'Animals & Wildlife': 'Animales y vida silvestre',
    'Animal Welfare': 'Bienestar animal',
    'Education & Tutoring': 'Educación y tutoría',
    'Youth & Education': 'Juventud y educación',
    'Environment & Nature': 'Medio ambiente y naturaleza',
    'Elderly & Senior Care': 'Cuidado de personas mayores',
    'Senior & Disability Care': 'Cuidado de mayores y discapacidad',
    'Community & Social': 'Comunidad y acción social',
    'Community & Neighbors': 'Comunidad y vecinos',
    'Health & Wellness': 'Salud y bienestar',
    'Disaster & Crisis Aid': 'Ayuda en crisis y desastres',
    'Crisis & Disaster Relief': 'Socorro ante crisis y desastres',
    'Technology & Digital Aid': 'Tecnología y ayuda digital',
    'Tech & Digital Literacy': 'Tecnología y alfabetización digital',
    'Arts & Culture': 'Arte y cultura',

    'Global Mutual Aid & Volunteer Exchange': 'Ayuda mutua global e intercambio de voluntariado',
    '100% Free': '100% Gratis',
    'Connect goodwill with urgent community need.': 'Conecta la solidaridad con necesidades urgentes.',
    'GiveBack™ unites passionate volunteers with vetted nonprofits, local initiatives, and neighbors needing a helping hand—complete with live GPS mapping and verified service certificates.':
      'GiveBack™ une a voluntarios comprometidos con ONG verificadas, iniciativas locales y vecinos que necesitan ayuda—con mapa GPS en vivo y certificados oficiales.',
    'Explore Opportunities': 'Explorar oportunidades',
    'How It Works': 'Cómo funciona',
    'Search roles, skills, or cities (e.g. Skopje, Tirana, Berlin)...':
      'Buscar roles, habilidades o ciudades (ej. Skopje, Tirana, Madrid)...',
    'Search': 'Buscar',
    'Vetted Nonprofits & Requests': 'ONG y solicitudes verificadas',
    'Unified Volunteer/Organizer Account': 'Cuenta unificada voluntario/organizador',
    'Printable Service Certificates': 'Certificados de servicio imprimibles',
    'Causes That Matter': 'Causas que importan',
    'Find Your Cause in Seconds': 'Encuentra tu causa en segundos',
    'Browse all opportunities': 'Ver todas las oportunidades',
    'Explore': 'Explorar',
    'How GiveBack™ Works': 'Cómo funciona GiveBack™',
    'One Account to Give Help or Ask for Support': 'Una sola cuenta para ayudar o pedir apoyo',
    'Full guide & FAQ': 'Guía completa y preguntas frecuentes',
    'For Volunteers': 'Para voluntarios',
    'Lend Your Time, Skills & Compassion': 'Ofrece tu tiempo, habilidades y empatía',
    'Filter by cause, remote or in-person availability, or exact GPS distance.':
      'Filtra por causa, modalidad presencial o remota, o distancia GPS exacta.',
    'Submit a quick 1-click application with your availability and motivation note.':
      'Envía una solicitud rápida en 1 clic con tu disponibilidad y motivación.',
    'Track acceptance status and print signed Service Certificates for school or work.':
      'Sigue el estado de aceptación e imprime certificados firmados para estudios o trabajo.',
    'Browse Volunteer Roles': 'Ver roles de voluntariado',
    'For Organizers & Neighbors': 'Para organizadores y vecinos',
    'Mobilize Trusted Local Helpers Fast': 'Moviliza ayudantes locales fiables rápidamente',
    'Open to registered nonprofits, schools, clinics, grassroots groups, and individuals.':
      'Abierto a ONG registradas, escuelas, clínicas, grupos vecinales y particulares.',
    'Publish schedule, spots needed, and Urgent badges in under two minutes.':
      'Publica horarios, plazas necesarias y etiqueta Urgente en menos de dos minutos.',
    'Review applicants and accept or decline volunteers from your Organizer Dashboard.':
      'Revisa solicitudes y acepta o rechaza voluntarios desde tu panel de organizador.',
    'Post a Volunteer Need': 'Publicar necesidad',
    'Immediate Support Needed': 'Se necesita apoyo inmediato',
    'Urgent Volunteer Opportunities': 'Oportunidades urgentes',
    'View all urgent': 'Ver todas las urgentes',
    'Read all impact stories': 'Leer todas las historias',
    'Founded by Ron Osmani (14) & Anik Ademi (14)': 'Fundado por Ron Osmani (14) y Anik Ademi (14)',
    'Ready to Make Your Hours Count?': '¿Listo para hacer que tus horas cuenten?',
    'GiveBack™ removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack™ elimina barreras entre la solidaridad y la acción. Crea una cuenta gratuita para ser voluntario en todo el mundo o reunir ayuda local hoy.',
    'Open My Dashboard': 'Abrir mi panel',
    'Create Free Account': 'Crear cuenta gratuita',
    'Read Our Story': 'Leer nuestra historia',

    'Cookie & Privacy Notice': 'Aviso de cookies y privacidad',
    'Cookie Preferences': 'Preferencias de cookies',
    'Manage your privacy and cookie settings': 'Administra tu privacidad y configuración de cookies',
    'We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.':
      'Usamos cookies esenciales para sesiones seguras y cookies opcionales para recordar tu idioma y preferencias.',
    'Accept all': 'Aceptar todas',
    'Essential only': 'Solo esenciales',
    'Preferences': 'Preferencias',
    'Save preferences': 'Guardar preferencias',
    'Strictly Necessary Cookies': 'Cookies estrictamente necesarias',
    'Always Active': 'Siempre activas',
    'Required for core platform functionality such as authentication, security, and volunteer application state.':
      'Necesarias para funciones básicas como autenticación, seguridad y estado de solicitudes.',
    'Functional & Language Preferences': 'Preferencias funcionales y de idioma',
    'Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.':
      'Recuerda tu idioma seleccionado, filtros y oportunidades guardadas.',
    'Remembers your selected language, filters, and saved opportunities.':
      'Recuerda tu idioma seleccionado, filtros y oportunidades guardadas.',
    'Performance & Analytics': 'Rendimiento y analítica',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Proporciona datos agregados y anónimos para responder más rápido a necesidades urgentes.',
    'Cancel': 'Cancelar',
    'Close': 'Cerrar',
    'Welcome Back': 'Bienvenido de nuevo',
    'Create Your Unified Account': 'Crea tu cuenta unificada',
    'Reset Your Password': 'Restablecer contraseña',
    'Send Verification Code': 'Enviar código de verificación',
    'Back to Sign In': 'Volver a iniciar sesión',
    'Volunteer Application': 'Solicitud de voluntariado',
    'Send Application': 'Enviar solicitud',
    'Personal Message / Motivation Note': 'Mensaje personal / motivación',
    'Optional': 'Opcional',
    'Your Contact Phone Number': 'Tu teléfono de contacto',
    'When are you usually available?': '¿Cuándo sueles estar disponible?',
    'Application Submitted!': '¡Solicitud enviada!',
    'Save opportunity': 'Guardar oportunidad',
    'Toggle Menu': 'Abrir/cerrar menú',

    'Select Charity Partner': 'Seleccionar organización socia',
    'Select one of our verified international humanitarian partners below to donate directly on their official portal.':
      'Elige a uno de nuestros socios humanitarios internacionales verificados abajo para donar directamente en su portal oficial.',
    'Emergency Relief': 'Ayuda de emergencia',
    'Food Security': 'Seguridad alimentaria',
    'Children & Education': 'Infancia y educación',
    'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.':
      'Brinda atención médica urgente, refugio temporal y protección a familias afectadas por crisis en todo el mundo.',
    'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.':
      'Rescata excedentes de alimentos y abastece a cientos de bancos de alimentos europeos contra el hambre.',
    'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.':
      'Protege a niños vulnerables en Europa y más allá con salud, agua potable y acceso a la educación.',
    'International Red Cross': 'Cruz Roja Internacional',
    'ICRC — Global Humanitarian & Emergency Relief': 'CICR — Ayuda humanitaria y de emergencia global',
    'ICRC — Global Humanitarian Relief': 'CICR — Ayuda humanitaria global',
    'FEBA (European Food Banks Federation)': 'FEBA (Federación Europea de Bancos de Alimentos)',
    'Food Security & Hunger Relief Across Europe': 'Seguridad alimentaria en toda Europa',
    'European Food Banks Federation': 'Federación Europea de Bancos de Alimentos',
    'UNICEF Europe': 'UNICEF Europa',
    'Children’s Rights, Health & Education': 'Derechos de la infancia, salud y educación',
    'Children & Education Relief': 'Ayuda infantil y educación',
    'Selected': 'Seleccionado',
    'Selected Partner': 'Socio seleccionado',
    'Verified Partner': 'Socio verificado',
    'Official Portal': 'Portal oficial',
    'Donate Now': 'Donar ahora',
    'Redirecting to Official Partner...': 'Redirigiendo al portal oficial...',
    '100% of your donation goes directly to the selected organization via their official encrypted donation portal.':
      'El 100% de tu donación llega directamente a la organización elegida mediante su portal oficial cifrado.',

    'Contact & Support': 'Contacto y soporte',
    'Support & Assistance': 'Soporte y asistencia',
    'We’re Here to Help': 'Estamos aquí para ayudar',
    'Questions about signing up, verifying an organization, or organizing a large-scale volunteer drive? Send us a direct email below.':
      '¿Dudas sobre el registro, la verificación de una entidad o la organización de una campaña? Envíanos un mensaje abajo.',
    'Your Full Name': 'Tu nombre completo',
    'Email Address': 'Correo electrónico',
    'Topic / Subject': 'Tema / asunto',
    'Message': 'Mensaje',
    'General Support & Account Assistance': 'Soporte general y ayuda con la cuenta',
    '501(c)(3) Organization Verification': 'Verificación de organización sin fines de lucro',
    'Report a Safety or Conduct Concern': 'Informar un problema de seguridad o conducta',
    'Corporate Volunteering & Partnership': 'Voluntariado corporativo y alianzas',
    'Press, Media & Copyright Inquiries': 'Prensa, medios y derechos de autor',
    'Send Inquiry to GiveBack': 'Enviar consulta a GiveBack',
    'Sending Email...': 'Enviando correo...',
    'Email Sent!': '¡Correo enviado!',
    'Send Another Message': 'Enviar otro mensaje',

    'Platform': 'Plataforma',
    'About & Legal': 'Sobre nosotros y legal',
    'Stay Connected': 'Mantente conectado',
    'Browse Volunteer Work': 'Explorar voluntariado',
    'Sign Up & Register': 'Registrarse',
    'Volunteer Hours Tracker': 'Registro de horas',
    'Donate & Support Causes': 'Donar y apoyar causas',
    'Our Mission & Team': 'Nuestra misión y equipo',
    'Copyright & Legal Notice': 'Aviso legal y derechos de autor',
    'Terms of Service': 'Términos de servicio',
    'Privacy Policy & GDPR': 'Política de privacidad y RGPD',
    'Contact & Support Center': 'Centro de contacto y soporte',
    'Get notified of urgent volunteer calls and community breakthroughs in your region.':
      'Recibe avisos de llamados urgentes de voluntariado y avances comunitarios en tu región.',
    'Enter your email': 'Ingresa tu correo',
    'Subscribe': 'Suscribirse',
    'Official Humanitarian Partners': 'Socios humanitarios oficiales',
    'Vetted 501(c)(3) Charities': 'Organizaciones benéficas verificadas',
    '256-Bit SSL Protection': 'Protección SSL de 256 bits',
    'Copyright Notice': 'Aviso de derechos de autor',
    'Terms & Conditions': 'Términos y condiciones',
    'Privacy Policy': 'Política de privacidad',
    'Security & EU Copyright': 'Seguridad y derechos de autor UE',
    'GiveBack™ and the GiveBack logo are protected trademarks of GiveBack Global Foundation Inc. All content, brand assets, software architecture, and interface designs on this website are protected under international copyright law and the EU Directive on Copyright in the Digital Single Market (Directive (EU) 2019/790).':
      'GiveBack™ y el logotipo de GiveBack son marcas registradas de GiveBack Global Foundation Inc. Todo el contenido, activos de marca, arquitectura de software y diseños están protegidos por la legislación internacional y la Directiva (UE) 2019/790.',
    'Registered Nonprofit Platform & Trademark': 'Plataforma sin fines de lucro y marca registrada',
    'Crafted with compassion &': 'Creado con empatía y',
    'for communities worldwide.': 'para comunidades de todo el mundo.',

    'Find Opportunities': 'Buscar oportunidades',
    'Find Volunteer Opportunities': 'Encontrar oportunidades de voluntariado',
    'Filters': 'Filtros',
    'Clear All': 'Borrar todo',
    'Reset Filters': 'Restablecer filtros',
    'All': 'Todas',
    'In-Person': 'Presencial',
    'Remote': 'Remoto',
    'Hybrid': 'Híbrido',
    'Urgent': 'Urgente',
    'Urgent Only': 'Solo urgentes',
    'Sort by: Newest': 'Ordenar: Más recientes',
    'Sort by: Urgent': 'Ordenar: Urgentes',
    'Sort by: Spots Open': 'Ordenar: Plazas disponibles',
    'Grid View': 'Vista cuadrícula',
    'Map View': 'Vista mapa',
    'View Details': 'Ver detalles',
    'Apply Now': 'Postular ahora',
    'Remove Post': 'Eliminar publicación',
    'Back to Opportunities': 'Volver a oportunidades',
    'About This Opportunity': 'Sobre esta oportunidad',
    'Responsibilities': 'Responsabilidades',
    'Requirements': 'Requisitos',
    'Volunteer Perks & Verification': 'Beneficios y verificación',
    'Organization Details': 'Detalles de la organización',
    'Redeem Gift Cards with Your Hours': 'Canjea tus horas por tarjetas regalo',
    'Redeem Reward': 'Canjear recompensa',
    'Redeem': 'Canjear',
    'Available Credits': 'Créditos disponibles',
    'Total Hours': 'Horas totales',
    'Full Name': 'Nombre completo',
    'Password': 'Contraseña',
    'Organization Name (Optional)': 'Nombre de la organización (Opcional)',
    'City / Location': 'Ciudad / Ubicación',
    'Volunteer Skills & Interests': 'Habilidades e intereses',
    'Create Account': 'Crear cuenta',
    'Already have an account?': '¿Ya tienes una cuenta?',
    'Don’t have an account?': '¿No tienes una cuenta?',

    'volunteering': 'voluntariado',
    '100% Free Mutual Aid & Community Impact Network': 'Red 100% gratuita de ayuda mutua e impacto social',
    'Make a Difference,': 'Marca la diferencia,',
    'Together in Real Time': 'Juntos en tiempo real',
    'Discover verified volunteer needs near you or worldwide, coordinate direct neighborhood assistance in seconds, and earn gift card credits for every hour logged.':
      'Descubre necesidades verificadas cerca de ti o en el mundo, coordina ayuda vecinal en segundos y gana créditos para tarjetas regalo por cada hora registrada.',
    'Volunteer Now': 'Hazte voluntario',
    'Search skill, cause, or city (e.g. Skopje, Tirana, Remote)...':
      'Buscar habilidad, causa o ciudad (ej. Skopje, Tirana, Remoto)...',
    'Find Roles': 'Buscar roles',
    'Verified Local Projects': 'Proyectos locales verificados',
    '1-Minute Sign Up': 'Registro en 1 minuto',
    'Earn Gift Card Credits': 'Gana créditos de regalo',
    'Browse by Mission': 'Explorar por misión',
    '10 Community Cause Categories': '10 categorías de causas comunitarias',
    'Choose a cause that matters to you and explore live volunteer opportunities across cities or remotely.':
      'Elige una causa que te importe y explora oportunidades reales en tu ciudad o a distancia.',
    'View All Causes': 'Ver todas las causas',
    'Want to Give Your Time?': '¿Quieres donar tu tiempo?',
    'Filter by neighborhood, remote options, or urgent needs. Apply in one click, log verified hours, and unlock European gift card credits at 1 hour = 10 credits.':
      'Filtra por barrio, opciones remotas o urgencias. Postula en un clic, registra horas y desbloquea tarjetas regalo europeas (1 h = 10 créditos).',
    'Need Helping Hands?': '¿Necesitas ayuda?',
    'Nonprofits, schools, grassroots organizers, and families can publish help requests for free, accept volunteers, and award service hours from one dashboard.':
      'ONG, escuelas, organizadores y familias pueden publicar solicitudes gratis, aceptar voluntarios y otorgar horas desde un solo panel.',
    'Post a Volunteer Request': 'Publicar solicitud',
    'Donate to Partners': 'Donar a socios',
    'Immediate Action Needed': 'Se requiere acción inmediata',
    'Urgent Volunteer Needs': 'Necesidades urgentes de voluntariado',
    'These active requests need extra helpers right away. Click Apply Now or View Details to step in.':
      'Estas solicitudes activas necesitan ayuda de inmediato. Haz clic en Postular ahora o Ver detalles.',
    'See All Urgent Needs': 'Ver todas las urgencias',
    'Community Impact Spotlight': 'Historias de impacto comunitario',
    'Volunteers': 'Voluntarios',
    'Service Hours': 'Horas de servicio',
    'Read Community Stories': 'Leer historias de la comunidad',
    'GiveBack removes red tape between compassion and community action. Create one free unified account to volunteer worldwide or rally help for a local cause today.':
      'GiveBack elimina trámites entre la empatía y la acción. Crea una cuenta gratuita para ayudar en todo el mundo o impulsar un proyecto local hoy.',

    'Interactive Global Volunteer Explorer': 'Explorador global interactivo de voluntariado',
    'Discover Opportunities Near You or Worldwide': 'Descubre oportunidades cerca de ti o en el mundo',
    'Use My GPS': 'Usar mi GPS',
    'Show All Worldwide': 'Mostrar todo el mundo',
    'Search city, country, or cause...': 'Buscar ciudad, país o causa...',
    'Search city, country, cause, or initiative...': 'Buscar ciudad, país, causa o iniciativa...',
    'All Distances': 'Todas las distancias',
    'Focus Pin': 'Centrar en el mapa',
    'Details': 'Detalles',

    'Explore Volunteer Opportunities': 'Explorar oportunidades de voluntariado',
    'Filter Listings': 'Filtrar anuncios',
    'Reset all': 'Restablecer todo',
    'Urgent Needs Only': 'Solo necesidades urgentes',
    'Location Type': 'Tipo de ubicación',
    'All Locations': 'Todas las ubicaciones',
    'In-Person Only': 'Solo presencial',
    '100% Remote': '100% remoto',
    'Cause & Category': 'Causa y categoría',
    'Cause & Category *': 'Causa y categoría *',
    'Browse Causes & Live Map': 'Explorar causas y mapa en vivo',
    'Filter by city, remote availability, cause category, or urgent flag across 50+ global listings.':
      'Filtra más de 50 listados globales por ciudad, modalidad remota, categoría o urgencia.',
    'Share why you would like to support this cause...':
      'Comparte por qué te gustaría apoyar esta causa...',
    'Join our community network in seconds. Volunteer for urgent local causes or request help when you need a hand.':
      'Únete a nuestra red en segundos. Colabora en causas locales urgentes o pide ayuda cuando la necesites.',
    'Grid': 'Cuadrícula',
    'Map & Closest': 'Mapa y más cercanos',
    'Sort by:': 'Ordenar por:',
    'Recently Added': 'Añadidos recientemente',
    'Urgent Priority': 'Prioridad urgente',
    'Most Spots Remaining': 'Más plazas disponibles',
    'No matching opportunities found': 'No se encontraron oportunidades',
    'Try widening your search terms, changing the category, or unchecking the urgent filter.':
      'Prueba ampliando los términos de búsqueda, cambiando la categoría o quitando el filtro urgente.',
    'Clear All Filters': 'Limpiar todos los filtros',
    'Search roles, causes, cities (e.g. Skopje)...': 'Buscar roles, causas, ciudades (ej. Skopje)...',
    'Urgent Need': 'Necesidad urgente',
    'Citizen Request': 'Solicitud ciudadana',

    'Confirm Remove': 'Confirmar eliminación',
    'Share': 'Compartir',
    'Copied Link': 'Enlace copiado',
    'Save': 'Guardar',
    'Saved': 'Guardado',
    'Location': 'Ubicación',
    'Start Date': 'Fecha de inicio',
    'Commitment': 'Compromiso',
    'Availability': 'Disponibilidad',
    'About this Volunteer Initiative': 'Sobre esta iniciativa',
    'Key Volunteer Responsibilities': 'Responsabilidades clave',
    'Requirements & Qualifications': 'Requisitos y cualificaciones',
    'Volunteer Perks & Amenities': 'Beneficios y facilidades',
    'Desired Skills & Experience': 'Habilidades y experiencia deseada',
    'Roster Capacity': 'Capacidad del equipo',
    'Apply for this Opportunity': 'Postular a esta oportunidad',
    'Verified Registered Initiator': 'Organizador verificado y registrado',
    'Service hour certificate granted upon completion': 'Certificado de horas emitido al finalizar',
    'Hosted by': 'Organizado por',

    'Choose one of our official humanitarian partners below and continue directly to their secure external donation page.':
      'Elige uno de nuestros socios humanitarios oficiales abajo y continúa directamente a su página segura de donación.',
    'Continue to Official Donation Page': 'Ir a la página oficial de donación',
    'External Official Site': 'Sitio oficial externo',
    'ICRC Global Humanitarian Relief': 'CICR Ayuda humanitaria global',
    'Emergency & Conflict Aid': 'Ayuda de emergencia y conflictos',
    'Food Security Across Europe': 'Seguridad alimentaria en Europa',
    'Children Relief & Education Programs': 'Programas de ayuda y educación infantil',
    'Child Protection & Relief': 'Protección y ayuda infantil',

    'Store Is Closed': 'Tienda cerrada',
    'Sign in to your GiveBack account to access the European Gift Card Store and redeem your volunteer credits.':
      'Inicia sesión en tu cuenta de GiveBack para acceder a la tienda europea de tarjetas regalo y canjear tus créditos.',
    'Sign In to Open Store': 'Inicia sesión para abrir',
    'GiveBack European Rewards Store': 'Tienda europea de recompensas GiveBack',
    'Redeem Credits for European Gift Cards': 'Canjea créditos por tarjetas regalo europeas',
    'Your Credit Balance': 'Tu saldo de créditos',
    'My Hours': 'Mis horas',
    'Earn More': 'Ganar más',
    'Shopping': 'Compras',
    'Food & Groceries': 'Comida y supermercado',
    'Sports & Leisure': 'Deportes y ocio',
    'Gaming & Tech': 'Juegos y tecnología',
    'Search brands...': 'Buscar marcas...',
    'Affordable Only': 'Solo asequibles',
    'Select Amount': 'Seleccionar importe',
    'Copy Code': 'Copiar código',
    'Copied!': '¡Copiado!',
    'Confirm Gift Card Redemption': 'Confirmar canje de tarjeta',
    'Current Balance': 'Saldo actual',
    'Redemption Cost': 'Coste del canje',
    'Remaining Balance': 'Saldo restante',
    'Confirm & Get Code': 'Confirmar y obtener código',

    'Sign In to Access Dashboard': 'Inicia sesión para ver tu panel',
    'Track applications, verify hours, manage your posted volunteer needs, and download service certificates.':
      'Sigue tus solicitudes, verifica horas, gestiona tus anuncios y descarga certificados.',
    'Unified Account': 'Cuenta unificada',
    'Post a Need': 'Publicar necesidad',
    'Browse Needs': 'Ver necesidades',
    'Badges & Hours': 'Insignias y horas',
    'Total Hours Logged': 'Total de horas registradas',
    'Your Applications': 'Tus solicitudes',
    'Your Posted Requests': 'Tus solicitudes publicadas',
    'Incoming Volunteer Applicants': 'Solicitudes de voluntarios',
    'Accept': 'Aceptar',
    'Decline': 'Rechazar',
    'Award Verified Hours:': 'Otorgar horas verificadas:',
    'Update Hours & Credits': 'Actualizar horas y créditos',
    'Target Hours Goal:': 'Meta de horas:',
    'Save Target': 'Guardar meta',
    'Official GiveBack Volunteer Certificate': 'Certificado oficial de voluntariado GiveBack',
    'Print Service Certificate': 'Imprimir certificado',
    'Create Your Free Account': 'Crea tu cuenta gratuita',
    'Welcome Back to GiveBack': 'Bienvenido de nuevo a GiveBack',
    'One Account for Giving & Receiving Aid': 'Una cuenta para dar y recibir ayuda',
    'Sign Up (New Member)': 'Registrarse (Nuevo miembro)',
    'Forgot password?': '¿Olvidaste tu contraseña?',
    'Contact GiveBack': 'Contactar con GiveBack',
    'Send Message': 'Enviar mensaje',
    'Community Impact Stories': 'Historias de impacto comunitario',
    'Legal, Terms & Privacy': 'Legal, términos y privacidad'
  };

  var STATIC_TRANSLATIONS = {
    sq: SQ_TRANSLATIONS,
    mk: MK_TRANSLATIONS,
    tr: TR_TRANSLATIONS,
    zh: ZH_TRANSLATIONS,
    ru: RU_TRANSLATIONS,
    it: IT_TRANSLATIONS,
    de: DE_TRANSLATIONS,
    fr: FR_TRANSLATIONS,
    es: ES_TRANSLATIONS
  };

  var LOWERCASE_INDEX = {};
  Object.keys(STATIC_TRANSLATIONS).forEach(function (lang) {
    LOWERCASE_INDEX[lang] = new Map(
      Object.entries(STATIC_TRANSLATIONS[lang]).map(function (kv) {
        return [kv[0].toLowerCase(), kv[1]];
      })
    );
  });

  var DYNAMIC_TEMPLATES = {
    sq: {
      cr: '{0} kr',
      credits: '{0} kredite',
      spotsFilled: '{0} nga {1} vende të plotësuara',
      spotsLeft: '{0} vende të lira',
      volunteers: '{0} Vullnetarë',
      hours: '{0} Orë',
      activeListings: '{0} listime aktive',
      showingOpps: 'Duke shfaqur {0} mundësi',
      discoverWays: 'Zbulo {0} mënyra për të ndihmuar në qytetin tënd ose kudo në botë.',
      donateVia: 'Dhuro Tani përmes {0}',
      needMoreCredits: 'Duhen edhe {0} kredite',
      redeemForCredits: 'Shkëmbe për {0} Kredite',
      myApps: 'Aplikimet e Mia ({0})',
      myPosts: 'Postimet e Mia ({0})',
      storeCredits: 'Dyqani ({0} Kredite)',
      confirmedRoster: '{0} vullnetarë të konfirmuar • {1} vende të mbetura',
      postedOn: 'Publikuar më {0}',
      targetUnlock: 'Objektivi {0} orë zhbllokon {1}+ kredite në dyqan (1 orë = 10 kredite)',
      loadMore: 'Ngarko Më Shumë Mundësi (Duke shfaqur {0} nga {1})',
      loggedHoursRatio: 'Orët e Regjistruara: {0} / {1} orë',
      creditsEarned: '{0} kredite të fituara',
      hrsLogged: '{0} orë të regjistruara',
      hrsShort: '{0} orë'
    },
    mk: {
      cr: '{0} кр',
      credits: '{0} кредити',
      spotsFilled: '{0} од {1} места пополнети',
      spotsLeft: '{0} слободни места',
      volunteers: '{0} Волонтери',
      hours: '{0} Часови',
      activeListings: '{0} активни огласи',
      showingOpps: 'Прикажани {0} можности',
      discoverWays: 'Откријте {0} начини да помогнете во вашиот град или каде било во светот.',
      donateVia: 'Донирај Сега преку {0}',
      needMoreCredits: 'Потребни се уште {0} кредити',
      redeemForCredits: 'Искористи за {0} Кредити',
      myApps: 'Мои Апликации ({0})',
      myPosts: 'Мои Објави ({0})',
      storeCredits: 'Продавница ({0} Кредити)',
      confirmedRoster: '{0} потврдени волонтери • {1} преостанати места',
      postedOn: 'Објавено на {0}',
      targetUnlock: 'Целта од {0} часа отклучува {1}+ кредити (1 час = 10 кредити)',
      loadMore: 'Вчитај Повеќе Можности (Прикажани {0} од {1})',
      loggedHoursRatio: 'Евидентирани Часови: {0} / {1} часа',
      creditsEarned: '{0} заработени кредити',
      hrsLogged: '{0} евидентирани часа',
      hrsShort: '{0} ч.'
    },
    tr: {
      cr: '{0} kr',
      credits: '{0} kredi',
      spotsFilled: '{1} kontenjandan {0} doldu',
      spotsLeft: '{0} boş yer kaldı',
      volunteers: '{0} Gönüllü',
      hours: '{0} Saat',
      activeListings: '{0} aktif ilan',
      showingOpps: '{0} fırsat gösteriliyor',
      discoverWays: 'Şehrinizde veya dünyanın herhangi bir yerinde yardım etmenin {0} yolunu keşfedin.',
      donateVia: '{0} ile Şimdi Bağış Yap',
      needMoreCredits: '{0} kredi daha gerekli',
      redeemForCredits: '{0} Kredi ile Kullan',
      myApps: 'Başvurularım ({0})',
      myPosts: 'İlanlarım ({0})',
      storeCredits: 'Mağaza ({0} Kredi)',
      confirmedRoster: '{0} onaylı gönüllü • {1} boş kontenjan',
      postedOn: 'Yayınlanma: {0}',
      targetUnlock: 'Hedef {0} saat, mağazada {1}+ kredinin kilidini açar (1 saat = 10 kredi)',
      loadMore: 'Daha Fazla Fırsat Yükle ({1} ilandan {0} gösteriliyor)',
      loggedHoursRatio: 'Kayıtlı Saatler: {0} / {1} saat',
      creditsEarned: '{0} kredi kazanıldı',
      hrsLogged: '{0} saat kaydedildi',
      hrsShort: '{0} sa'
    },
    zh: {
      cr: '{0} 积分',
      credits: '{0} 积分',
      spotsFilled: '已报名 {0} / {1} 人',
      spotsLeft: '剩余 {0} 个名额',
      volunteers: '{0} 位志愿者',
      hours: '{0} 小时',
      activeListings: '{0} 个活跃项目',
      showingOpps: '正在显示 {0} 个志愿机会',
      discoverWays: '探索在您的城市或世界各地提供帮助的 {0} 种方式。',
      donateVia: '通过 {0} 立即捐赠',
      needMoreCredits: '还差 {0} 积分',
      redeemForCredits: '使用 {0} 积分兑换',
      myApps: '我的申请 ({0})',
      myPosts: '我的发布 ({0})',
      storeCredits: '商店 ({0} 积分)',
      confirmedRoster: '{0} 位已确认志愿者 • 剩余 {1} 个名额',
      postedOn: '发布于 {0}',
      targetUnlock: '目标 {0} 小时可解锁 {1}+ 商店积分（1 小时 = 10 积分）',
      loadMore: '加载更多机会（显示 {0} / {1}）',
      loggedHoursRatio: '已记录工时：{0} / {1} 小时',
      creditsEarned: '已获得 {0} 积分',
      hrsLogged: '已记录 {0} 小时',
      hrsShort: '{0} 小时'
    },
    ru: {
      cr: '{0} кр',
      credits: '{0} кредитов',
      spotsFilled: 'Занято {0} из {1} мест',
      spotsLeft: 'Осталось мест: {0}',
      volunteers: '{0} волонтёров',
      hours: '{0} ч.',
      activeListings: '{0} активных проектов',
      showingOpps: 'Показано возможностей: {0}',
      discoverWays: 'Откройте {0} способов помочь в вашем городе или по всему миру.',
      donateVia: 'Пожертвовать через {0}',
      needMoreCredits: 'Нужно ещё {0} кредитов',
      redeemForCredits: 'Обменять за {0} кредитов',
      myApps: 'Мои заявки ({0})',
      myPosts: 'Мои объявления ({0})',
      storeCredits: 'Магазин ({0} кредитов)',
      confirmedRoster: '{0} подтверждённых волонтёров • осталось {1} мест',
      postedOn: 'Опубликовано {0}',
      targetUnlock: 'Цель {0} ч. открывает {1}+ кредитов в магазине (1 час = 10 кредитов)',
      loadMore: 'Загрузить ещё (показано {0} из {1})',
      loggedHoursRatio: 'Учтённые часы: {0} / {1} ч.',
      creditsEarned: 'Заработано кредитов: {0}',
      hrsLogged: 'Учтено {0} ч.',
      hrsShort: '{0} ч.'
    },
    it: {
      cr: '{0} cr',
      credits: '{0} crediti',
      spotsFilled: '{0} di {1} posti occupati',
      spotsLeft: '{0} posti rimasti',
      volunteers: '{0} Volontari',
      hours: '{0} Ore',
      activeListings: '{0} annunci attivi',
      showingOpps: 'Visualizzazione di {0} opportunità',
      discoverWays: 'Scopri {0} modi per dare una mano nella tua città o ovunque nel mondo.',
      donateVia: 'Dona Ora tramite {0}',
      needMoreCredits: 'Servono altri {0} crediti',
      redeemForCredits: 'Riscatta per {0} Crediti',
      myApps: 'Le Mie Candidature ({0})',
      myPosts: 'I Miei Annunci ({0})',
      storeCredits: 'Negozio ({0} Crediti)',
      confirmedRoster: '{0} volontari confermati • {1} posti rimanenti',
      postedOn: 'Pubblicato il {0}',
      targetUnlock: 'L’obiettivo di {0} ore sblocca {1}+ crediti (1 ora = 10 crediti)',
      loadMore: 'Carica Altre Opportunità (Mostrate {0} di {1})',
      loggedHoursRatio: 'Ore Registrate: {0} / {1} ore',
      creditsEarned: '{0} crediti guadagnati',
      hrsLogged: '{0} ore registrate',
      hrsShort: '{0} ore'
    },
    de: {
      cr: '{0} Pkt',
      credits: '{0} Punkte',
      spotsFilled: '{0} von {1} Plätzen belegt',
      spotsLeft: 'Noch {0} Plätze frei',
      volunteers: '{0} Freiwillige',
      hours: '{0} Stunden',
      activeListings: '{0} aktive Einsätze',
      showingOpps: '{0} Einsätze angezeigt',
      discoverWays: 'Entdecke {0} Möglichkeiten, in deiner Stadt oder weltweit zu helfen.',
      donateVia: 'Jetzt über {0} spenden',
      needMoreCredits: 'Noch {0} Punkte nötig',
      redeemForCredits: 'Für {0} Punkte einlösen',
      myApps: 'Meine Bewerbungen ({0})',
      myPosts: 'Meine Gesuche ({0})',
      storeCredits: 'Shop ({0} Punkte)',
      confirmedRoster: '{0} bestätigte Freiwillige • noch {1} Plätze',
      postedOn: 'Veröffentlicht am {0}',
      targetUnlock: 'Ziel {0} Std. schaltet {1}+ Shop-Punkte frei (1 Std. = 10 Punkte)',
      loadMore: 'Mehr Einsätze laden ({0} von {1} angezeigt)',
      loggedHoursRatio: 'Erfasste Stunden: {0} / {1} Std.',
      creditsEarned: '{0} Punkte gesammelt',
      hrsLogged: '{0} Std. erfasst',
      hrsShort: '{0} Std.'
    },
    fr: {
      cr: '{0} cr',
      credits: '{0} crédits',
      spotsFilled: '{0} sur {1} places pourvues',
      spotsLeft: '{0} places restantes',
      volunteers: '{0} Bénévoles',
      hours: '{0} Heures',
      activeListings: '{0} annonces actives',
      showingOpps: '{0} missions affichées',
      discoverWays: 'Découvrez {0} façons d’aider dans votre ville ou partout dans le monde.',
      donateVia: 'Donner via {0}',
      needMoreCredits: '{0} crédits manquants',
      redeemForCredits: 'Échanger pour {0} crédits',
      myApps: 'Mes candidatures ({0})',
      myPosts: 'Mes annonces ({0})',
      storeCredits: 'Boutique ({0} crédits)',
      confirmedRoster: '{0} bénévoles confirmés • {1} places restantes',
      postedOn: 'Publié le {0}',
      targetUnlock: 'L’objectif de {0} h débloque {1}+ crédits boutique (1 h = 10 crédits)',
      loadMore: 'Charger plus de missions ({0} sur {1} affichées)',
      loggedHoursRatio: 'Heures validées : {0} / {1} h',
      creditsEarned: '{0} crédits gagnés',
      hrsLogged: '{0} h validées',
      hrsShort: '{0} h'
    },
    es: {
      cr: '{0} cr',
      credits: '{0} créditos',
      spotsFilled: '{0} de {1} plazas cubiertas',
      spotsLeft: '{0} plazas disponibles',
      volunteers: '{0} Voluntarios',
      hours: '{0} Horas',
      activeListings: '{0} anuncios activos',
      showingOpps: 'Mostrando {0} oportunidades',
      discoverWays: 'Descubre {0} formas de ayudar en tu ciudad o en cualquier parte del mundo.',
      donateVia: 'Donar ahora vía {0}',
      needMoreCredits: 'Faltan {0} créditos',
      redeemForCredits: 'Canjear por {0} créditos',
      myApps: 'Mis solicitudes ({0})',
      myPosts: 'Mis publicaciones ({0})',
      storeCredits: 'Tienda ({0} créditos)',
      confirmedRoster: '{0} voluntarios confirmados • {1} plazas restantes',
      postedOn: 'Publicado el {0}',
      targetUnlock: 'La meta de {0} h desbloquea {1}+ créditos (1 h = 10 créditos)',
      loadMore: 'Cargar más oportunidades (Mostrando {0} de {1})',
      loggedHoursRatio: 'Horas registradas: {0} / {1} h',
      creditsEarned: '{0} créditos ganados',
      hrsLogged: '{0} h registradas',
      hrsShort: '{0} h'
    }
  };

  var DYNAMIC_PATTERN_DEFS = [
    { re: /^(\d[\d,]*) cr$/i, key: 'cr' },
    { re: /^(\d[\d,]*) credits$/i, key: 'credits' },
    { re: /^(\d+) of (\d+) spots filled$/i, key: 'spotsFilled' },
    { re: /^(\d+) spots left$/i, key: 'spotsLeft' },
    { re: /^(\d+) Volunteers$/i, key: 'volunteers' },
    { re: /^(\d+) Hours$/i, key: 'hours' },
    { re: /^(\d+) active listings$/i, key: 'activeListings' },
    { re: /^Showing (\d+) opportunities$/i, key: 'showingOpps' },
    { re: /^Discover (\d+) ways to lend a hand in your city or anywhere in the world\.$/i, key: 'discoverWays' },
    { re: /^Donate Now via (.+)$/i, key: 'donateVia', translateArg0: true },
    { re: /^Need (\d+) more credits$/i, key: 'needMoreCredits' },
    { re: /^Redeem for (\d+) Credits$/i, key: 'redeemForCredits' },
    { re: /^My Applications \((\d+)\)$/i, key: 'myApps' },
    { re: /^My Posts \((\d+)\)$/i, key: 'myPosts' },
    { re: /^Store \((\d+) Credits\)$/i, key: 'storeCredits' },
    { re: /^(\d+) confirmed volunteers • (\d+) spots remaining$/i, key: 'confirmedRoster' },
    { re: /^Posted on (.+)$/i, key: 'postedOn' },
    { re: /^Target ([\d.]+) hrs unlocks (\d+)\+ store credits \(1 hr = 10 credits\)$/i, key: 'targetUnlock' },
    { re: /^Load More Opportunities \(Showing (\d+) of (\d+)\)$/i, key: 'loadMore' },
    { re: /^Logged Hours: ([\d.]+) \/ ([\d.]+) hrs$/i, key: 'loggedHoursRatio' },
    { re: /^(\d+) credits earned$/i, key: 'creditsEarned' },
    { re: /^([\d.]+) hrs logged$/i, key: 'hrsLogged' },
    { re: /^([\d.]+) hrs$/i, key: 'hrsShort' }
  ];

  function formatTemplate(tpl, args) {
    return tpl.replace(/\{(\d+)\}/g, function (_, idx) {
      var i = Number(idx);
      return args[i] !== undefined ? args[i] : '';
    });
  }

  function translateDynamicPatterns(trimmed, lang) {
    var table = DYNAMIC_TEMPLATES[lang];
    if (!table) return null;
    for (var i = 0; i < DYNAMIC_PATTERN_DEFS.length; i++) {
      var def = DYNAMIC_PATTERN_DEFS[i];
      var m = trimmed.match(def.re);
      if (m) {
        var args = m.slice(1);
        if (def.translateArg0 && args[0]) {
          args[0] = translateText(args[0], lang);
        }
        return formatTemplate(table[def.key], args);
      }
    }
    return null;
  }

  function translateText(text, lang) {
    if (lang === 'en' || !text) return text;
    var dict = STATIC_TRANSLATIONS[lang];
    var lowerMap = LOWERCASE_INDEX[lang];
    if (!dict || !lowerMap) return text;

    var parts = String(text).match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!parts) return text;
    var lead = parts[1], core = parts[2], trail = parts[3];
    if (!core) return text;

    var exact = dict[core];
    if (exact) return lead + exact + trail;

    var byLower = lowerMap.get(core.toLowerCase());
    if (byLower) return lead + byLower + trail;

    var dyn = translateDynamicPatterns(core, lang);
    if (dyn) return lead + dyn + trail;

    return text;
  }

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (VALID_LANGS.indexOf(saved) !== -1) return saved;
    } catch (_) {}
    var nav = ((navigator && navigator.language) || '').toLowerCase();
    for (var i = 0; i < VALID_LANGS.length; i++) {
      var code = VALID_LANGS[i];
      if (code !== 'en' && nav.indexOf(code) === 0) return code;
    }
    return 'en';
  }

  var currentLang = detectInitialLang();
  var textTrack = new WeakMap();
  var attrTrack = new WeakMap();
  var origTitle = null;

  var dynCache = (function () {
    var empty = {};
    VALID_LANGS.forEach(function (c) {
      if (c !== 'en') empty[c] = {};
    });
    try {
      var raw = sessionStorage.getItem(DYN_CACHE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      VALID_LANGS.forEach(function (c) {
        if (c !== 'en' && parsed && parsed[c] && typeof parsed[c] === 'object') {
          empty[c] = parsed[c];
        }
      });
    } catch (_) {}
    return empty;
  })();

  var inflight = new Map();
  var pendingTargets = new Map();
  var isApplying = false;
  var rafId = null;

  function saveDynCache() {
    try {
      sessionStorage.setItem(DYN_CACHE_KEY, JSON.stringify(dynCache));
    } catch (_) {}
  }

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, SVG: 1, TEXTAREA: 1 };
  var ATTR_NAMES = ['placeholder', 'title', 'aria-label'];

  function isSkippable(el) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (SKIP_TAGS[cur.tagName]) return true;
      if (cur.getAttribute('data-no-translate') === 'true') return true;
      cur = cur.parentElement;
    }
    return false;
  }

  var SKIP_EXACT = {
    giveback: 1, 'giveback™': 1, icrc: 1, feba: 1, unicef: 1, 'google maps': 1,
    amazon: 1, ikea: 1, zara: 1, lidl: 1, wolt: 1, decathlon: 1,
    'lego store': 1, 'playstation store': 1, steam: 1, mediamarkt: 1,
    'ron osmani': 1, 'anik ademi': 1, ro: 1, aa: 1,
    en: 1, sq: 1, mk: 1, tr: 1, zh: 1, 'zh-cn': 1, ru: 1, it: 1, de: 1, fr: 1, es: 1,
    english: 1, shqip: 1, 'македонски': 1, 'türkçe': 1, '中文': 1,
    'русский': 1, italiano: 1, deutsch: 1, 'français': 1, 'español': 1
  };

  function shouldAutoFetch(core) {
    if (SKIP_EXACT[core.toLowerCase()]) return false;
    if (core.length < 4 || core.length > 900) return false;
    if (!/[a-zA-Z]{2,}/.test(core)) return false;
    if (/^https?:\/\//i.test(core)) return false;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(core)) return false;
    if (/^GB-[A-Z0-9-]+$/i.test(core)) return false;
    if (/^[\d\s€$%.,:/+\-•|()]+$/.test(core)) return false;
    return true;
  }

  function resolveSync(orig, lang) {
    if (lang === 'en' || !orig || !orig.trim()) {
      return { text: orig, needsRemote: false };
    }
    var st = translateText(orig, lang);
    if (st !== orig) return { text: st, needsRemote: false };

    var parts = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!parts) return { text: orig, needsRemote: false };
    var lead = parts[1], core = parts[2], trail = parts[3];
    var cached = dynCache[lang] && dynCache[lang][core];
    if (cached) return { text: lead + cached + trail, needsRemote: false };
    return { text: orig, needsRemote: shouldAutoFetch(core) };
  }

  function queueRemote(core, targetLang, targetRec) {
    var key = targetLang + '::' + core;
    var waiters = pendingTargets.get(key);
    if (!waiters) {
      waiters = [];
      pendingTargets.set(key, waiters);
    }
    waiters.push(targetRec);
    if (inflight.has(key)) return;

    var apiLang = REMOTE_LANG_CODES[targetLang] || targetLang;
    var req = fetch(
      'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
        encodeURIComponent(apiLang) +
        '&dt=t&q=' +
        encodeURIComponent(core)
    )
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data[0])) return null;
        return data[0]
          .map(function (seg) {
            return Array.isArray(seg) ? seg[0] || '' : '';
          })
          .join('')
          .trim();
      })
      .catch(function () {
        return null;
      })
      .then(function (translatedCore) {
        inflight.delete(key);
        var list = pendingTargets.get(key);
        pendingTargets.delete(key);
        if (!translatedCore) return;
        if (!dynCache[targetLang]) dynCache[targetLang] = {};
        dynCache[targetLang][core] = translatedCore;
        saveDynCache();

        if (currentLang !== targetLang || !list) return;
        isApplying = true;
        try {
          list.forEach(function (item) {
            if (item.type === 'title') {
              if (origTitle === core) document.title = translatedCore;
              return;
            }
            if (item.type === 'attr') {
              if (!item.el || !item.el.isConnected) return;
              var rec = attrTrack.get(item.el);
              var tRec = rec && rec[item.attr];
              if (!tRec) return;
              var pa = tRec.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
              if (!pa || pa[2] !== core) return;
              var nextAttr = pa[1] + translatedCore + pa[3];
              if (item.el.getAttribute(item.attr) !== nextAttr) {
                item.el.setAttribute(item.attr, nextAttr);
              }
              tRec.rendered = nextAttr;
              return;
            }
            var node = item.node;
            if (!node || !node.isConnected) return;
            var tracked = textTrack.get(node);
            if (!tracked) return;
            var p = tracked.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
            if (!p || p[2] !== core) return;
            var nextFull = p[1] + translatedCore + p[3];
            if (node.data !== nextFull) node.data = nextFull;
            tracked.rendered = nextFull;
          });
        } finally {
          isApplying = false;
        }
      });

    inflight.set(key, req);
  }

  function applyTranslations() {
    var root = document.body;
    if (!root) return;
    isApplying = true;
    try {
      if (origTitle === null && document.title) {
        origTitle = document.title;
      }
      if (origTitle) {
        var rTitle = resolveSync(origTitle, currentLang);
        if (document.title !== rTitle.text) document.title = rTitle.text;
        if (rTitle.needsRemote && currentLang !== 'en') {
          queueRemote(origTitle.trim(), currentLang, { type: 'title' });
        }
      }

      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var node = walker.nextNode();
      while (node) {
        if (!isSkippable(node.parentElement)) {
          var currentVal = node.data;
          var tracked = textTrack.get(node);
          if (!tracked) {
            tracked = { orig: currentVal, rendered: currentVal };
            textTrack.set(node, tracked);
          } else if (currentVal !== tracked.rendered) {
            tracked.orig = currentVal;
            tracked.rendered = currentVal;
          }

          var resolved = resolveSync(tracked.orig, currentLang);
          if (currentVal !== resolved.text) {
            node.data = resolved.text;
          }
          tracked.rendered = resolved.text;

          if (resolved.needsRemote && currentLang !== 'en') {
            var p = tracked.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
            if (p && p[2]) queueRemote(p[2], currentLang, { type: 'text', node: node });
          }
        }
        node = walker.nextNode();
      }

      var els = root.querySelectorAll('[placeholder], [title], [aria-label]');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (isSkippable(el)) continue;
        var rec = attrTrack.get(el);
        if (!rec) {
          rec = {};
          attrTrack.set(el, rec);
        }
        for (var j = 0; j < ATTR_NAMES.length; j++) {
          var attr = ATTR_NAMES[j];
          var val = el.getAttribute(attr);
          if (val === null) continue;
          var tRec = rec[attr];
          if (!tRec) {
            tRec = { orig: val, rendered: val };
            rec[attr] = tRec;
          } else if (val !== tRec.rendered) {
            tRec.orig = val;
            tRec.rendered = val;
          }
          var rAttr = resolveSync(tRec.orig, currentLang);
          if (val !== rAttr.text) {
            el.setAttribute(attr, rAttr.text);
          }
          tRec.rendered = rAttr.text;

          if (rAttr.needsRemote && currentLang !== 'en') {
            var pa = tRec.orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
            if (pa && pa[2]) queueRemote(pa[2], currentLang, { type: 'attr', el: el, attr: attr });
          }
        }
      }
    } finally {
      isApplying = false;
    }
  }

  function scheduleApply() {
    if (isApplying) return;
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(function () {
      rafId = null;
      applyTranslations();
    });
  }

  var observer = new MutationObserver(function () {
    if (!isApplying) {
      applyTranslations();
      scheduleApply();
    }
  });

  function startObserver() {
    if (document.documentElement) {
      document.documentElement.lang = currentLang;
    }
    if (document.body) {
      applyTranslations();
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }

  function setLang(next) {
    if (VALID_LANGS.indexOf(next) === -1) return;
    currentLang = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch (_) {}
    if (document.documentElement) {
      document.documentElement.lang = next;
    }
    applyTranslations();
    window.dispatchEvent(new CustomEvent('giveback:lang-changed', { detail: { lang: next } }));
  }

  global.GiveBackI18n = {
    VALID_LANGS: VALID_LANGS,
    LANGUAGE_LABELS: LANGUAGE_LABELS,
    LANGUAGE_NAMES: LANGUAGE_NAMES,
    getLang: function () { return currentLang; },
    setLang: setLang,
    t: function (text) { return translateText(text, currentLang); },
    applyTranslations: applyTranslations
  };
})(window);
