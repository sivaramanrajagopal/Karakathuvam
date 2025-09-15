import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, Zap, MessageCircle, BookOpen, Sparkles, Clock, 
  TrendingUp, EyeOff, Home, User, DollarSign, MessageSquare, 
  Baby, Shield, Users2, Skull, GraduationCap, Briefcase, 
  Gift, Plane, Star, Heart, Crown, Brain, Target, CheckCircle, 
  ChevronRight, ChevronDown, LayoutGrid, Award, Calculator,
  Eye, Settings, Compass, ArrowRight
} from 'lucide-react';

const VedicAstrologyApp = () => {
  // Type assertion helper
  const getZodiacSign = (key: string) => (zodiacSigns as any)[key];
  const getPlanetData = (key: string) => (planetData as any)[key];
  const getHouseData = (key: string | number) => (housesData as any)[key];
  const getPlanetIcon = (key: string) => (planetIcons as any)[key];
  const getHouseIcon = (key: string) => (houseIcons as any)[key];
  const getPlanetaryStrength = (key: string) => (planetaryStrengths as any)[key];
  const getHouseLordship = (ascendant: string, house: number) => (houseLordships as any)[ascendant][house];
  
  const [selectedSection, setSelectedSection] = useState('planets');
  const [selectedPlanet, setSelectedPlanet] = useState('sun');
  const [selectedHouse, setSelectedHouse] = useState(1);
  const [selectedSign, setSelectedSign] = useState('aries');
  const [selectedAscendant, setSelectedAscendant] = useState('aries');
  const [studyMode, setStudyMode] = useState('learn');
  const [expandedSections, setExpandedSections] = useState({});
  const [userAnswers, setUserAnswers] = useState({});
  const [completedPlanets, setCompletedPlanets] = useState(new Set());
  const [completedHouses, setCompletedHouses] = useState(new Set());
  const [completedSigns, setCompletedSigns] = useState(new Set());
  const [selectedMatrixPlanet, setSelectedMatrixPlanet] = useState('sun');
  const [selectedMatrixHouse, setSelectedMatrixHouse] = useState(1);
  const [selectedStrengthPlanet, setSelectedStrengthPlanet] = useState('sun');
  const [selectedStrengthSign, setSelectedStrengthSign] = useState('aries');
  const [language, setLanguage] = useState('english'); // 'english' or 'tamil'

  // Tamil Translations
  const tamilTranslations = {
    // Navigation
    planets: 'கிரகங்கள்',
    houses: 'வீடுகள்',
    signs: 'ராசிகள்',
    strengths: 'பலம்',
    aspects: 'திருஷ்டி',
    lordships: 'அதிபதிகள்',
    matrix: 'அணி',
    
    // Common terms
    learn: 'கற்றல்',
    practice: 'பயிற்சி',
    complete: 'முடிந்தது',
    next: 'அடுத்து',
    previous: 'முந்தைய',
    home: 'முகப்பு',
    settings: 'அமைப்புகள்',
    
    // Planets
    sun: 'சூரியன்',
    moon: 'சந்திரன்',
    mars: 'செவ்வாய்',
    mercury: 'புதன்',
    jupiter: 'வியாழன்',
    venus: 'வெள்ளி',
    saturn: 'சனி',
    rahu: 'ராகு',
    ketu: 'கேது',
    
    // Elements
    fire: 'நெருப்பு',
    earth: 'நிலம்',
    air: 'காற்று',
    water: 'நீர்',
    
    // Qualities
    movable: 'சரம்',
    fixed: 'ஸ்திரம்',
    dual: 'உபயம்',
    
    // Houses
    firstHouse: 'முதல் வீடு',
    secondHouse: 'இரண்டாம் வீடு',
    thirdHouse: 'மூன்றாம் வீடு',
    fourthHouse: 'நான்காம் வீடு',
    fifthHouse: 'ஐந்தாம் வீடு',
    sixthHouse: 'ஆறாம் வீடு',
    seventhHouse: 'ஏழாம் வீடு',
    eighthHouse: 'எட்டாம் வீடு',
    ninthHouse: 'ஒன்பதாம் வீடு',
    tenthHouse: 'பத்தாம் வீடு',
    eleventhHouse: 'பதினொன்றாம் வீடு',
    twelfthHouse: 'பன்னிரண்டாம் வீடு',
    
    // Signs
    aries: 'மேஷம்',
    taurus: 'ரிஷபம்',
    gemini: 'மிதுனம்',
    cancer: 'கடகம்',
    leo: 'சிம்மம்',
    virgo: 'கன்னி',
    libra: 'துலாம்',
    scorpio: 'விருச்சிகம்',
    sagittarius: 'தனுசு',
    capricorn: 'மகரம்',
    aquarius: 'கும்பம்',
    pisces: 'மீனம்',
    
    // Common phrases
    selectPlanet: 'கிரகத்தைத் தேர்ந்தெடுக்கவும்',
    selectHouse: 'வீட்டைத் தேர்ந்தெடுக்கவும்',
    selectSign: 'ராசியைத் தேர்ந்தெடுக்கவும்',
    practiceQuestions: 'பயிற்சி கேள்விகள்',
    correctAnswer: 'சரியான பதில்',
    wrongAnswer: 'தவறான பதில்',
    explanation: 'விளக்கம்',
    tryAgain: 'மீண்டும் முயற்சிக்கவும்',
    wellDone: 'நன்றாக செய்தீர்கள்!',
    
    // Main title
    mainTitle: 'முழுமையான வேத ஜோதிட மாஸ்டரி',
    subtitle: '9 கிரகங்கள் • 12 வீடுகள் • 12 ராசிகள் • பலம் • திருஷ்டி • அதிபதிகள்',
    description: 'ஜோதிடத்தின் முழுமையான அமைப்பை மாஸ்டர் செய்யுங்கள்',
    
    // Planet names with Tamil
    sunName: 'சூரியன் (சூர்யா)',
    moonName: 'சந்திரன் (சந்திரா)',
    marsName: 'செவ்வாய் (மங்களா)',
    mercuryName: 'புதன் (புதன்)',
    jupiterName: 'வியாழன் (குரு)',
    venusName: 'வெள்ளி (சுக்ரா)',
    saturnName: 'சனி (சனி)',
    rahuName: 'ராகு (ராகு)',
    ketuName: 'கேது (கேது)',
    
    // House names
    houseNames: {
      1: 'முதல் வீடு (லக்னம்)',
      2: 'இரண்டாம் வீடு (தன வீடு)',
      3: 'மூன்றாம் வீடு (சகோதர வீடு)',
      4: 'நான்காம் வீடு (மாதா வீடு)',
      5: 'ஐந்தாம் வீடு (புத்திர வீடு)',
      6: 'ஆறாம் வீடு (அரி வீடு)',
      7: 'ஏழாம் வீடு (கலத்ர வீடு)',
      8: 'எட்டாம் வீடு (ஆயுள் வீடு)',
      9: 'ஒன்பதாம் வீடு (பக்தி வீடு)',
      10: 'பத்தாம் வீடு (கர்ம வீடு)',
      11: 'பதினொன்றாம் வீடு (லாப வீடு)',
      12: 'பன்னிரண்டாம் வீடு (வியய வீடு)'
    },
    
    // Sign names with Tamil
    signNames: {
      aries: 'மேஷம் (மேஷ)',
      taurus: 'ரிஷபம் (வ்ருஷப)',
      gemini: 'மிதுனம் (மிதுன)',
      cancer: 'கடகம் (கரக)',
      leo: 'சிம்மம் (சிம்ம)',
      virgo: 'கன்னி (கன்யா)',
      libra: 'துலாம் (துலா)',
      scorpio: 'விருச்சிகம் (வ்ருச்சிக)',
      sagittarius: 'தனுசு (தனுஷ்)',
      capricorn: 'மகரம் (மகர)',
      aquarius: 'கும்பம் (கும்ப)',
      pisces: 'மீனம் (மீன)'
    },
    
    // Additional UI elements
    select: 'தேர்ந்தெடுக்கவும்',
    choose: 'தேர்வு செய்யவும்',
    click: 'கிளிக் செய்யவும்',
    view: 'பார்க்கவும்',
    show: 'காட்டு',
    hide: 'மறைக்கவும்',
    start: 'தொடங்கு',
    stop: 'நிறுத்து',
    reset: 'மீட்டமை',
    clear: 'அழிக்கவும்',
    save: 'சேமிக்கவும்',
    load: 'ஏற்று',
    submit: 'சமர்ப்பிக்கவும்',
    cancel: 'ரத்து செய்',
    ok: 'சரி',
    yes: 'ஆம்',
    no: 'இல்லை',
    back: 'பின்',
    forward: 'முன்',
    menu: 'பட்டியல்',
    options: 'விருப்பங்கள்',
    help: 'உதவி',
    about: 'பற்றி',
    close: 'மூடு',
    open: 'திறக்கவும்',
    add: 'சேர்க்கவும்',
    remove: 'நீக்கு',
    edit: 'திருத்து',
    delete: 'நீக்கு',
    update: 'புதுப்பிக்கவும்',
    refresh: 'புதுப்பிக்கவும்',
    search: 'தேடு',
    filter: 'வடிகட்டு',
    sort: 'வரிசைப்படுத்து',
    all: 'அனைத்தும்',
    none: 'எதுவுமில்லை',
    more: 'மேலும்',
    less: 'குறைவாக',
    details: 'விவரங்கள்',
    summary: 'சுருக்கம்',
    overview: 'கண்ணோட்டம்',
    info: 'தகவல்',
    warning: 'எச்சரிக்கை',
    error: 'பிழை',
    success: 'வெற்றி',
    loading: 'ஏற்றுகிறது',
    please: 'தயவுசெய்து',
    wait: 'காத்திருக்கவும்',
    ready: 'தயார்',
    done: 'முடிந்தது',
    finished: 'முடிந்தது',
    incomplete: 'முழுமையற்றது',
    active: 'செயலில்',
    inactive: 'செயலற்றது',
    enabled: 'இயக்கப்பட்டது',
    disabled: 'முடக்கப்பட்டது',
    on: 'இயக்கு',
    off: 'முடக்கு',
    true: 'உண்மை',
    false: 'பொய்',
    
    // Study related
    study: 'படிப்பு',
    quiz: 'வினாடி வினா',
    test: 'தேர்வு',
    exam: 'தேர்வு',
    score: 'மதிப்பெண்',
    points: 'புள்ளிகள்',
    level: 'நிலை',
    grade: 'தரம்',
    progress: 'முன்னேற்றம்',
    status: 'நிலை',
    mode: 'முறை',
    type: 'வகை',
    category: 'வகை',
    section: 'பிரிவு',
    chapter: 'அத்தியாயம்',
    lesson: 'பாடம்',
    topic: 'தலைப்பு',
    subject: 'பாடம்',
    theme: 'தீம்',
    style: 'பாணி',
    format: 'வடிவம்',
    size: 'அளவு',
    color: 'நிறம்',
    shape: 'வடிவம்',
    position: 'நிலை',
    location: 'இடம்',
    direction: 'திசை',
    speed: 'வேகம்',
    time: 'நேரம்',
    date: 'தேதி',
    year: 'ஆண்டு',
    month: 'மாதம்',
    day: 'நாள்',
    hour: 'மணி',
    minute: 'நிமிடம்',
    second: 'வினாடி',
    week: 'வாரம்',
    weekend: 'வார இறுதி',
    holiday: 'விடுமுறை',
    vacation: 'விடுமுறை',
    break: 'இடைவேளை',
    rest: 'ஓய்வு',
    sleep: 'தூக்கம்',
    wake: 'விழித்தெழு',
    eat: 'சாப்பிடு',
    drink: 'குடி',
    work: 'வேலை',
    play: 'விளையாடு',
    read: 'படி',
    write: 'எழுது',
    speak: 'பேசு',
    listen: 'கேள்',
    watch: 'பார்',
    see: 'பார்',
    look: 'பார்',
    find: 'கண்டுபிடி',
    discover: 'கண்டுபிடி',
    explore: 'ஆராய்',
    investigate: 'விசாரணை செய்',
    research: 'ஆராய்ச்சி',
    analyze: 'பகுப்பாய்வு செய்',
    compare: 'ஒப்பிடு',
    contrast: 'எதிரிடு',
    evaluate: 'மதிப்பிடு',
    judge: 'தீர்ப்பளி',
    decide: 'முடிவு செய்',
    pick: 'தேர்ந்தெடு',
    take: 'எடு',
    give: 'கொடு',
    send: 'அனுப்பு',
    receive: 'பெறு',
    get: 'பெறு',
    put: 'வை',
    place: 'வை',
    move: 'நகர்த்து',
    go: 'போ',
    come: 'வா',
    leave: 'விடு',
    arrive: 'வருகை',
    depart: 'புறப்படு',
    begin: 'தொடங்கு',
    end: 'முடிவு',
    finish: 'முடி',
    pause: 'இடைநிறுத்து',
    continue: 'தொடர்',
    resume: 'மீண்டும் தொடங்கு',
    repeat: 'மீண்டும்',
    redo: 'மீண்டும் செய்',
    undo: 'மீண்டும் செய்',
    include: 'சேர்',
    exclude: 'விலக்கு',
    accept: 'ஏற்கவும்',
    reject: 'நிராகரி',
    approve: 'அனுமதி',
    disapprove: 'அனுமதிக்க வேண்டாம்',
    like: 'விரும்பு',
    dislike: 'விரும்ப வேண்டாம்',
    love: 'காதலி',
    hate: 'வெறுக்கிறேன்',
    want: 'வேண்டும்',
    need: 'தேவை',
    must: 'வேண்டும்',
    should: 'வேண்டும்',
    could: 'முடியும்',
    would: 'வேண்டும்',
    can: 'முடியும்',
    will: 'வேண்டும்',
    shall: 'வேண்டும்',
    may: 'முடியும்',
    might: 'முடியும்',
    have: 'வேண்டும்',
    has: 'வேண்டும்',
    had: 'வேண்டும்',
    do: 'செய்',
    does: 'செய்கிறது',
    did: 'செய்தது',
    am: 'நான்',
    is: 'ஆகும்',
    are: 'ஆகும்',
    was: 'இருந்தது',
    were: 'இருந்தன',
    be: 'இரு',
    been: 'இருந்தது',
    being: 'இருக்கிறது',
    // Missing translations for zodiac signs
    honest: 'நேர்மையான',
    religious: 'மத',
    thighs: 'துடையெலும்பு',
    hips: 'இடுப்பு',
    liver: 'கல்லீரல்',
    teaching: 'கற்பித்தல்',
    travel: 'பயணம்',
    religion: 'மதம்',
    optimism: 'நம்பிக்கை',
    philosophy: 'தத்துவம்',
    adventure: 'சாகசம்',
    recklessness: 'அவசரம்',
    exaggeration: 'மிகைப்படுத்துதல்',
    restlessness: 'அமைதியின்மை',
    ambitious: 'பேராசை',
    disciplined: 'கட்டுப்பாடு',
    practical: 'நடைமுறை',
    traditional: 'பாரம்பரிய',
    responsible: 'பொறுப்பு',
    bones: 'எலும்புகள்',
    business: 'வணிகம்',
    government: 'அரசு',
    ambition: 'பேராசை',
    discipline: 'கட்டுப்பாடு',
    responsibility: 'பொறுப்பு',
    pessimism: 'நம்பிக்கையின்மை',
    humanitarian: 'மனிதநேய',
    independent: 'சுதந்திர',
    innovative: 'புதுமை',
    eccentric: 'வித்தியாசமான',
    friendly: 'நட்பு',
    detached: 'விடுபட்ட',
    independence: 'சுதந்திரம்',
    spiritual: 'ஆன்மீக',
    compassionate: 'கருணை',
    artistic: 'கலை',
    dreamy: 'கனவு',
    intuitive: 'உள்ளுணர்வு',
    escapist: 'தப்பிக்கும்',
    healthcare: 'ஆரோக்கிய பராமரிப்பு',
    spirituality: 'ஆன்மீகம்',
    compassion: 'கருணை',
    creativity: 'படைப்பாற்றல்',
    escapism: 'தப்பிக்கும்',
    confusion: 'குழப்பம்',
    victimization: 'பலியாகுதல்',
    arts: 'கலைகள்',
    
    // Additional missing translations
    dramatic: 'நாடக',
    generous: 'தாராள',
    pride: 'பெருமை',
    creative: 'படைப்பு',
    heart: 'இதயம்',
    spine: 'முதுகெலும்பு',
    entertainment: 'பொழுதுபோக்கு',
    politics: 'அரசியல்',
    management: 'மேலாண்மை',
    leadership: 'தலைமை',
    confident: 'நம்பிக்கை',
    ego: 'அகங்காரம்',
    arrogance: 'கம்பீரம்',
    domination: 'ஆதிக்கம்',
    perfectionist: 'பரிபூரணவாதி',
    analytical: 'பகுப்பாய்வு',
    serviceOriented: 'சேவை சார்ந்த',
    critical: 'விமர்சன',
    healthConscious: 'ஆரோக்கிய உணர்வு',
    abdomen: 'வயிறு',
    intestines: 'குடல்',
    digestiveSystem: 'செரிமான அமைப்பு',
    accounting: 'கணக்கியல்',
    service: 'சேவை',
    analysis: 'பகுப்பாய்வு',
    organization: 'அமைப்பு',
    perfectionism: 'பரிபூரணவாதம்',
    criticism: 'விமர்சனம்',
    worry: 'கவலை',
    diplomatic: 'தூதுவ',
    balanced: 'சமநிலை',
    indecisive: 'முடிவெடுக்க முடியாத',
    charming: 'மயக்கும்',
    justiceSeeking: 'நீதி தேடும்',
    lowerBack: 'கீழ் முதுகு',
    kidneys: 'சிறுநீரகங்கள்',
    lumbar: 'முதுகெலும்பு',
    law: 'சட்டம்',
    diplomacy: 'தூதுவம்',
    fashion: 'ஃபேஷன்',
    balance: 'சமநிலை',
    aesthetics: 'அழகியல்',
    indecision: 'முடிவெடுக்க முடியாமை',
    dependency: 'சார்பு',
    superficiality: 'மேலோட்டம்',
    intense: 'தீவிர',
    mysterious: 'மர்ம',
    transformative: 'மாற்றும்',
    passionate: 'ஆர்வ',
    secretive: 'ரகசிய',
    powerful: 'சக்திவாய்ந்த',
    reproductiveOrgans: 'பெருக்க உறுப்புகள்',
    pelvis: 'இடுப்பு',
    psychology: 'உளவியல்',
    investigation: 'விசாரணை',
    medicine: 'மருத்துவம்',
    intensity: 'தீவிரம்',
    transformation: 'மாற்றம்',
    depth: 'ஆழம்',
    jealous: 'பொறாமை',
    revenge: 'பழிவாங்கும்',
    pluto: 'புளூட்டோ',
    philosophical: 'தத்துவ',
    adventurous: 'சாகச',
    optimistic: 'நம்பிக்கை',
    freedomLoving: 'சுதந்திர விரும்பும்',
    
    // More missing translations
    pioneer: 'முன்னோடி',
    energetic: 'ஆற்றல்',
    courageous: 'தைரிய',
    impulsive: 'தூண்டுதல்',
    head: 'தலை',
    brain: 'மூளை',
    face: 'முகம்',
    military: 'இராணுவ',
    sports: 'விளையாட்டு',
    engineering: 'பொறியியல்',
    initiative: 'முனைப்பு',
    courage: 'தைரியம்',
    impatience: 'பொறுமையின்மை',
    aggression: 'தாக்குதல்',
    selfishness: 'சுயநலம்',
    stable: 'நிலையான',
    luxuryLoving: 'பொருளாதார விரும்பும்',
    stubborn: 'பிடிவாத',
    reliable: 'நம்பகமான',
    sensual: 'உணர்வு',
    neck: 'கழுத்து',
    throat: 'தொண்டை',
    vocalCords: 'குரல் நாண்கள்',
    banking: 'வங்கி',
    realEstate: 'நில சொத்து',
    foodIndustry: 'உணவு தொழில்',
    stability: 'நிலைப்பாடு',
    persistence: 'விடாமுயற்சி',
    practicality: 'நடைமுறை',
    stubbornness: 'பிடிவாதம்',
    resistanceToChange: 'மாற்றத்திற்கு எதிர்ப்பு',
    communicative: 'தொடர்பு',
    versatile: 'பல்துறை',
    curious: 'ஆர்வம்',
    restless: 'அமைதியற்ற',
    intellectual: 'அறிவு',
    adaptable: 'இணக்கமான',
    arms: 'கைகள்',
    hands: 'கைகள்',
    lungs: 'நுரையீரல்',
    writing: 'எழுத்து',
    sales: 'விற்பனை',
    media: 'ஊடகம்',
    communication: 'தொடர்பு',
    adaptability: 'இணக்கம்',
    intelligence: 'அறிவு',
    inconsistency: 'முரண்பாடு',
    nervousness: 'நரம்பு',
    nurturing: 'வளர்ப்பு',
    emotional: 'உணர்வு',
    protective: 'பாதுகாப்பு',
    homeLoving: 'வீடு விரும்பும்',
    moody: 'மனநிலை',
    chest: 'மார்பு',
    stomach: 'வயிறு',
    breasts: 'மார்பகங்கள்',
    hospitality: 'விருந்தோம்பல்',
    childcare: 'குழந்தை பராமரிப்பு',
    empathy: 'பச்சாதாபம்',
    intuition: 'உள்ளுணர்வு',
    loyalty: 'விசுவாசம்',
    moodiness: 'மனநிலை',
    oversensitivity: 'மிகை உணர்வு',
    clinginess: 'பற்றுதல்',
    
    // Additional missing translations that were removed
    materialism: 'பொருள்முதல்வாதம்',
    publishing: 'வெளியீடு',
    statusConscious: 'நிலை உணர்வு',
    knees: 'முழங்கால்',
    joints: 'மூட்டுகள்',
    construction: 'கட்டுமானம்',
    administration: 'நிர்வாகம்',
    rigidity: 'கடினத்தன்மை',
    calves: 'கால் தசை',
    ankles: 'கணுக்கால்',
    circulation: 'சுழற்சி',
    technology: 'தொழில்நுட்பம்',
    socialWork: 'சமூக பணி',
    science: 'அறிவியல்',
    innovation: 'புதுமை',
    humanitarianism: 'மனிதநேயம்',
    detachment: 'விடுபடுதல்',
    rebellion: 'கிளர்ச்சி',
    unpredictability: 'கணிக்க முடியாத',
    feet: 'கால்',
    toes: 'கால் விரல்கள்',
    lymphaticSystem: 'நிணநீர் அமைப்பு',
    charity: 'தருமம்',
    
    // UI Labels
    chooseZodiacSignToMaster: 'ராசியை தேர்ந்தெடுத்து மாஸ்டர் செய்யுங்கள்',
    choosePlanetToMaster: 'கிரகத்தை தேர்ந்தெடுத்து மாஸ்டர் செய்யுங்கள்',
    chooseHouseToMaster: 'வீட்டை தேர்ந்தெடுத்து மாஸ்டர் செய்யுங்கள்',
    
    // Signification Categories
    'Authority & Leadership': 'அதிகாரம் & தலைமை',
    'Identity & Self-Expression': 'அடையாளம் & சுய வெளிப்பாடு',
    'Physical & Health': 'உடல் & ஆரோக்கியம்',
    'Quick Reference': 'விரைவு குறிப்பு',
    'Element': 'உறுப்பு',
    'Core Role': 'முக்கிய பங்கு',
    'Learning Progress': 'கற்றல் முன்னேற்றம்',
    'Practice Questions': 'பயிற்சி கேள்விகள்',
    planetaryStrengthCalculator: 'கிரக பலம் கணிப்பான்',
    interactiveStrengthCalculator: 'ஊடாடும் பலம் கணிப்பான்',
    planetaryAspectsSystem: 'கிரக திருஷ்டி அமைப்பு',
    houseLordshipSystem: 'வீடு அதிபதி அமைப்பு',
    planetHouseCombinationMatrix: 'கிரக-வீடு சேர்க்கை அணி',
    selectAscendantToViewLordships: 'அதிபதிகளை பார்க்க அசென்டென்ட் தேர்ந்தெடுக்கவும்',
    understandingHouseLordships: 'வீடு அதிபதிகளை புரிந்துகொள்ளுதல்',
    housesAspectedFrom: 'வீடுகள் திருஷ்டி செய்யப்படுகின்றன',
    influencesTheseLifeAreas: 'இந்த வாழ்க்கை பகுதிகளை பாதிக்கிறது',
    specialPlanetaryAspects: 'சிறப்பு கிரக திருஷ்டிகள்',
    aspectsFromPosition: 'அதன் நிலையிலிருந்து திருஷ்டி செய்கிறது',
    combinedWith: 'ஒன்றிணைக்கப்பட்டது',
    createsUniqueEnergyBlend: 'தனித்துவமான ஆற்றல் கலவையை உருவாக்குகிறது',
    affectingThisLifeArea: 'இந்த வாழ்க்கை பகுதியை பாதிக்கிறது',
    planetSignificance: 'கிரக முக்கியத்துவம்',
    houseSignificance: 'வீடு முக்கியத்துவம்',
    selectAscendant: 'அசென்டென்ட் தேர்ந்தெடுக்கவும்',
    inHouse: 'வீட்டில்',
    aspectAnalysis: 'திருஷ்டி பகுப்பாய்வு'
  };

  // Helper function to get translated text
  const t = (key) => {
    if (language === 'tamil') {
      // Handle nested object keys
      if (typeof key === 'string' && key.includes('.')) {
        const keys = key.split('.');
        let value = tamilTranslations;
        for (const k of keys) {
          value = value?.[k];
        }
        return value || key;
      }
      return tamilTranslations[key] || key;
    }
    return key;
  };

  // Helper function to translate arrays
  const translateArray = (arr) => {
    if (language === 'tamil' && Array.isArray(arr)) {
      return arr.map(item => tamilTranslations[item] || item);
    }
    return arr;
  };

  // Complete Zodiac Signs Data
  const zodiacSigns = {
    aries: {
      name: language === 'tamil' ? tamilTranslations.aries : 'Aries', 
      sanskrit: 'मेष', 
      symbol: '♈', 
      element: language === 'tamil' ? tamilTranslations.fire : 'Fire', 
      quality: language === 'tamil' ? tamilTranslations.movable : 'Movable', 
      ruler: language === 'tamil' ? tamilTranslations.mars : 'Mars',
      degrees: '0°-30°', 
      color: 'from-red-500 to-orange-600',
      traits: language === 'tamil' ? 
        [tamilTranslations.leadership, tamilTranslations.pioneer, tamilTranslations.energetic, tamilTranslations.independent, tamilTranslations.courageous, tamilTranslations.impulsive] :
        ['Leadership', 'Pioneer', 'Energetic', 'Independent', 'Courageous', 'Impulsive'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.head, tamilTranslations.brain, tamilTranslations.face] :
        ['Head', 'Brain', 'Face'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.leo, tamilTranslations.sagittarius] : ['Leo', 'Sagittarius'], 
        challenging: language === 'tamil' ? [tamilTranslations.cancer, tamilTranslations.capricorn] : ['Cancer', 'Capricorn'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.military, tamilTranslations.sports, tamilTranslations.leadership, tamilTranslations.engineering] :
        ['Military', 'Sports', 'Leadership', 'Engineering'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.initiative, tamilTranslations.courage, tamilTranslations.leadership] :
        ['Initiative', 'Courage', 'Leadership'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.impatience, tamilTranslations.aggression, tamilTranslations.selfishness] :
        ['Impatience', 'Aggression', 'Selfishness'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'எந்த கிரகம் மேஷத்தை ஆள்கிறது?', options: [tamilTranslations.sun, tamilTranslations.mars, tamilTranslations.jupiter, tamilTranslations.venus], correct: 1, explanation: 'செவ்வாய் மேஷத்தை ஆள்கிறது, அதற்கு நெருப்பு ஆற்றல் மற்றும் முன்னோடி ஆவியை தருகிறது' },
        { question: 'மேஷம் எந்த தன்மைக்கு சொந்தமானது?', options: [tamilTranslations.earth, tamilTranslations.water, tamilTranslations.fire, tamilTranslations.air], correct: 2, explanation: 'மேஷம் நெருப்பு ராசி, உணர்வு மற்றும் ஆற்றலை குறிக்கிறது' }
      ] : [
        { question: 'Which planet rules Aries?', options: ['Sun', 'Mars', 'Jupiter', 'Venus'], correct: 1, explanation: 'Mars rules Aries, giving it fiery energy and pioneering spirit' },
        { question: 'What element does Aries belong to?', options: ['Earth', 'Water', 'Fire', 'Air'], correct: 2, explanation: 'Aries is a Fire sign, representing passion and energy' }
      ]
    },
    taurus: {
      name: language === 'tamil' ? tamilTranslations.taurus : 'Taurus', 
      sanskrit: 'वृषभ', 
      symbol: '♉', 
      element: language === 'tamil' ? tamilTranslations.earth : 'Earth', 
      quality: language === 'tamil' ? tamilTranslations.fixed : 'Fixed', 
      ruler: language === 'tamil' ? tamilTranslations.venus : 'Venus',
      degrees: '30°-60°', 
      color: 'from-green-500 to-emerald-600',
      traits: language === 'tamil' ? 
        [tamilTranslations.stable, tamilTranslations.practical, tamilTranslations.luxuryLoving, tamilTranslations.stubborn, tamilTranslations.reliable, tamilTranslations.sensual] :
        ['Stable', 'Practical', 'Luxury-loving', 'Stubborn', 'Reliable', 'Sensual'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.neck, tamilTranslations.throat, tamilTranslations.vocalCords] :
        ['Neck', 'Throat', 'Vocal cords'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.virgo, tamilTranslations.capricorn] : ['Virgo', 'Capricorn'], 
        challenging: language === 'tamil' ? [tamilTranslations.leo, tamilTranslations.aquarius] : ['Leo', 'Aquarius'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.banking, tamilTranslations.realEstate, tamilTranslations.arts, tamilTranslations.foodIndustry] :
        ['Banking', 'Real Estate', 'Arts', 'Food Industry'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.stability, tamilTranslations.persistence, tamilTranslations.practicality] :
        ['Stability', 'Persistence', 'Practicality'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.stubbornness, tamilTranslations.materialism, tamilTranslations.resistanceToChange] :
        ['Stubbornness', 'Materialism', 'Resistance to change'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'எந்த கிரகம் ரிஷபத்தை ஆள்கிறது?', options: [tamilTranslations.mars, tamilTranslations.venus, tamilTranslations.mercury, tamilTranslations.moon], correct: 1, explanation: 'வெள்ளி ரிஷபத்தை ஆள்கிறது, அழகு மற்றும் ஆறுதல் மீதான அன்பை கொண்டுவருகிறது' }
      ] : [
        { question: 'Which planet rules Taurus?', options: ['Mars', 'Venus', 'Mercury', 'Moon'], correct: 1, explanation: 'Venus rules Taurus, bringing love for beauty and comfort' }
      ]
    },
    gemini: {
      name: language === 'tamil' ? tamilTranslations.gemini : 'Gemini', 
      sanskrit: 'मिथुन', 
      symbol: '♊', 
      element: language === 'tamil' ? tamilTranslations.air : 'Air', 
      quality: language === 'tamil' ? tamilTranslations.dual : 'Mutable', 
      ruler: language === 'tamil' ? tamilTranslations.mercury : 'Mercury',
      degrees: '60°-90°', 
      color: 'from-yellow-400 to-green-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.communicative, tamilTranslations.versatile, tamilTranslations.curious, tamilTranslations.restless, tamilTranslations.intellectual, tamilTranslations.adaptable] :
        ['Communicative', 'Versatile', 'Curious', 'Restless', 'Intellectual', 'Adaptable'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.arms, tamilTranslations.hands, tamilTranslations.lungs] :
        ['Arms', 'Hands', 'Lungs'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.libra, tamilTranslations.aquarius] : ['Libra', 'Aquarius'], 
        challenging: language === 'tamil' ? [tamilTranslations.virgo, tamilTranslations.pisces] : ['Virgo', 'Pisces'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.writing, tamilTranslations.teaching, tamilTranslations.sales, tamilTranslations.media] :
        ['Writing', 'Teaching', 'Sales', 'Media'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.communication, tamilTranslations.adaptability, tamilTranslations.intelligence] :
        ['Communication', 'Adaptability', 'Intelligence'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.inconsistency, tamilTranslations.superficiality, tamilTranslations.nervousness] :
        ['Inconsistency', 'Superficiality', 'Nervousness'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'புதன் எந்த ராசியை ஆள்கிறது?', options: [tamilTranslations.taurus, tamilTranslations.gemini, tamilTranslations.cancer, tamilTranslations.leo], correct: 1, explanation: 'புதன் மிதுனத்தை ஆள்கிறது, சிறந்த தொடர்பு திறன்களை தருகிறது' }
      ] : [
        { question: 'Mercury rules which sign?', options: ['Taurus', 'Gemini', 'Cancer', 'Leo'], correct: 1, explanation: 'Mercury rules Gemini, giving excellent communication skills' }
      ]
    },
    cancer: {
      name: language === 'tamil' ? tamilTranslations.cancer : 'Cancer', 
      sanskrit: 'कर्क', 
      symbol: '♋', 
      element: language === 'tamil' ? tamilTranslations.water : 'Water', 
      quality: language === 'tamil' ? tamilTranslations.movable : 'Movable', 
      ruler: language === 'tamil' ? tamilTranslations.moon : 'Moon',
      degrees: '90°-120°', 
      color: 'from-blue-400 to-indigo-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.nurturing, tamilTranslations.emotional, tamilTranslations.protective, tamilTranslations.intuitive, tamilTranslations.homeLoving, tamilTranslations.moody] :
        ['Nurturing', 'Emotional', 'Protective', 'Intuitive', 'Home-loving', 'Moody'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.chest, tamilTranslations.stomach, tamilTranslations.breasts] :
        ['Chest', 'Stomach', 'Breasts'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.scorpio, tamilTranslations.pisces] : ['Scorpio', 'Pisces'], 
        challenging: language === 'tamil' ? [tamilTranslations.aries, tamilTranslations.libra] : ['Aries', 'Libra'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.healthcare, tamilTranslations.hospitality, tamilTranslations.realEstate, tamilTranslations.childcare] :
        ['Healthcare', 'Hospitality', 'Real Estate', 'Childcare'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.empathy, tamilTranslations.intuition, tamilTranslations.loyalty] :
        ['Empathy', 'Intuition', 'Loyalty'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.moodiness, tamilTranslations.oversensitivity, tamilTranslations.clinginess] :
        ['Moodiness', 'Oversensitivity', 'Clinginess'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'கடகம் எந்த கிரகத்தால் ஆளப்படுகிறது?', options: [tamilTranslations.sun, tamilTranslations.moon, tamilTranslations.mars, tamilTranslations.venus], correct: 1, explanation: 'சந்திரன் கடகத்தை ஆள்கிறது, உணர்வு உணர்வு மற்றும் பராமரிப்பு இயல்பை தருகிறது' }
      ] : [
        { question: 'Cancer is ruled by which planet?', options: ['Sun', 'Moon', 'Mars', 'Venus'], correct: 1, explanation: 'Moon rules Cancer, giving emotional sensitivity and nurturing nature' }
      ]
    },
    leo: {
      name: language === 'tamil' ? tamilTranslations.leo : 'Leo', 
      sanskrit: 'सिंह', 
      symbol: '♌', 
      element: language === 'tamil' ? tamilTranslations.fire : 'Fire', 
      quality: language === 'tamil' ? tamilTranslations.fixed : 'Fixed', 
      ruler: language === 'tamil' ? tamilTranslations.sun : 'Sun',
      degrees: '120°-150°', 
      color: 'from-orange-400 to-red-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.leadership, tamilTranslations.confident, tamilTranslations.dramatic, tamilTranslations.generous, tamilTranslations.pride, tamilTranslations.creative] :
        ['Leadership', 'Confident', 'Dramatic', 'Generous', 'Pride', 'Creative'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.heart, tamilTranslations.back, tamilTranslations.spine] :
        ['Heart', 'Back', 'Spine'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.aries, tamilTranslations.sagittarius] : ['Aries', 'Sagittarius'], 
        challenging: language === 'tamil' ? [tamilTranslations.taurus, tamilTranslations.scorpio] : ['Taurus', 'Scorpio'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.entertainment, tamilTranslations.politics, tamilTranslations.management, tamilTranslations.arts] :
        ['Entertainment', 'Politics', 'Management', 'Arts'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.leadership, tamilTranslations.confident, tamilTranslations.creativity] :
        ['Leadership', 'Confidence', 'Creativity'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.ego, tamilTranslations.arrogance, tamilTranslations.domination] :
        ['Ego', 'Arrogance', 'Domination'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'சிம்மம் எந்த கிரகத்தால் ஆளப்படுகிறது?', options: [tamilTranslations.sun, tamilTranslations.moon, tamilTranslations.mars, tamilTranslations.jupiter], correct: 0, explanation: 'சூரியன் சிம்மத்தை ஆள்கிறது, இயற்கையான தலைமை மற்றும் நம்பிக்கையை தருகிறது' }
      ] : [
        { question: 'Leo is ruled by which planet?', options: ['Sun', 'Moon', 'Mars', 'Jupiter'], correct: 0, explanation: 'Sun rules Leo, giving natural leadership and confidence' }
      ]
    },
    virgo: {
      name: language === 'tamil' ? tamilTranslations.virgo : 'Virgo', 
      sanskrit: 'कन्या', 
      symbol: '♍', 
      element: language === 'tamil' ? tamilTranslations.earth : 'Earth', 
      quality: language === 'tamil' ? tamilTranslations.dual : 'Mutable', 
      ruler: language === 'tamil' ? tamilTranslations.mercury : 'Mercury',
      degrees: '150°-180°', 
      color: 'from-green-400 to-blue-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.perfectionist, tamilTranslations.analytical, tamilTranslations.serviceOriented, tamilTranslations.critical, tamilTranslations.practical, tamilTranslations.healthConscious] :
        ['Perfectionist', 'Analytical', 'Service-oriented', 'Critical', 'Practical', 'Health-conscious'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.abdomen, tamilTranslations.intestines, tamilTranslations.digestiveSystem] :
        ['Abdomen', 'Intestines', 'Digestive system'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.taurus, tamilTranslations.capricorn] : ['Taurus', 'Capricorn'], 
        challenging: language === 'tamil' ? [tamilTranslations.gemini, tamilTranslations.sagittarius] : ['Gemini', 'Sagittarius'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.healthcare, tamilTranslations.accounting, tamilTranslations.research, tamilTranslations.service] :
        ['Healthcare', 'Accounting', 'Research', 'Service'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.analysis, tamilTranslations.service, tamilTranslations.organization] :
        ['Analysis', 'Service', 'Organization'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.perfectionism, tamilTranslations.criticism, tamilTranslations.worry] :
        ['Perfectionism', 'Criticism', 'Worry'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'கன்னி எந்த ராசியுடன் அதன் ஆட்சியாளரை பகிர்ந்து கொள்கிறது?', options: [tamilTranslations.taurus, tamilTranslations.gemini, tamilTranslations.cancer, tamilTranslations.leo], correct: 1, explanation: 'புதன் மிதுனம் மற்றும் கன்னி இரண்டையும் ஆள்கிறது' }
      ] : [
        { question: 'Virgo shares its ruler with which sign?', options: ['Taurus', 'Gemini', 'Cancer', 'Leo'], correct: 1, explanation: 'Mercury rules both Gemini and Virgo' }
      ]
    },
    libra: {
      name: language === 'tamil' ? tamilTranslations.libra : 'Libra', 
      sanskrit: 'तुला', 
      symbol: '♎', 
      element: language === 'tamil' ? tamilTranslations.air : 'Air', 
      quality: language === 'tamil' ? tamilTranslations.movable : 'Movable', 
      ruler: language === 'tamil' ? tamilTranslations.venus : 'Venus',
      degrees: '180°-210°', 
      color: 'from-pink-400 to-purple-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.diplomatic, tamilTranslations.balanced, tamilTranslations.artistic, tamilTranslations.indecisive, tamilTranslations.charming, tamilTranslations.justiceSeeking] :
        ['Diplomatic', 'Balanced', 'Artistic', 'Indecisive', 'Charming', 'Justice-seeking'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.lowerBack, tamilTranslations.kidneys, tamilTranslations.lumbar] :
        ['Lower back', 'Kidneys', 'Lumbar'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.gemini, tamilTranslations.aquarius] : ['Gemini', 'Aquarius'], 
        challenging: language === 'tamil' ? [tamilTranslations.cancer, tamilTranslations.capricorn] : ['Cancer', 'Capricorn'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.law, tamilTranslations.arts, tamilTranslations.diplomacy, tamilTranslations.fashion] :
        ['Law', 'Arts', 'Diplomacy', 'Fashion'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.balance, tamilTranslations.diplomacy, tamilTranslations.aesthetics] :
        ['Balance', 'Diplomacy', 'Aesthetics'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.indecision, tamilTranslations.dependency, tamilTranslations.superficiality] :
        ['Indecision', 'Dependency', 'Superficiality'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'துலாம் எந்த ராசியுடன் அதன் ஆட்சியாளரை பகிர்ந்து கொள்கிறது?', options: [tamilTranslations.aries, tamilTranslations.taurus, tamilTranslations.gemini, tamilTranslations.cancer], correct: 1, explanation: 'வெள்ளி ரிஷபம் மற்றும் துலாம் இரண்டையும் ஆள்கிறது' }
      ] : [
        { question: 'Libra shares its ruler with which sign?', options: ['Aries', 'Taurus', 'Gemini', 'Cancer'], correct: 1, explanation: 'Venus rules both Taurus and Libra' }
      ]
    },
    scorpio: {
      name: language === 'tamil' ? tamilTranslations.scorpio : 'Scorpio', 
      sanskrit: 'वृश्चिक', 
      symbol: '♏', 
      element: language === 'tamil' ? tamilTranslations.water : 'Water', 
      quality: language === 'tamil' ? tamilTranslations.fixed : 'Fixed', 
      ruler: language === 'tamil' ? tamilTranslations.mars : 'Mars',
      degrees: '210°-240°', 
      color: 'from-red-600 to-purple-700',
      traits: language === 'tamil' ? 
        [tamilTranslations.intense, tamilTranslations.mysterious, tamilTranslations.transformative, tamilTranslations.passionate, tamilTranslations.secretive, tamilTranslations.powerful] :
        ['Intense', 'Mysterious', 'Transformative', 'Passionate', 'Secretive', 'Powerful'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.reproductiveOrgans, tamilTranslations.pelvis] :
        ['Reproductive organs', 'Pelvis'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.cancer, tamilTranslations.pisces] : ['Cancer', 'Pisces'], 
        challenging: language === 'tamil' ? [tamilTranslations.leo, tamilTranslations.aquarius] : ['Leo', 'Aquarius'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.research, tamilTranslations.psychology, tamilTranslations.investigation, tamilTranslations.medicine] :
        ['Research', 'Psychology', 'Investigation', 'Medicine'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.intensity, tamilTranslations.transformation, tamilTranslations.depth] :
        ['Intensity', 'Transformation', 'Depth'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.jealous, tamilTranslations.revenge, tamilTranslations.secretive] :
        ['Jealousy', 'Revenge', 'Secrecy'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'வேத ஜோதிடத்தில், விருச்சிகம் எந்த கிரகத்தால் ஆளப்படுகிறது?', options: [tamilTranslations.pluto, tamilTranslations.mars, tamilTranslations.venus, tamilTranslations.jupiter], correct: 1, explanation: 'பாரம்பரிய வேத ஜோதிடத்தில் செவ்வாய் விருச்சிகத்தை ஆள்கிறது' }
      ] : [
        { question: 'In Vedic astrology, Scorpio is ruled by?', options: ['Pluto', 'Mars', 'Venus', 'Jupiter'], correct: 1, explanation: 'Mars rules Scorpio in traditional Vedic astrology' }
      ]
    },
    sagittarius: {
      name: language === 'tamil' ? tamilTranslations.sagittarius : 'Sagittarius', 
      sanskrit: 'धनुष', 
      symbol: '♐', 
      element: language === 'tamil' ? tamilTranslations.fire : 'Fire', 
      quality: language === 'tamil' ? tamilTranslations.dual : 'Mutable', 
      ruler: language === 'tamil' ? tamilTranslations.jupiter : 'Jupiter',
      degrees: '240°-270°', 
      color: 'from-orange-400 to-yellow-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.philosophical, tamilTranslations.adventurous, tamilTranslations.optimistic, tamilTranslations.freedomLoving, tamilTranslations.honest, tamilTranslations.religious] :
        ['Philosophical', 'Adventurous', 'Optimistic', 'Freedom-loving', 'Honest', 'Religious'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.thighs, tamilTranslations.hips, tamilTranslations.liver] :
        ['Thighs', 'Hips', 'Liver'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.aries, tamilTranslations.leo] : ['Aries', 'Leo'], 
        challenging: language === 'tamil' ? [tamilTranslations.virgo, tamilTranslations.pisces] : ['Virgo', 'Pisces'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.teaching, tamilTranslations.travel, tamilTranslations.publishing, tamilTranslations.religion] :
        ['Teaching', 'Travel', 'Publishing', 'Religion'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.optimism, tamilTranslations.philosophy, tamilTranslations.adventure] :
        ['Optimism', 'Philosophy', 'Adventure'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.recklessness, tamilTranslations.exaggeration, tamilTranslations.restlessness] :
        ['Recklessness', 'Exaggeration', 'Restlessness'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'தனுசு எந்த கிரகத்தால் ஆளப்படுகிறது?', options: [tamilTranslations.mars, tamilTranslations.jupiter, tamilTranslations.venus, tamilTranslations.saturn], correct: 1, explanation: 'வியாழன் தனுசை ஆள்கிறது, ஞானம் மற்றும் தத்துவ இயல்பை கொண்டுவருகிறது' }
      ] : [
        { question: 'Sagittarius is ruled by which planet?', options: ['Mars', 'Jupiter', 'Venus', 'Saturn'], correct: 1, explanation: 'Jupiter rules Sagittarius, bringing wisdom and philosophical nature' }
      ]
    },
    capricorn: {
      name: language === 'tamil' ? tamilTranslations.capricorn : 'Capricorn', 
      sanskrit: 'मकर', 
      symbol: '♑', 
      element: language === 'tamil' ? tamilTranslations.earth : 'Earth', 
      quality: language === 'tamil' ? tamilTranslations.movable : 'Movable', 
      ruler: language === 'tamil' ? tamilTranslations.saturn : 'Saturn',
      degrees: '270°-300°', 
      color: 'from-gray-600 to-green-700',
      traits: language === 'tamil' ? 
        [tamilTranslations.ambitious, tamilTranslations.disciplined, tamilTranslations.practical, tamilTranslations.traditional, tamilTranslations.responsible, tamilTranslations.statusConscious] :
        ['Ambitious', 'Disciplined', 'Practical', 'Traditional', 'Responsible', 'Status-conscious'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.knees, tamilTranslations.bones, tamilTranslations.joints] :
        ['Knees', 'Bones', 'Joints'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.taurus, tamilTranslations.virgo] : ['Taurus', 'Virgo'], 
        challenging: language === 'tamil' ? [tamilTranslations.aries, tamilTranslations.libra] : ['Aries', 'Libra'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.business, tamilTranslations.government, tamilTranslations.construction, tamilTranslations.administration] :
        ['Business', 'Government', 'Construction', 'Administration'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.ambition, tamilTranslations.discipline, tamilTranslations.responsibility] :
        ['Ambition', 'Discipline', 'Responsibility'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.pessimism, tamilTranslations.rigidity, tamilTranslations.materialism] :
        ['Pessimism', 'Rigidity', 'Materialism'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'மகரம் எந்த கிரகத்தால் ஆளப்படுகிறது?', options: [tamilTranslations.mars, tamilTranslations.jupiter, tamilTranslations.saturn, tamilTranslations.mercury], correct: 2, explanation: 'சனி மகரத்தை ஆள்கிறது, கட்டுப்பாடு மற்றும் ஆசையை தருகிறது' }
      ] : [
        { question: 'Capricorn is ruled by which planet?', options: ['Mars', 'Jupiter', 'Saturn', 'Mercury'], correct: 2, explanation: 'Saturn rules Capricorn, giving discipline and ambition' }
      ]
    },
    aquarius: {
      name: language === 'tamil' ? tamilTranslations.aquarius : 'Aquarius', 
      sanskrit: 'कुम्भ', 
      symbol: '♒', 
      element: language === 'tamil' ? tamilTranslations.air : 'Air', 
      quality: language === 'tamil' ? tamilTranslations.fixed : 'Fixed', 
      ruler: language === 'tamil' ? tamilTranslations.saturn : 'Saturn',
      degrees: '300°-330°', 
      color: 'from-blue-500 to-purple-600',
      traits: language === 'tamil' ? 
        [tamilTranslations.humanitarian, tamilTranslations.independent, tamilTranslations.innovative, tamilTranslations.eccentric, tamilTranslations.friendly, tamilTranslations.detached] :
        ['Humanitarian', 'Independent', 'Innovative', 'Eccentric', 'Friendly', 'Detached'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.calves, tamilTranslations.ankles, tamilTranslations.circulation] :
        ['Calves', 'Ankles', 'Circulation'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.gemini, tamilTranslations.libra] : ['Gemini', 'Libra'], 
        challenging: language === 'tamil' ? [tamilTranslations.taurus, tamilTranslations.scorpio] : ['Taurus', 'Scorpio'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.technology, tamilTranslations.socialWork, tamilTranslations.science, tamilTranslations.innovation] :
        ['Technology', 'Social work', 'Science', 'Innovation'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.innovation, tamilTranslations.humanitarianism, tamilTranslations.independence] :
        ['Innovation', 'Humanitarianism', 'Independence'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.detachment, tamilTranslations.rebellion, tamilTranslations.unpredictability] :
        ['Detachment', 'Rebellion', 'Unpredictability'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'கும்பம் எந்த ராசியுடன் அதன் ஆட்சியாளரை பகிர்ந்து கொள்கிறது?', options: [tamilTranslations.sagittarius, tamilTranslations.capricorn, tamilTranslations.pisces, tamilTranslations.aries], correct: 1, explanation: 'பாரம்பரிய வேத ஜோதிடத்தில் சனி மகரம் மற்றும் கும்பம் இரண்டையும் ஆள்கிறது' }
      ] : [
        { question: 'Aquarius shares its ruler with which sign?', options: ['Sagittarius', 'Capricorn', 'Pisces', 'Aries'], correct: 1, explanation: 'Saturn rules both Capricorn and Aquarius in traditional Vedic astrology' }
      ]
    },
    pisces: {
      name: language === 'tamil' ? tamilTranslations.pisces : 'Pisces', 
      sanskrit: 'मीन', 
      symbol: '♓', 
      element: language === 'tamil' ? tamilTranslations.water : 'Water', 
      quality: language === 'tamil' ? tamilTranslations.dual : 'Mutable', 
      ruler: language === 'tamil' ? tamilTranslations.jupiter : 'Jupiter',
      degrees: '330°-360°', 
      color: 'from-blue-400 to-purple-500',
      traits: language === 'tamil' ? 
        [tamilTranslations.spiritual, tamilTranslations.compassionate, tamilTranslations.artistic, tamilTranslations.dreamy, tamilTranslations.intuitive, tamilTranslations.escapist] :
        ['Spiritual', 'Compassionate', 'Artistic', 'Dreamy', 'Intuitive', 'Escapist'],
      bodyParts: language === 'tamil' ? 
        [tamilTranslations.feet, tamilTranslations.toes, tamilTranslations.lymphaticSystem] :
        ['Feet', 'Toes', 'Lymphatic system'], 
      compatibility: { 
        best: language === 'tamil' ? [tamilTranslations.cancer, tamilTranslations.scorpio] : ['Cancer', 'Scorpio'], 
        challenging: language === 'tamil' ? [tamilTranslations.gemini, tamilTranslations.sagittarius] : ['Gemini', 'Sagittarius'] 
      },
      career: language === 'tamil' ? 
        [tamilTranslations.arts, tamilTranslations.healthcare, tamilTranslations.spirituality, tamilTranslations.charity] :
        ['Arts', 'Healthcare', 'Spirituality', 'Charity'], 
      strengths: language === 'tamil' ? 
        [tamilTranslations.compassion, tamilTranslations.spirituality, tamilTranslations.creativity] :
        ['Compassion', 'Spirituality', 'Creativity'],
      challenges: language === 'tamil' ? 
        [tamilTranslations.escapism, tamilTranslations.confusion, tamilTranslations.victimization] :
        ['Escapism', 'Confusion', 'Victimization'],
      practiceQuestions: language === 'tamil' ? [
        { question: 'மீனம் எந்த ராசியுடன் அதன் ஆட்சியாளரை பகிர்ந்து கொள்கிறது?', options: [tamilTranslations.sagittarius, tamilTranslations.capricorn, tamilTranslations.aquarius, tamilTranslations.aries], correct: 0, explanation: 'வேத ஜோதிடத்தில் வியாழன் தனுசு மற்றும் மீனம் இரண்டையும் ஆள்கிறது' }
      ] : [
        { question: 'Pisces shares its ruler with which sign?', options: ['Sagittarius', 'Capricorn', 'Aquarius', 'Aries'], correct: 0, explanation: 'Jupiter rules both Sagittarius and Pisces in Vedic astrology' }
      ]
    }
  };

  // Planetary Strength Data
  const planetaryStrengths = {
    sun: { exaltation: 'aries', exaltationDegree: '10°', debilitation: 'libra', debilitationDegree: '10°', ownSigns: ['leo'], moolatrikona: 'leo', friends: ['moon', 'mars', 'jupiter'], enemies: ['venus', 'saturn'], neutral: ['mercury'] },
    moon: { exaltation: 'taurus', exaltationDegree: '3°', debilitation: 'scorpio', debilitationDegree: '3°', ownSigns: ['cancer'], moolatrikona: 'taurus', friends: ['sun', 'mercury'], enemies: [], neutral: ['mars', 'jupiter', 'venus', 'saturn'] },
    mars: { exaltation: 'capricorn', exaltationDegree: '28°', debilitation: 'cancer', debilitationDegree: '28°', ownSigns: ['aries', 'scorpio'], moolatrikona: 'aries', friends: ['sun', 'moon', 'jupiter'], enemies: ['mercury'], neutral: ['venus', 'saturn'] },
    mercury: { exaltation: 'virgo', exaltationDegree: '15°', debilitation: 'pisces', debilitationDegree: '15°', ownSigns: ['gemini', 'virgo'], moolatrikona: 'virgo', friends: ['sun', 'venus'], enemies: ['moon'], neutral: ['mars', 'jupiter', 'saturn'] },
    jupiter: { exaltation: 'cancer', exaltationDegree: '5°', debilitation: 'capricorn', debilitationDegree: '5°', ownSigns: ['sagittarius', 'pisces'], moolatrikona: 'sagittarius', friends: ['sun', 'moon', 'mars'], enemies: ['mercury', 'venus'], neutral: ['saturn'] },
    venus: { exaltation: 'pisces', exaltationDegree: '27°', debilitation: 'virgo', debilitationDegree: '27°', ownSigns: ['taurus', 'libra'], moolatrikona: 'libra', friends: ['mercury', 'saturn'], enemies: ['sun', 'moon'], neutral: ['mars', 'jupiter'] },
    saturn: { exaltation: 'libra', exaltationDegree: '20°', debilitation: 'aries', debilitationDegree: '20°', ownSigns: ['capricorn', 'aquarius'], moolatrikona: 'aquarius', friends: ['mercury', 'venus'], enemies: ['sun', 'moon', 'mars'], neutral: ['jupiter'] },
    rahu: { exaltation: 'taurus', exaltationDegree: '20°', debilitation: 'scorpio', debilitationDegree: '20°', ownSigns: ['aquarius'], friends: ['mercury', 'venus', 'saturn'], enemies: ['sun', 'moon', 'mars'], neutral: ['jupiter'] },
    ketu: { exaltation: 'scorpio', exaltationDegree: '20°', debilitation: 'taurus', debilitationDegree: '20°', ownSigns: ['scorpio'], friends: ['mercury', 'venus', 'saturn'], enemies: ['sun', 'moon', 'mars'], neutral: ['jupiter'] }
  };

  // Aspects Data
  const aspectsData = {
    universal: { 7: 'Opposition - All planets aspect the 7th house from their position' },
    special: {
      mars: { aspects: [4, 7, 8], meanings: { 4: 'Home & Property', 7: 'Partnerships', 8: 'Transformation' } },
      jupiter: { aspects: [5, 7, 9], meanings: { 5: 'Children & Creativity', 7: 'Partnerships', 9: 'Higher Learning' } },
      saturn: { aspects: [3, 7, 10], meanings: { 3: 'Communication & Siblings', 7: 'Partnerships', 10: 'Career & Status' } }
    }
  };

  // House Lordship Data for all 12 Ascendants
  const houseLordships = {
    aries: { 1: 'mars', 2: 'venus', 3: 'mercury', 4: 'moon', 5: 'sun', 6: 'mercury', 7: 'venus', 8: 'mars', 9: 'jupiter', 10: 'saturn', 11: 'saturn', 12: 'jupiter' },
    taurus: { 1: 'venus', 2: 'mercury', 3: 'moon', 4: 'sun', 5: 'mercury', 6: 'venus', 7: 'mars', 8: 'jupiter', 9: 'saturn', 10: 'saturn', 11: 'jupiter', 12: 'mars' },
    gemini: { 1: 'mercury', 2: 'moon', 3: 'sun', 4: 'mercury', 5: 'venus', 6: 'mars', 7: 'jupiter', 8: 'saturn', 9: 'saturn', 10: 'jupiter', 11: 'mars', 12: 'venus' },
    cancer: { 1: 'moon', 2: 'sun', 3: 'mercury', 4: 'venus', 5: 'mars', 6: 'jupiter', 7: 'saturn', 8: 'saturn', 9: 'jupiter', 10: 'mars', 11: 'venus', 12: 'mercury' },
    leo: { 1: 'sun', 2: 'mercury', 3: 'venus', 4: 'mars', 5: 'jupiter', 6: 'saturn', 7: 'saturn', 8: 'jupiter', 9: 'mars', 10: 'venus', 11: 'mercury', 12: 'moon' },
    virgo: { 1: 'mercury', 2: 'venus', 3: 'mars', 4: 'jupiter', 5: 'saturn', 6: 'saturn', 7: 'jupiter', 8: 'mars', 9: 'venus', 10: 'mercury', 11: 'moon', 12: 'sun' },
    libra: { 1: 'venus', 2: 'mars', 3: 'jupiter', 4: 'saturn', 5: 'saturn', 6: 'jupiter', 7: 'mars', 8: 'venus', 9: 'mercury', 10: 'moon', 11: 'sun', 12: 'mercury' },
    scorpio: { 1: 'mars', 2: 'jupiter', 3: 'saturn', 4: 'saturn', 5: 'jupiter', 6: 'mars', 7: 'venus', 8: 'mercury', 9: 'moon', 10: 'sun', 11: 'mercury', 12: 'venus' },
    sagittarius: { 1: 'jupiter', 2: 'saturn', 3: 'saturn', 4: 'jupiter', 5: 'mars', 6: 'venus', 7: 'mercury', 8: 'moon', 9: 'sun', 10: 'mercury', 11: 'venus', 12: 'mars' },
    capricorn: { 1: 'saturn', 2: 'saturn', 3: 'jupiter', 4: 'mars', 5: 'venus', 6: 'mercury', 7: 'moon', 8: 'sun', 9: 'mercury', 10: 'venus', 11: 'mars', 12: 'jupiter' },
    aquarius: { 1: 'saturn', 2: 'jupiter', 3: 'mars', 4: 'venus', 5: 'mercury', 6: 'moon', 7: 'sun', 8: 'mercury', 9: 'venus', 10: 'mars', 11: 'jupiter', 12: 'saturn' },
    pisces: { 1: 'jupiter', 2: 'mars', 3: 'venus', 4: 'mercury', 5: 'moon', 6: 'sun', 7: 'mercury', 8: 'venus', 9: 'mars', 10: 'jupiter', 11: 'saturn', 12: 'saturn' }
  };

  // Planet and House Data (keeping original structure)
  const planetData = {
    sun: { 
      name: language === 'tamil' ? tamilTranslations.sunName : 'Sun (Surya)', 
      sanskrit: 'सूर्य', 
      element: language === 'tamil' ? tamilTranslations.fire : 'Fire', 
      symbol: '☉', 
      color: 'from-orange-400 to-red-500', 
      coreEssence: language === 'tamil' ? 'ராஜ காரகம் - ஆத்மா, அதிகாரம், தந்தை' : 'The Royal Significator - Soul, Authority, Father', 
      significations: { 
        'Authority & Leadership': language === 'tamil' ? ['அரசு மற்றும் அரசியல் அதிகாரம்', 'தந்தை மற்றும் தந்தை பிரிவு', 'முதலாளிகள் மற்றும் மேற்பார்வையாளர்கள்', 'தலைமை குணங்கள்', 'ராஜ உறவுகள்', 'நிர்வாக பதவிகள்'] : ['Government and political power', 'Father and paternal figures', 'Bosses and supervisors', 'Leadership qualities', 'Royal connections', 'Administrative positions'], 
        'Identity & Self-Expression': language === 'tamil' ? ['ஆத்மா மற்றும் மைய அடையாளம்', 'நம்பிக்கை மற்றும் சுய மதிப்பு', 'அகங்காரம் மற்றும் பெருமை', 'புகழ் மற்றும் அங்கீகாரம்', 'தனிப்பட்ட காந்தம்', 'தனிப்பட்ட விருப்பம்'] : ['Soul and core identity', 'Confidence and self-esteem', 'Ego and pride', 'Fame and recognition', 'Personal magnetism', 'Individual willpower'], 
        'Physical & Health': language === 'tamil' ? ['இதயம் மற்றும் இருதய அமைப்பு', 'வலது கண்', 'எலும்புகள் மற்றும் எலும்பு மஜ்ஜை', 'உயிர் சக்தி', 'நோய் எதிர்ப்பு அமைப்பு', 'உடல் வெப்பநிலை ஒழுங்குபடுத்துதல்'] : ['Heart and cardiovascular system', 'Right eye', 'Bones and bone marrow', 'Vitality and life force', 'Immune system', 'Body temperature regulation'] 
      }, 
      practiceQuestions: language === 'tamil' ? [
        { question: 'சூரியன் முதன்மையாக எந்த உடல் பகுதியை ஆள்கிறது?', options: ['மூளை', 'இதயம்', 'கல்லீரல்', 'வயிறு'], correct: 1, explanation: 'சூரியன் இதயம் மற்றும் இருதய அமைப்பை ஆள்கிறது, மைய உயிர் சக்தியை குறிக்கிறது' },
        { question: 'சூரியன் எந்த குடும்ப உறுப்பினரின் காரகம்?', options: ['அம்மா', 'அப்பா', 'துணைவர்', 'குழந்தைகள்'], correct: 1, explanation: 'சூரியன் தந்தை மற்றும் வாழ்க்கையில் உள்ள அனைத்து தந்தை பிரிவுகளை குறிக்கிறது' }
      ] : [
        { question: 'What body part does Sun primarily rule?', options: ['Brain', 'Heart', 'Liver', 'Stomach'], correct: 1, explanation: 'Sun rules the heart and cardiovascular system, representing the central life force' },
        { question: 'Sun is the karaka (significator) of which family member?', options: ['Mother', 'Father', 'Spouse', 'Children'], correct: 1, explanation: 'Sun represents father and all paternal figures in one\'s life' }
      ]
    },
    moon: { 
      name: language === 'tamil' ? 'சந்திரன் (Chandra)' : 'Moon (Chandra)', 
      sanskrit: 'चन्द्र', 
      element: language === 'tamil' ? tamilTranslations.water : 'Water', 
      symbol: '☽', 
      color: 'from-blue-300 to-indigo-400', 
      coreEssence: language === 'tamil' ? 'உணர்வு குறியீடு - மனம், தாய், பொது' : 'The Emotional Significator - Mind, Mother, Public', 
      significations: language === 'tamil' ? 
        { 
          'மனம் & உணர்வுகள்': ['மனம் மற்றும் மன செயல்முறைகள்', 'உணர்வுகள் மற்றும் உணர்வுகள்', 'மனநிலை மற்றும் குணம்', 'நினைவகம் மற்றும் கற்பனை', 'அறிவாற்றல் மற்றும் மனோதர்ம சக்திகள்', 'உள்மன வடிவங்கள்'], 
          'தாய் & வளர்ப்பு': ['தாய் மற்றும் தாய்மை உருவங்கள்', 'தாய்மை மற்றும் பெற்றோர்ப் பணி', 'வளர்ப்பு மற்றும் பராமரிப்பு', 'வீடு மற்றும் குடும்ப வாழ்க்கை', 'ஆறுதல் மற்றும் பாதுகாப்பு', 'குழந்தை பருவ அனுபவங்கள்'] 
        } : 
        { 
          'Mind & Emotions': ['Mind and mental processes', 'Emotions and feelings', 'Moods and temperament', 'Memory and imagination', 'Intuition and psychic abilities', 'Subconscious patterns'], 
          'Mother & Nurturing': ['Mother and maternal figures', 'Motherhood and parenting', 'Nurturing and caregiving', 'Home and domestic life', 'Comfort and security', 'Childhood experiences'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'சந்திரன் முதன்மையாக எந்த உடல் பகுதியை ஆள்கிறது?', options: ['இதயம்', 'வயிறு', 'கல்லீரல்', 'சிறுநீரகங்கள்'], correct: 1, explanation: 'சந்திரன் வயிறு மற்றும் செரிமான அமைப்பை ஆள்கிறது, உணர்வு உணவு மற்றும் செரிமானத்தை கட்டுப்படுத்துகிறது' }] : 
        [{ question: 'Which body part does Moon primarily rule?', options: ['Heart', 'Stomach', 'Liver', 'Kidneys'], correct: 1, explanation: 'Moon rules the stomach and digestive system, controlling emotional eating and digestion' }] 
    },
    mars: { 
      name: language === 'tamil' ? 'செவ்வாய் (Mangal)' : 'Mars (Mangal)', 
      sanskrit: 'मङ्गल', 
      element: language === 'tamil' ? tamilTranslations.fire : 'Fire', 
      symbol: '♂', 
      color: 'from-red-500 to-orange-600', 
      coreEssence: language === 'tamil' ? 'போர் குறியீடு - ஆற்றல், சகோதரர்கள், மோதல்' : 'The Warrior Significator - Energy, Brothers, Conflict', 
      significations: language === 'tamil' ? 
        { 
          'ஆற்றல் & செயல்': ['உடல் ஆற்றல் மற்றும் சக்தி', 'தைரியம் மற்றும் வீரம்', 'முன்முயற்சி மற்றும் இயக்கி', 'போட்டி மற்றும் விளையாட்டு', 'தாக்குதல் மற்றும் கோபம்', 'உடல் வலிமை'] 
        } : 
        { 
          'Energy & Action': ['Physical energy and stamina', 'Courage and bravery', 'Initiative and drive', 'Competition and sports', 'Aggression and anger', 'Physical strength'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'செவ்வாய் மிகவும் தொடர்புடைய தொழில் எது?', options: ['கற்பித்தல்', 'பொறியியல்', 'வங்கி', 'எழுத்து'], correct: 1, explanation: 'செவ்வாய் தொழில்நுட்ப துறைகள், இயந்திரங்கள் மற்றும் கட்டுமானத்தை குறிக்கிறது' }] : 
        [{ question: 'Which profession is most associated with Mars?', options: ['Teaching', 'Engineering', 'Banking', 'Writing'], correct: 1, explanation: 'Mars represents technical fields, machinery, and construction' }] 
    },
    mercury: { 
      name: language === 'tamil' ? 'புதன் (Budh)' : 'Mercury (Budh)', 
      sanskrit: 'बुध', 
      element: language === 'tamil' ? tamilTranslations.earth : 'Earth', 
      symbol: '☿', 
      color: 'from-green-400 to-teal-500', 
      coreEssence: language === 'tamil' ? 'தொடர்பாளர் - அறிவு, நண்பர்கள், வணிகம்' : 'The Communicator - Intelligence, Friends, Business', 
      significations: language === 'tamil' ? 
        { 
          'அறிவு & கற்றல்': ['அறிவு மற்றும் புத்தி', 'தொடர்பு மற்றும் பேச்சு', 'எழுத்து மற்றும் இலக்கியம்', 'கணிதம் மற்றும் கணக்கீடுகள்', 'தர்க்கம் மற்றும் பகுத்தறிவு', 'விரைவு சிந்தனை மற்றும் புத்திசாலித்தனம்'] 
        } : 
        { 
          'Intelligence & Learning': ['Intelligence and intellect', 'Communication and speech', 'Writing and literature', 'Mathematics and calculations', 'Logic and reasoning', 'Quick thinking and wit'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'புதன் மிகவும் தொடர்புடைய தொழில் எது?', options: ['இராணுவம்', 'வணிகம்/வர்த்தகம்', 'விவசாயம்', 'கட்டுமானம்'], correct: 1, explanation: 'புதன் வர்த்தகம், வணிகம் மற்றும் வணிக பரிவர்த்தனைகளை குறிக்கிறது' }] : 
        [{ question: 'Which profession is most associated with Mercury?', options: ['Military', 'Business/Trading', 'Agriculture', 'Construction'], correct: 1, explanation: 'Mercury represents trade, commerce, and business transactions' }] 
    },
    jupiter: { 
      name: language === 'tamil' ? 'வியாழன் (Guru)' : 'Jupiter (Guru)', 
      sanskrit: 'गुरु', 
      element: language === 'tamil' ? 'ஆகாசம்/வெளி' : 'Ether/Space', 
      symbol: '♃', 
      color: 'from-yellow-400 to-orange-500', 
      coreEssence: language === 'tamil' ? 'பெரிய ஆசிரியர் - ஞானம், ஆன்மீகம், குழந்தைகள்' : 'The Great Teacher - Wisdom, Spirituality, Children', 
      significations: language === 'tamil' ? 
        { 
          'ஞானம் & அறிவு': ['ஞானம் மற்றும் உயர் அறிவு', 'தத்துவம் மற்றும் ஆன்மீகம்', 'மத போதனைகள்', 'உயர் கல்வி', 'நெறிமுறை வழிகாட்டுதல்', 'புனித நூல்கள் மற்றும் வேதங்கள்'] 
        } : 
        { 
          'Wisdom & Knowledge': ['Wisdom and higher knowledge', 'Philosophy and spirituality', 'Religious teachings', 'Higher education', 'Moral guidance', 'Sacred texts and scriptures'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'வியாழன் எந்த வாழ்க்கை அம்சத்தின் காரகம்?', options: ['துணைவர்', 'குழந்தைகள்', 'சொத்து', 'சகோதரர்கள்'], correct: 1, explanation: 'வியாழன் புத்ரகாரகம், குழந்தைகள் மற்றும் சந்ததியின் குறியீடு' }] : 
        [{ question: 'Jupiter is the karaka of which life aspect?', options: ['Spouse', 'Children', 'Property', 'Siblings'], correct: 1, explanation: 'Jupiter is Putrakaraka, the significator of children and offspring' }] 
    },
    venus: { 
      name: language === 'tamil' ? 'வெள்ளி (Shukra)' : 'Venus (Shukra)', 
      sanskrit: 'शुक्र', 
      element: language === 'tamil' ? tamilTranslations.water : 'Water', 
      symbol: '♀', 
      color: 'from-pink-400 to-purple-500', 
      coreEssence: language === 'tamil' ? 'அழகு & காதல் குறியீடு - துணைவர், கலை, ஆடம்பரம்' : 'The Beauty & Love Significator - Spouse, Arts, Luxury', 
      significations: language === 'tamil' ? 
        { 
          'காதல் & உறவுகள்': ['துணைவர் மற்றும் வாழ்க்கை கூட்டாளர்', 'காதல் மற்றும் ரோமான்ஸ்', 'திருமணம் மற்றும் கூட்டாண்மை', 'கவர்ச்சி மற்றும் மயக்கம்', 'பெண் ஆற்றல்', 'உறவு இணக்கமானது'] 
        } : 
        { 
          'Love & Relationships': ['Spouse and life partner', 'Love and romance', 'Marriage and partnership', 'Attraction and charm', 'Feminine energy', 'Relationship harmony'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'வெள்ளி எந்த வாழ்க்கை அம்சத்தின் காரகம்?', options: ['குழந்தைகள்', 'துணைவர்/திருமணம்', 'வேலை', 'ஆரோக்கியம்'], correct: 1, explanation: 'வெள்ளி கலத்ரகாரகம், துணைவர் மற்றும் திருமணத்தின் முதன்மை குறியீடு' }] : 
        [{ question: 'Venus is the karaka of which life aspect?', options: ['Children', 'Spouse/Marriage', 'Career', 'Health'], correct: 1, explanation: 'Venus is Kalatrakaraka, the primary significator of spouse and marriage' }] 
    },
    saturn: { 
      name: language === 'tamil' ? 'சனி (Shani)' : 'Saturn (Shani)', 
      sanskrit: 'शनि', 
      element: language === 'tamil' ? tamilTranslations.air : 'Air', 
      symbol: '♄', 
      color: 'from-gray-600 to-blue-800', 
      coreEssence: language === 'tamil' ? 'பெரிய ஆசிரியர் - கட்டுப்பாடு, கர்மா, சேவை' : 'The Great Teacher - Discipline, Karma, Service', 
      significations: language === 'tamil' ? 
        { 
          'கட்டுப்பாடு & பொறுப்பு': ['கட்டுப்பாடு மற்றும் கட்டமைப்பு', 'பொறுப்பு மற்றும் கடமை', 'கடின உழைப்பு மற்றும் விடாமுயற்சி', 'பொறுமை மற்றும் சகிப்புத்தன்மை', 'நேர மேலாண்மை', 'நீண்ட கால உறுதிப்பாடு'] 
        } : 
        { 
          'Discipline & Responsibility': ['Discipline and structure', 'Responsibility and duty', 'Hard work and perseverance', 'Patience and endurance', 'Time management', 'Long-term commitment'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'சனியின் முதன்மை போதனை முறை என்ன?', options: ['விரைவு வெகுமதிகள்', 'சவால்கள் மற்றும் தாமதங்கள் மூலம்', 'எளிதான வெற்றி', 'உடனடி திருப்தி'], correct: 1, explanation: 'சனி குணத்தை உருவாக்க சவால்கள், தடைகள் மற்றும் தாமதங்கள் மூலம் போதிக்கிறது' }] : 
        [{ question: 'What is Saturn\'s primary teaching method?', options: ['Quick rewards', 'Through challenges and delays', 'Easy success', 'Instant gratification'], correct: 1, explanation: 'Saturn teaches through challenges, obstacles, and delays to build character' }] 
    },
    rahu: { 
      name: language === 'tamil' ? 'ராகு (North Node)' : 'Rahu (North Node)', 
      sanskrit: 'राहु', 
      element: language === 'tamil' ? 'நிழல்/மாயை' : 'Shadow/Illusion', 
      symbol: '☊', 
      color: 'from-purple-600 to-indigo-800', 
      coreEssence: language === 'tamil' ? 'பித்து உருவாக்குபவர் - ஆசைகள், மாயைகள், வெளிநாடு' : 'The Obsession Creator - Desires, Illusions, Foreign', 
      significations: language === 'tamil' ? 
        { 
          'ஆசைகள் & பித்துகள்': ['தீவிர உலகியல் ஆசைகள்', 'பொருள் பித்துகள்', 'மேலும் மேலும் தாகம்', 'பழக்க வழக்கங்கள்', 'கட்டாய செயல்கள்', 'கட்டுப்படுத்த முடியாத லட்சியங்கள்'] 
        } : 
        { 
          'Desires & Obsessions': ['Intense worldly desires', 'Material obsessions', 'Insatiable hunger for more', 'Addictive behaviors', 'Compulsive actions', 'Uncontrolled ambitions'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'ராகு முதன்மையாக எதை குறிக்கிறது?', options: ['திருப்தி', 'உலகியல் ஆசைகள் மற்றும் பித்துகள்', 'ஆன்மீக அமைதி', 'பாரம்பரிய மதிப்புகள்'], correct: 1, explanation: 'ராகு தீவிர உலகியல் ஆசைகள், பித்துகள் மற்றும் பொருள் தாகங்களை குறிக்கிறது' }] : 
        [{ question: 'What does Rahu primarily represent?', options: ['Satisfaction', 'Worldly desires and obsessions', 'Spiritual peace', 'Traditional values'], correct: 1, explanation: 'Rahu represents intense worldly desires, obsessions, and material cravings' }] 
    },
    ketu: { 
      name: language === 'tamil' ? 'கேது (South Node)' : 'Ketu (South Node)', 
      sanskrit: 'केतु', 
      element: language === 'tamil' ? 'நிழல்/ஆன்மீகம்' : 'Shadow/Spirituality', 
      symbol: '☋', 
      color: 'from-amber-600 to-red-700', 
      coreEssence: language === 'tamil' ? 'விடுதலை செய்பவர் - விடுபடுதல், ஆன்மீகம், முந்தைய வாழ்க்கை' : 'The Liberator - Detachment, Spirituality, Past Life', 
      significations: language === 'tamil' ? 
        { 
          'ஆன்மீகம் & விடுதலை': ['ஆன்மீக விடுதலை (மோட்சம்)', 'பொருள்முதல்வாதத்திலிருந்து விடுபடுதல்', 'மாயாஜால அனுபவங்கள்', 'தெய்வீக அறிவு', 'ஞானம் தேடுதல்', 'துறவு'] 
        } : 
        { 
          'Spirituality & Liberation': ['Spiritual liberation (moksha)', 'Detachment from materialism', 'Mystical experiences', 'Divine knowledge', 'Enlightenment seeking', 'Renunciation'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: 'கேதுவின் முதன்மை ஆன்மீக முக்கியத்துவம் என்ன?', options: ['பொருள் வெற்றி', 'ஆன்மீக விடுதலை/மோட்சம்', 'உலகியல் ஆசைகள்', 'வேலை வளர்ச்சி'], correct: 1, explanation: 'கேது ஆன்மீக விடுதலை (மோட்சம்) மற்றும் பொருள் உலகிலிருந்து விடுபடுதலை குறிக்கிறது' }] : 
        [{ question: 'What is Ketu\'s primary spiritual significance?', options: ['Material success', 'Spiritual liberation/moksha', 'Worldly desires', 'Career growth'], correct: 1, explanation: 'Ketu represents spiritual liberation (moksha) and detachment from material world' }] 
    }
  };

  const housesData = {
    1: { 
      name: language === 'tamil' ? '1வது வீடு (லக்னம்)' : '1st House (Lagna)', 
      sanskrit: 'तनु भाव', 
      color: 'from-red-400 to-pink-500', 
      coreEssence: language === 'tamil' ? 'தன்மை - ஆளுமை, உடல், வாழ்க்கை திசை' : 'The Self - Personality, Body, Life Direction', 
      significations: language === 'tamil' ? 
        { 
          'தன்மை & ஆளுமை': ['உடல் மற்றும் தோற்றம்', 'ஆளுமை மற்றும் குணம்', 'தனிப்பட்ட அடையாளம்', 'சுய வெளிப்பாடு மற்றும் நடத்தை', 'தனிப்பட்ட காந்தம்', 'முதல் பார்வை'] 
        } : 
        { 
          'Self & Personality': ['Physical body and appearance', 'Personality and character', 'Individual identity', 'Self-expression and behavior', 'Personal magnetism', 'First impressions'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '1வது வீடு முதன்மையாக எதை குறிக்கிறது?', options: ['செல்வம்', 'தன்மை மற்றும் ஆளுமை', 'உறவுகள்', 'வேலை'], correct: 1, explanation: '1வது வீடு (லக்னம்) தன்மை, ஆளுமை, உடல் மற்றும் ஒட்டுமொத்த வாழ்க்கை திசையை குறிக்கிறது' }] : 
        [{ question: 'What does the 1st house primarily represent?', options: ['Wealth', 'Self and personality', 'Relationships', 'Career'], correct: 1, explanation: 'The 1st house (Lagna) represents the self, personality, physical body, and overall life direction' }] 
    },
    2: { 
      name: language === 'tamil' ? '2வது வீடு (தனம்)' : '2nd House (Dhana)', 
      sanskrit: 'धन भाव', 
      color: 'from-green-400 to-emerald-500', 
      coreEssence: language === 'tamil' ? 'செல்வம் & மதிப்புகள் - பணம், குடும்பம், பேச்சு' : 'Wealth & Values - Money, Family, Speech', 
      significations: language === 'tamil' ? 
        { 
          'செல்வம் & சொத்துக்கள்': ['பணம் மற்றும் நிதி வளங்கள்', 'தனிப்பட்ட சொத்துக்கள் மற்றும் சொத்துகள்', 'நீர்ம செல்வம் மற்றும் சேமிப்பு', 'பொருள் திரட்சி', 'நிதி பாதுகாப்பு', 'வருவாய் திறன்'] 
        } : 
        { 
          'Wealth & Possessions': ['Money and financial resources', 'Personal possessions and assets', 'Liquid wealth and savings', 'Material accumulation', 'Financial security', 'Earning capacity'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '2வது வீடு முதன்மையாக தொடர்புடையது:', options: ['வேலை வெற்றி', 'செல்வம் மற்றும் குடும்பம்', 'திருமணம்', 'ஆரோக்கியம்'], correct: 1, explanation: '2வது வீடு செல்வம், சொத்துக்கள், குடும்பம் மற்றும் பேச்சை குறிக்கிறது' }] : 
        [{ question: 'The 2nd house is primarily associated with:', options: ['Career success', 'Wealth and family', 'Marriage', 'Health'], correct: 1, explanation: 'The 2nd house represents wealth, possessions, family, and speech' }] 
    },
    3: { 
      name: language === 'tamil' ? '3வது வீடு (சஹஜம்)' : '3rd House (Sahaja)', 
      sanskrit: 'सहज भाव', 
      color: 'from-blue-400 to-cyan-500', 
      coreEssence: language === 'tamil' ? 'தொடர்பு & தைரியம் - சகோதரர்கள், முயற்சிகள், திறன்கள்' : 'Communication & Courage - Siblings, Efforts, Skills', 
      significations: language === 'tamil' ? 
        { 
          'தொடர்பு & ஊடகம்': ['எழுத்து மற்றும் பத்திரிகை', 'அனைத்து வகையான தொடர்புகள்', 'ஊடகம் மற்றும் வெளியீடு', 'இணையம் மற்றும் சமூக ஊடகம்', 'ஒளிபரப்பு மற்றும் தொலைத்தொடர்பு', 'தகவல் பகிர்வு'] 
        } : 
        { 
          'Communication & Media': ['Writing and journalism', 'All forms of communication', 'Media and publishing', 'Internet and social media', 'Broadcasting and telecommunications', 'Information sharing'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '3வது வீடு மிகவும் தொடர்புடையது:', options: ['திருமணம்', 'தொடர்பு மற்றும் சகோதரர்கள்', 'செல்வம்', 'ஆரோக்கியம்'], correct: 1, explanation: '3வது வீடு தொடர்பு, சகோதரர்கள், தைரியம் மற்றும் சுய முயற்சியை குறிக்கிறது' }] : 
        [{ question: 'The 3rd house is most associated with:', options: ['Marriage', 'Communication and siblings', 'Wealth', 'Health'], correct: 1, explanation: 'The 3rd house represents communication, siblings, courage, and self-effort' }] 
    },
    4: { 
      name: language === 'tamil' ? '4வது வீடு (சுகம்)' : '4th House (Sukha)', 
      sanskrit: 'सुख भाव', 
      color: 'from-indigo-400 to-purple-500', 
      coreEssence: language === 'tamil' ? 'வீடு & மகிழ்ச்சி - அம்மா, சொத்து, கல்வி' : 'Home & Happiness - Mother, Property, Education', 
      significations: language === 'tamil' ? 
        { 
          'வீடு & சொத்து': ['வீடு மற்றும் நிலம்', 'நிலம் மற்றும் சொத்து உரிமை', 'வீட்டு சூழல்', 'வீட்டு ஆறுதல்கள் மற்றும் ஆடம்பரங்கள்', 'வாழ்க்கை நிலைத்தன்மை', 'மூதாதையர் சொத்து'] 
        } : 
        { 
          'Home & Property': ['House and real estate', 'Land and property ownership', 'Domestic environment', 'Home comforts and luxuries', 'Residential stability', 'Ancestral property'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '4வது வீடு முதன்மையாக குறிக்கிறது:', options: ['வேலை', 'வீடு மற்றும் அம்மா', 'துணைவர்', 'குழந்தைகள்'], correct: 1, explanation: '4வது வீடு வீடு, அம்மா, சொத்து, கல்வி மற்றும் உணர்வு மகிழ்ச்சியை குறிக்கிறது' }] : 
        [{ question: 'The 4th house primarily represents:', options: ['Career', 'Home and mother', 'Spouse', 'Children'], correct: 1, explanation: 'The 4th house represents home, mother, property, education, and emotional happiness' }] 
    },
    5: { 
      name: language === 'tamil' ? '5வது வீடு (புத்திரம்)' : '5th House (Putra)', 
      sanskrit: 'पुत्र भाव', 
      color: 'from-yellow-400 to-orange-500', 
      coreEssence: language === 'tamil' ? 'படைப்பாற்றல் & குழந்தைகள் - அறிவு, காதல், ஊகம்' : 'Creativity & Children - Intelligence, Romance, Speculation', 
      significations: language === 'tamil' ? 
        { 
          'குழந்தைகள் & சந்ததி': ['குழந்தைகள் மற்றும் சந்ததி', 'கருவுறுதல் மற்றும் கருத்தரித்தல்', 'கர்ப்பம் மற்றும் பிரசவம்', 'பெற்றோர்ப் பணி மற்றும் குழந்தை வளர்ப்பு', 'குழந்தைகளுடன் உறவு', 'குழந்தைகள் மூலம் வாரிசு'] 
        } : 
        { 
          'Children & Progeny': ['Children and offspring', 'Fertility and conception', 'Pregnancy and childbirth', 'Parenting and child-rearing', 'Relationship with children', 'Legacy through children'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '5வது வீடு முதன்மையாக தொடர்புடையது:', options: ['வேலை', 'குழந்தைகள் மற்றும் படைப்பாற்றல்', 'திருமணம்', 'ஆரோக்கியம்'], correct: 1, explanation: '5வது வீடு குழந்தைகள், படைப்பாற்றல், அறிவு, காதல் மற்றும் ஊகத்தை குறிக்கிறது' }] : 
        [{ question: 'The 5th house is primarily associated with:', options: ['Career', 'Children and creativity', 'Marriage', 'Health'], correct: 1, explanation: 'The 5th house represents children, creativity, intelligence, romance, and speculation' }] 
    },
    6: { 
      name: language === 'tamil' ? '6வது வீடு (ரிபு)' : '6th House (Ripu)', 
      sanskrit: 'रिपु भाव', 
      color: 'from-red-500 to-rose-600', 
      coreEssence: language === 'tamil' ? 'சேவை & மோதல்கள் - ஆரோக்கியம், எதிரிகள், தினசரி வேலை' : 'Service & Conflicts - Health, Enemies, Daily Work', 
      significations: language === 'tamil' ? 
        { 
          'ஆரோக்கியம் & நோய்கள்': ['நோய்கள் மற்றும் ஆரோக்கிய பிரச்சினைகள்', 'மருத்துவ சிகிச்சை மற்றும் குணப்படுத்துதல்', 'ஆரோக்கிய பராமரிப்பு மற்றும் மருந்து', 'மீட்பு மற்றும் குணப்படுத்துதல்', 'ஆரோக்கிய சேவை மற்றும் செவிலியர்', 'தடுப்பு ஆரோக்கிய பராமரிப்பு'] 
        } : 
        { 
          'Health & Diseases': ['Diseases and health problems', 'Medical treatment and healing', 'Healthcare and medicine', 'Recovery and recuperation', 'Health service and nursing', 'Preventive healthcare'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '6வது வீடு முதன்மையாக தொடர்புடையது:', options: ['செல்வம்', 'ஆரோக்கியம் மற்றும் எதிரிகள்', 'திருமணம்', 'குழந்தைகள்'], correct: 1, explanation: '6வது வீடு ஆரோக்கியம், நோய்கள், எதிரிகள், சேவை மற்றும் தினசரி வேலையை குறிக்கிறது' }] : 
        [{ question: 'The 6th house is primarily associated with:', options: ['Wealth', 'Health and enemies', 'Marriage', 'Children'], correct: 1, explanation: 'The 6th house represents health, diseases, enemies, service, and daily work' }] 
    },
    7: { 
      name: language === 'tamil' ? '7வது வீடு (கலத்ரம்)' : '7th House (Kalatra)', 
      sanskrit: 'कलत्र भाव', 
      color: 'from-pink-400 to-rose-500', 
      coreEssence: language === 'tamil' ? 'கூட்டாண்மை & திருமணம் - துணைவர், வணிகம், பொது' : 'Partnership & Marriage - Spouse, Business, Public', 
      significations: language === 'tamil' ? 
        { 
          'திருமணம் & துணைவர்': ['வாழ்க்கை கூட்டாளர் மற்றும் துணைவர்', 'திருமணம் மற்றும் மணமகன்', 'திருமண மகிழ்ச்சி', 'திருமணம் மற்றும் சடங்குகள்', 'கணவன்-மனைவி உறவு', 'திருமண நிலைத்தன்மை'] 
        } : 
        { 
          'Marriage & Spouse': ['Life partner and spouse', 'Marriage and matrimony', 'Marital happiness', 'Wedding and ceremonies', 'Husband-wife relationship', 'Marital stability'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '7வது வீடு மிகவும் வலுவாக தொடர்புடையது:', options: ['குழந்தைகள்', 'திருமணம் மற்றும் கூட்டாண்மைகள்', 'ஆரோக்கியம்', 'வேலை'], correct: 1, explanation: '7வது வீடு திருமணம், துணைவர், வணிக கூட்டாண்மைகள் மற்றும் பொது வியாபாரங்களை குறிக்கிறது' }] : 
        [{ question: 'The 7th house is most strongly associated with:', options: ['Children', 'Marriage and partnerships', 'Health', 'Career'], correct: 1, explanation: 'The 7th house represents marriage, spouse, business partnerships, and public dealings' }] 
    },
    8: { 
      name: language === 'tamil' ? '8வது வீடு (ஆயுள்)' : '8th House (Ayur)', 
      sanskrit: 'आयुर भाव', 
      color: 'from-gray-600 to-black', 
      coreEssence: language === 'tamil' ? 'மாற்றம் & மர்மம் - மரணம், வாரிசு, மாயாஜாலம்' : 'Transformation & Mystery - Death, Inheritance, Occult', 
      significations: language === 'tamil' ? 
        { 
          'மரணம் & ஆயுள்': ['மரணம் மற்றும் இறப்பு செயல்முறை', 'ஆயுள் மற்றும் வாழ்நாள்', 'மரணத்திற்கு அருகில் அனுபவங்கள்', 'வாழ்க்கைக்கு ஆபத்தான சூழ்நிலைகள்', 'விபத்துகள் மற்றும் ஆபத்துகள்', 'வாழ்க்கை உள்ளுணர்வுகள்'] 
        } : 
        { 
          'Death & Longevity': ['Death and dying process', 'Longevity and lifespan', 'Near-death experiences', 'Life-threatening situations', 'Accidents and dangers', 'Survival instincts'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '8வது வீடு முதன்மையாக தொடர்புடையது:', options: ['திருமணம்', 'மாற்றம் மற்றும் மர்மங்கள்', 'வேலை', 'கல்வி'], correct: 1, explanation: '8வது வீடு மாற்றம், மரணம், வாரிசு, மாயாஜாலம் மற்றும் மறைக்கப்பட்ட விஷயங்களை குறிக்கிறது' }] : 
        [{ question: 'The 8th house is primarily associated with:', options: ['Marriage', 'Transformation and mysteries', 'Career', 'Education'], correct: 1, explanation: 'The 8th house represents transformation, death, inheritance, occult, and hidden matters' }] 
    },
    9: { 
      name: language === 'tamil' ? '9வது வீடு (தர்மம்)' : '9th House (Dharma)', 
      sanskrit: 'धर्म भाव', 
      color: 'from-amber-400 to-yellow-500', 
      coreEssence: language === 'tamil' ? 'ஞானம் & ஆன்மீகம் - அப்பா, குரு, உயர் கற்றல்' : 'Wisdom & Spirituality - Father, Guru, Higher Learning', 
      significations: language === 'tamil' ? 
        { 
          'ஆன்மீகம் & மதம்': ['ஆன்மீக நடைமுறைகள் மற்றும் நம்பிக்கைகள்', 'மத பக்தி', 'தர்மம் மற்றும் நீதி', 'ஆன்மீக ஆசிரியர்கள் மற்றும் குருக்கள்', 'புனித நூல்கள் மற்றும் வேதங்கள்', 'தெய்வீக கருணை மற்றும் ஆசீர்வாதங்கள்'] 
        } : 
        { 
          'Spirituality & Religion': ['Spiritual practices and beliefs', 'Religious devotion', 'Dharma and righteousness', 'Spiritual teachers and gurus', 'Sacred texts and scriptures', 'Divine grace and blessings'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '9வது வீடு மிகவும் வலுவாக தொடர்புடையது:', options: ['தினசரி வேலை', 'உயர் கற்றல் மற்றும் ஆன்மீகம்', 'திருமணம்', 'ஆரோக்கியம்'], correct: 1, explanation: '9வது வீடு உயர் கல்வி, ஆன்மீகம், அப்பா, குரு மற்றும் நீண்ட தூர பயணத்தை குறிக்கிறது' }] : 
        [{ question: 'The 9th house is most strongly associated with:', options: ['Daily work', 'Higher learning and spirituality', 'Marriage', 'Health'], correct: 1, explanation: 'The 9th house represents higher education, spirituality, father, guru, and long-distance travel' }] 
    },
    10: { 
      name: language === 'tamil' ? '10வது வீடு (கர்மம்)' : '10th House (Karma)', 
      sanskrit: 'कर्म भाव', 
      color: 'from-purple-500 to-indigo-600', 
      coreEssence: language === 'tamil' ? 'வேலை & புகழ் - தொழில், நிலை, பொது படம்' : 'Career & Reputation - Profession, Status, Public Image', 
      significations: language === 'tamil' ? 
        { 
          'வேலை & தொழில்': ['வேலை மற்றும் தொழில்முறை வாழ்க்கை', 'வேலை மற்றும் வேலைவாய்ப்பு', 'தொழில்முறை சாதனைகள்', 'வேலை அங்கீகாரம்', 'வேலை முன்னேற்றம்', 'தொழில்முறை புகழ்'] 
        } : 
        { 
          'Career & Profession': ['Career and professional life', 'Job and employment', 'Professional achievements', 'Work recognition', 'Career advancement', 'Professional reputation'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '10வது வீடு முதன்மையாக குறிக்கிறது:', options: ['குடும்ப வாழ்க்கை', 'வேலை மற்றும் புகழ்', 'ஆரோக்கியம்', 'கல்வி'], correct: 1, explanation: '10வது வீடு வேலை, தொழில், சமூக நிலை மற்றும் பொது புகழை குறிக்கிறது' }] : 
        [{ question: 'The 10th house primarily represents:', options: ['Family life', 'Career and reputation', 'Health', 'Education'], correct: 1, explanation: 'The 10th house represents career, profession, social status, and public reputation' }] 
    },
    11: { 
      name: language === 'tamil' ? '11வது வீடு (லாபம்)' : '11th House (Labha)', 
      sanskrit: 'लाभ भाव', 
      color: 'from-emerald-400 to-green-500', 
      coreEssence: language === 'tamil' ? 'லாபங்கள் & லட்சியங்கள் - வருமானம், நண்பர்கள், நிறைவேற்றம்' : 'Gains & Aspirations - Income, Friends, Fulfillment', 
      significations: language === 'tamil' ? 
        { 
          'வருமானம் & லாபங்கள்': ['வருமானம் மற்றும் வருவாய்', 'நிதி லாபங்கள் மற்றும் இலாபங்கள்', 'பண நன்மைகள்', 'சம்பளம் மற்றும் கூலி', 'வருவாய் மற்றும் வருவாய்', 'நிதி திரட்சி'] 
        } : 
        { 
          'Income & Gains': ['Income and earnings', 'Financial gains and profits', 'Monetary benefits', 'Salary and wages', 'Revenue and returns', 'Financial accumulation'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '11வது வீடு மிகவும் தொடர்புடையது:', options: ['ஆரோக்கிய பிரச்சினைகள்', 'வருமானம் மற்றும் லாபங்கள்', 'திருமணம்', 'கல்வி'], correct: 1, explanation: '11வது வீடு வருமானம், லாபங்கள், நண்பர்கள், லட்சியங்கள் மற்றும் ஆசை நிறைவேற்றத்தை குறிக்கிறது' }] : 
        [{ question: 'The 11th house is most associated with:', options: ['Health problems', 'Income and gains', 'Marriage', 'Education'], correct: 1, explanation: 'The 11th house represents income, gains, friends, aspirations, and desire fulfillment' }] 
    },
    12: { 
      name: language === 'tamil' ? '12வது வீடு (வியாயம்)' : '12th House (Vyaya)', 
      sanskrit: 'व्यय भाव', 
      color: 'from-blue-600 to-purple-700', 
      coreEssence: language === 'tamil' ? 'விடுதலை & இழப்பு - வெளிநாடு, ஆன்மீகம், செலவுகள்' : 'Liberation & Loss - Foreign, Spirituality, Expenses', 
      significations: language === 'tamil' ? 
        { 
          'செலவுகள் & இழப்புகள்': ['செலவுகள் மற்றும் செலவினங்கள்', 'நிதி இழப்புகள்', 'வீணடிப்பு மற்றும் சிதறடித்தல்', 'உற்பத்தியற்ற செலவு', 'பொருள் இழப்புகள்', 'பொருளாதார வடிகால்'] 
        } : 
        { 
          'Expenses & Losses': ['Expenses and expenditures', 'Financial losses', 'Wastage and dissipation', 'Unproductive spending', 'Material losses', 'Economic drainage'] 
        }, 
      practiceQuestions: language === 'tamil' ? 
        [{ question: '12வது வீடு முதன்மையாக தொடர்புடையது:', options: ['வேலை முன்னேற்றம்', 'வெளிநாடுகள் மற்றும் ஆன்மீகம்', 'திருமணம்', 'செல்வம் திரட்சி'], correct: 1, explanation: '12வது வீடு வெளிநாடுகள், ஆன்மீகம், செலவுகள், விடுதலை மற்றும் தனிமைப்படுத்தலை குறிக்கிறது' }] : 
        [{ question: 'The 12th house is primarily associated with:', options: ['Career advancement', 'Foreign lands and spirituality', 'Marriage', 'Wealth accumulation'], correct: 1, explanation: 'The 12th house represents foreign lands, spirituality, expenses, liberation, and isolation' }] 
    }
  };

  // Icon mappings
  const planetIcons = { sun: Sun, moon: Moon, mars: Zap, mercury: MessageCircle, jupiter: BookOpen, venus: Sparkles, saturn: Clock, rahu: TrendingUp, ketu: EyeOff };
  const houseIcons = { 1: User, 2: DollarSign, 3: MessageSquare, 4: Home, 5: Baby, 6: Shield, 7: Users2, 8: Skull, 9: GraduationCap, 10: Briefcase, 11: Gift, 12: Plane };
  const signIcons = { aries: Zap, taurus: Star, gemini: MessageCircle, cancer: Moon, leo: Sun, virgo: Heart, libra: Users2, scorpio: Zap, sagittarius: Target, capricorn: Crown, aquarius: Zap, pisces: Heart };

  const planets = [{ key: 'sun', name: 'Sun' }, { key: 'moon', name: 'Moon' }, { key: 'mars', name: 'Mars' }, { key: 'mercury', name: 'Mercury' }, { key: 'jupiter', name: 'Jupiter' }, { key: 'venus', name: 'Venus' }, { key: 'saturn', name: 'Saturn' }, { key: 'rahu', name: 'Rahu' }, { key: 'ketu', name: 'Ketu' }];
  const houses = Array.from({length: 12}, (_, i) => i + 1);
  const signs = Object.keys(zodiacSigns);
  const ascendants = Object.keys(houseLordships);

  // Helper functions
  const toggleSection = (section) => setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setUserAnswers(prev => ({ ...prev, [`${selectedSection}-${selectedSection === 'planets' ? selectedPlanet : selectedSection === 'houses' ? selectedHouse : selectedSign}-${questionIndex}`]: answerIndex }));
  };

  const calculateScore = () => {
    let questions = [];
    if (selectedSection === 'planets') questions = getPlanetData(selectedPlanet).practiceQuestions;
    else if (selectedSection === 'houses') questions = getHouseData(selectedHouse).practiceQuestions;
    else if (selectedSection === 'signs') questions = getZodiacSign(selectedSign).practiceQuestions;
    let correct = 0;
    questions.forEach((q: any, index: number) => {
      const key = `${selectedSection}-${selectedSection === 'planets' ? selectedPlanet : selectedSection === 'houses' ? selectedHouse : selectedSign}-${index}`;
      if (userAnswers[key] === q.correct) correct++;
    });
    return Math.round((correct / questions.length) * 100);
  };

  const getCurrentQuestions = () => {
    if (selectedSection === 'planets') return getPlanetData(selectedPlanet).practiceQuestions || [];
    if (selectedSection === 'houses') return getHouseData(selectedHouse).practiceQuestions || [];
    if (selectedSection === 'signs') return getZodiacSign(selectedSign).practiceQuestions || [];
    return [];
  };

  const getCurrentAnswers = () => {
    const prefix = `${selectedSection}-${selectedSection === 'planets' ? selectedPlanet : selectedSection === 'houses' ? selectedHouse : selectedSign}`;
    const filtered: any = {};
    Object.keys(userAnswers).forEach(key => {
      if (key.startsWith(prefix)) {
        const questionIndex = parseInt(key.split('-').pop());
        filtered[questionIndex] = userAnswers[key];
      }
    });
    return filtered;
  };

  const resetPractice = () => {
    const prefix = `${selectedSection}-${selectedSection === 'planets' ? selectedPlanet : selectedSection === 'houses' ? selectedHouse : selectedSign}`;
    setUserAnswers(prev => {
      const newAnswers = { ...prev };
      Object.keys(newAnswers).forEach(key => { if (key.startsWith(prefix)) delete newAnswers[key]; });
      return newAnswers;
    });
  };

  const getPlanetStrengthInSign = (planet, sign) => {
    const strength = planetaryStrengths[planet];
    if (!strength) return 'Unknown';
    if (strength.exaltation === sign) return 'Exalted';
    if (strength.debilitation === sign) return 'Debilitated';
    if (strength.ownSigns.includes(sign)) return 'Own Sign';
    if (strength.moolatrikona === sign) return 'Moolatrikona';
    if (strength.friends.includes(sign)) return 'Friendly';
    if (strength.enemies.includes(sign)) return 'Enemy';
    return 'Neutral';
  };

  const getAspectingHouses = (fromHouse, planet) => {
    const aspects = [];
    const seventhHouse = fromHouse + 6 > 12 ? fromHouse + 6 - 12 : fromHouse + 6;
    aspects.push(seventhHouse);
    
    if (aspectsData.special[planet]) {
      aspectsData.special[planet].aspects.forEach(aspect => {
        if (aspect !== 7) {
          const house = fromHouse + aspect - 1 > 12 ? fromHouse + aspect - 1 - 12 : fromHouse + aspect - 1;
          aspects.push(house);
        }
      });
    }
    return [...new Set(aspects)].sort((a, b) => a - b);
  };

  const getPlanetName = (planetKey) => {
    const planetNames = { sun: 'Sun', moon: 'Moon', mars: 'Mars', mercury: 'Mercury', jupiter: 'Jupiter', venus: 'Venus', saturn: 'Saturn', rahu: 'Rahu', ketu: 'Ketu' };
    return planetNames[planetKey] || planetKey;
  };

  useEffect(() => {
    const currentAnswers = getCurrentAnswers();
    const currentQuestions = getCurrentQuestions();
    if (Object.keys(currentAnswers).length === currentQuestions.length && currentQuestions.length > 0) {
      if (calculateScore() >= 80) {
        if (selectedSection === 'planets') setCompletedPlanets(prev => new Set([...prev, selectedPlanet]));
        else if (selectedSection === 'houses') setCompletedHouses(prev => new Set([...prev, selectedHouse]));
        else if (selectedSection === 'signs') setCompletedSigns(prev => new Set([...prev, selectedSign]));
      }
    }
  }, [userAnswers, selectedSection, selectedPlanet, selectedHouse, selectedSign]);

  return (
    <div className={`min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-2 sm:p-4 ${language === 'tamil' ? 'tamil-text' : ''}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center mb-4">
            <button
              onClick={() => setLanguage(language === 'english' ? 'tamil' : 'english')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              {language === 'english' ? 'தமிழ்' : 'English'}
            </button>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-indigo-900 mb-3">
            {language === 'tamil' ? tamilTranslations.mainTitle : 'Complete Vedic Astrology Mastery'}
          </h1>
          <p className="text-lg sm:text-xl text-indigo-700">
            {language === 'tamil' ? tamilTranslations.subtitle : '9 Planets • 12 Houses • 12 Signs • Strengths • Aspects • Lordships'}
          </p>
          <p className="text-indigo-600 mt-2">
            {language === 'tamil' ? tamilTranslations.description : 'Master the complete system of Jyotish'}
          </p>
        </div>

        {/* Main Navigation */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-4">
            <button onClick={() => setSelectedSection('planets')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'planets' ? 'bg-orange-500 text-white shadow-lg transform scale-105' : 'bg-orange-100 text-orange-700 hover:bg-orange-200'}`}>
              <Sun className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('planets')}
            </button>
            <button onClick={() => setSelectedSection('houses')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'houses' ? 'bg-blue-500 text-white shadow-lg transform scale-105' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}>
              <Home className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('houses')}
            </button>
            <button onClick={() => setSelectedSection('signs')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'signs' ? 'bg-purple-500 text-white shadow-lg transform scale-105' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}>
              <Compass className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('signs')}
            </button>
            <button onClick={() => setSelectedSection('strengths')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'strengths' ? 'bg-green-500 text-white shadow-lg transform scale-105' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}>
              <Calculator className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('strengths')}
            </button>
            <button onClick={() => setSelectedSection('aspects')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'aspects' ? 'bg-red-500 text-white shadow-lg transform scale-105' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
              <Eye className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('aspects')}
            </button>
            <button onClick={() => setSelectedSection('lordships')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'lordships' ? 'bg-yellow-500 text-white shadow-lg transform scale-105' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'}`}>
              <Settings className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('lordships')}
            </button>
            <button onClick={() => setSelectedSection('matrix')} className={`px-3 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${selectedSection === 'matrix' ? 'bg-indigo-500 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
              <LayoutGrid className="inline w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />{t('matrix')}
            </button>
          </div>
        </div>

        {/* Signs Section */}
        {selectedSection === 'signs' && (
          <>
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center">
                <Compass className="mr-2 sm:mr-3 text-purple-600" />{language === 'tamil' ? tamilTranslations.chooseZodiacSignToMaster : 'Choose Zodiac Sign to Master'}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                {signs.map((sign) => {
                  const SignIcon = signIcons[sign] || Star;
                  const isCompleted = completedSigns.has(sign);
                  return (
                    <button key={sign} onClick={() => setSelectedSign(sign)} className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${selectedSign === sign ? `border-purple-500 ${zodiacSigns[sign].color} bg-gradient-to-br text-white shadow-lg` : isCompleted ? 'border-green-400 bg-green-50 text-green-700 hover:border-green-500' : 'border-gray-200 hover:border-purple-300 bg-white hover:shadow-md'}`}>
                      <div className="relative">
                        <SignIcon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />
                        {isCompleted && <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 absolute -top-1 -right-1" />}
                      </div>
                      <div className="text-xs sm:text-sm font-bold">{language === 'tamil' ? getZodiacSign(sign).name : zodiacSigns[sign].name}</div>
                      <div className="text-xs mt-1 opacity-80">{zodiacSigns[sign].symbol}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
                <button onClick={() => setStudyMode('learn')} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-sm transition-all duration-200 ${studyMode === 'learn' ? 'bg-indigo-600 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
                  <BookOpen className="inline w-4 h-4 mr-1 sm:mr-2" />Learn
                </button>
                <button onClick={() => setStudyMode('practice')} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-sm transition-all duration-200 ${studyMode === 'practice' ? 'bg-indigo-600 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
                  <Brain className="inline w-4 h-4 mr-1 sm:mr-2" />Practice
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3">
                {studyMode === 'learn' && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                      <div className={`bg-gradient-to-r ${zodiacSigns[selectedSign].color} p-6 sm:p-8 text-white`}>
                        <div className="flex items-center mb-6">
                          {React.createElement(signIcons[selectedSign] || Star, { className: "w-12 h-12 sm:w-16 sm:h-16 mr-4 sm:mr-6" })}
                          <div>
                            <h2 className="text-2xl sm:text-3xl font-bold">{zodiacSigns[selectedSign].name}</h2>
                            <p className="text-lg sm:text-xl opacity-90">{zodiacSigns[selectedSign].sanskrit} • {zodiacSigns[selectedSign].symbol}</p>
                            <p className="text-sm sm:text-lg opacity-80">{zodiacSigns[selectedSign].element} • {zodiacSigns[selectedSign].quality} • Ruled by {zodiacSigns[selectedSign].ruler}</p>
                          </div>
                        </div>
                        <p className="text-lg sm:text-xl opacity-95 font-medium">{zodiacSigns[selectedSign].degrees}</p>
                      </div>
                      
                      <div className="p-6 sm:p-8">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                          <div className="bg-purple-50 p-4 rounded-xl">
                            <h3 className="font-bold text-purple-800 mb-2">Key Traits</h3>
                            <div className="text-sm space-y-1">
                              {zodiacSigns[selectedSign].traits.map((trait, idx) => (
                                <div key={idx} className="flex items-center"><div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>{trait}</div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 p-4 rounded-xl">
                            <h3 className="font-bold text-blue-800 mb-2">Body Parts</h3>
                            <div className="text-sm">{zodiacSigns[selectedSign].bodyParts.join(', ')}</div>
                            <h3 className="font-bold text-blue-800 mt-3 mb-2">Element</h3>
                            <div className="text-sm">{zodiacSigns[selectedSign].element}</div>
                          </div>
                          
                          <div className="bg-green-50 p-4 rounded-xl">
                            <h3 className="font-bold text-green-800 mb-2">Compatibility</h3>
                            <div className="text-sm">
                              <div><strong>Best:</strong> {zodiacSigns[selectedSign].compatibility.best.join(', ')}</div>
                              <div className="mt-1"><strong>Challenging:</strong> {zodiacSigns[selectedSign].compatibility.challenging.join(', ')}</div>
                            </div>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mt-6">
                          <div className="bg-orange-50 p-4 rounded-xl">
                            <h3 className="font-bold text-orange-800 mb-2">Career Fields</h3>
                            <div className="text-sm space-y-1">
                              {zodiacSigns[selectedSign].career.map((career, idx) => (
                                <div key={idx} className="flex items-center"><ArrowRight className="w-3 h-3 mr-2 text-orange-600" />{career}</div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="bg-yellow-50 p-4 rounded-xl">
                            <h3 className="font-bold text-yellow-800 mb-2">Strengths & Challenges</h3>
                            <div className="text-sm">
                              <div className="mb-2"><strong>Strengths:</strong> {zodiacSigns[selectedSign].strengths.join(', ')}</div>
                              <div><strong>Challenges:</strong> {zodiacSigns[selectedSign].challenges.join(', ')}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {studyMode === 'practice' && (
                  <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 flex items-center">
                      <Brain className="mr-2 sm:mr-3 text-purple-500" />{language === 'tamil' ? 'பயிற்சி கேள்விகள்' : 'Practice Questions'} - {language === 'tamil' ? getZodiacSign(selectedSign).name : zodiacSigns[selectedSign].name}
                    </h3>
                    <div className="space-y-6 sm:space-y-8">
                      {getCurrentQuestions().map((question, qIndex) => (
                        <div key={qIndex} className="border-2 border-gray-200 rounded-xl p-4 sm:p-6">
                          <h4 className="font-bold text-lg mb-4 sm:mb-6 text-gray-800 flex items-center">
                            <span className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mr-2 sm:mr-3 text-sm sm:text-base">{qIndex + 1}</span>
                            <span className="text-sm sm:text-lg">{question.question}</span>
                          </h4>
                          <div className="space-y-3">
                            {question.options.map((option, oIndex) => {
                              const currentAnswers = getCurrentAnswers();
                              const isSelected = currentAnswers[qIndex] === oIndex;
                              const isCorrect = oIndex === question.correct;
                              const showResult = currentAnswers[qIndex] !== undefined;
                              
                              let buttonClass = 'flex items-center p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 text-sm sm:text-base ';
                              
                              if (!showResult) {
                                buttonClass += 'bg-gray-50 hover:bg-gray-100 border-gray-200 hover:border-purple-300';
                              } else if (isSelected && isCorrect) {
                                buttonClass += 'bg-green-100 border-green-400 text-green-800';
                              } else if (isSelected && !isCorrect) {
                                buttonClass += 'bg-red-100 border-red-400 text-red-800';
                              } else if (isCorrect) {
                                buttonClass += 'bg-green-50 border-green-300 text-green-700';
                              } else {
                                buttonClass += 'bg-gray-50 border-gray-200';
                              }

                              return (
                                <label key={oIndex} className={buttonClass}>
                                  <input type="radio" name={`question-${qIndex}`} value={oIndex} checked={isSelected} onChange={() => handleAnswerSelect(qIndex, oIndex)} className="mr-3 sm:mr-4 w-4 h-4 sm:w-5 sm:h-5" />
                                  <span className="flex-grow font-medium">{option}</span>
                                  {showResult && isCorrect && <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 ml-3" />}
                                </label>
                              );
                            })}
                          </div>
                          {getCurrentAnswers()[qIndex] !== undefined && (
                            <div className="mt-4 sm:mt-6 p-4 sm:p-5 bg-blue-50 rounded-xl border border-blue-200">
                              <p className="text-blue-900 font-medium text-sm sm:text-base"><strong>Explanation:</strong> {question.explanation}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50 p-4 sm:p-6 rounded-xl">
                      <button onClick={resetPractice} className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-colors font-bold text-sm sm:text-base">Reset Practice</button>
                      {Object.keys(getCurrentAnswers()).length === getCurrentQuestions().length && getCurrentQuestions().length > 0 && (
                        <div className="text-center sm:text-right">
                          <div className="text-xl sm:text-2xl font-bold text-purple-600">Score: {calculateScore()}%</div>
                          <div className="text-xs sm:text-sm text-gray-600 mt-1">{calculateScore() >= 80 ? 'Excellent! Sign Mastered!' : 'Keep practicing to master this sign'}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center"><Compass className="mr-2 text-purple-500" />{language === 'tamil' ? 'விரைவு குறிப்பு' : 'Quick Reference'}</h3>
                  <div className="space-y-3 text-sm">
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">Ruler:</div><div className="text-gray-600">{zodiacSigns[selectedSign].ruler}</div></div>
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">Element:</div><div className="text-gray-600">{zodiacSigns[selectedSign].element}</div></div>
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">Quality:</div><div className="text-gray-600">{zodiacSigns[selectedSign].quality}</div></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-lg font-bold mb-4">Progress</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Questions</span>
                      <span className="text-sm font-bold text-purple-600">{Object.keys(getCurrentAnswers()).length}/{getCurrentQuestions().length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-purple-600 h-3 rounded-full transition-all duration-500" style={{ width: `${getCurrentQuestions().length > 0 ? (Object.keys(getCurrentAnswers()).length / getCurrentQuestions().length) * 100 : 0}%` }}></div>
                    </div>
                    {Object.keys(getCurrentAnswers()).length === getCurrentQuestions().length && getCurrentQuestions().length > 0 && (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-green-800 font-bold text-sm">Score: {calculateScore()}%</div>
                        <div className="text-green-600 text-xs mt-1">{calculateScore() >= 80 ? 'Sign Mastered!' : 'Keep practicing!'}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Planetary Strengths Section */}
        {selectedSection === 'strengths' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center">
                <Calculator className="mr-3 sm:mr-4 text-green-600" />{language === 'tamil' ? tamilTranslations.planetaryStrengthCalculator : 'Planetary Strength Calculator'}
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">Calculate planetary dignities and understand how planets gain or lose power in different signs.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">{language === 'tamil' ? tamilTranslations.interactiveStrengthCalculator : 'Interactive Strength Calculator'}</h3>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{language === 'tamil' ? tamilTranslations.selectPlanet : 'Select Planet'}</label>
                  <select value={selectedStrengthPlanet} onChange={(e) => setSelectedStrengthPlanet(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    {planets.map(planet => <option key={planet.key} value={planet.key}>{language === 'tamil' ? getPlanetData(planet.key).name : planet.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{language === 'tamil' ? tamilTranslations.selectSign : 'Select Sign'}</label>
                  <select value={selectedStrengthSign} onChange={(e) => setSelectedStrengthSign(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    {signs.map(sign => <option key={sign} value={sign}>{language === 'tamil' ? getZodiacSign(sign).name : zodiacSigns[sign].name}</option>)}
                  </select>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 sm:p-6 rounded-xl border-2 border-green-200 mb-6 sm:mb-8">
                <h4 className="font-bold text-lg text-green-800 mb-4">Result: {language === 'tamil' ? getPlanetData(selectedStrengthPlanet).name : planetData[selectedStrengthPlanet].name} in {language === 'tamil' ? getZodiacSign(selectedStrengthSign).name : zodiacSigns[selectedStrengthSign].name}</h4>
                <div className="text-lg font-bold text-green-700 mb-2">Strength: {getPlanetStrengthInSign(selectedStrengthPlanet, selectedStrengthSign)}</div>
                <p className="text-green-600">This placement creates {getPlanetStrengthInSign(selectedStrengthPlanet, selectedStrengthSign).toLowerCase()} energy for {language === 'tamil' ? getPlanetData(selectedStrengthPlanet).name : planetData[selectedStrengthPlanet].name}.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h4 className="font-bold text-lg mb-4">{language === 'tamil' ? getPlanetData(selectedStrengthPlanet).name : planetData[selectedStrengthPlanet].name} Dignity Table</h4>
                  <div className="space-y-3">
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <div className="font-bold text-yellow-800">Exaltation (Highest)</div>
                      <div className="text-yellow-700">{zodiacSigns[planetaryStrengths[selectedStrengthPlanet].exaltation].name} at {planetaryStrengths[selectedStrengthPlanet].exaltationDegree}</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <div className="font-bold text-green-800">Own Signs (Strong)</div>
                      <div className="text-green-700">{planetaryStrengths[selectedStrengthPlanet].ownSigns.map(sign => zodiacSigns[sign].name).join(', ')}</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="font-bold text-blue-800">Moolatrikona (Very Strong)</div>
                      <div className="text-blue-700">{zodiacSigns[planetaryStrengths[selectedStrengthPlanet].moolatrikona].name}</div>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <div className="font-bold text-red-800">Debilitation (Lowest)</div>
                      <div className="text-red-700">{zodiacSigns[planetaryStrengths[selectedStrengthPlanet].debilitation].name} at {planetaryStrengths[selectedStrengthPlanet].debilitationDegree}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-4">{language === 'tamil' ? getPlanetData(selectedStrengthPlanet).name : planetData[selectedStrengthPlanet].name} Relationships</h4>
                  <div className="space-y-3">
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <div className="font-bold text-green-800">Friends</div>
                      <div className="text-green-700">{planetaryStrengths[selectedStrengthPlanet].friends.map(getPlanetName).join(', ')}</div>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <div className="font-bold text-red-800">Enemies</div>
                      <div className="text-red-700">{planetaryStrengths[selectedStrengthPlanet].enemies.map(getPlanetName).join(', ')}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="font-bold text-gray-800">Neutral</div>
                      <div className="text-gray-700">{planetaryStrengths[selectedStrengthPlanet].neutral.map(getPlanetName).join(', ')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">Complete Planetary Dignity Reference</h3>
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 p-3 text-left font-bold">Planet</th>
                      <th className="border border-gray-200 p-3 text-left font-bold">Exaltation</th>
                      <th className="border border-gray-200 p-3 text-left font-bold">Own Signs</th>
                      <th className="border border-gray-200 p-3 text-left font-bold">Debilitation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planets.map(planet => (
                      <tr key={planet.key} className="hover:bg-gray-50">
                        <td className="border border-gray-200 p-3 font-medium">{planet.name}</td>
                        <td className="border border-gray-200 p-3 text-yellow-700 bg-yellow-50">{zodiacSigns[planetaryStrengths[planet.key].exaltation].name} ({planetaryStrengths[planet.key].exaltationDegree})</td>
                        <td className="border border-gray-200 p-3 text-green-700 bg-green-50">{planetaryStrengths[planet.key].ownSigns.map(sign => zodiacSigns[sign].name).join(', ')}</td>
                        <td className="border border-gray-200 p-3 text-red-700 bg-red-50">{zodiacSigns[planetaryStrengths[planet.key].debilitation].name} ({planetaryStrengths[planet.key].debilitationDegree})</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Aspects Section */}
        {selectedSection === 'aspects' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center">
                <Eye className="mr-3 sm:mr-4 text-red-600" />{language === 'tamil' ? tamilTranslations.planetaryAspectsSystem : 'Planetary Aspects (Drishti) System'}
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">Learn how planets "see" and influence different houses through their aspects.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center"><Sun className="mr-3 text-orange-500" />{language === 'tamil' ? tamilTranslations.selectPlanet : 'Select Planet'}</h3>
                <div className="grid grid-cols-3 gap-3">
                  {planets.map((planet) => {
                    const IconComponent = planetIcons[planet.key];
                    return (
                      <button key={planet.key} onClick={() => setSelectedMatrixPlanet(planet.key)} className={`p-3 rounded-lg border-2 transition-all duration-200 ${selectedMatrixPlanet === planet.key ? `border-red-500 ${planetData[planet.key].color} bg-gradient-to-br text-white` : 'border-gray-200 hover:border-red-300 bg-white'}`}>
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-1" />
                        <div className="text-xs font-bold">{planet.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center"><Home className="mr-3 text-blue-500" />{language === 'tamil' ? tamilTranslations.selectHouse : 'Select House'} Position</h3>
                <div className="grid grid-cols-4 gap-3">
                  {houses.map((house) => (
                    <button key={house} onClick={() => setSelectedMatrixHouse(house)} className={`p-3 rounded-lg border-2 transition-all duration-200 ${selectedMatrixHouse === house ? 'border-red-500 bg-red-100 text-red-800' : 'border-gray-200 hover:border-red-300 bg-white'}`}>
                      <div className="text-sm font-bold">{house}H</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">{language === 'tamil' ? getPlanetData(selectedMatrixPlanet).name : planetData[selectedMatrixPlanet].name} {language === 'tamil' ? tamilTranslations.inHouse : 'in'} {selectedMatrixHouse}H - {language === 'tamil' ? tamilTranslations.aspectAnalysis : 'Aspect Analysis'}</h3>

              <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 sm:p-6 rounded-xl border-2 border-red-200 mb-6 sm:mb-8">
                <h4 className="font-bold text-lg text-red-800 mb-4">{language === 'tamil' ? tamilTranslations.housesAspectedFrom : 'Houses Aspected from'} {selectedMatrixHouse}H</h4>
                <div className="text-lg font-bold text-red-700 mb-2">{language === 'tamil' ? tamilTranslations.aspects : 'Aspects'}: {getAspectingHouses(selectedMatrixHouse, selectedMatrixPlanet).join(', ')}</div>
                <p className="text-red-600">{language === 'tamil' ? getPlanetData(selectedMatrixPlanet).name : planetData[selectedMatrixPlanet].name} {language === 'tamil' ? tamilTranslations.influencesTheseLifeAreas : 'influences these life areas through its planetary aspects'}.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h4 className="font-bold text-lg mb-4">Universal Aspect Rules</h4>
                  <div className="space-y-3">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="font-bold text-blue-800">7th House Aspect</div>
                      <div className="text-blue-700">All planets aspect the 7th house from their position (opposition aspect)</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <div className="font-bold text-purple-800">Aspect Meaning</div>
                      <div className="text-purple-700">Planets influence houses they aspect, bringing their energy to those life areas</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-4">Special Planetary Aspects</h4>
                  <div className="space-y-3">
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <div className="font-bold text-red-800">Mars (Mangal)</div>
                      <div className="text-red-700">Aspects 4th, 7th, and 8th houses from its position</div>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <div className="font-bold text-yellow-800">Jupiter (Guru)</div>
                      <div className="text-yellow-700">Aspects 5th, 7th, and 9th houses from its position</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="font-bold text-gray-800">Saturn (Shani)</div>
                      <div className="text-gray-700">Aspects 3rd, 7th, and 10th houses from its position</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* House Lordships Section */}
        {selectedSection === 'lordships' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center">
                <Settings className="mr-3 sm:mr-4 text-yellow-600" />{language === 'tamil' ? tamilTranslations.houseLordshipSystem : 'House Lordship System'}
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">Understand which planets rule which houses for different ascendants (lagna).</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">{language === 'tamil' ? tamilTranslations.selectAscendantToViewLordships : 'Select Ascendant to View Lordships'}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8">
                {ascendants.map((ascendant) => (
                  <button key={ascendant} onClick={() => setSelectedAscendant(ascendant)} className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 ${selectedAscendant === ascendant ? `border-yellow-500 ${zodiacSigns[ascendant].color} bg-gradient-to-br text-white shadow-lg` : 'border-gray-200 hover:border-yellow-300 bg-white hover:shadow-md'}`}>
                    <div className="text-sm sm:text-base font-bold">{zodiacSigns[ascendant].name}</div>
                    <div className="text-xs mt-1 opacity-80">{zodiacSigns[ascendant].symbol}</div>
                  </button>
                ))}
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 sm:p-6 rounded-xl border-2 border-yellow-200 mb-6 sm:mb-8">
                <h4 className="font-bold text-lg text-yellow-800 mb-4">House Lords for {zodiacSigns[selectedAscendant].name} Ascendant</h4>
                <p className="text-yellow-700">When {zodiacSigns[selectedAscendant].name} is the 1st house (ascendant), the following planets rule each house:</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 p-3 text-left font-bold">House</th>
                      <th className="border border-gray-200 p-3 text-left font-bold">Sign</th>
                      <th className="border border-gray-200 p-3 text-left font-bold">Ruling Planet</th>
                      <th className="border border-gray-200 p-3 text-left font-bold">House Significance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {houses.map((house) => {
                      const signIndex = (signs.indexOf(selectedAscendant) + house - 1) % 12;
                      const signKey = signs[signIndex];
                      const lordPlanet = houseLordships[selectedAscendant][house];
                      
                      return (
                        <tr key={house} className="hover:bg-gray-50">
                          <td className="border border-gray-200 p-3 font-bold">{house}</td>
                          <td className="border border-gray-200 p-3">{zodiacSigns[signKey].name} {zodiacSigns[signKey].symbol}</td>
                          <td className="border border-gray-200 p-3 font-medium text-blue-700">{getPlanetName(lordPlanet)}</td>
                          <td className="border border-gray-200 p-3 text-sm">{housesData[house].coreEssence.split(' - ')[1]}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">{language === 'tamil' ? tamilTranslations.understandingHouseLordships : 'Understanding House Lordships'}</h3>
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-bold text-blue-800 mb-2">What is a House Lord?</h4>
                    <p className="text-blue-700 text-sm">The house lord is the planet that rules the zodiac sign falling in that house. It governs the themes and results of that house.</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-bold text-green-800 mb-2">Why Different for Each Ascendant?</h4>
                    <p className="text-green-700 text-sm">Since the ascendant determines which sign falls in the 1st house, all other house signs shift accordingly, changing the ruling planets.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-2">Functional Benefics & Malefics</h4>
                    <p className="text-purple-700 text-sm">The same planet can be benefic for one ascendant and malefic for another, depending on which houses it rules.</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-bold text-orange-800 mb-2">Multiple House Rulership</h4>
                    <p className="text-orange-700 text-sm">Some planets rule two houses (like Mercury ruling Gemini and Virgo), creating connections between life areas.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Matrix Section */}
        {selectedSection === 'matrix' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center">
                <LayoutGrid className="mr-3 sm:mr-4 text-indigo-600" />{language === 'tamil' ? tamilTranslations.planetHouseCombinationMatrix : 'Planet-House Combination Matrix'}
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">Explore all 108 combinations (9 planets × 12 houses) to understand planetary energies in different life areas.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center"><Sun className="mr-3 text-orange-500" />{language === 'tamil' ? tamilTranslations.selectPlanet : 'Select Planet'}</h3>
                <div className="grid grid-cols-3 gap-3">
                  {planets.map((planet) => {
                    const IconComponent = planetIcons[planet.key];
                    return (
                      <button key={planet.key} onClick={() => setSelectedMatrixPlanet(planet.key)} className={`p-3 rounded-lg border-2 transition-all duration-200 ${selectedMatrixPlanet === planet.key ? `border-indigo-500 ${planetData[planet.key].color} bg-gradient-to-br text-white` : 'border-gray-200 hover:border-indigo-300 bg-white'}`}>
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-1" />
                        <div className="text-xs font-bold">{planet.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center"><Home className="mr-3 text-blue-500" />{language === 'tamil' ? tamilTranslations.selectHouse : 'Select House'}</h3>
                <div className="grid grid-cols-4 gap-3">
                  {houses.map((house) => {
                    const HouseIcon = houseIcons[house];
                    return (
                      <button key={house} onClick={() => setSelectedMatrixHouse(house)} className={`p-3 rounded-lg border-2 transition-all duration-200 ${selectedMatrixHouse === house ? `border-indigo-500 ${housesData[house].color} bg-gradient-to-br text-white` : 'border-gray-200 hover:border-indigo-300 bg-white'}`}>
                        <HouseIcon className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-1" />
                        <div className="text-xs font-bold">{house}H</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
              <div className="text-center mb-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4">{language === 'tamil' ? getPlanetData(selectedMatrixPlanet).name : planetData[selectedMatrixPlanet].name} {language === 'tamil' ? tamilTranslations.inHouse : 'in'} {language === 'tamil' ? getHouseData(selectedMatrixHouse).name : housesData[selectedMatrixHouse].name}</h3>
                <div className="flex items-center justify-center mb-6">
                  <div className={`p-4 rounded-xl mr-4 ${planetData[selectedMatrixPlanet].color} bg-gradient-to-br text-white`}>
                    {React.createElement(planetIcons[selectedMatrixPlanet], { className: "w-8 h-8" })}
                  </div>
                  <div className="text-4xl">+</div>
                  <div className={`p-4 rounded-xl ml-4 ${housesData[selectedMatrixHouse].color} bg-gradient-to-br text-white`}>
                    {React.createElement(houseIcons[selectedMatrixHouse], { className: "w-8 h-8" })}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 sm:p-6 rounded-xl border-2 border-indigo-200">
                <h4 className="font-bold text-lg text-indigo-800 mb-4">Combination Effect:</h4>
                <p className="text-indigo-700 leading-relaxed text-base sm:text-lg">
                  {planetData[selectedMatrixPlanet].coreEssence} {language === 'tamil' ? tamilTranslations.combinedWith : 'combined with'} {housesData[selectedMatrixHouse].coreEssence} {language === 'tamil' ? tamilTranslations.createsUniqueEnergyBlend : 'creates a unique energy blend'} {language === 'tamil' ? tamilTranslations.affectingThisLifeArea : 'affecting this life area'}.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
                  <h4 className="font-bold text-orange-800 mb-3">Planet Energy:</h4>
                  <p className="text-orange-700">{planetData[selectedMatrixPlanet].coreEssence}</p>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-3">House Area:</h4>
                  <p className="text-blue-700">{housesData[selectedMatrixHouse].coreEssence}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Planets Section */}
        {selectedSection === 'planets' && (
          <>
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center">
                <Target className="mr-2 sm:mr-3 text-orange-600" />{language === 'tamil' ? tamilTranslations.choosePlanetToMaster : 'Choose Planet to Master'}
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-4">
                {planets.map((planet) => {
                  const IconComponent = planetIcons[planet.key];
                  const isCompleted = completedPlanets.has(planet.key);
                  return (
                    <button key={planet.key} onClick={() => setSelectedPlanet(planet.key)} className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${selectedPlanet === planet.key ? `border-orange-500 ${planetData[planet.key].color} bg-gradient-to-br text-white shadow-lg` : isCompleted ? 'border-green-400 bg-green-50 text-green-700 hover:border-green-500' : 'border-gray-200 hover:border-orange-300 bg-white hover:shadow-md'}`}>
                      <div className="relative">
                        <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />
                        {isCompleted && <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 absolute -top-1 -right-1" />}
                      </div>
                      <div className="text-xs sm:text-sm font-bold">{language === 'tamil' ? getPlanetData(planet.key).name : planet.name}</div>
                      <div className="text-xs mt-1 opacity-80">{planetData[planet.key].sanskrit}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
                <button onClick={() => setStudyMode('learn')} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-sm transition-all duration-200 ${studyMode === 'learn' ? 'bg-indigo-600 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
                  <BookOpen className="inline w-4 h-4 mr-1 sm:mr-2" />Learn Significations
                </button>
                <button onClick={() => setStudyMode('practice')} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-sm transition-all duration-200 ${studyMode === 'practice' ? 'bg-indigo-600 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
                  <Brain className="inline w-4 h-4 mr-1 sm:mr-2" />{language === 'tamil' ? 'பயிற்சி கேள்விகள்' : 'Practice Questions'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3">
                {studyMode === 'learn' && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                      <div className={`bg-gradient-to-r ${planetData[selectedPlanet].color} p-6 sm:p-8 text-white`}>
                        <div className="flex items-center mb-6">
                          {React.createElement(planetIcons[selectedPlanet], { className: "w-12 h-12 sm:w-16 sm:h-16 mr-4 sm:mr-6" })}
                          <div>
                            <h2 className="text-2xl sm:text-3xl font-bold">{language === 'tamil' ? getPlanetData(selectedPlanet).name : planetData[selectedPlanet].name}</h2>
                            <p className="text-lg sm:text-xl opacity-90">{planetData[selectedPlanet].sanskrit}</p>
                            <p className="text-sm sm:text-lg opacity-80">{planetData[selectedPlanet].element} Element • {planetData[selectedPlanet].symbol}</p>
                          </div>
                        </div>
                        <p className="text-lg sm:text-xl opacity-95 font-medium">{planetData[selectedPlanet].coreEssence}</p>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-500" />{language === 'tamil' ? 'முக்கிய அர்த்தங்கள் & பொருள்கள்' : 'Core Significations & Meanings'}
                      </h3>
                      <div className="space-y-6">
                        {Object.entries(planetData[selectedPlanet].significations).map(([category, items]) => (
                          <div key={category}>
                            <button onClick={() => toggleSection(category)} className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-200 border-2 border-transparent hover:border-indigo-200">
                              <span className="font-bold text-base sm:text-lg text-gray-800">{language === 'tamil' ? tamilTranslations[category] || category : category}</span>
                              <div className="flex items-center">
                                <span className="text-sm text-gray-600 mr-3">{(items as any[]).length} {language === 'tamil' ? 'பொருட்கள்' : 'items'}</span>
                                {expandedSections[category] ? <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" /> : <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />}
                              </div>
                            </button>
                            {expandedSections[category] && (
                              <div className="mt-4 ml-6 space-y-3">
                                {(items as any[]).map((item, index) => (
                                  <div key={index} className="flex items-start bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                                    <div className="w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                                    <span className="text-gray-800 font-medium text-sm sm:text-base">{item}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {studyMode === 'practice' && (
                  <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 flex items-center">
                      <Brain className="mr-2 sm:mr-3 text-purple-500" />Master {language === 'tamil' ? getPlanetData(selectedPlanet).name : planetData[selectedPlanet].name} - {language === 'tamil' ? 'பயிற்சி கேள்விகள்' : 'Practice Questions'}
                    </h3>
                    <div className="space-y-6 sm:space-y-8">
                      {getCurrentQuestions().map((question, qIndex) => (
                        <div key={qIndex} className="border-2 border-gray-200 rounded-xl p-4 sm:p-6">
                          <h4 className="font-bold text-lg mb-4 sm:mb-6 text-gray-800 flex items-center">
                            <span className="w-6 h-6 sm:w-8 sm:h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-2 sm:mr-3 text-sm sm:text-base">{qIndex + 1}</span>
                            <span className="text-sm sm:text-lg">{question.question}</span>
                          </h4>
                          <div className="space-y-3">
                            {question.options.map((option, oIndex) => {
                              const currentAnswers = getCurrentAnswers();
                              const isSelected = currentAnswers[qIndex] === oIndex;
                              const isCorrect = oIndex === question.correct;
                              const showResult = currentAnswers[qIndex] !== undefined;
                              
                              let buttonClass = 'flex items-center p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 text-sm sm:text-base ';
                              
                              if (!showResult) {
                                buttonClass += 'bg-gray-50 hover:bg-gray-100 border-gray-200 hover:border-indigo-300';
                              } else if (isSelected && isCorrect) {
                                buttonClass += 'bg-green-100 border-green-400 text-green-800';
                              } else if (isSelected && !isCorrect) {
                                buttonClass += 'bg-red-100 border-red-400 text-red-800';
                              } else if (isCorrect) {
                                buttonClass += 'bg-green-50 border-green-300 text-green-700';
                              } else {
                                buttonClass += 'bg-gray-50 border-gray-200';
                              }

                              return (
                                <label key={oIndex} className={buttonClass}>
                                  <input type="radio" name={`question-${qIndex}`} value={oIndex} checked={isSelected} onChange={() => handleAnswerSelect(qIndex, oIndex)} className="mr-3 sm:mr-4 w-4 h-4 sm:w-5 sm:h-5" />
                                  <span className="flex-grow font-medium">{option}</span>
                                  {showResult && isCorrect && <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 ml-3" />}
                                </label>
                              );
                            })}
                          </div>
                          {getCurrentAnswers()[qIndex] !== undefined && (
                            <div className="mt-4 sm:mt-6 p-4 sm:p-5 bg-blue-50 rounded-xl border border-blue-200">
                              <p className="text-blue-900 font-medium text-sm sm:text-base"><strong>Explanation:</strong> {question.explanation}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50 p-4 sm:p-6 rounded-xl">
                      <button onClick={resetPractice} className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-colors font-bold text-sm sm:text-base">Reset Practice</button>
                      {Object.keys(getCurrentAnswers()).length === getCurrentQuestions().length && getCurrentQuestions().length > 0 && (
                        <div className="text-center sm:text-right">
                          <div className="text-xl sm:text-2xl font-bold text-indigo-600">Score: {calculateScore()}%</div>
                          <div className="text-xs sm:text-sm text-gray-600 mt-1">{calculateScore() >= 80 ? 'Excellent! Planet Mastered!' : 'Keep practicing to master this planet'}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center"><Crown className="mr-2 text-yellow-500" />{language === 'tamil' ? 'விரைவு குறிப்பு' : 'Quick Reference'}</h3>
                  <div className="space-y-3 text-sm">
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">{language === 'tamil' ? 'உறுப்பு:' : 'Element:'}</div><div className="text-gray-600">{planetData[selectedPlanet].element}</div></div>
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">{language === 'tamil' ? 'முக்கிய பங்கு:' : 'Core Role:'}</div><div className="text-gray-600">{planetData[selectedPlanet].coreEssence.split(' - ')[1]}</div></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-lg font-bold mb-4">{language === 'tamil' ? 'கற்றல் முன்னேற்றம்' : 'Learning Progress'}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{language === 'tamil' ? 'பயிற்சி கேள்விகள்' : 'Practice Questions'}</span>
                      <span className="text-sm font-bold text-purple-600">{Object.keys(getCurrentAnswers()).length}/{getCurrentQuestions().length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-purple-600 h-3 rounded-full transition-all duration-500" style={{ width: `${getCurrentQuestions().length > 0 ? (Object.keys(getCurrentAnswers()).length / getCurrentQuestions().length) * 100 : 0}%` }}></div>
                    </div>
                    {Object.keys(getCurrentAnswers()).length === getCurrentQuestions().length && getCurrentQuestions().length > 0 && (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-green-800 font-bold text-sm">Current Score: {calculateScore()}%</div>
                        <div className="text-green-600 text-xs mt-1">{calculateScore() >= 80 ? 'Planet Mastered!' : 'Keep practicing!'}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Houses Section */}
        {selectedSection === 'houses' && (
          <>
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center">
                <Home className="mr-2 sm:mr-3 text-blue-600" />{language === 'tamil' ? tamilTranslations.chooseHouseToMaster : 'Choose House to Master'}
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                {houses.map((house) => {
                  const HouseIcon = houseIcons[house];
                  const isCompleted = completedHouses.has(house);
                  return (
                    <button key={house} onClick={() => setSelectedHouse(house)} className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${selectedHouse === house ? `border-blue-500 ${housesData[house].color} bg-gradient-to-br text-white shadow-lg` : isCompleted ? 'border-green-400 bg-green-50 text-green-700 hover:border-green-500' : 'border-gray-200 hover:border-blue-300 bg-white hover:shadow-md'}`}>
                      <div className="relative">
                        <HouseIcon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />
                        {isCompleted && <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 absolute -top-1 -right-1" />}
                      </div>
                      <div className="text-xs sm:text-sm font-bold">{house}H</div>
                      <div className="text-xs mt-1 opacity-80">{language === 'tamil' ? getHouseData(house).name.split(' ')[0] : housesData[house].name.split(' ')[0]}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6">
              <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
                <button onClick={() => setStudyMode('learn')} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-sm transition-all duration-200 ${studyMode === 'learn' ? 'bg-indigo-600 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
                  <BookOpen className="inline w-4 h-4 mr-1 sm:mr-2" />Learn House Meanings
                </button>
                <button onClick={() => setStudyMode('practice')} className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold text-sm transition-all duration-200 ${studyMode === 'practice' ? 'bg-indigo-600 text-white shadow-lg transform scale-105' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}>
                  <Brain className="inline w-4 h-4 mr-1 sm:mr-2" />{language === 'tamil' ? 'பயிற்சி கேள்விகள்' : 'Practice Questions'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-3">
                {studyMode === 'learn' && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                      <div className={`bg-gradient-to-r ${housesData[selectedHouse].color} p-6 sm:p-8 text-white`}>
                        <div className="flex items-center mb-6">
                          {React.createElement(houseIcons[selectedHouse], { className: "w-12 h-12 sm:w-16 sm:h-16 mr-4 sm:mr-6" })}
                          <div>
                            <h2 className="text-2xl sm:text-3xl font-bold">{housesData[selectedHouse].name}</h2>
                            <p className="text-lg sm:text-xl opacity-90">{housesData[selectedHouse].sanskrit}</p>
                          </div>
                        </div>
                        <p className="text-lg sm:text-xl opacity-95 font-medium">{housesData[selectedHouse].coreEssence}</p>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                      <h3 className="text-xl sm:text-2xl font-bold mb-6 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-500" />House Significations & Meanings
                      </h3>
                      <div className="space-y-6">
                        {Object.entries(housesData[selectedHouse].significations).map(([category, items]) => (
                          <div key={category}>
                            <button onClick={() => toggleSection(category)} className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl hover:from-blue-100 hover:to-purple-100 transition-all duration-200 border-2 border-transparent hover:border-blue-200">
                              <span className="font-bold text-base sm:text-lg text-gray-800">{language === 'tamil' ? tamilTranslations[category] || category : category}</span>
                              <div className="flex items-center">
                                <span className="text-sm text-gray-600 mr-3">{(items as any[]).length} {language === 'tamil' ? 'பொருட்கள்' : 'items'}</span>
                                {expandedSections[category] ? <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" /> : <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />}
                              </div>
                            </button>
                            {expandedSections[category] && (
                              <div className="mt-4 ml-6 space-y-3">
                                {(items as any[]).map((item, index) => (
                                  <div key={index} className="flex items-start bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                                    <span className="text-gray-800 font-medium text-sm sm:text-base">{item}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {studyMode === 'practice' && (
                  <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 flex items-center">
                      <Brain className="mr-2 sm:mr-3 text-purple-500" />Master {housesData[selectedHouse].name} - Practice Questions
                    </h3>
                    <div className="space-y-6 sm:space-y-8">
                      {getCurrentQuestions().map((question, qIndex) => (
                        <div key={qIndex} className="border-2 border-gray-200 rounded-xl p-4 sm:p-6">
                          <h4 className="font-bold text-lg mb-4 sm:mb-6 text-gray-800 flex items-center">
                            <span className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-2 sm:mr-3 text-sm sm:text-base">{qIndex + 1}</span>
                            <span className="text-sm sm:text-lg">{question.question}</span>
                          </h4>
                          <div className="space-y-3">
                            {question.options.map((option, oIndex) => {
                              const currentAnswers = getCurrentAnswers();
                              const isSelected = currentAnswers[qIndex] === oIndex;
                              const isCorrect = oIndex === question.correct;
                              const showResult = currentAnswers[qIndex] !== undefined;
                              
                              let buttonClass = 'flex items-center p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 text-sm sm:text-base ';
                              
                              if (!showResult) {
                                buttonClass += 'bg-gray-50 hover:bg-gray-100 border-gray-200 hover:border-blue-300';
                              } else if (isSelected && isCorrect) {
                                buttonClass += 'bg-green-100 border-green-400 text-green-800';
                              } else if (isSelected && !isCorrect) {
                                buttonClass += 'bg-red-100 border-red-400 text-red-800';
                              } else if (isCorrect) {
                                buttonClass += 'bg-green-50 border-green-300 text-green-700';
                              } else {
                                buttonClass += 'bg-gray-50 border-gray-200';
                              }

                              return (
                                <label key={oIndex} className={buttonClass}>
                                  <input type="radio" name={`question-${qIndex}`} value={oIndex} checked={isSelected} onChange={() => handleAnswerSelect(qIndex, oIndex)} className="mr-3 sm:mr-4 w-4 h-4 sm:w-5 sm:h-5" />
                                  <span className="flex-grow font-medium">{option}</span>
                                  {showResult && isCorrect && <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 ml-3" />}
                                </label>
                              );
                            })}
                          </div>
                          {getCurrentAnswers()[qIndex] !== undefined && (
                            <div className="mt-4 sm:mt-6 p-4 sm:p-5 bg-blue-50 rounded-xl border border-blue-200">
                              <p className="text-blue-900 font-medium text-sm sm:text-base"><strong>Explanation:</strong> {question.explanation}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50 p-4 sm:p-6 rounded-xl">
                      <button onClick={resetPractice} className="w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-colors font-bold text-sm sm:text-base">Reset Practice</button>
                      {Object.keys(getCurrentAnswers()).length === getCurrentQuestions().length && getCurrentQuestions().length > 0 && (
                        <div className="text-center sm:text-right">
                          <div className="text-xl sm:text-2xl font-bold text-blue-600">Score: {calculateScore()}%</div>
                          <div className="text-xs sm:text-sm text-gray-600 mt-1">{calculateScore() >= 80 ? 'Excellent! House Mastered!' : 'Keep practicing to master this house'}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center"><Home className="mr-2 text-blue-500" />{language === 'tamil' ? 'விரைவு குறிப்பு' : 'Quick Reference'}</h3>
                  <div className="space-y-3 text-sm">
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">Sanskrit:</div><div className="text-gray-600">{housesData[selectedHouse].sanskrit}</div></div>
                    <div className="bg-gray-50 p-3 rounded-lg"><div className="font-bold text-gray-700">Core Theme:</div><div className="text-gray-600">{housesData[selectedHouse].coreEssence.split(' - ')[1]}</div></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
                  <h3 className="text-lg font-bold mb-4">{language === 'tamil' ? 'கற்றல் முன்னேற்றம்' : 'Learning Progress'}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{language === 'tamil' ? 'பயிற்சி கேள்விகள்' : 'Practice Questions'}</span>
                      <span className="text-sm font-bold text-blue-600">{Object.keys(getCurrentAnswers()).length}/{getCurrentQuestions().length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blue-600 h-3 rounded-full transition-all duration-500" style={{ width: `${getCurrentQuestions().length > 0 ? (Object.keys(getCurrentAnswers()).length / getCurrentQuestions().length) * 100 : 0}%` }}></div>
                    </div>
                    {Object.keys(getCurrentAnswers()).length === getCurrentQuestions().length && getCurrentQuestions().length > 0 && (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-green-800 font-bold text-sm">Current Score: {calculateScore()}%</div>
                        <div className="text-green-600 text-xs mt-1">{calculateScore() >= 80 ? 'House Mastered!' : 'Keep practicing!'}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Overall Progress */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mt-8">
          <h3 className="text-lg sm:text-xl font-bold mb-4 text-center">Overall Mastery Progress</h3>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-orange-600">{completedPlanets.size}/9</div>
              <div className="text-xs sm:text-sm text-gray-600">Planets Mastered</div>
              <div className="w-full bg-orange-200 rounded-full h-2 mt-2">
                <div className="bg-orange-600 h-2 rounded-full transition-all duration-500" style={{ width: `${(completedPlanets.size / 9) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600">{completedHouses.size}/12</div>
              <div className="text-xs sm:text-sm text-gray-600">Houses Mastered</div>
              <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: `${(completedHouses.size / 12) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-600">{completedSigns.size}/12</div>
              <div className="text-xs sm:text-sm text-gray-600">Signs Mastered</div>
              <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                <div className="bg-purple-600 h-2 rounded-full transition-all duration-500" style={{ width: `${(completedSigns.size / 12) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VedicAstrologyApp;