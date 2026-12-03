// Complete EN / SQ / MK translation engine & live DOM translator
(function (global) {
  'use strict';

  var LANG_STORAGE_KEY = 'giveback_lang_v1';
  var DYN_CACHE_KEY = 'giveback_dyn_i18n_v3';
  var VALID_LANGS = ['en', 'sq', 'mk'];

  var LANGUAGE_LABELS = { en: 'EN', sq: 'SQ', mk: 'MK' };
  var LANGUAGE_NAMES = { en: 'English', sq: 'Shqip', mk: 'Македонски' };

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

    // Cookie Consent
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
      'Mban mend gjuhën e zgjedhur (Anglisht, Shqip, Maqedonisht), filtrat dhe mundësitë e ruajtura.',
    'Performance & Analytics': 'Performanca & Analitika',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Ofron statistika anonime dhe të përmbledhura për të përmirësuar reagimin ndaj nevojave urgjente.',
    'Cancel': 'Anulo',
    'Close': 'Mbyll',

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
    'Search roles, causes, cities (e.g. Skopje)...': 'Kërko role, qëllime, qytete (p.sh. Shkup)...',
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
    'Children Relief & Education Programs': 'Programe Ndihme & Arsimi për Fëmijë',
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
    'Create Free Account': 'Krijo Llogari Falas',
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

    // Cookie Consent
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
      'Го памети избраниот јазик (англиски, албански, македонски), филтрите и зачуваните можности.',
    'Performance & Analytics': 'Перформанси и Аналитика',
    'Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.':
      'Обезбедува анонимна статистика за побрзо одговарање на итните потреби на заедницата.',
    'Cancel': 'Откажи',
    'Close': 'Затвори',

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
    'Create Free Account': 'Создај Бесплатен Профил',
    'Forgot password?': 'Заборавена лозинка?',
    'Contact GiveBack': 'Контактирај го GiveBack',
    'Send Message': 'Испрати Порака',
    'Community Impact Stories': 'Приказни за Влијанието во Заедницата',
    'Legal, Terms & Privacy': 'Правно, Услови и Приватност'
  };

  var STATIC_TRANSLATIONS = { sq: SQ_TRANSLATIONS, mk: MK_TRANSLATIONS };
  var LOWERCASE_INDEX = {
    sq: new Map(Object.entries(SQ_TRANSLATIONS).map(function (kv) { return [kv[0].toLowerCase(), kv[1]]; })),
    mk: new Map(Object.entries(MK_TRANSLATIONS).map(function (kv) { return [kv[0].toLowerCase(), kv[1]]; }))
  };

  function translateDynamicPatterns(trimmed, lang) {
    var m;
    if ((m = trimmed.match(/^(\d[\d,]*) cr$/i))) {
      return lang === 'sq' ? m[1] + ' kr' : m[1] + ' кр';
    }
    if ((m = trimmed.match(/^(\d[\d,]*) credits$/i))) {
      return lang === 'sq' ? m[1] + ' kredite' : m[1] + ' кредити';
    }
    if ((m = trimmed.match(/^(\d+) of (\d+) spots filled$/i))) {
      return lang === 'sq'
        ? m[1] + ' nga ' + m[2] + ' vende të plotësuara'
        : m[1] + ' од ' + m[2] + ' места пополнети';
    }
    if ((m = trimmed.match(/^(\d+) spots left$/i))) {
      return lang === 'sq' ? m[1] + ' vende të lira' : m[1] + ' слободни места';
    }
    if ((m = trimmed.match(/^(\d+) Volunteers$/i))) {
      return lang === 'sq' ? m[1] + ' Vullnetarë' : m[1] + ' Волонтери';
    }
    if ((m = trimmed.match(/^(\d+) Hours$/i))) {
      return lang === 'sq' ? m[1] + ' Orë' : m[1] + ' Часови';
    }
    if ((m = trimmed.match(/^(\d+) active listings$/i))) {
      return lang === 'sq' ? m[1] + ' listime aktive' : m[1] + ' активни огласи';
    }
    if ((m = trimmed.match(/^Showing (\d+) opportunities$/i))) {
      return lang === 'sq' ? 'Duke shfaqur ' + m[1] + ' mundësi' : 'Прикажани ' + m[1] + ' можности';
    }
    if ((m = trimmed.match(/^Discover (\d+) ways to lend a hand in your city or anywhere in the world\.$/i))) {
      return lang === 'sq'
        ? 'Zbulo ' + m[1] + ' mënyra për të ndihmuar në qytetin tënd ose kudo në botë.'
        : 'Откријте ' + m[1] + ' начини да помогнете во вашиот град или каде било во светот.';
    }
    if ((m = trimmed.match(/^Donate Now via (.+)$/i))) {
      var pName = translateText(m[1], lang);
      return lang === 'sq' ? 'Dhuro Tani përmes ' + pName : 'Донирај Сега преку ' + pName;
    }
    if ((m = trimmed.match(/^Need (\d+) more credits$/i))) {
      return lang === 'sq' ? 'Duhen edhe ' + m[1] + ' kredite' : 'Потребни се уште ' + m[1] + ' кредити';
    }
    if ((m = trimmed.match(/^Redeem for (\d+) Credits$/i))) {
      return lang === 'sq' ? 'Shkëmbe për ' + m[1] + ' Kredite' : 'Искористи за ' + m[1] + ' Кредити';
    }
    if ((m = trimmed.match(/^My Applications \((\d+)\)$/i))) {
      return lang === 'sq' ? 'Aplikimet e Mia (' + m[1] + ')' : 'Мои Апликации (' + m[1] + ')';
    }
    if ((m = trimmed.match(/^My Posts \((\d+)\)$/i))) {
      return lang === 'sq' ? 'Postimet e Mia (' + m[1] + ')' : 'Мои Објави (' + m[1] + ')';
    }
    if ((m = trimmed.match(/^Store \((\d+) Credits\)$/i))) {
      return lang === 'sq' ? 'Dyqani (' + m[1] + ' Kredite)' : 'Продавница (' + m[1] + ' Кредити)';
    }
    if ((m = trimmed.match(/^(\d+) confirmed volunteers • (\d+) spots remaining$/i))) {
      return lang === 'sq'
        ? m[1] + ' vullnetarë të konfirmuar • ' + m[2] + ' vende të mbetura'
        : m[1] + ' потврдени волонтери • ' + m[2] + ' преостанати места';
    }
    if ((m = trimmed.match(/^Posted on (.+)$/i))) {
      return lang === 'sq' ? 'Publikuar më ' + m[1] : 'Објавено на ' + m[1];
    }
    if ((m = trimmed.match(/^Target ([\d.]+) hrs unlocks (\d+)\+ store credits \(1 hr = 10 credits\)$/i))) {
      return lang === 'sq'
        ? 'Objektivi ' + m[1] + ' orë zhbllokon ' + m[2] + '+ kredite në dyqan (1 orë = 10 kredite)'
        : 'Целта од ' + m[1] + ' часа отклучува ' + m[2] + '+ кредити (1 час = 10 кредити)';
    }
    if ((m = trimmed.match(/^Load More Opportunities \(Showing (\d+) of (\d+)\)$/i))) {
      return lang === 'sq'
        ? 'Ngarko Më Shumë Mundësi (Duke shfaqur ' + m[1] + ' nga ' + m[2] + ')'
        : 'Вчитај Повеќе Можности (Прикажани ' + m[1] + ' од ' + m[2] + ')';
    }
    if ((m = trimmed.match(/^Logged Hours: ([\d.]+) \/ ([\d.]+) hrs$/i))) {
      return lang === 'sq'
        ? 'Orët e Regjistruara: ' + m[1] + ' / ' + m[2] + ' orë'
        : 'Евидентирани Часови: ' + m[1] + ' / ' + m[2] + ' часа';
    }
    if ((m = trimmed.match(/^(\d+) credits earned$/i))) {
      return lang === 'sq' ? m[1] + ' kredite të fituara' : m[1] + ' заработени кредити';
    }
    if ((m = trimmed.match(/^([\d.]+) hrs logged$/i))) {
      return lang === 'sq' ? m[1] + ' orë të regjistruara' : m[1] + ' евидентирани часа';
    }
    if ((m = trimmed.match(/^([\d.]+) hrs$/i))) {
      return lang === 'sq' ? m[1] + ' orë' : m[1] + ' ч.';
    }
    return null;
  }

  function translateText(text, lang) {
    if (lang === 'en' || !text) return text;
    var parts = String(text).match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!parts) return text;
    var lead = parts[1], core = parts[2], trail = parts[3];
    if (!core) return text;

    var exact = STATIC_TRANSLATIONS[lang][core];
    if (exact) return lead + exact + trail;

    var byLower = LOWERCASE_INDEX[lang].get(core.toLowerCase());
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
    if (nav.indexOf('sq') === 0) return 'sq';
    if (nav.indexOf('mk') === 0) return 'mk';
    return 'en';
  }

  var currentLang = detectInitialLang();
  var textTrack = new WeakMap();
  var attrTrack = new WeakMap();
  var dynCache = (function () {
    try {
      var raw = sessionStorage.getItem(DYN_CACHE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return {
        sq: parsed && parsed.sq ? parsed.sq : {},
        mk: parsed && parsed.mk ? parsed.mk : {}
      };
    } catch (_) {
      return { sq: {}, mk: {} };
    }
  })();
  var inflight = new Map();
  var pendingNodes = new Map();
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
    en: 1, sq: 1, mk: 1, english: 1, shqip: 1, 'македонски': 1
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

  function queueRemote(core, targetLang, txtNode) {
    var key = targetLang + '::' + core;
    var waiters = pendingNodes.get(key);
    if (!waiters) {
      waiters = new Set();
      pendingNodes.set(key, waiters);
    }
    waiters.add(txtNode);
    if (inflight.has(key)) return;

    var req = fetch(
      'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
        encodeURIComponent(targetLang) +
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
        var set = pendingNodes.get(key);
        pendingNodes.delete(key);
        if (!translatedCore) return;
        if (!dynCache[targetLang]) dynCache[targetLang] = {};
        dynCache[targetLang][core] = translatedCore;
        saveDynCache();

        if (currentLang !== targetLang || !set) return;
        isApplying = true;
        try {
          set.forEach(function (node) {
            if (!node.isConnected) return;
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
            if (p && p[2]) queueRemote(p[2], currentLang, node);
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
