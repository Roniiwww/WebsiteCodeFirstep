export type Language = 'en' | 'sq' | 'mk';

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'EN',
  sq: 'SQ',
  mk: 'MK',
};

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  sq: 'Shqip',
  mk: 'Македонски',
};

const SQ_TRANSLATIONS: Record<string, string> = {
  // Navigation & Auth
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
  'Signed in as': 'I kyçur si',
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

  // Causes
  'All Causes': 'Të Gjitha Kauzat',
  'Hunger & Food Relief': 'Ndihmë Ushqimore & Kundër Urisë',
  'Animal Welfare': 'Mirëqenia e Kafshëve',
  'Youth & Education': 'Rinia & Arsimi',
  'Environment & Nature': 'Mjedisi & Natyra',
  'Senior & Disability Care': 'Kujdesi për të Moshuarit & Personat me Aftësi të Kufizuara',
  'Community & Neighbors': 'Komuniteti & Fqinjët',
  'Health & Wellness': 'Shëndeti & Mirëqenia',
  'Crisis & Disaster Relief': 'Ndihmë në Kriza & Fatkeqësi',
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
  'Causes That Matter': 'Kauza që Kanë Rëndësi',
  'Find Your Cause in Seconds': 'Gjej Kauzën Tënde në Sekonda',
  'Browse all opportunities': 'Shfleto të gjitha mundësitë',
  'Explore': 'Shfleto',
  'How GiveBack™ Works': 'Si Funksionon GiveBack™',
  'One Account to Give Help or Ask for Support': 'Një Llogari për të Dhënë Ndihmë ose për të Kërkuar Mbështetje',
  'Full guide & FAQ': 'Udhëzuesi i plotë & Pyetjet e Shpeshta',
  'For Volunteers': 'Për Vullnetarët',
  'Lend Your Time, Skills & Compassion': 'Dhuroni Kohën, Aftësitë dhe Dhembshurinë Tuaj',
  'Filter by cause, remote or in-person availability, or exact GPS distance.':
    'Filtro sipas kauzës, disponueshmërisë në distancë ose fizike, ose distancës së saktë GPS.',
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

  // Cookie Consent (Simple & Professional)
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
  'Support GiveBack™': 'Mbështet GiveBack™',
  'Fuel Community Action & Volunteer Rewards': 'Mbështet Veprimin Komunitar & Kryqin e Kuq Shqiptar',
  'Keep GiveBack™ 100% free for nonprofits and neighbors while supporting Albanian Red Cross relief efforts.':
    'Mbaje GiveBack™ 100% falas për komunitetet duke mbështetur drejtpërdrejt Kryqin e Kuq Shqiptar.',
  'Albanian Red Cross Fundraising Goal': 'Objektivi i Mbledhjes së Fondeve — Kryqi i Kuq Shqiptar',
  'Every donation brings our community closer to our €2,000 humanitarian relief target.':
    'Çdo donacion e afron komunitetin tonë më pranë objektivit humanitar prej 2,000 €.',
  'Goal: €2,000': 'Objektivi: 2,000 €',
  '1. Contribution Frequency': '1. Shpeshtësia e Kontributit',
  'One-Time Gift': 'Dhurim i Vetëm',
  'Monthly Supporter': 'Mbështetës Mujor',
  '2. Select Amount (EUR)': '2. Zgjidh Shumën (EUR)',
  'Custom': 'Tjetër',
  'Enter custom amount': 'Shkruaj shumën (EUR)',
  '3. Beneficiary Organization': '3. Organizata Përfituese',
  'Albanian Red Cross': 'Kryqi i Kuq Shqiptar',
  'Kryqi i Kuq Shqiptar — Humanitarian & Emergency Relief': 'Kryqi i Kuq Shqiptar — Ndihmë Humanitare & Emergjente',
  'Verified Partner': 'Partner i Verifikuar',
  '4. Your Information': '4. Të Dhënat Tuaja',
  'Give anonymously': 'Dhuro në mënyrë anonime',
  'Full Name *': 'Emri i Plotë *',
  'Full Name (Optional)': 'Emri i Plotë (Opsional)',
  'Email for Receipt *': 'Email për Faturën *',
  'Email for Receipt (Optional)': 'Email për Faturën (Opsional)',
  'Dedication or Note (Optional)': 'Dedikim ose Shënim (Opsional)',
  'Email me a copy of my receipt': 'Më dërgo një kopje të faturës me email',
  'Please enter a donation amount of at least €1.': 'Ju lutem vendosni një shumë donacioni prej të paktën €1.',
  'Please enter your name or select "Give anonymously".': 'Ju lutem shkruani emrin tuaj ose zgjidhni "Dhuro në mënyrë anonime".',
  'Please enter a valid email address for your receipt.': 'Ju lutem shkruani një adresë email të vlefshme për faturën.',
  'Recording Donation...': 'Duke regjistruar donacionin...',
  'Redirecting to Red Cross...': 'Duke ridrejtuar te Kryqi i Kuq...',
  'Reset Donations': 'Rivendos Donacionet',
  '4. Official Bank Transfer (IBAN)': '4. Transfertë Bankare Zyrtare (IBAN)',
  'Transfer 100% directly to Kryqi i Kuq Shqiptar via Raiffeisen Bank or Credins Bank.':
    'Transfero 100% drejtpërdrejt te Kryqi i Kuq Shqiptar përmes Raiffeisen Bank ose Credins Bank.',
  'Select Bank': 'Zgjidh Bankën',
  'Account Currency': 'Valuta e Llogarisë',
  'Beneficiary': 'Përfituesi',
  'Bank': 'Banka',
  'Account Number': 'Numri i Llogarisë',
  'SWIFT / BIC Code': 'Kodi SWIFT / BIC',
  'Payment Reference': 'Referenca e Pagesës',
  'Copy': 'Kopjo',
  'Copied': 'U Kopjua',
  'Copy IBAN': 'Kopjo IBAN',
  'IBAN Copied': 'IBAN u Kopjua',
  'Copy All Details': 'Kopjo të Gjitha Detajet',
  'All Details Copied': 'Detajet u Kopjuan',
  'Scan with Mobile Banking': 'Skano me Mobile Banking',
  'SEPA EUR QR pre-fills IBAN, SWIFT & amount': 'Kodi QR SEPA EUR plotëson automatikisht IBAN, SWIFT dhe shumën',
  'QR contains official IBAN & SWIFT details': 'Kodi QR përmban detajet zyrtare IBAN dhe SWIFT',
  'Verify official accounts on kksh.org.al': 'Verifiko llogaritë zyrtare në kksh.org.al',
  '5. Your Information (Optional)': '5. Të Dhënat Tuaja (Opsionale)',
  'Official Bank Transfer Slip': 'Fletëpagesë Zyrtare Bankare',
  'Use the official Albanian Red Cross bank details below in your mobile banking app or bank branch to complete your transfer.':
    'Përdorni detajet zyrtare bankare të Kryqit të Kuq Shqiptar më poshtë në aplikacionin tuaj bankar ose në degën bankare për të përfunduar transfertën.',
  'Donation Summary': 'Përmbledhja e Donacionit',
  'Allocated to': 'Alokuar për',
  'What Your Gift Makes Possible': 'Çfarë Bën të Mundur Dhurata Juaj',
  'Directly supports Albanian Red Cross humanitarian operations': 'Mbështet drejtpërdrejt operacionet humanitare të Kryqit të Kuq Shqiptar',
  'Keeps GiveBack™ 100% free for charities & families': 'E mban GiveBack™ 100% falas për organizatat & familjet',
  'Supports urgent neighborhood aid & emergency kits': 'Mbështet ndihmën urgjente në lagje & pakot e emergjencës',
  'See Volunteer Gift Card Store': 'Shiko Dyqanin e Kartave Dhuratë',
  'Where Every Euro Goes': 'Ku Shkon Çdo Euro',
  'Direct Community Supplies & Local Drives': 'Furnizime Direkte Komunitare & Nisma Lokale',
  'Volunteer Rewards & Gift Card Pool': 'Fondi i Shpërblimeve & Kartave Dhuratë për Vullnetarët',
  'Verification, Safety & Platform Hosting': 'Verifikimi, Siguria & Mirëmbajtja e Platformës',
  'Thank You for Your Generosity!': 'Faleminderit për Bujarinë Tuaj!',
  'Official Donation Receipt': 'Faturë Zyrtare e Donacionit',
  'Donor': 'Donatori',
  'Email': 'Email',
  'Amount': 'Shuma',
  'Selected Charity': 'Organizata Përfituese',
  'Date': 'Data',
  'Copy Receipt ID': 'Kopjo ID e Faturës',
  'Receipt ID Copied': 'ID u Kopjua',
  'Print / Save PDF': 'Printo / Ruaj PDF',
  'Make Another Donation': 'Bëj një Donacion Tjetër',
  'Goal Reached!': 'Objektivi u Arrit!',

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
  'Donate & Support Causes': 'Dhuro & Mbështet Kauzat',
  'Our Mission & Team': 'Misioni & Ekipi Ynë',
  'Copyright & Legal Notice': 'Njoftimi Ligjor & i Autorit',
  'Terms of Service': 'Kushtet e Shërbimit',
  'Privacy Policy & GDPR': 'Politika e Privatësisë & GDPR',
  'Contact & Support Center': 'Qendra e Kontaktit & Mbështetjes',
  'Get notified of urgent volunteer calls and community breakthroughs in your region.':
    'Njoftohuni për thirrjet urgjente vullnetare dhe arritjet komunitare në rajonin tuaj.',
  'Enter your email': 'Shkruani email-in tuaj',
  'Subscribe': 'Abonohu',
  'Partnered with Albanian Red Cross': 'Në partneritet me Kryqin e Kuq Shqiptar',
  'Vetted 501(c)(3) Charities': 'Organizata të Verifikuara',
  '256-Bit SSL Protection': 'Mbrojtje 256-Bit SSL',
  'Copyright Notice': 'E Drejta e Autorit',
  'Terms & Conditions': 'Kushtet e Përdorimit',
  'Privacy Policy': 'Politika e Privatësisë',
  'Security & DMCA': 'Siguria & DMCA',
  'Crafted with compassion &': 'Ndërtuar me dhembshuri &',
  'for communities worldwide.': 'për komunitetet mbarë botës.',

  // Opportunities / Dashboard / Store / SignUp / About / Modals common strings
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
};

