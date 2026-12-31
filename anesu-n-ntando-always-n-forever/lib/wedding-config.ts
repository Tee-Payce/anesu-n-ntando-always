export const weddingConfig = {
  couple: {
    monogram: "AN",
    shortNames: "Anesu & Ntando",
    fullNames: {
      partnerOne: "Anesu Mare",
      partnerTwo: "Ntandoyenkosi Shumba",
    },
  },
  hero: {
    eyebrow: "We Are Getting Married",
    location: "Harare, Zimbabwe",
  },
  welcome: {
    eyebrow: "Together with their families",
    title: "Welcome",
    namesImage: "/names-pic.jpeg",
    statement: "request the honor of your presence as they exchange vows of marriage",
    verse: "“I have found the one whom my soul loves.”",
    verseRef: "Song of Solomon 3:4",
    centerPieceImage: "/center-piece.png",
  },
  countdown: {
    frameImage: "/countdown-frame.png",
    eyebrowTop: "Counting the days",
    eyebrowMiddle: "to",
  },
  heartReveal: {
    eyebrow: "A Little Surprise",
    title: "Reveal Our Moment",
    image: "/scratchie.jpeg",
    prompt: "Scratch gently to reveal",
  },
  date: {
    display: "18 September 2027",
    displayCompact: "2027",
    eyebrow: "18 September 2027",
    footerWords: "Proverbs 18:22 'He who finds a wife finds a good thing, and obtains favor from the lord.'",
    // ISO string used by the live countdown timer (10:00 CAT / Harare UTC+2)
    countdownTargetIso: "2027-09-18T10:00:00+02:00",
    rsvpDeadline: "Sunday 8th of August 2027",
  },
  story: {
    eyebrow: "Our Chapter",
    heading: "Our Love Story",
    closedBookImage: "/closed-book.png",
    openBookImage: "/open-book.png",
    tapPrompt: "Tap to read our story",
    paragraphs: [
      "Some stories are written in the stars, while others are written through time, patience and love.",
      "Our story began in 2021, blossoming through the countless memories and growing stronger through every season. For much of our journey, love meant bridging distances, cherishing moments together and finding ways to remain close despite the miles between us. What started as separate journeys became one shared dream.",
      "Our greatest chapter begins here.",
    ],
    scripture: "Prov 18:22 'He who finds a wife finds a good thing, and obtains favor from the lord.'",
  },
  schedule: [
    {
      time: "09:00",
      label: "Guests Arrival",
      desc: "Arrive in style and elegency",
    },
    {
      time: "10:00",
      label: "Ceremony",
      desc: "The most special moment of the day",
    },
    {
      time: "13:00",
      label: "Wedding Reception",
      desc: "The moment of celebration",
    },
    {
      time: "16:30",
      label: "Dance floor opens ",
      desc: "Dancing shoes on",
    },
  ],
  venue: {
    eyebrow: "The Golden Cornifer Weddings and Conference Centre",
    title: "Where We Gather",
    name: "The Golden Cornifer",
    addressLine1: "30 Quendon Road, Strathaven,",
    addressLine2: "Harare, Zimbabwe",
    mapsUrl: "https://www.google.com/maps/place/Golden+Conifer+Wedding+%26+Conference+Centre/@-17.8004359,31.0179562,17z/data=!3m1!4b1!4m6!3m5!1s0x1931a59143cbce15:0x35187c69341b23c!8m2!3d-17.8004359!4d31.0179562!16s%2Fg%2F1pp2vbznq?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  attire: {
    eyebrow: "Dress Code",
    title: "Black Tie",
    ladies: "Dinner jackets and long, or midi dresses. Guests are encouraged to dress to impress, elegance from the first toast to the last dance.",
    gentlemen: "Kindly note that white is reserved for the bride. Thank you for understanding",
    colors: [
      { name: "Sage Green", hex: "#9CAF88" },
      { name: "Lavender", hex: "#B8A9D9" },
      // { name: "Lilac", hex: "#C8A2C8" },
      { name: "Black", hex: "#1E1E1E" },
      { name: "Grey", hex: "#878787" },
    ],
  },
  // Replace with paths inside /public (e.g. "/photo-1.jpg") once couple photos are added
  photos: [
    { src: "/photo-3.jpeg", label: "2021 Our first dates" },
    { src: "/photo2.jpeg", label: "2024 Meeting after two years" },
    { src: "/goodbye.jpeg", label: "2025 another airport goodbye" },
    { src: "/four.jpeg", label: "2025 Celebrating four years together" },
    { src: "/photo-4.jpeg", label: "2026 five years together" },
    { src: "/last.jpeg", label: "2026 Rock on her finger" },
  ],
  gifts: {
    intro:
      "Should you wish to honour us with a gift, we are truly grateful for any gesture of love and kindness. For those wishing to do so, gift details are provided below.",
    accounts: [
      {
        id: "bank-details",
        title: "Bank Details",
        entries: [
          [
            { label: "Bank Name", value: "Monzo" },
            { label: "Account Name", value: "Ntandoyenkosi Shumba" },
            { label: "Account Number", value: "https://monzo.me/ntandoyenkosishumba?h=E-jRB8&account_type=personal" },
          ],
        ],
      },
      {
        id: "mobile-money",
        title: "Mobile Money Details",
        entries: [
          [
            { label: "Account Name", value: "Anesu Mathias Mare" },
            { label: "Number", value: "+263 778 481 9858 (Ecocash)" },
          ],
          [
            { label: "Account Name", value: "Ntandoyenkosi Shumba (Paypal)" },
            { label: "Number", value: "https://www.paypal.me/NtandoyenkosiShumba" },
          ],
        ],
      },
    ],
  },
  message: {
    title: "Our Message to You",
    body: "Your love, support, and presence mean the world to us, and we can't wait to celebrate our special day with you!",
  },
  loveInFrames: {
    eyebrow: "Gallery",
    title: "Love in Frames",
    photos: [
      { src: "/photo-5.jpeg", alt: "Anesu & Ntando — Love in Frames 1", shape: "arch" as const },
      { src: "/photo-6.jpeg", alt: "Anesu & Ntando — Love in Frames 2", shape: "oval" as const },
      { src: "/photo-7.jpeg", alt: "Anesu & Ntando — Love in Frames 3", shape: "landscape" as const },
      { src: "/photo-8.jpeg", alt: "Anesu & Ntando — Love in Frames 4", shape: "circle" as const },
      { src: "/photo-9.jpeg", alt: "Anesu & Ntando — Love in Frames 5", shape: "portrait" as const },
    ],
  },
  faq: [
    {
      q: "What time should I arrive?",
      a: "Guests are kindly requested to arrive at least 30 minutes before the ceremony to allow for seating.",
    },
    {
      q: "Can I bring a plus-one?",
      a: "Plus-one guests are only included where indicated on your invitation.",
    },
    {
      q: "Are children invited?",
      a: "As much as we love little ones, we will not be including them in the ceremony or reception due to limited numbers.",
    },
    {
      q: "Is there a dress code?",
      a: "Yes, we kindly request Formal Elegance attire.",
    },
    {
      q: "What should I do if I have dietary requirements?",
      a: "Please include any dietary requirements or allergies in your RSVP form.",
    },
    {
      q: "How do I RSVP?",
      a: "Please complete the RSVP form on this website by the stated deadline.",
    },
    {
      q: "Will parking be available?",
      a: "Yes — parking will be available at the venue.",
    },
    {
      q: "Who can I contact for questions?",
      a: "Anesu +263 778 481 9858 & Ntando +44 7467 296239. || Mr Mare +263 773 273 641 & Mrs Shumba +44 7828 579019",
    },
    {
      q: "Do i have to buy a gift",
      a: "We can honestly say that your presence is the best gift, but should you wish to honour us with one, cash gift are most preferred. Thank you for your love and support"
    }
  ],
};

