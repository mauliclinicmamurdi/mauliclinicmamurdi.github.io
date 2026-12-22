/* Live: visitors review, then send the request themselves in WhatsApp. */
const PREVIEW_MODE = false;
const CLINIC_WHATSAPP = "919820829796";

const translations = {
  en: {
    navServices:"Services", navDoctor:"Our doctor", navVisit:"Visit us", navFaq:"FAQs",
    book:"Request visit", call:"Call clinic", heroEyebrow:"NEIGHBORHOOD CLINIC · MAMURDI",
    heroTitle:["Care for your family, ","close to home."],
    heroLead:"A welcoming place for everyday consultations, preventive care and practical guidance from Dr. Mrunal Phondekar.",
    heroNote:"Walk-ins welcome. Sunday closed.", artCaption:"A welcoming space for care",
    hours:"VISITING HOURS", morning:"10:00 AM – 1:30 PM", evening:"6:30 PM – 9:30 PM",
    doctorLabel:"MAIN DOCTOR", locationLabel:"LOCATION", directionsLink:"View location details →",
    servicesEyebrow:"OUR SERVICES", servicesTitle:"How we can help", servicesLead:"Explore the clinic’s services and call ahead to confirm availability.",
    all:"All services", care:"Consultations", tests:"Tests & imaging", other:"Other visits",
    general:"General consultations", generalDesc:"Discuss everyday health concerns and the next steps in your care.",
    preventive:"Preventive care", preventiveDesc:"Talk about checkups, wellness and preventive care options.",
    blood:"Blood tests", bloodDesc:"Call ahead to check available tests and preparation instructions.",
    xray:"X-ray services", xrayDesc:"Confirm imaging availability and visit instructions with the clinic.",
    visiting:"Visiting doctors", visitingDesc:"Ask the clinic about visiting doctors and their schedules.",
    homeVisits:"Home visits", homeDesc:"Contact the clinic to discuss availability for a home visit.",
    request:"Request visit", doctorEyebrow:"MEET THE DOCTOR",
    doctorDesc:"The main doctor at Mauli Clinic. For consultation availability or questions about services, contact the clinic before your visit.",
    visitEyebrow:"PLAN YOUR VISIT", visitTitle:"Find the clinic",
    callAhead:"Please call to confirm visiting days and service availability.", directions:"Get directions", mapCaption:"Illustrative map",
    faqEyebrow:"BEFORE YOU VISIT", faqTitle:"Common questions",
    q1:"How do I request a visit?", a1:"Call the clinic or use the visit request form. The clinic needs to confirm your appointment.",
    q2:"What are the visiting hours?", a2:"Morning 10:00 AM to 1:30 PM and evening 6:30 PM to 9:30 PM. Sunday is closed and Saturday is rarely available. Call about holidays.",
    q3:"What should I bring?", a3:"If relevant, bring previous prescriptions, reports and a list of medicines to your consultation.",
    q4:"Can I ask about tests or home visits?", a4:"Yes. Call the clinic to confirm availability and any instructions before visiting.",
    emergency:"For a medical emergency, contact local emergency services immediately.",
    contactEyebrow:"CONTACT MAULI CLINIC", contactTitle:"Plan your next visit", privacy:"Privacy information", top:"Back to top ↑",
    bookingEyebrow:"VISIT REQUEST", bookingTitle:"Request a visit",
    bookingIntro:"This preview demonstrates the request process. No information will be sent.",
    name:"Full name", phone:"Phone number", date:"Preferred date", slot:"Preferred session", select:"Select session",
    morningOption:"Morning", eveningOption:"Evening", service:"Service",
    hint:"Please do not include medical details. A preferred session is subject to clinic confirmation.",
    review:"Review request", reviewTitle:"Request preview", demoNotice:"Demo only. Nothing has been sent or booked.",
    edit:"Edit details", done:"Done",
    privacyBody:"This is a local design preview. The request form keeps information only while the preview is open and sends nothing. Call and directions links may open external apps or websites. Please avoid entering real patient information.",
    phoneError:"Enter a valid phone number with 7 to 15 digits.", dateError:"Choose today or a later date.",
    filterResult:"services shown", light:"Switch to light mode", dark:"Switch to dark mode",
    previewLabel:"Design preview", previewNote:"No requests are sent",
    livePrivacy:"The request form prepares a WhatsApp message with your name, phone number, preferred date and session. You choose whether to send it in WhatsApp. Contact the clinic for its privacy and retention practices.",
    liveIntro:"Review your details before opening WhatsApp. The clinic must confirm your visit.",
    liveNotice:"Opening WhatsApp prepares a message. Tap Send there to contact the clinic.", openWhatsApp:"Open WhatsApp"
  },
  mr: {
    navServices:"सेवा", navDoctor:"आमचे डॉक्टर", navVisit:"भेट द्या", navFaq:"प्रश्न",
    book:"भेटीची विनंती", call:"क्लिनिकला फोन करा", heroEyebrow:"स्थानिक क्लिनिक · मामुर्डी",
    heroTitle:["कुटुंबाच्या आरोग्याची काळजी, ","घराच्या जवळ."],
    heroLead:"डॉ. मृणाल फोंडेकर यांच्याकडून नियमित सल्ला, प्रतिबंधात्मक सेवा आणि मार्गदर्शनासाठी आपले स्वागत आहे.",
    heroNote:"थेट भेट चालते. रविवारी बंद.", artCaption:"स्वागतशील उपचारस्थळाचे चित्र",
    hours:"भेटीच्या वेळा", morning:"सकाळी १०:०० – दुपारी १:३०", evening:"संध्याकाळी ६:३० – रात्री ९:३०",
    doctorLabel:"मुख्य डॉक्टर", locationLabel:"ठिकाण", directionsLink:"ठिकाणाची माहिती →",
    servicesEyebrow:"आमच्या सेवा", servicesTitle:"आमच्या सेवा जाणून घ्या", servicesLead:"सेवांच्या उपलब्धतेसाठी आधी क्लिनिकला फोन करा.",
    all:"सर्व सेवा", care:"सल्लामसलत", tests:"तपासण्या", other:"इतर भेटी",
    general:"सामान्य सल्लामसलत", generalDesc:"दैनंदिन आरोग्याच्या तक्रारी आणि पुढील काळजीबद्दल चर्चा करा.",
    preventive:"प्रतिबंधात्मक काळजी", preventiveDesc:"आरोग्य तपासणी आणि प्रतिबंधात्मक काळजीबद्दल चर्चा करा.",
    blood:"रक्त तपासण्या", bloodDesc:"उपलब्ध तपासण्या आणि तयारीच्या सूचनांसाठी आधी फोन करा.",
    xray:"एक्स-रे सेवा", xrayDesc:"उपलब्धता आणि भेटीच्या सूचनांसाठी क्लिनिकशी संपर्क साधा.",
    visiting:"भेट देणारे डॉक्टर", visitingDesc:"डॉक्टरांच्या वेळापत्रकाबद्दल क्लिनिकला विचारा.",
    homeVisits:"घरी भेट", homeDesc:"घरी भेटीच्या उपलब्धतेबद्दल क्लिनिकशी संपर्क साधा.",
    request:"भेटीची विनंती", doctorEyebrow:"डॉक्टरांची ओळख",
    doctorDesc:"माउली क्लिनिकचे मुख्य डॉक्टर. सल्लामसलतीच्या वेळेसाठी किंवा सेवांबद्दल माहितीसाठी आधी संपर्क साधा.",
    visitEyebrow:"भेटीचे नियोजन", visitTitle:"क्लिनिकचा पत्ता",
    callAhead:"भेटीचे दिवस आणि सेवांची उपलब्धता फोनवरून निश्चित करा.", directions:"दिशा पहा", mapCaption:"प्रातिनिधिक नकाशा",
    faqEyebrow:"भेटीपूर्वी", faqTitle:"सामान्य प्रश्न",
    q1:"भेटीची विनंती कशी करावी?", a1:"क्लिनिकला फोन करा किंवा विनंती फॉर्म वापरा. भेट क्लिनिकने निश्चित करणे आवश्यक आहे.",
    q2:"भेटीच्या वेळा कोणत्या?", a2:"सकाळी १० ते दुपारी १:३० आणि संध्याकाळी ६:३० ते रात्री ९:३०. रविवारी बंद; शनिवारी क्वचितच उपलब्ध. सुट्ट्यांसाठी फोन करा.",
    q3:"सोबत काय आणावे?", a3:"आवश्यक असल्यास जुनी औषधपत्रे, अहवाल आणि औषधांची यादी आणा.",
    q4:"तपासण्या किंवा घरच्या भेटीबद्दल विचारता येईल का?", a4:"होय. उपलब्धता आणि सूचनांसाठी आधी फोन करा.",
    emergency:"वैद्यकीय आपत्कालीन परिस्थितीत तातडीने स्थानिक आपत्कालीन सेवांशी संपर्क साधा.",
    contactEyebrow:"माउली क्लिनिकशी संपर्क", contactTitle:"पुढील भेटीचे नियोजन करा", privacy:"गोपनीयता माहिती", top:"वर जा ↑",
    bookingEyebrow:"भेटीची विनंती", bookingTitle:"भेटीची विनंती करा",
    bookingIntro:"हा नमुना आहे. कोणतीही माहिती पाठवली जाणार नाही.",
    name:"पूर्ण नाव", phone:"फोन क्रमांक", date:"पसंत केलेली तारीख", slot:"पसंत केलेली वेळ", select:"वेळ निवडा",
    morningOption:"सकाळ", eveningOption:"संध्याकाळ", service:"सेवा",
    hint:"वैद्यकीय तपशील लिहू नका. भेटीची वेळ क्लिनिककडून निश्चित केली जाईल.",
    review:"विनंती तपासा", reviewTitle:"विनंतीचा नमुना", demoNotice:"फक्त नमुना. विनंती पाठवलेली किंवा भेट निश्चित केलेली नाही.",
    edit:"माहिती बदला", done:"पूर्ण",
    privacyBody:"हा स्थानिक नमुना आहे. फॉर्ममधील माहिती पाठवली जात नाही. फोन आणि दिशांचे दुवे बाह्य अ‍ॅप किंवा वेबसाइट उघडू शकतात. खरी रुग्ण माहिती भरू नका.",
    phoneError:"७ ते १५ अंकांचा वैध फोन क्रमांक लिहा.", dateError:"आजची किंवा पुढील तारीख निवडा.",
    filterResult:"सेवा दिसत आहेत", light:"उजळ रंग निवडा", dark:"गडद रंग निवडा",
    previewLabel:"रचनेचा नमुना", previewNote:"विनंती पाठवली जात नाही",
    livePrivacy:"फॉर्ममधून नाव, फोन क्रमांक, तारीख आणि वेळ यांचा WhatsApp संदेश तयार होतो. संदेश पाठवायचा की नाही हे तुम्ही ठरवा. गोपनीयता धोरणासाठी क्लिनिकशी संपर्क साधा.",
    liveIntro:"WhatsApp उघडण्यापूर्वी माहिती तपासा. भेट क्लिनिकने निश्चित करणे आवश्यक आहे.",
    liveNotice:"WhatsApp मध्ये संदेश पाठवा.", openWhatsApp:"WhatsApp उघडा"
  }
};