const MK_TRANSLATIONS: Record<string, string> = {
  // Navigation & Auth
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
  'Signed in as': 'Најавени сте како',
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

  // Causes
  'All Causes': 'Сите Каузи',
  'Hunger & Food Relief': 'Храна и Помош при Глад',
  'Animal Welfare': 'Грижа за Животни',
  'Youth & Education': 'Млади и Образование',
  'Environment & Nature': 'Животна Средина и Природа',
  'Senior & Disability Care': 'Грижа за Стари и Лица со Попреченост',
  'Community & Neighbors': 'Заедница и Соседи',
  'Health & Wellness': 'Здравје и Благосостојба',
  'Crisis & Disaster Relief': 'Помош при Кризи и Катастрофи',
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
  'Causes That Matter': 'Каузи што Значат',
  'Find Your Cause in Seconds': 'Најди ја Твојата Кауза за Секунди',
  'Browse all opportunities': 'Разгледај ги сите можности',
  'Explore': 'Истражи',
  'How GiveBack™ Works': 'Како Функционира GiveBack™',
  'One Account to Give Help or Ask for Support': 'Еден Профил за Давање Помош или Барање Поддршка',
  'Full guide & FAQ': 'Целосен водич и ЧПП',
  'For Volunteers': 'За Волонтери',
  'Lend Your Time, Skills & Compassion': 'Подарете го Вашето Време, Вештини и Сочувство',
  'Filter by cause, remote or in-person availability, or exact GPS distance.':
    'Филтрирај по кауза, онлајн или физичко присуство, или точна GPS оддалеченост.',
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

  // Cookie Consent (Simple & Professional)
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
  'Support GiveBack™': 'Поддржи го GiveBack™',
  'Fuel Community Action & Volunteer Rewards': 'Поддржете ја Хуманоста и Црвениот Крст на Албанија',
  'Keep GiveBack™ 100% free for nonprofits and neighbors while supporting Albanian Red Cross relief efforts.':
    'Одржете го GiveBack™ 100% бесплатен додека директно ги поддржувате хуманитарните акции на Албанскиот Црвен Крст.',
  'Albanian Red Cross Fundraising Goal': 'Цел за Собирање Средства — Албански Црвен Крст',
  'Every donation brings our community closer to our €2,000 humanitarian relief target.':
    'Секоја донација нè доближува до нашата хуманитарна цел од 2.000 €.',
  'Goal: €2,000': 'Цел: 2.000 €',
  '1. Contribution Frequency': '1. Зачестеност на Донацијата',
  'One-Time Gift': 'Еднократна Донација',
  'Monthly Supporter': 'Месечен Поддржувач',
  '2. Select Amount (EUR)': '2. Изберете Износ (EUR)',
  'Custom': 'Друго',
  'Enter custom amount': 'Внесете износ (EUR)',
  '3. Beneficiary Organization': '3. Корисничка Организација',
  'Albanian Red Cross': 'Албански Црвен Крст',
  'Kryqi i Kuq Shqiptar — Humanitarian & Emergency Relief': 'Kryqi i Kuq Shqiptar — Хуманитарна и Итна Помош',
  'Verified Partner': 'Потврден Партнер',
  '4. Your Information': '4. Ваши Податоци',
  'Give anonymously': 'Донирај анонимно',
  'Full Name *': 'Име и Презиме *',
  'Full Name (Optional)': 'Име и Презиме (Опционално)',
  'Email for Receipt *': 'Е-пошта за Потврда *',
  'Email for Receipt (Optional)': 'Е-пошта за Потврда (Опционално)',
  'Dedication or Note (Optional)': 'Посвета или Забелешка (Опционално)',
  'Email me a copy of my receipt': 'Испрати ми копија од потврдата на е-пошта',
  'Please enter a donation amount of at least €1.': 'Ве молиме внесете износ од најмалку €1.',
  'Please enter your name or select "Give anonymously".': 'Ве молиме внесете го вашето име или изберете „Донирај анонимно“.',
  'Please enter a valid email address for your receipt.': 'Ве молиме внесете валидна е-пошта за вашата потврда.',
  'Recording Donation...': 'Се евидентира донацијата...',
  'Redirecting to Red Cross...': 'Пренасочување кон Црвениот Крст...',
  'Reset Donations': 'Ресетирај Донации',
  '4. Official Bank Transfer (IBAN)': '4. Официјален Банкарски Трансфер (IBAN)',
  'Transfer 100% directly to Kryqi i Kuq Shqiptar via Raiffeisen Bank or Credins Bank.':
    'Префрлете 100% директно до Црвениот Крст на Албанија преку Raiffeisen Bank или Credins Bank.',
  'Select Bank': 'Избери Банка',
  'Account Currency': 'Валута на Сметката',
  'Beneficiary': 'Примач',
  'Bank': 'Банка',
  'Account Number': 'Број на Сметка',
  'SWIFT / BIC Code': 'SWIFT / BIC Код',
  'Payment Reference': 'Цел на Дознака',
  'Copy': 'Копирај',
  'Copied': 'Копирано',
  'Copy IBAN': 'Копирај IBAN',
  'IBAN Copied': 'IBAN е Копиран',
  'Copy All Details': 'Копирај ги Сите Податоци',
  'All Details Copied': 'Сите Податоци се Копирани',
  'Scan with Mobile Banking': 'Скенирај со Мобилно Банкарство',
  'SEPA EUR QR pre-fills IBAN, SWIFT & amount': 'SEPA EUR QR кодот автоматски ги пополнува IBAN, SWIFT и износот',
  'QR contains official IBAN & SWIFT details': 'QR кодот ги содржи официјалните IBAN и SWIFT податоци',
  'Verify official accounts on kksh.org.al': 'Проверете ги официјалните сметки на kksh.org.al',
  '5. Your Information (Optional)': '5. Ваши Податоци (Опционално)',
  'Official Bank Transfer Slip': 'Официјална Уплатница за Трансфер',
  'Use the official Albanian Red Cross bank details below in your mobile banking app or bank branch to complete your transfer.':
    'Користете ги официјалните банкарски податоци на Албанскиот Црвен Крст подолу во вашата банкарска апликација или експозитура за да го завршите трансферот.',
  'Donation Summary': 'Преглед на Донацијата',
  'Allocated to': 'Наменето за',
  'What Your Gift Makes Possible': 'Што Овозможува Вашата Донација',
  'Directly supports Albanian Red Cross humanitarian operations': 'Директно ги поддржува хуманитарните операции на Албанскиот Црвен Крст',
  'Keeps GiveBack™ 100% free for charities & families': 'Го одржува GiveBack™ 100% бесплатен за организациите и семејствата',
  'Supports urgent neighborhood aid & emergency kits': 'Поддржува итна помош и пакети за прва помош',
  'See Volunteer Gift Card Store': 'Погледни ја Продавницата за Подарок Картички',
  'Where Every Euro Goes': 'Каде Оди Секое Евро',
  'Direct Community Supplies & Local Drives': 'Директни Набавки за Заедницата и Локални Акции',
  'Volunteer Rewards & Gift Card Pool': 'Фонд за Награди и Подарок Картички за Волонтери',
  'Verification, Safety & Platform Hosting': 'Верификација, Безбедност и Одржување на Платформата',
  'Thank You for Your Generosity!': 'Ви Благодариме за Вашата Великодушност!',
  'Official Donation Receipt': 'Официјална Потврда за Донација',
  'Donor': 'Донатор',
  'Email': 'Е-пошта',
  'Amount': 'Износ',
  'Selected Charity': 'Избрана Организација',
  'Date': 'Датум',
  'Copy Receipt ID': 'Копирај Број на Потврда',
  'Receipt ID Copied': 'Бројот е Копиран',
  'Print / Save PDF': 'Печати / Зачувај PDF',
  'Make Another Donation': 'Направи Нова Донација',
  'Goal Reached!': 'Целта е Постигната!',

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
  'Donate & Support Causes': 'Донирај и Поддржи Каузи',
  'Our Mission & Team': 'Наша Мисија и Тим',
  'Copyright & Legal Notice': 'Авторски Права и Правно Известување',
  'Terms of Service': 'Услови за Користење',
  'Privacy Policy & GDPR': 'Политика за Приватност и GDPR',
  'Contact & Support Center': 'Центар за Контакт и Поддршка',
  'Get notified of urgent volunteer calls and community breakthroughs in your region.':
    'Добивајте известувања за итни волонтерски повици во вашиот регион.',
  'Enter your email': 'Внесете ја вашата е-пошта',
  'Subscribe': 'Претплати се',
  'Partnered with Albanian Red Cross': 'Во партнерство со Албанскиот Црвен Крст',
  'Vetted 501(c)(3) Charities': 'Проверени Организации',
  '256-Bit SSL Protection': '256-Bit SSL Заштита',
  'Copyright Notice': 'Авторски Права',
  'Terms & Conditions': 'Услови и Правила',
  'Privacy Policy': 'Политика за Приватност',
  'Security & DMCA': 'Безбедност и DMCA',
  'Crafted with compassion &': 'Создадено со сочувство и',
  'for communities worldwide.': 'за заедниците ширум светот.',

  // Opportunities / Dashboard / Store / SignUp / About / Modals common strings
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
};

export const STATIC_TRANSLATIONS: Record<Exclude<Language, 'en'>, Record<string, string>> = {
  sq: SQ_TRANSLATIONS,
  mk: MK_TRANSLATIONS,
};

const LOWERCASE_INDEX: Record<Exclude<Language, 'en'>, Map<string, string>> = {
  sq: new Map(Object.entries(SQ_TRANSLATIONS).map(([k, v]) => [k.toLowerCase(), v])),
  mk: new Map(Object.entries(MK_TRANSLATIONS).map(([k, v]) => [k.toLowerCase(), v])),
};

function translateDynamicPatterns(trimmed: string, lang: Exclude<Language, 'en'>): string | null {
  let m: RegExpMatchArray | null;

  // Donate CTA button: "Donate €25.00" or "Donate €25.00 / mo"
  if ((m = trimmed.match(/^Donate €([\d,.]+)( \/ mo)?$/i))) {
    const amt = m[1];
    const monthly = Boolean(m[2]);
    if (lang === 'sq') return `Dhuro €${amt}${monthly ? ' / muaj' : ''}`;
    return `Донирај €${amt}${monthly ? ' / месечно' : ''}`;
  }

  // Goal progress summary: "€250 raised of €2,000 goal"
  if ((m = trimmed.match(/^€([\d,.]+) raised of €([\d,.]+) goal$/i))) {
    if (lang === 'sq') return `€${m[1]} të mbledhura nga objektivi €${m[2]}`;
    return `€${m[1]} собрани од целта €${m[2]}`;
  }

  // Remaining to goal: "€1,750 remaining to reach goal"
  if ((m = trimmed.match(/^€([\d,.]+) remaining to reach goal$/i))) {
    if (lang === 'sq') return `€${m[1]} të mbetura për të arritur objektivin`;
    return `Преостануваат €${m[1]} до целта`;
  }

  // Donation count: "3 contributions recorded" / "1 contribution recorded"
  if ((m = trimmed.match(/^(\d+) contributions? recorded$/i))) {
    const n = Number(m[1]);
    if (lang === 'sq') return n === 1 ? '1 kontribut i regjistruar' : `${n} kontribute të regjistruara`;
    return n === 1 ? '1 евидентирана донација' : `${n} евидентирани донации`;
  }

  // "501(c)(3)" / "One-time" / "/ month"
  if (trimmed === '/ month') {
    return lang === 'sq' ? '/ muaj' : '/ месечно';
  }
  if (trimmed === '(One-time)') {
    return lang === 'sq' ? '(Një herë)' : '(Еднократно)';
  }

  // "50+ credits" or "120 cr"
  if ((m = trimmed.match(/^(\d[\d,]*) cr$/i))) {
    return lang === 'sq' ? `${m[1]} kr` : `${m[1]} кр`;
  }
  if ((m = trimmed.match(/^(\d[\d,]*) credits$/i))) {
    return lang === 'sq' ? `${m[1]} kredite` : `${m[1]} кредити`;
  }

  // "3 of 10 spots filled" / "4 spots left"
  if ((m = trimmed.match(/^(\d+) of (\d+) spots filled$/i))) {
    if (lang === 'sq') return `${m[1]} nga ${m[2]} vende të plotësuara`;
    return `${m[1]} од ${m[2]} места пополнети`;
  }
  if ((m = trimmed.match(/^(\d+) spots left$/i))) {
    if (lang === 'sq') return `${m[1]} vende të lira`;
    return `${m[1]} слободни места`;
  }

  return null;
}

export function translateText(text: string, lang: Language): string {
  if (lang === 'en' || !text) return text;
  const parts = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!parts) return text;
  const [, lead, core, trail] = parts;
  if (!core) return text;

  const exact = STATIC_TRANSLATIONS[lang][core];
  if (exact) return `${lead}${exact}${trail}`;

  const byLower = LOWERCASE_INDEX[lang].get(core.toLowerCase());
  if (byLower) return `${lead}${byLower}${trail}`;

  const dyn = translateDynamicPatterns(core, lang);
  if (dyn) return `${lead}${dyn}${trail}`;

  return text;
}