Object.assign(translations.en, {"aboutT": "Care that starts by listening", "v1": "Compassion comes first", "v1d": "We take time to hear what is concerning you and explain the next steps in clear, everyday language.", "v2": "Care with clarity", "v2d": "Each visit focuses on understanding your concern and discussing a practical care plan together.", "v3": "Part of the community", "v3d": "We are here for individuals and families in Mamurdi and nearby areas.", "aboutL": "Mauli Clinic is here for families in LITTLE EARTH, St Tukaram Nagar, Mamurdi, Dehu Road and nearby Pune communities.", "whyT": "Why choose us", "w1": "Personal attention", "w1d": "Calm, clear consultations, with time to understand your concern.", "w2": "Convenient timings", "w2d": "Morning and evening hours make visits easier to plan.", "w3": "Accessible location", "w3d": "Near LITTLE EARTH, with directions on Google Maps.", "diag": "Diagnostics", "diagDesc": "Clinical assessment, advice on tests and help understanding reports.", "special": "Specialized treatments", "specialDesc": "Follow-up support for ongoing concerns, with referrals when needed.", "q0": "Do you accept walk-ins?", "a0": "Walk-ins are welcome during visiting hours. Calling ahead helps you check availability.", "navAbout": "About"});
Object.assign(translations.mr, {"aboutT": "काळजीची सुरुवात ऐकून घेण्यापासून", "v1": "आपुलकी प्रथम", "v1d": "आम्ही तुमची तक्रार नीट ऐकतो आणि पुढील पावले सोप्या भाषेत समजावतो.", "v2": "स्पष्ट मार्गदर्शन", "v2d": "प्रत्येक भेटीत तुमची समस्या समजून घेऊन उपचाराच्या योजनेवर चर्चा केली जाते.", "v3": "आपल्या परिसराचा भाग", "v3d": "मामुर्डी आणि जवळच्या भागातील व्यक्ती व कुटुंबांसाठी आम्ही येथे आहोत.", "aboutL": "माउली क्लिनिक लिटल अर्थ, संत तुकाराम नगर, मामुर्डी, देहू रोड आणि जवळपासच्या कुटुंबांसाठी आहे.", "whyT": "आम्हाला का निवडावे", "w1": "वैयक्तिक लक्ष", "w1d": "शांत आणि स्पष्ट सल्ला, तुमची समस्या समजून घेण्यासाठी पुरेसा वेळ.", "w2": "सोयीच्या वेळा", "w2d": "सकाळ आणि संध्याकाळच्या वेळांमुळे भेटीचे नियोजन सोपे होते.", "w3": "सोयीचे ठिकाण", "w3d": "लिटल अर्थजवळ, गुगल मॅप्सवर दिशा उपलब्ध.", "diag": "निदान", "diagDesc": "तपासणी, चाचण्यांबद्दल सल्ला आणि अहवाल समजून घेण्यास मदत.", "special": "विशेष उपचार", "specialDesc": "दीर्घकालीन तक्रारींसाठी पाठपुरावा आणि गरज असल्यास तज्ज्ञांकडे संदर्भ.", "q0": "आधी वेळ न घेता येऊ शकतो का?", "a0": "भेटीच्या वेळेत थेट येऊ शकता. उपलब्धतेसाठी आधी फोन करणे सोयीचे.", "navAbout": "आमच्याविषयी"});
Object.assign(translations.en, {"days": "Sunday closed. Saturday availability is limited, so call first.", "photo1": "Clinic photo 1", "photo2": "Clinic photo 2", "sunError": "The clinic is closed on Sunday. Choose another date.", "pastError": "That session has ended today. Choose a later one."});
Object.assign(translations.mr, {"days": "रविवारी बंद. शनिवारी क्वचितच उपलब्ध, आधी फोन करा.", "photo1": "क्लिनिक फोटो १", "photo2": "क्लिनिक फोटो २", "sunError": "रविवारी क्लिनिक बंद असते. दुसरी तारीख निवडा.", "pastError": "आजची ही वेळ संपली आहे. पुढील वेळ निवडा."});
translations.hi = {"navAbout": "हमारे बारे में", "navServices": "सेवाएँ", "navDoctor": "हमारे डॉक्टर", "navVisit": "क्लिनिक आएँ", "navFaq": "सवाल", "book": "अपॉइंटमेंट का अनुरोध", "call": "क्लिनिक को कॉल करें", "heroEyebrow": "आपके पड़ोस का क्लिनिक · मामुर्डी", "heroLead": "डॉ. मृणाल फोंडेकर से सामान्य परामर्श, बचाव संबंधी देखभाल और सही मार्गदर्शन।", "heroNote": "बिना अपॉइंटमेंट भी आ सकते हैं। रविवार बंद।", "hours": "मिलने का समय", "morning": "सुबह 10:00 – दोपहर 1:30", "evening": "शाम 6:30 – रात 9:30", "doctorLabel": "मुख्य डॉक्टर", "locationLabel": "पता", "directionsLink": "पते की जानकारी →", "servicesEyebrow": "हमारी सेवाएँ", "servicesTitle": "हम कैसे मदद कर सकते हैं", "servicesLead": "उपलब्धता जानने के लिए पहले कॉल करें।", "all": "सभी सेवाएँ", "care": "परामर्श", "tests": "जाँच और इमेजिंग", "other": "अन्य", "general": "सामान्य परामर्श", "generalDesc": "रोज़मर्रा की सेहत की परेशानियों और आगे के इलाज पर बात करें।", "preventive": "बचाव संबंधी देखभाल", "preventiveDesc": "स्वास्थ्य जाँच और बीमारी से बचाव पर सलाह लें।", "blood": "खून की जाँच", "bloodDesc": "उपलब्ध जाँच और तैयारी के लिए पहले कॉल करें।", "xray": "एक्स-रे सेवा", "xrayDesc": "उपलब्धता और निर्देश क्लिनिक से पूछें।", "visiting": "विज़िटिंग डॉक्टर", "visitingDesc": "डॉक्टरों का समय क्लिनिक से पूछें।", "homeVisits": "घर पर विज़िट", "homeDesc": "घर पर विज़िट की उपलब्धता पूछें।", "diag": "निदान", "diagDesc": "जाँच की सलाह और रिपोर्ट समझने में मदद।", "special": "विशेष उपचार", "specialDesc": "पुरानी तकलीफ़ों का फ़ॉलो-अप और ज़रूरत होने पर रेफ़रल।", "request": "अनुरोध करें", "doctorEyebrow": "डॉक्टर से मिलिए", "doctorDesc": "माउली क्लिनिक की मुख्य डॉक्टर। आने से पहले संपर्क करें।", "visitEyebrow": "आने की योजना", "visitTitle": "क्लिनिक का पता", "callAhead": "आने के दिन और सेवाएँ फ़ोन पर पक्की करें।", "days": "रविवार बंद। शनिवार को कभी-कभार ही उपलब्ध, पहले कॉल करें।", "directions": "रास्ता देखें", "faqEyebrow": "आने से पहले", "faqTitle": "आम सवाल", "q0": "क्या बिना अपॉइंटमेंट आ सकते हैं?", "a0": "हाँ, मिलने के समय में सीधे आ सकते हैं। पहले कॉल करना बेहतर है।", "q1": "अपॉइंटमेंट कैसे लें?", "a1": "कॉल करें या फ़ॉर्म भरें। अपॉइंटमेंट क्लिनिक पक्का करेगा।", "q2": "मिलने का समय क्या है?", "a2": "सुबह 10 से 1:30 और शाम 6:30 से 9:30। रविवार बंद, शनिवार को कभी-कभार ही उपलब्ध।", "q3": "साथ क्या लाएँ?", "a3": "पुरानी पर्चियाँ, रिपोर्ट और दवाओं की सूची।", "q4": "क्या जाँच या घर पर विज़िट के बारे में पूछ सकते हैं?", "a4": "हाँ, उपलब्धता के लिए पहले कॉल करें।", "emergency": "मेडिकल इमरजेंसी में तुरंत 112 पर कॉल करें।", "contactEyebrow": "संपर्क करें", "contactTitle": "अगली विज़िट तय करें", "privacy": "गोपनीयता जानकारी", "top": "ऊपर जाएँ ↑", "bookingEyebrow": "अपॉइंटमेंट अनुरोध", "bookingTitle": "अपॉइंटमेंट का अनुरोध करें", "name": "पूरा नाम", "phone": "फ़ोन नंबर", "date": "पसंदीदा तारीख", "slot": "पसंदीदा समय", "select": "समय चुनें", "morningOption": "सुबह", "eveningOption": "शाम", "service": "सेवा", "hint": "बीमारी की जानकारी न लिखें। समय क्लिनिक पक्का करेगा।", "review": "अनुरोध जाँचें", "reviewTitle": "आपका अनुरोध", "edit": "जानकारी बदलें", "done": "हो गया", "phoneError": "7 से 15 अंकों का सही फ़ोन नंबर लिखें।", "dateError": "आज या आगे की तारीख चुनें।", "sunError": "रविवार को क्लिनिक बंद रहता है। दूसरी तारीख चुनें।", "pastError": "आज का यह समय निकल चुका है। बाद का समय चुनें।", "filterResult": "सेवाएँ दिख रही हैं", "light": "लाइट मोड चुनें", "dark": "डार्क मोड चुनें", "liveIntro": "WhatsApp खोलने से पहले जानकारी जाँचें। अपॉइंटमेंट क्लिनिक पक्का करेगा।", "liveNotice": "क्लिनिक तक संदेश पहुँचाने के लिए WhatsApp में Send दबाएँ।", "livePrivacy": "फ़ॉर्म आपके नाम, फ़ोन, तारीख और समय का WhatsApp संदेश बनाता है। भेजना आपकी मर्ज़ी है। जानकारी रखने के बारे में क्लिनिक से पूछें।", "openWhatsApp": "WhatsApp खोलें", "aboutT": "इलाज की शुरुआत ध्यान से सुनने से", "aboutL": "लिटल अर्थ, संत तुकाराम नगर, मामुर्डी, देहू रोड और आसपास के परिवारों के लिए।", "v1": "अपनापन सबसे पहले", "v1d": "हम आपकी बात ध्यान से सुनते हैं और आसान भाषा में समझाते हैं।", "v2": "साफ़ सलाह", "v2d": "आपकी परेशानी समझकर इलाज की योजना पर बात होती है।", "v3": "आपके पड़ोस का हिस्सा", "v3d": "मामुर्डी और आसपास के लोगों के लिए।", "whyT": "हमें क्यों चुनें", "w1": "व्यक्तिगत ध्यान", "w1d": "शांत और साफ़ परामर्श।", "w2": "सुविधाजनक समय", "w2d": "सुबह और शाम का समय।", "w3": "आसान पहुँच", "w3d": "लिटल अर्थ के पास, गूगल मैप्स पर रास्ता।", "heroTitle": ["आपके परिवार की देखभाल, ", "घर के पास।"]};
translations.en.emergency = "For a medical emergency, call 112 immediately.";
translations.mr.emergency = "वैद्यकीय आपत्कालीन परिस्थितीत तातडीने ११२ वर फोन करा.";
const STATUS = {"en": ["Open now", "Closed now", "Closed today (Sunday)", "Saturday: call before visiting", "Call to confirm holidays."], "mr": ["आता सुरू", "आता बंद", "आज बंद (रविवार)", "शनिवार: येण्यापूर्वी फोन करा", "सुट्टीसाठी फोन करून खात्री करा."], "hi": ["अभी खुला है", "अभी बंद है", "आज बंद (रविवार)", "शनिवार: आने से पहले कॉल करें", "छुट्टी के लिए कॉल करके पूछें।"]};
Object.assign(translations.en,{"brand": "Mauli Clinic", "area": "Mamurdi · Pune", "doc": "Dr. Mrunal Phondekar", "cred": "BHMS · CGO · DMS", "mono": "MP", "addr": "Shop no.4, LITTLE EARTH, St Tukaram Nagar, Mamurdi, Pimpri-Chinchwad, Dehu Road, Maharashtra 412101", "town": "Mamurdi, Pune", "skip": "Skip to content", "showMap": "Show map", "openMap": "Open in Google Maps", "week": "Weekly hours", "wk": "Monday–Friday: both sessions", "sat": "Saturday: rarely available, call first", "sun": "Sunday: closed", "nameError": "Enter your full name.", "farError": "Choose a date within the next 60 days.", "satNote": "Saturday is rarely available. Please call to confirm.", "next": "Next session", "pageTitle": "Mauli Clinic | Mamurdi, Pune"});Object.assign(translations.mr,{"brand": "माउली क्लिनिक", "area": "मामुर्डी · पुणे", "doc": "डॉ. मृणाल फोंडेकर", "cred": "बी.एच.एम.एस. · सी.जी.ओ. · डी.एम.एस.", "mono": "मृफो", "addr": "दुकान क्र. ४, लिटल अर्थ, संत तुकाराम नगर, मामुर्डी, पिंपरी-चिंचवड, देहू रोड, महाराष्ट्र ४१२१०१", "town": "मामुर्डी, पुणे", "skip": "मुख्य मजकुराकडे जा", "showMap": "नकाशा दाखवा", "openMap": "गुगल मॅप्समध्ये उघडा", "week": "आठवड्याच्या वेळा", "wk": "सोमवार–शुक्रवार: दोन्ही वेळा", "sat": "शनिवार: क्वचितच उपलब्ध, आधी फोन करा", "sun": "रविवार: बंद", "nameError": "तुमचे पूर्ण नाव लिहा.", "farError": "पुढील ६० दिवसांतील तारीख निवडा.", "satNote": "शनिवारी क्वचितच उपलब्ध. कृपया फोन करून खात्री करा.", "next": "पुढची वेळ", "pageTitle": "माउली क्लिनिक | मामुर्डी, पुणे"});Object.assign(translations.hi,{"brand": "माउली क्लिनिक", "area": "मामुर्डी · पुणे", "doc": "डॉ. मृणाल फोंडेकर", "cred": "बी.एच.एम.एस. · सी.जी.ओ. · डी.एम.एस.", "mono": "मृफो", "addr": "दुकान नं. 4, लिटल अर्थ, संत तुकाराम नगर, मामुर्डी, पिंपरी-चिंचवड़, देहू रोड, महाराष्ट्र 412101", "town": "मामुर्डी, पुणे", "skip": "मुख्य सामग्री पर जाएँ", "showMap": "नक्शा दिखाएँ", "openMap": "गूगल मैप्स में खोलें", "week": "साप्ताहिक समय", "wk": "सोमवार–शुक्रवार: दोनों समय", "sat": "शनिवार: कभी-कभार उपलब्ध, पहले कॉल करें", "sun": "रविवार: बंद", "nameError": "अपना पूरा नाम लिखें।", "farError": "अगले 60 दिनों की तारीख चुनें।", "satNote": "शनिवार को कभी-कभार ही उपलब्ध। कृपया कॉल करके पक्का करें।", "next": "अगला समय", "pageTitle": "माउली क्लिनिक | मामुर्डी, पुणे"});
["en","mr","hi"].forEach((l, i) => Object.assign(translations[l], Object.fromEntries(Object.entries({"e1": ["A consultation to understand your symptoms and discuss next steps.", "तुमची लक्षणे समजून घेऊन पुढील पावलांवर चर्चा.", "आपके लक्षण समझकर आगे के कदमों पर बात।"], "e2": ["Time to discuss healthy routines and preventive steps.", "आरोग्यदायी सवयी आणि प्रतिबंधाबद्दल चर्चा.", "सेहतमंद आदतों और बचाव पर बातचीत।"], "e3": ["Call ahead to check available tests and any preparation.", "उपलब्ध तपासण्या आणि तयारीसाठी आधी फोन करा.", "उपलब्ध जाँच और तैयारी के लिए पहले कॉल करें।"], "e4": ["Call to confirm availability and instructions before visiting.", "येण्यापूर्वी उपलब्धता आणि सूचना फोनवर विचारा.", "आने से पहले उपलब्धता और निर्देश फ़ोन पर पूछें।"], "e5": ["The doctor can review reports and explain follow-up.", "डॉक्टर अहवाल पाहून पुढील पाठपुरावा समजावतात.", "डॉक्टर रिपोर्ट देखकर आगे का फ़ॉलो-अप समझाते हैं।"], "e6": ["Follow-up visits can help track progress.", "पाठपुरावा भेटींमुळे प्रगती पाहता येते.", "फ़ॉलो-अप विज़िट से सुधार पर नज़र रखी जा सकती है।"], "e7": ["Ask which doctors are visiting and when.", "कोणते डॉक्टर कधी येतात ते विचारा.", "पूछें कि कौन से डॉक्टर कब आते हैं।"], "e8": ["Call to ask about availability and arrange a visit.", "उपलब्धता विचारून भेट ठरवण्यासाठी फोन करा.", "उपलब्धता पूछकर विज़िट तय करने के लिए कॉल करें।"], "expect": ["What to expect", "काय अपेक्षा ठेवावी", "क्या उम्मीद करें"], "startNote": ["This session has already started. Call the clinic or walk in.", "ही वेळ सुरू झाली आहे. फोन करा किंवा थेट या.", "यह समय शुरू हो चुका है। कॉल करें या सीधे आएँ।"], "phoneError": ["Enter a 10-digit Indian mobile number, for example 98765 43210.", "१० अंकी भारतीय मोबाइल क्रमांक लिहा, उदा. 98765 43210.", "10 अंकों का भारतीय मोबाइल नंबर लिखें, जैसे 98765 43210।"]}).map(([k, v]) => [k, v[i]]))));
["en","mr","hi"].forEach((l, i) => Object.assign(translations[l], Object.fromEntries(Object.entries({"team": ["Our consultants", "आमचे तज्ज्ञ डॉक्टर", "हमारे डॉक्टर"], "lab": ["Blood test lab, X-ray and ECG facilities available. Call before visiting an on-call doctor.", "रक्त तपासणी (लॅब), एक्स-रे आणि ई.सी.जी. सुविधा उपलब्ध. ऑन-कॉल डॉक्टरसाठी आधी फोन करा.", "खून की जाँच (लैब), एक्स-रे और ई.सी.जी. उपलब्ध। ऑन-कॉल डॉक्टर के लिए पहले कॉल करें।"], "cred": ["BHMS · CGO · PGDHM · PGDMLS", "बी.एच.एम.एस. · सी.जी.ओ. · पी.जी.डी.एच.एम. · पी.जी.डी.एम.एल.एस.", "बी.एच.एम.एस. · सी.जी.ओ. · पी.जी.डी.एच.एम. · पी.जी.डी.एम.एल.एस."], "morning": ["9:00 AM – 1:30 PM", "सकाळी ९:०० – दुपारी १:३०", "सुबह 9:00 – दोपहर 1:30"], "evening": ["6:00 PM – 9:30 PM", "संध्याकाळी ६:०० – रात्री ९:३०", "शाम 6:00 – रात 9:30"], "a2": ["Clinic hours are 9 AM–1:30 PM and 6–9:30 PM. Sunday is closed; call first for Saturday.", "क्लिनिक सकाळी ९–१:३० आणि संध्या. ६–९:३०. रविवारी बंद; शनिवारसाठी आधी फोन करा.", "क्लिनिक सुबह 9–1:30 और शाम 6–9:30। रविवार बंद; शनिवार के लिए पहले कॉल करें।"], "holidayError": ["The clinic is closed for a holiday on that date.", "त्या दिवशी सुट्टीमुळे क्लिनिक बंद आहे.", "उस दिन छुट्टी के कारण क्लिनिक बंद है।"], "closedNow": ["Closed now", "आता बंद", "अभी बंद है"], "holiday": ["Closed today (holiday)", "आज सुट्टी, क्लिनिक बंद", "आज छुट्टी, क्लिनिक बंद"], "opens": ["Opens", "उघडण्याची वेळ", "खुलने का समय"], "n0": ["Dr. Mrunal Phondekar", "डॉ. मृणाल फोंडेकर", "डॉ. मृणाल फोंडेकर"], "r0": ["General physician", "जनरल फिजिशियन", "जनरल फ़िज़िशियन"], "t0": ["Daily · 9 AM–1 PM, 5:30–9 PM", "दररोज · सकाळी ९–१, संध्या. ६–९:३०", "रोज़ · सुबह 9–1, शाम 6–9:30"], "n1": ["Dr. Amit Mehtre", "डॉ. अमित मेहत्रे", "डॉ. अमित मेहत्रे"], "r1": ["Paediatrician", "बालरोगतज्ज्ञ", "बाल रोग विशेषज्ञ"], "t1": ["Mon–Sat · 1–2 PM", "सोम–शनि · दुपारी १–२", "सोम–शनि · दोपहर 1–2"], "n2": ["Dr. Deepa Gupta", "डॉ. दीपा गुप्ता", "डॉ. दीपा गुप्ता"], "r2": ["Homeopath", "होमिओपॅथ", "होम्योपैथ"], "t2": ["Mon–Sat · 11 AM–2 PM, 6–8 PM", "सोम–शनि · ११–२, ६–८", "सोम–शनि · 11–2, 6–8"], "n3": ["Dr. Pranav Samruthwar", "डॉ. प्रणव समृतवार", "डॉ. प्रणव समृतवार"], "r3": ["Orthopaedic surgeon", "अस्थिरोग शल्यचिकित्सक", "हड्डी रोग सर्जन"], "t3": ["Daily · on call", "दररोज · बोलावल्यावर", "रोज़ · बुलाने पर"], "n4": ["Dr. Nikhil Kale", "डॉ. निखिल काळे", "डॉ. निखिल काळे"], "r4": ["Physiotherapist", "फिजिओथेरपिस्ट", "फ़िज़ियोथेरेपिस्ट"], "t4": ["Mon–Sat · on call", "सोम–शनि · बोलावल्यावर", "सोम–शनि · बुलाने पर"], "n5": ["Dr. Manish Shrivastav", "डॉ. मनीष श्रीवास्तव", "डॉ. मनीष श्रीवास्तव"], "r5": ["General surgeon", "जनरल सर्जन", "जनरल सर्जन"], "t5": ["Daily · on call, evenings only", "दररोज · संध्याकाळी, बोलावल्यावर", "रोज़ · केवल शाम, बुलाने पर"], "n6": ["Dr. Alok Gupta", "डॉ. आलोक गुप्ता", "डॉ. आलोक गुप्ता"], "r6": ["Naturopathy and healing therapist", "निसर्गोपचार व हीलिंग थेरपिस्ट", "प्राकृतिक चिकित्सा व हीलिंग थेरेपिस्ट"], "t6": ["Mon–Sat · 11 AM–2 PM, 6–8 PM", "सोम–शनि · ११–२, ६–८", "सोम–शनि · 11–2, 6–8"], "n7": ["Dr. Mansi Patil", "डॉ. मानसी पाटील", "डॉ. मानसी पाटील"], "r7": ["Dietician and lifestyle consultant", "आहार व जीवनशैली सल्लागार", "आहार व जीवनशैली सलाहकार"], "t7": ["Daily · on call, evenings", "दररोज · संध्याकाळी, बोलावल्यावर", "रोज़ · शाम को, बुलाने पर"], "n8": ["Dr. Nandini Mehtre", "डॉ. नंदिनी मेहत्रे", "डॉ. नंदिनी मेहत्रे"], "r8": ["Ayurvedic infertility consultant", "आयुर्वेदिक वंध्यत्व सल्लागार", "आयुर्वेदिक निःसंतानता सलाहकार"], "t8": ["Daily · on call", "दररोज · बोलावल्यावर", "रोज़ · बुलाने पर"]}).map(([k, v]) => [k, v[i]]))));
["en","mr","hi"].forEach((l, i) => Object.assign(translations[l], Object.fromEntries(Object.entries({"sendReq": ["Send request to clinic", "क्लिनिकला विनंती पाठवा", "क्लिनिक को अनुरोध भेजें"], "sent": ["Request sent. It is not confirmed until the clinic contacts you.", "विनंती पाठवली. क्लिनिकने संपर्क करेपर्यंत भेट निश्चित नाही.", "अनुरोध भेज दिया। क्लिनिक के संपर्क करने तक अपॉइंटमेंट पक्का नहीं है।"], "sendFail": ["Could not send. Please call the clinic.", "पाठवता आले नाही. कृपया क्लिनिकला फोन करा.", "भेजा नहीं जा सका। कृपया क्लिनिक को कॉल करें।"], "sessionError": ["That session is closed. Choose another.", "ती वेळ बंद आहे. दुसरी निवडा.", "वह समय बंद है। दूसरा चुनें।"], "privacyBody": ["If you send a request, your name, phone number, date, session and service are stored in Google Firebase for authorised clinic staff. Call the clinic to have them deleted.", "विनंती पाठवल्यास तुमचे नाव, फोन, तारीख, वेळ आणि सेवा Google Firebase मध्ये साठवली जाते आणि अधिकृत कर्मचारी पाहू शकतात. ती हटवण्यासाठी क्लिनिकला फोन करा.", "अनुरोध भेजने पर आपका नाम, फ़ोन, तारीख, समय और सेवा Google Firebase में रखी जाती है और अधिकृत स्टाफ़ देख सकता है। इसे हटवाने के लिए क्लिनिक को कॉल करें।"]}).map(([k, v]) => [k, v[i]]))));
["en","mr","hi"].forEach((l, i) => Object.assign(translations[l], Object.fromEntries(Object.entries({"lateNote": ["Today opens late", "आज उशिरा सुरू होईल", "आज देर से खुलेगा"]}).map(([k, v]) => [k, v[i]]))));
Object.assign(translations.en, { today:"Today", tomorrow:"Tomorrow" });Object.assign(translations.mr, { today:"आज", tomorrow:"उद्या" });Object.assign(translations.hi, { today:"आज", tomorrow:"कल" });
["en","mr","hi"].forEach((l, i) => Object.assign(translations[l], Object.fromEntries(Object.entries({"reason": ["Reason for visit", "भेटीचे कारण", "मुलाकात का कारण"], "rNew": ["New visit", "नवीन भेट", "नई विज़िट"], "rFollow": ["Follow-up", "पाठपुरावा", "फ़ॉलो-अप"], "rReports": ["Report review", "अहवाल तपासणी", "रिपोर्ट दिखाना"], "rOther": ["Other", "इतर", "अन्य"], "reasonHint": ["Please do not write medical details.", "वैद्यकीय तपशील लिहू नका.", "बीमारी की जानकारी न लिखें।"], "refLabel": ["Your reference", "तुमचा संदर्भ क्रमांक", "आपका संदर्भ नंबर"], "checkStatus": ["Check status", "स्थिती पहा", "स्थिति देखें"]}).map(([k, v]) => [k, v[i]]))));
const RMAP = { "New visit":"rNew", "Follow-up":"rFollow", "Report review":"rReports", "Other":"rOther" };
let language = "en";
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const tr = (key) => translations[language][key] ?? translations.en[key] ?? key;
const booking = $("#booking");
const form = $("#booking-form");
const review = $("#review-panel");
const error = $("#form-error");
const menu = $("#menu");
const nav = $("#navigation");
const theme = $("#theme");
const serviceCards = $$(".service-card");
let currentFilter = "all";

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
}
function setTheme(value) {
  const dark = value === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  theme.setAttribute("aria-label", tr(dark ? "light" : "dark"));
}
let holidays = [];
let closedSessions = [];
let delays = [];
let ends = [];
function showStatus() {
  const now = new Date(Date.now() + 330 * 60000);
  const m = now.getUTCHours() * 60 + now.getUTCMinutes();
  const key = (d) => d.toISOString().slice(0, 10);
  const shut = (d) => d.getUTCDay() === 0 || holidays.includes(key(d));
  const closed = (d, slot) => closedSessions.includes(key(d) + "|" + slot);
  const startOf = (d, slot) => {
    const late = delays.find((x) => x.startsWith(key(d) + "|" + slot + "|"));
    if (!late) return slot === "Morning" ? 540 : 1080;
    const [hh, mm] = late.split("|")[2].split(":").map(Number);
    return hh * 60 + mm;
  };
  const endOf = (d, slot) => {
    const e = ends.find((x) => x.startsWith(key(d) + "|" + slot + "|"));
    if (!e) return slot === "Morning" ? 810 : 1290;
    const [hh, mm] = e.split("|")[2].split(":").map(Number);
    return hh * 60 + mm;
  };
  const session = m >= startOf(now, "Morning") && m < endOf(now, "Morning") ? "Morning" : m >= startOf(now, "Evening") && m < endOf(now, "Evening") ? "Evening" : "";
  const open = !shut(now) && !!session && !closed(now, session);
  const s = STATUS[language];
  let title = open ? s[0] : holidays.includes(key(now)) ? tr("holiday") : now.getUTCDay() === 0 ? s[2] : tr("closedNow");
  let detail = s[4];
  if (!open) {
    for (let i = 0; i < 60; i++) {
      const next = new Date(now); next.setUTCDate(next.getUTCDate() + i);
      if (shut(next) || (i && next.getUTCDay() === 6)) continue;
      const slot = [["Morning", startOf(next, "Morning")], ["Evening", startOf(next, "Evening")]].find(([n, start]) => (i || m < start) && !closed(next, n));
      if (!slot) continue;
      const at = String(Math.floor(slot[1] / 60) % 12 || 12) + ":" + String(slot[1] % 60).padStart(2, "0") + (language === "en" ? (slot[1] < 720 ? " AM" : " PM") : " " + (slot[1] < 720 ? (language === "mr" ? "सकाळी" : "सुबह") : (language === "mr" ? "सायंकाळी" : "शाम")));
      detail = tr("next") + ": " + (i < 2 ? tr(i ? "tomorrow" : "today") : next.toLocaleDateString(language + "-IN", { weekday:"long", day:"numeric", month:"short", timeZone:"UTC" })) + ", " + at;
      break;
    }
  }
  if (now.getUTCDay() === 6 && !shut(now)) title += " · " + s[3];
  const late = delays.filter((x) => x.startsWith(key(now))).map((x) => x.split("|"));
  if (late.length) detail += " · " + tr("lateNote") + ": " + late.map((x) => tr(x[1].toLowerCase() + "Option") + " " + x[2]).join(", ");
  $("#open-status").dataset.state = open ? "open" : "closed";
  $("#open-status").textContent = title;
  $("#open-detail").textContent = detail;
}
async function loadHolidays() {
  try {
    const response = await fetch("holidays.json", { cache:"no-store" });
    const data = await response.json();
    if (Array.isArray(data.holidays)) holidays = data.holidays;
    showStatus();
  } catch { /* keep the regular schedule */ }
  try {
    const { config } = await import("./firebase-config.js?v=15");
    if (!config.projectId) return;
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents/site/holidays?key=${config.apiKey}`, { cache:"no-store" });
    if (!response.ok) return;
    const fields = (await response.json()).fields || {};
    delays = (fields.delays?.arrayValue?.values || []).map((v) => v.stringValue);
    ends = (fields.ends?.arrayValue?.values || []).map((v) => v.stringValue);
    const values = fields.dates?.arrayValue?.values || [];
    closedSessions = (fields.sessions?.arrayValue?.values || []).map((v) => v.stringValue);
    holidays = [...new Set(holidays.concat(values.map((v) => v.stringValue)))];
    showStatus();
  } catch { /* keep the regular schedule */ }
}
function setLanguage(value) {
  language = translations[value] ? value : "en";
  document.documentElement.lang = language;
  $$("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = tr(key);
    if (key === "heroTitle" && Array.isArray(value)) {
      const emphasis = document.createElement("em");
      emphasis.textContent = value[1];
      element.replaceChildren(document.createTextNode(value[0]), emphasis);
    } else if (typeof value === "string") element.textContent = value;
  });
  $("#language").value = language;
  document.title = tr("pageTitle");
  $("#doctor-photo").alt = tr("doc");
  showStatus();
  setTheme(document.documentElement.dataset.theme);
  $("#filter-status").textContent = serviceCards.filter(c => !c.hidden).length + " " + tr("filterResult");
}
setLanguage(readPreference("mauli-language"));
setTheme(readPreference("mauli-theme") === "dark" ? "dark" : "light");
$("#language").addEventListener("change", (event) => {
  setLanguage(event.target.value);
  savePreference("mauli-language", language);
});
theme.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  savePreference("mauli-theme", next);
});

function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open navigation");
}
menu.addEventListener("click", () => {
  if (nav.classList.contains("open")) closeMenu();
  else {
    nav.classList.add("open");
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Close navigation");
  }
});
nav.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia("(min-width: 741px)").addEventListener("change", closeMenu);

$$("[data-filter]").forEach((button) => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  $$("[data-filter]").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  serviceCards.forEach((card) => { card.hidden = currentFilter !== "all" && card.dataset.category !== currentFilter; });
  $("#filter-status").textContent = serviceCards.filter(c => !c.hidden).length + " " + tr("filterResult");
}));

function clinicToday() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone:"Asia/Kolkata", year:"numeric", month:"2-digit", day:"2-digit"
  }).formatToParts(new Date());
  const part = (type) => parts.find(p => p.type === type).value;
  return part("year") + "-" + part("month") + "-" + part("day");
}
function maxDate() {
  return new Date(Date.parse(clinicToday()) + 60 * 86400000).toISOString().slice(0, 10);
}
function showForm() {
  form.hidden = false;
  review.hidden = true;
  error.textContent = "";
  $("#review-details").replaceChildren();
  $("#live-link")?.remove();
}
// No form can submit to the current URL, even if this script stops midway.
form.setAttribute("method", "dialog");
form.querySelectorAll("input, select, button").forEach((control) => { control.disabled = false; });
$$("[data-book]").forEach((button) => button.addEventListener("click", () => {
  closeMenu();
  form.reset();
  showForm();
  form.elements.date.min = clinicToday();
  form.elements.date.max = maxDate();
  if (button.dataset.service) form.elements.service.value = button.dataset.service;
  if (!booking.open) booking.showModal();
  form.elements.name.focus();
}));
$$("[data-close]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
booking.addEventListener("close", () => { form.reset(); showForm(); });
$("#privacy").addEventListener("click", () => $("#privacy-dialog").showModal());
$("#edit-request").addEventListener("click", () => { showForm(); form.elements.name.focus(); });
if (!PREVIEW_MODE) {
  $('[data-i18n="bookingIntro"]').dataset.i18n = "liveIntro";
  $('[data-i18n="demoNotice"]').dataset.i18n = "liveNotice";
  $('[data-i18n="privacyBody"]').dataset.i18n = "livePrivacy";
  setLanguage(language);
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = Object.fromEntries(new FormData(form));
  if (!/^(\+91|91|0)?[6-9][0-9]{9}$/.test(values.phone.replace(/[ ()-]/g, ""))) {
    error.textContent = tr("phoneError");
    form.elements.phone.focus();
    return;
  }
  if (values.date < clinicToday()) {
    error.textContent = tr("dateError");
    form.elements.date.focus();
    return;
  }
  const now = new Date().toLocaleTimeString("en-GB", { timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit" });
  if (holidays.includes(values.date)) {
    error.textContent = tr("holidayError");
    return;
  }
  if (closedSessions.includes(values.date + "|" + values.slot)) {
    error.textContent = tr("sessionError");
    return;
  }
  const sunday = new Date(values.date + "T00:00:00Z").getUTCDay() === 0;
  const ended = values.date === clinicToday() && now >= (values.slot === "Morning" ? "13:30" : "21:30");
  if (sunday || ended) {
    error.textContent = tr(sunday ? "sunError" : "pastError");
    form.elements.date.focus();
    return;
  }
  if (values.name.trim().length < 2) { error.textContent = tr("nameError"); form.elements.name.focus(); return; }
  if (values.date > maxDate()) { error.textContent = tr("farError"); form.elements.date.focus(); return; }
  error.textContent = "";
  const details = $("#review-details");
  details.replaceChildren();
  const serviceKey = ["general","preventive","blood","xray","visiting","homeVisits","diag","special"]
    .find(key => translations.en[key] === values.service);
  const entries = [
    [tr("name"), values.name.trim()], [tr("phone"), values.phone],
    [tr("date"), new Date(values.date).toLocaleDateString(language + "-IN", { dateStyle:"long", timeZone:"UTC" })], [tr("slot"), tr(values.slot === "Morning" ? "morningOption" : "eveningOption")], [tr("reason"), tr(RMAP[values.reason] || "rOther")],
    [tr("service"), serviceKey ? tr(serviceKey) : values.service]
  ];
  entries.forEach(([label, value]) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    details.append(dt, dd);
  });
  if (!PREVIEW_MODE) {
    const link = document.createElement("a");
    link.id = "live-link";
    link.className = "button primary";
    link.textContent = tr("openWhatsApp");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    // Service and medical information are deliberately omitted from the message.
    const message = "Visit request for Mauli Clinic\nName: " + values.name.trim() +
      "\nPhone: " + values.phone + "\nPreferred date: " + values.date + "\nSession: " + values.slot;
    link.href = "https://wa.me/" + CLINIC_WHATSAPP + "?text=" + encodeURIComponent(message);
    review.append(link);
  }
  if (new Date(values.date).getUTCDay() === 6) error.textContent = tr("satNote");
  if (error.textContent) { const note = document.createElement("dd"); note.textContent = tr("satNote"); details.append(document.createElement("dt"), note); }
  form.hidden = true;
  review.hidden = false;
  $("#edit-request").focus();
});

setInterval(showStatus, 60000);
$$("details").forEach((d) => d.addEventListener("toggle", () => {
  if (d.open) $$("details").forEach((o) => { if (o !== d) o.open = false; });
}));
window.addEventListener("scroll", () => { $(".to-top").hidden = window.scrollY < 600; }, { passive:true });


(() => {
  const select = document.querySelector("#language");
  const box = document.createElement("div");
  box.className = "langs"; box.setAttribute("role","group"); box.setAttribute("aria-label","Language");
  box.innerHTML = '<i></i><button type="button" data-l="en" aria-label="English">EN</button><button type="button" data-l="mr" aria-label="मराठी">मरा</button><button type="button" data-l="hi" aria-label="हिन्दी">हिं</button>';
  select.after(box);
  const sync = () => box.querySelectorAll("button").forEach((b, i) => {
    const on = b.dataset.l === select.value;
    b.setAttribute("aria-pressed", on);
    if (on) box.firstChild.style.transform = "translateX(" + i * 34 + "px)";
  });
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    select.value = b.dataset.l; select.dispatchEvent(new Event("change")); sync();
  });
  sync();
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".button,.filter,.icon-button,.text-button"); if (!b) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
    b.append(s); setTimeout(() => s.remove(), 600);
  });
})();

form.addEventListener("input", () => {
  const { date, slot } = form.elements, note = $("#day-note");
  const time = new Date().toLocaleTimeString("en-GB", { timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit" });
  const started = date.value === clinicToday() && slot.value && time >= (slot.value === "Morning" ? "09:00" : "18:00") && time < (slot.value === "Morning" ? "13:30" : "21:30");
  const saturday = date.value && new Date(date.value).getUTCDay() === 6;
  note.textContent = saturday ? tr("satNote") : started ? tr("startNote") : "";
});
booking.addEventListener("close", () => { $("#day-note").textContent = ""; });

loadHolidays();
setInterval(loadHolidays, 300000);

const send = Object.assign(document.createElement("button"), { type:"button", className:"button primary" });
$("#review-panel").append(send);
form.addEventListener("submit", () => { send.disabled = false; send.textContent = tr("sendReq"); });
send.addEventListener("click", async () => {
  send.disabled = true;
  try {
    const { config } = await import("./firebase-config.js?v=15");
    const data = { status:"new", created:new Date().toISOString() };
    for (const k of ["name", "phone", "date", "slot", "service", "reason"]) data[k] = form.elements[k].value.trim();
    const fields = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, { stringValue:v }]));
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents/requests?key=${config.apiKey}`, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ fields }) });
    if (!response.ok) throw new Error();
    send.textContent = tr("sent");
    const ref = (await response.json()).name.split("/").pop();
    const sf = { status:{ stringValue:"new" }, date:fields.date, slot:fields.slot, created:fields.created };
    fetch(`https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents/status?documentId=${ref}&key=${config.apiKey}`, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify({ fields:sf }) }).catch(() => {});
    const link = Object.assign(document.createElement("a"), { href:"status.html?ref=" + ref, textContent:tr("checkStatus") + " · " + tr("refLabel") + ": " + ref.slice(0, 6).toUpperCase(), className:"text-button" });
    send.after(link);
    const { ntfyTopic } = await import("./firebase-config.js?v=15");
    fetch("https://ntfy.sh/" + ntfyTopic, { method:"POST", body:"New appointment request" }).catch(() => {});
  } catch { send.textContent = tr("sendFail"); send.disabled = false; }
});

(() => {
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = $$(".section-heading, .info, .service-card, .fact, .doctor-grid > *, .visit-grid > *, .faq-list details, .today, .hero-copy > *");
  if ("IntersectionObserver" in window && !reduce) {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold:0.12, rootMargin:"0px 0px -6% 0px" });
    targets.forEach((el) => { el.classList.add("rv"); el.style.transitionDelay = Math.min([...el.parentNode.children].indexOf(el), 8) * 70 + "ms"; seen.observe(el); });
  }
  const links = $$(".nav a[href^='#']"), spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.getAttribute("href") === "#" + e.target.id ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current"));
  }), { rootMargin:"-45% 0px -50% 0px" });
  $$("main section[id]").forEach((x) => spy.observe(x));
  addEventListener("scroll", () => $(".header").classList.toggle("scrolled", scrollY > 8), { passive:true });
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest?.(".service-card, .info, .fact"); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive:true });
})();
