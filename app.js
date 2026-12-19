(() => {
  "use strict";

  const UNIT_PRICE = 250;
  const FREE_DELIVERY_THRESHOLD = 2000; // Fixed: >= 2000 (8 buckets) qualifies for free delivery
  const DELIVERY_FEE = 150;
  const WA_NUMBER = "923365141040";
  const STORAGE_KEY = "floss_mahal_cart_v2";

  const FLAVOURS = [
    {
      id: "apple",
      index: "01",
      theme: "apple",
      cardClass: "card-apple",
      image: "assets/green-apple.jpg",
      en: { name: "Green Apple", desc: "Crisp, tangy green apple flavour.", watermark: "GREEN APPLE" },
      ur: { name: "سبز سیب", desc: "تازہ اور کھٹا میٹھا سبز سیب کا ذائقہ۔", watermark: "سبز سیب" }
    },
    {
      id: "raspberry",
      index: "02",
      theme: "raspberry",
      cardClass: "card-raspberry",
      image: "assets/blue-raspberry.jpg",
      en: { name: "Blue Raspberry", desc: "Sweet, vibrant blue raspberry flavour.", watermark: "BLUE RASPBERRY" },
      ur: { name: "بلیو رسبیری", desc: "میٹھا اور خوشبودار بلیو رسبیری ذائقہ۔", watermark: "بلیو رسبیری" }
    },
    {
      id: "watermelon",
      index: "03",
      theme: "watermelon",
      cardClass: "card-watermelon",
      image: "assets/watermelon.jpg",
      en: { name: "Watermelon", desc: "Fresh, juicy watermelon flavour.", watermark: "WATERMELON" },
      ur: { name: "تربوز", desc: "تازہ اور رسیلے تربوز کا ذائقہ۔", watermark: "تربوز" }
    },
    {
      id: "grape",
      index: "04",
      theme: "grape",
      cardClass: "card-grape",
      image: "assets/grape.jpg",
      en: { name: "Grape", desc: "Rich, sweet grape flavour.", watermark: "GRAPE" },
      ur: { name: "انگور", desc: "گہرا اور میٹھا انگور کا ذائقہ۔", watermark: "انگور" }
    }
  ];

  const OCCASIONS = {
    birthdays: {
      bundleCountEach: 3, // 12 buckets = Rs. 3,000
      en: {
        badge: "FREE DELIVERY INCLUDED",
        title: "Birthday Party Pack (12 Buckets)",
        desc: "3 buckets of every flavour (Green Apple, Blue Raspberry, Watermelon, Grape) — perfect for kids' tables and return gifts.",
        price: "Rs. 3,000",
        note: "Free delivery in Okara · Custom birthday sticker note available",
        btn: "ADD 12-BUCKET PACK TO ORDER"
      },
      ur: {
        badge: "مفت ڈیلیوری شامل ہے",
        title: "برتھ ڈے پارٹی پیک (12 بالٹیاں)",
        desc: "ہر فلیور کی 3 بالٹیاں — بچوں کی سالگرہ اور ریٹرن گفٹس کے لیے بہترین۔",
        price: "Rs. 3,000",
        note: "اوکاڑہ میں مفت ڈیلیوری · کسٹم برتھ ڈے اسٹیکر نوٹ دستیاب ہے",
        btn: "12 بالٹیوں کا پیک شامل کریں"
      }
    },
    weddings: {
      bundleCountEach: 6, // 24 buckets
      en: {
        badge: "WEDDING FAVOURS",
        title: "Wedding Sweet Table Pack (24 Buckets)",
        desc: "6 buckets of each flavour sealed airtight for nikah, walima welcome favours, and dessert tables.",
        price: "Rs. 6,000",
        note: "Free delivery in Okara · Custom couple initials note supported",
        btn: "ADD 24-BUCKET PACK TO ORDER"
      },
      ur: {
        badge: "شادی کے تحائف",
        title: "شادی سویٹ ٹیبل پیک (24 بالٹیاں)",
        desc: "نکاح اور ولیمہ کے مہمانوں کے لیے ہر فلیور کی 6 ایئر ٹائٹ بالٹیاں۔",
        price: "Rs. 6,000",
        note: "اوکاڑہ میں مفت ڈیلیوری · کسٹم نوٹ دستیاب ہے",
        btn: "24 بالٹیوں کا پیک شامل کریں"
      }
    },
    mehndi: {
      bundleCountEach: 4, // 16 buckets
      en: {
        badge: "MEHNDI SPECIAL",
        title: "Mehndi Dholki Pack (16 Buckets)",
        desc: "Bright, colourful clouds (4 of each flavour) that look amazing in mehndi photos and keep guests energized.",
        price: "Rs. 4,000",
        note: "Free delivery in Okara · Same-day spinning available",
        btn: "ADD 16-BUCKET PACK TO ORDER"
      },
      ur: {
        badge: "مہندی اسپیشل",
        title: "مہندی ڈھولکی پیک (16 بالٹیاں)",
        desc: "رنگین کاٹن کینڈی (ہر فلیور کی 4 بالٹیاں) جو مہندی کی تصاویر اور مہمانوں کے لیے لاجواب ہے۔",
        price: "Rs. 4,000",
        note: "اوکاڑہ میں مفت ڈیلیوری · اسی دن تازہ تیاری",
        btn: "16 بالٹیوں کا پیک شامل کریں"
      }
    },
    baby: {
      bundleCountEach: 2, // 8 buckets
      en: {
        badge: "FREE DELIVERY THRESHOLD",
        title: "Baby Shower Pastel Pack (8 Buckets)",
        desc: "2 of each flavour (including Blue Raspberry & Watermelon pink) — hits our Rs. 2,000 free delivery mark immediately.",
        price: "Rs. 2,000",
        note: "Free delivery in Okara · Ideal for intimate family gatherings",
        btn: "ADD 8-BUCKET PACK TO ORDER"
      },
      ur: {
        badge: "مفت ڈیلیوری پورا",
        title: "بے بی شاور پیسٹل پیک (8 بالٹیاں)",
        desc: "ہر فلیور کی 2 بالٹیاں — فوراً Rs. 2,000 کی مفت ڈیلیوری کے ساتھ۔",
        price: "Rs. 2,000",
        note: "اوکاڑہ میں مفت ڈیلیوری · فیملی تقریبات کے لیے بہترین",
        btn: "8 بالٹیوں کا پیک شامل کریں"
      }
    },
    parties: {
      bundleCountEach: 2,
      en: {
        badge: "MOVIE NIGHT & FRIENDS",
        title: "House Party Variety Box (8 Buckets)",
        desc: "2× Green Apple, 2× Blue Raspberry, 2× Watermelon, 2× Grape — share all 4 flavours with zero delivery fee.",
        price: "Rs. 2,000",
        note: "Free delivery in Okara · Delivered in 45–60 mins (10am–10pm)",
        btn: "ADD VARIETY BOX TO ORDER"
      },
      ur: {
        badge: "دوستوں کی محفل",
        title: "پارٹی ورائٹی باکس (8 بالٹیاں)",
        desc: "چاروں فلیورز کی 2-2 بالٹیاں — بغیر کسی ڈیلیوری فیس کے۔",
        price: "Rs. 2,000",
        note: "اوکاڑہ میں مفت ڈیلیوری · 45 سے 60 منٹ میں ترسیل",
        btn: "ورائٹی باکس شامل کریں"
      }
    }
  };

  const I18N = {
    en: {
      promo: "◆ FREE DELIVERY IN OKARA ON ORDERS RS. 2,000+ (8 BUCKETS) · FLAT RS. 150 UNDER RS. 2,000",
      brandSub: "Okara · Made Fresh",
      bagLabel: "Order",
      heroSubtitle: "SWEET CLOUDS FOR EVERY OCCASION",
      badgeWeight: "50G BUCKET",
      badgeFresh: "MADE FRESH",
      badgeDelivery: "FREE DELIVERY RS. 2,000+",
      badgePrice: "RS. 250 / BUCKET",
      flavourApple: "Green Apple",
      flavourRaspberry: "Blue Raspberry",
      flavourWatermelon: "Watermelon",
      flavourGrape: "Grape",
      yourBucket: "YOUR BUCKET",
      itemSubtotal: "Subtotal",
      buyNow: "BUY NOW",
      viewOrder: "VIEW ORDER",
      menuHeading: "Our Flavours (50g bucket)",
      menuSub: "Spun fresh to order in sealed food-grade buckets — Rs. 250 each.",
      varietyBtn: "+ Add Variety Box (8 Buckets · Rs. 2,000 · Free Delivery)",
      celebrationsHeading: "For every celebration",
      celebrationsSub: "Tap an occasion to pick a ready-made party bundle or request a live cotton candy counter in Okara.",
      occBirthdays: "Birthdays",
      occWeddings: "Weddings",
      occMehndi: "Mehndi",
      occBaby: "Baby showers",
      occParties: "Parties",
      askEventQuote: "Ask about custom bulk pricing",
      reviewsHeading: "What customers say",
      reviewsSub: "Tag @flossmahal on Instagram with your bucket photo for priority party perks.",
      writeReview: "WRITE A REVIEW",
      rev1Text: "\"Ordered 12 buckets for my nephew's birthday in Model Town — super fresh, sealed properly, and kids loved the Blue Raspberry.\"",
      rev2Text: "\"Green Apple actually tastes tangy and crisp instead of just plain sugar. Fast WhatsApp delivery right before mehndi guests arrived.\"",
      rev3Text: "\"Grabbed the 8-bucket Variety Box for family movie night. Free delivery kicked in smoothly and JazzCash made it effortless.\"",
      orderHeading: "Your order",
      emptyCart: "Nothing selected yet — pick a flavour or the 8-bucket Variety Box above.",
      itemsSubtotal: "Items subtotal",
      deliveryFeeLabel: "Okara delivery",
      totalLabel: "Total",
      labelName: "Your name",
      labelAddress: "Full address in Okara",
      labelPayment: "Payment method",
      payCOD: "Cash on Delivery",
      giftToggle: "Sending as a gift or party favour? Add a note",
      labelGiftNote: "Gift / custom sticker message",
      formHintEmpty: "Select at least 1 bucket and enter your name & Okara address.",
      formHintNeedInfo: "Enter your name and Okara address to unlock WhatsApp checkout.",
      formHintReady: "Ready! Tapping below opens WhatsApp with your itemized order.",
      sendWa: "SEND ORDER ON WHATSAPP",
      infoHeading: "Info",
      infoHoursTitle: "Hours",
      infoHoursBody: "10am – 10pm daily · Freshly spun to order (45–60 min delivery across Okara).",
      infoDeliveryTitle: "Delivery",
      infoDeliveryBody: "Free delivery on orders Rs. 2,000+ (8 buckets). Flat Rs. 150 delivery under Rs. 2,000.",
      infoPaymentTitle: "Payment",
      infoPaymentBody: "JazzCash, EasyPaisa, or Cash on Delivery.",
      infoCityTitle: "City & Coverage",
      infoCityBody: "Okara — Model Town, Okara Cantt, Depalpur Road, Faisalabad Road & nearby sectors.",
      faqsLink: "FAQs",
      privacyLink: "Privacy Policy",
      termsLink: "Terms & Conditions",
      reviewModalTitle: "Write a review",
      ratingLabel: "Your rating",
      revNameLabel: "Your name",
      revTextLabel: "Your review",
      revConsent: "I agree to share this review with Floss Mahal.",
      sendReviewWa: "SEND REVIEW ON WHATSAPP",
      updatedLabel: "Last updated:",
      faq1Q: "How much does one bucket weigh and cost?",
      faq1A: "Each bucket is 50g of freshly spun cotton candy for Rs. 250.",
      faq2Q: "When is delivery free in Okara?",
      faq2A: "Delivery is completely free on orders of Rs. 2,000 or more (8 buckets). Orders under Rs. 2,000 carry a flat Rs. 150 delivery fee.",
      faq3Q: "How long does cotton candy stay fresh in the bucket?",
      faq3A: "Kept sealed in a cool, dry place away from humidity, the airtight bucket stays fluffy for up to 5–7 days.",
      faq4Q: "Do you accept bulk orders for weddings, mehndi & birthdays?",
      faq4A: "Yes! Message us on WhatsApp (0336 5141040) for custom party bundles, personalised stickers, or live spinning stalls in Okara.",
      privacyBody: "Floss Mahal collects only the name, delivery address, and order preferences you choose to send via WhatsApp to fulfill your cotton candy order in Okara. Your cart items are stored locally in your browser (localStorage) for convenience and are never sold or shared with third-party advertisers.",
      termsBody: "Orders are prepared fresh daily between 10am and 10pm in Okara. Free delivery applies automatically to orders of Rs. 2,000 or more; orders below Rs. 2,000 incur a Rs. 150 delivery fee. Bulk event orders require confirmation via WhatsApp.",
      freeWord: "FREE",
      cottonCandyTag: "COTTON CANDY"
    },
    ur: {
      promo: "◆ اوکاڑہ میں Rs. 2,000+ (8 بالٹیاں) پر مفت ڈیلیوری · Rs. 2,000 سے کم پر صرف Rs. 150 چارجز",
      brandSub: "اوکاڑہ · تازہ تیاری",
      bagLabel: "آرڈر",
      heroSubtitle: "ہر تقریب کے لیے میٹھے بادل",
      badgeWeight: "50 گرام بالٹی",
      badgeFresh: "تازہ تیار کردہ",
      badgeDelivery: "2,000+ پر مفت ڈیلیوری",
      badgePrice: "Rs. 250 / بالٹی",
      flavourApple: "سبز سیب",
      flavourRaspberry: "بلیو رسبیری",
      flavourWatermelon: "تربوز",
      flavourGrape: "انگور",
      yourBucket: "آپ کی بالٹی",
      itemSubtotal: "کل قیمت",
      buyNow: "ابھی خریدیں",
      viewOrder: "آرڈر دیکھیں",
      menuHeading: "ہمارے فلیورز (50 گرام بالٹی)",
      menuSub: "آرڈر پر تازہ تیار کردہ ایئر ٹائٹ بالٹیاں — ہر بالٹی Rs. 250۔",
      varietyBtn: "+ ورائٹی باکس شامل کریں (8 بالٹیاں · Rs. 2,000 · مفت ڈیلیوری)",
      celebrationsHeading: "ہر تقریب کے لیے",
      celebrationsSub: "تیار شدہ پارٹی بنڈل منتخب کریں یا اوکاڑہ میں لائیو کاؤنٹر بُک کریں۔",
      occBirthdays: "سالگرہ",
      occWeddings: "شادیاں",
      occMehndi: "مہندی",
      occBaby: "بے بی شاور",
      occParties: "پارٹیز",
      askEventQuote: "کسٹم بلک ریٹس پوچھیں",
      reviewsHeading: "کسٹمرز کی رائے",
      reviewsSub: "انسٹاگرام پر @flossmahal کو ٹیگ کریں اور پارٹی آرڈرز پر ترجیحی فوائد پائیں۔",
      writeReview: "ریویو لکھیں",
      rev1Text: "\"ماڈل ٹاؤن میں بھتیجے کی سالگرہ کے لیے 12 بالٹیاں منگوائیں — بالکل تازہ اور بچوں کو بلیو رسبیری بہت پسند آیا۔\"",
      rev2Text: "\"سبز سیب کا ذائقہ واقعی تروتازہ ہے۔ مہندی کے مہمانوں کے آنے سے پہلے واٹس ایپ پر فوری ڈیلیوری مل گئی۔\"",
      rev3Text: "\"فیملی مووی نائٹ کے لیے 8 بالٹیوں کا ورائٹی باکس لیا، مفت ڈیلیوری اور جاز کیش سے ادائیگی بہت آسان رہی۔\"",
      orderHeading: "آپ کا آرڈر",
      emptyCart: "ابھی کچھ منتخب نہیں کیا گیا — اوپر سے فلیور یا ورائٹی باکس شامل کریں۔",
      itemsSubtotal: "آئٹمز کا ٹوٹل",
      deliveryFeeLabel: "اوکاڑہ ڈیلیوری",
      totalLabel: "مجموعی رقم",
      labelName: "آپ کا نام",
      labelAddress: "اوکاڑہ میں مکمل پتہ",
      labelPayment: "ادائیگی کا طریقہ",
      payCOD: "کیش آن ڈیلیوری",
      giftToggle: "تحفہ یا پارٹی فیور کے طور پر بھیج رہے ہیں؟ نوٹ شامل کریں",
      labelGiftNote: "تحفے یا اسٹیکر کا پیغام",
      formHintEmpty: "کم از کم 1 بالٹی منتخب کریں اور اپنا نام و پتہ درج کریں۔",
      formHintNeedInfo: "واٹس ایپ پر آرڈر بھیجنے کے لیے نام اور پتہ درج کریں۔",
      formHintReady: "تیار ہے! نیچے بٹن دبانے سے مکمل تفصیل واٹس ایپ پر کھل جائے گی۔",
      sendWa: "واٹس ایپ پر آرڈر بھیجیں",
      infoHeading: "معلومات",
      infoHoursTitle: "اوقات کار",
      infoHoursBody: "روزانہ صبح 10 سے رات 10 بجے تک · اوکاڑہ میں 45–60 منٹ میں ڈیلیوری۔",
      infoDeliveryTitle: "ڈیلیوری",
      infoDeliveryBody: "Rs. 2,000 یا زائد (8 بالٹیاں) پر مفت ڈیلیوری۔ کم آرڈر پر Rs. 150 فیس۔",
      infoPaymentTitle: "ادائیگی",
      infoPaymentBody: "جاز کیش، ایزی پیسہ یا کیش آن ڈیلیوری۔",
      infoCityTitle: "شہر اور علاقے",
      infoCityBody: "اوکاڑہ — ماڈل ٹاؤن، اوکاڑہ کینٹ، دیپالپور روڈ، فیصل آباد روڈ اور قریبی علاقے۔",
      faqsLink: "سوالات (FAQs)",
      privacyLink: "پرائیویسی پالیسی",
      termsLink: "شرائط و ضوابط",
      reviewModalTitle: "ریویو لکھیں",
      ratingLabel: "آپ کی ریٹنگ",
      revNameLabel: "آپ کا نام",
      revTextLabel: "آپ کی رائے",
      revConsent: "میں یہ ریویو Floss Mahal کے ساتھ شیئر کرنے پر متفق ہوں۔",
      sendReviewWa: "واٹس ایپ پر ریویو بھیجیں",
      updatedLabel: "آخری اپڈیٹ:",
      faq1Q: "ایک بالٹی کا وزن اور قیمت کیا ہے؟",
      faq1A: "ہر ایئر ٹائٹ بالٹی میں 50 گرام تازہ کاٹن کینڈی ہوتی ہے جس کی قیمت Rs. 250 ہے۔",
      faq2Q: "اوکاڑہ میں ڈیلیوری کب مفت ہوتی ہے؟",
      faq2A: "Rs. 2,000 یا اس سے زیادہ (8 بالٹیاں) کے آرڈر پر ڈیلیوری بالکل مفت ہے۔ اس سے کم آرڈر پر Rs. 150 ڈیلیوری چارجز ہیں۔",
      faq3Q: "بالٹی میں کاٹن کینڈی کتنے دن تازہ رہتی ہے؟",
      faq3A: "نمی سے دور ٹھنڈی اور خشک جگہ پر بند بالٹی میں 5 سے 7 دن تک تازہ رہتی ہے۔",
      faq4Q: "کیا شادی، مہندی اور سالگرہ کے بلک آرڈرز لیے جاتے ہیں؟",
      faq4A: "جی ہاں! پارٹی بنڈلز، کسٹم اسٹیکرز یا لائیو کاؤنٹر کے لیے واٹس ایپ (0336 5141040) پر رابطہ کریں۔",
      privacyBody: "Floss Mahal صرف وہی نام، پتہ اور آرڈر کی تفصیلات استعمال کرتا ہے جو آپ اوکاڑہ میں آرڈر کی ترسیل کے لیے واٹس ایپ پر بھیجتے ہیں۔ آپ کی کارٹ سہولت کے لیے براؤزر میں محفوظ رہتی ہے۔",
      termsBody: "اوکاڑہ میں روزانہ صبح 10 تا رات 10 بجے تازہ آرڈرز تیار کیے جاتے ہیں۔ Rs. 2,000 یا زائد کے آرڈرز پر مفت ڈیلیوری لاگو ہوتی ہے۔",
      freeWord: "مفت",
      cottonCandyTag: "کاٹن کینڈی"
    }
  };

  let lang = "en";
  let activeFlavourId = "apple";
  let activeOccasion = "birthdays";
  let floatingDismissed = false;
  let reviewRating = 5;
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { apple: 0, raspberry: 0, watermelon: 0, grape: 0 };
      const parsed = JSON.parse(raw);
      return {
        apple: Math.max(0, Number(parsed.apple) || 0),
        raspberry: Math.max(0, Number(parsed.raspberry) || 0),
        watermelon: Math.max(0, Number(parsed.watermelon) || 0),
        grape: Math.max(0, Number(parsed.grape) || 0)
      };
    } catch {
      return { apple: 0, raspberry: 0, watermelon: 0, grape: 0 };
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  const fmtRs = (n) => `Rs. ${Number(n).toLocaleString("en-PK")}`;

  const el = {
    langToggle: document.getElementById("langToggle"),
    headerBagCount: document.getElementById("headerBagCount"),
    openStatus: document.getElementById("openStatus"),
    heroWatermark: document.getElementById("heroWatermark"),
    heroIndex: document.getElementById("heroIndex"),
    heroTitle: document.getElementById("heroTitle"),
    heroDesc: document.getElementById("heroDesc"),
    heroImg: document.getElementById("heroImg"),
    heroCardFlavour: document.getElementById("heroCardFlavour"),
    heroQty: document.getElementById("heroQty"),
    heroSubtotal: document.getElementById("heroSubtotal"),
    heroMinus: document.getElementById("heroMinus"),
    heroPlus: document.getElementById("heroPlus"),
    heroBuyNow: document.getElementById("heroBuyNow"),
    flavourGrid: document.getElementById("flavourGrid"),
    addVarietyBox: document.getElementById("addVarietyBox"),
    occBadge: document.getElementById("occBadge"),
    occTitle: document.getElementById("occTitle"),
    occDesc: document.getElementById("occDesc"),
    occPrice: document.getElementById("occPrice"),
    occNote: document.getElementById("occNote"),
    occActionBtn: document.getElementById("occActionBtn"),
    occWaBtn: document.getElementById("occWaBtn"),
    deliveryMsg: document.getElementById("deliveryMsg"),
    deliveryPct: document.getElementById("deliveryPct"),
    meterFill: document.getElementById("meterFill"),
    cartItems: document.getElementById("cartItems"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDelivery: document.getElementById("cartDelivery"),
    cartTotal: document.getElementById("cartTotal"),
    custName: document.getElementById("custName"),
    custAddress: document.getElementById("custAddress"),
    isGift: document.getElementById("isGift"),
    giftNoteWrap: document.getElementById("giftNoteWrap"),
    giftNote: document.getElementById("giftNote"),
    formHint: document.getElementById("formHint"),
    sendWhatsAppBtn: document.getElementById("sendWhatsAppBtn"),
    floatingBar: document.getElementById("floatingBar"),
    floatingBarText: document.getElementById("floatingBarText"),
    dismissFloatingBar: document.getElementById("dismissFloatingBar"),
    openReviewModal: document.getElementById("openReviewModal"),
    reviewModal: document.getElementById("reviewModal"),
    revName: document.getElementById("revName"),
    revBody: document.getElementById("revBody"),
    revConsent: document.getElementById("revConsent"),
    sendReviewBtn: document.getElementById("sendReviewBtn")
  };

  function getTotals() {
    const qtyTotal = Object.values(cart).reduce((sum, q) => sum + q, 0);
    const subtotal = qtyTotal * UNIT_PRICE;
    const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
    const delivery = qtyTotal === 0 ? 0 : isFreeDelivery ? 0 : DELIVERY_FEE;
    return { qtyTotal, subtotal, delivery, total: subtotal + delivery, isFreeDelivery };
  }

  function updateStatusBadge() {
    try {
      const pkHour = Number(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Karachi",
          hour: "numeric",
          hour12: false
        }).format(new Date())
      );
      const isOpen = pkHour >= 10 && pkHour < 22;
      if (lang === "ur") {
        el.openStatus.textContent = isOpen
          ? "ابھی کھلا ہے · اوکاڑہ (10am–10pm)"
          : "کل صبح 10 بجے کے لیے پری آرڈر · اوکاڑہ";
      } else {
        el.openStatus.textContent = isOpen
          ? "Open now · Fresh spinning in Okara"
          : "10am – 10pm · Pre-order for tomorrow";
      }
    } catch {
      el.openStatus.textContent = "10am – 10pm · Okara";
    }
  }

  function renderHero() {
    const f = FLAVOURS.find((x) => x.id === activeFlavourId) || FLAVOURS[0];
    const t = I18N[lang];
    document.body.setAttribute("data-theme", f.theme);

    el.heroWatermark.textContent = f[lang].watermark;
    el.heroIndex.textContent = `${f.index} — ${t.cottonCandyTag}`;
    el.heroTitle.textContent = f[lang].name;
    el.heroDesc.textContent = f[lang].desc;
    el.heroImg.src = f.image;
    el.heroImg.alt = `${f[lang].name} 50g cotton candy bucket by Floss Mahal`;
    el.heroCardFlavour.textContent = `${f[lang].name} · ${fmtRs(UNIT_PRICE)}`;

    const qty = cart[f.id] || 0;
    el.heroQty.textContent = String(qty);
    el.heroSubtotal.textContent = fmtRs(qty * UNIT_PRICE);

    document.querySelectorAll(".swatch-btn").forEach((btn) => {
      const active = btn.dataset.flavour === f.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderMenuGrid() {
    const t = I18N[lang];
    el.flavourGrid.innerHTML = FLAVOURS.map((f) => {
      const qty = cart[f.id] || 0;
      const copy = f[lang];
      return `
        <article class="flavour-card ${f.cardClass}">
          <div class="card-media">
            <img src="${f.image}" alt="${copy.name} 50g bucket" width="260" height="260" loading="lazy">
          </div>
          <div class="card-head">
            <h3 class="card-title">${copy.name}</h3>
            <span class="card-price">${fmtRs(UNIT_PRICE)}</span>
          </div>
          <p class="card-desc">${copy.desc}</p>
          <div class="card-controls">
            <div class="stepper" role="group" aria-label="${copy.name} quantity">
              <button type="button" class="step-btn" data-qty-action="minus" data-id="${f.id}" aria-label="Decrease ${copy.name}">−</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-qty-action="plus" data-id="${f.id}" aria-label="Increase ${copy.name}">+</button>
            </div>
            <button type="button" class="btn btn-primary card-buy" data-buy-id="${f.id}">${t.buyNow}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderOccasionPanel() {
    const data = OCCASIONS[activeOccasion] || OCCASIONS.birthdays;
    const copy = data[lang];
    el.occBadge.textContent = copy.badge;
    el.occTitle.textContent = copy.title;
    el.occDesc.textContent = copy.desc;
    el.occPrice.textContent = copy.price;
    el.occNote.textContent = copy.note;
    el.occActionBtn.textContent = copy.btn;

    const waMsg = encodeURIComponent(
      `Assalam o Alaikum Floss Mahal! I'd like a custom quote for: ${data.en.title} in Okara.`
    );
    el.occWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

    document.querySelectorAll(".occasion-chip").forEach((chip) => {
      const selected = chip.dataset.occasion === activeOccasion;
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-selected", selected ? "true" : "false");
    });
  }

  function renderCart() {
    const t = I18N[lang];
    const { qtyTotal, subtotal, delivery, total, isFreeDelivery } = getTotals();

    el.headerBagCount.textContent = String(qtyTotal);

    // Free delivery progress bar (>= 2000 logic fixed)
    const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    el.deliveryPct.textContent = `${pct}%`;
    el.meterFill.style.width = `${pct}%`;

    if (qtyTotal === 0) {
      el.deliveryMsg.textContent =
        lang === "ur"
          ? "مفت ڈیلیوری کے لیے 8 بالٹیاں (Rs. 2,000) شامل کریں"
          : "Add 8 buckets (Rs. 2,000) for FREE delivery in Okara";
    } else if (isFreeDelivery) {
      el.deliveryMsg.textContent =
        lang === "ur"
          ? "مبارک! آپ کے آرڈر پر اوکاڑہ میں ڈیلیوری مفت ہے 🎉"
          : "Unlocked! Free delivery in Okara applied 🎉";
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
      const bucketsLeft = Math.ceil(remaining / UNIT_PRICE);
      el.deliveryMsg.textContent =
        lang === "ur"
          ? `مفت ڈیلیوری کے لیے مزید ${bucketsLeft} بالٹی (${fmtRs(remaining)}) شامل کریں`
          : `Add ${bucketsLeft} more bucket${bucketsLeft > 1 ? "s" : ""} (${fmtRs(remaining)}) for FREE delivery`;
    }

    // Cart item rows
    const activeItems = FLAVOURS.filter((f) => (cart[f.id] || 0) > 0);
    if (activeItems.length === 0) {
      el.cartItems.innerHTML = `<p class="cart-empty">${t.emptyCart}</p>`;
    } else {
      el.cartItems.innerHTML = activeItems
        .map((f) => {
          const q = cart[f.id];
          const copy = f[lang];
          return `
            <div class="cart-row">
              <div class="cart-row-info">
                <strong>${copy.name} (50g)</strong>
                <span>${q} × ${fmtRs(UNIT_PRICE)} = ${fmtRs(q * UNIT_PRICE)}</span>
              </div>
              <div class="cart-row-actions">
                <div class="stepper">
                  <button type="button" class="step-btn" data-qty-action="minus" data-id="${f.id}" aria-label="Decrease ${copy.name}">−</button>
                  <span class="step-qty">${q}</span>
                  <button type="button" class="step-btn" data-qty-action="plus" data-id="${f.id}" aria-label="Increase ${copy.name}">+</button>
                </div>
                <button type="button" class="remove-btn" data-remove-id="${f.id}" aria-label="Remove ${copy.name}">×</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    el.cartSubtotal.textContent = fmtRs(subtotal);
    el.cartDelivery.textContent =
      qtyTotal === 0 ? fmtRs(0) : isFreeDelivery ? t.freeWord : fmtRs(delivery);
    el.cartTotal.textContent = fmtRs(total);

    // Floating bar visibility
    const showFloating = qtyTotal > 0 && !floatingDismissed;
    el.floatingBar.classList.toggle("is-hidden", !showFloating);
    document.body.classList.toggle("has-floating-bar", showFloating);
    if (showFloating) {
      el.floatingBarText.textContent =
        lang === "ur"
          ? `${qtyTotal} آئٹمز · ${fmtRs(total)}`
          : `${qtyTotal} item${qtyTotal > 1 ? "s" : ""} · ${fmtRs(total)}${isFreeDelivery ? " (Free delivery)" : ""}`;
    }

    updateWhatsAppButton();
  }

  function updateWhatsAppButton() {
    const t = I18N[lang];
    const { qtyTotal, subtotal, delivery, total, isFreeDelivery } = getTotals();
    const name = el.custName.value.trim();
    const address = el.custAddress.value.trim();
    const paymentInput = document.querySelector('input[name="payment"]:checked');
    const payment = paymentInput ? paymentInput.value : "Cash on Delivery";
    const giftText = el.isGift.checked ? el.giftNote.value.trim() : "";

    if (qtyTotal === 0) {
      el.formHint.textContent = t.formHintEmpty;
      el.sendWhatsAppBtn.classList.add("is-disabled");
      el.sendWhatsAppBtn.setAttribute("aria-disabled", "true");
      el.sendWhatsAppBtn.href = "#cart";
      return;
    }

    if (!name || !address) {
      el.formHint.textContent = t.formHintNeedInfo;
      el.sendWhatsAppBtn.classList.add("is-disabled");
      el.sendWhatsAppBtn.setAttribute("aria-disabled", "true");
      el.sendWhatsAppBtn.href = "#cart";
      return;
    }

    const lines = FLAVOURS.filter((f) => cart[f.id] > 0).map(
      (f) => `• ${f.en.name} (50g) × ${cart[f.id]} = ${fmtRs(cart[f.id] * UNIT_PRICE)}`
    );

    const msgLines = [
      "Assalam o Alaikum Floss Mahal!",
      "",
      "New Order (Okara):",
      ...lines,
      "",
      `Items Subtotal: ${fmtRs(subtotal)}`,
      `Delivery: ${isFreeDelivery ? "FREE (Rs. 2,000+)" : fmtRs(delivery)}`,
      `Total: ${fmtRs(total)}`,
      `Payment: ${payment}`,
      "",
      `Name: ${name}`,
      `Address: ${address}`
    ];

    if (giftText) {
      msgLines.push(`Gift / Sticker Note: ${giftText}`);
    }

    el.formHint.textContent = t.formHintReady;
    el.sendWhatsAppBtn.classList.remove("is-disabled");
    el.sendWhatsAppBtn.setAttribute("aria-disabled", "false");
    el.sendWhatsAppBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msgLines.join("\n"))}`;
  }

  function setQty(id, delta) {
    cart[id] = Math.max(0, (cart[id] || 0) + delta);
    if (delta > 0) floatingDismissed = false;
    saveCart();
    renderAll();
  }

  function addBundleEach(countEach) {
    FLAVOURS.forEach((f) => {
      cart[f.id] = (cart[f.id] || 0) + countEach;
    });
    floatingDismissed = false;
    saveCart();
    renderAll();
    document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
  }

  function applyTranslations() {
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (t[key]) node.textContent = t[key];
    });

    updateStatusBadge();
    renderAll();
  }

  function renderAll() {
    renderHero();
    renderMenuGrid();
    renderOccasionPanel();
    renderCart();
  }

  // Review modal validation
  function updateReviewButton() {
    const name = el.revName.value.trim();
    const body = el.revBody.value.trim();
    const agreed = el.revConsent.checked;
    const ready = Boolean(name && body && agreed);

    el.sendReviewBtn.classList.toggle("is-disabled", !ready);
    el.sendReviewBtn.setAttribute("aria-disabled", ready ? "false" : "true");

    if (ready) {
      const msg = [
        "Floss Mahal Customer Review:",
        `Rating: ${"★".repeat(reviewRating)}${"☆".repeat(5 - reviewRating)} (${reviewRating}/5)`,
        `Name: ${name}`,
        `Review: ${body}`
      ].join("\n");
      el.sendReviewBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    } else {
      el.sendReviewBtn.href = "#reviews";
    }
  }

  // Event Wiring
  el.langToggle.addEventListener("click", () => {
    lang = lang === "en" ? "ur" : "en";
    applyTranslations();
  });

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFlavourId = btn.dataset.flavour;
      renderHero();
    });
  });

  el.heroMinus.addEventListener("click", () => setQty(activeFlavourId, -1));
  el.heroPlus.addEventListener("click", () => setQty(activeFlavourId, 1));
  el.heroBuyNow.addEventListener("click", () => {
    if ((cart[activeFlavourId] || 0) === 0) setQty(activeFlavourId, 1);
    document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
    el.custName.focus();
  });

  el.addVarietyBox.addEventListener("click", () => addBundleEach(2));

  document.querySelectorAll(".occasion-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeOccasion = chip.dataset.occasion;
      renderOccasionPanel();
    });
  });

  el.occActionBtn.addEventListener("click", () => {
    const data = OCCASIONS[activeOccasion] || OCCASIONS.birthdays;
    addBundleEach(data.bundleCountEach);
  });

  document.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-action]");
    if (qtyBtn) {
      const id = qtyBtn.dataset.id;
      setQty(id, qtyBtn.dataset.qtyAction === "plus" ? 1 : -1);
      return;
    }

    const buyBtn = e.target.closest("[data-buy-id]");
    if (buyBtn) {
      const id = buyBtn.dataset.buyId;
      if ((cart[id] || 0) === 0) setQty(id, 1);
      document.getElementById("cart").scrollIntoView({ behavior: "smooth" });
      el.custName.focus();
      return;
    }

    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      const id = removeBtn.dataset.removeId;
      cart[id] = 0;
      saveCart();
      renderAll();
      return;
    }

    const modalTrigger = e.target.closest("[data-modal]");
    if (modalTrigger) {
      const modal = document.getElementById(modalTrigger.dataset.modal);
      if (modal && typeof modal.showModal === "function") modal.showModal();
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      const modal = closeBtn.closest("dialog");
      if (modal) modal.close();
      return;
    }

    const faqBtn = e.target.closest(".faq-q");
    if (faqBtn) {
      const expanded = faqBtn.getAttribute("aria-expanded") === "true";
      faqBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      const icon = faqBtn.querySelector(".faq-icon");
      if (icon) icon.textContent = expanded ? "+" : "−";
      const ans = faqBtn.nextElementSibling;
      if (ans) ans.hidden = expanded;
    }
  });

  // Close dialogs on backdrop click
  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  el.dismissFloatingBar.addEventListener("click", () => {
    floatingDismissed = true;
    renderCart();
  });

  [el.custName, el.custAddress, el.giftNote].forEach((input) => {
    input.addEventListener("input", updateWhatsAppButton);
  });

  document.querySelectorAll('input[name="payment"]').forEach((radio) => {
    radio.addEventListener("change", updateWhatsAppButton);
  });

  el.isGift.addEventListener("change", () => {
    el.giftNoteWrap.classList.toggle("is-hidden", !el.isGift.checked);
    updateWhatsAppButton();
  });

  el.sendWhatsAppBtn.addEventListener("click", (e) => {
    if (el.sendWhatsAppBtn.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
      if (!el.custName.value.trim()) el.custName.focus();
      else if (!el.custAddress.value.trim()) el.custAddress.focus();
    }
  });

  el.openReviewModal.addEventListener("click", () => {
    el.reviewModal.showModal();
  });

  document.querySelectorAll(".star-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      reviewRating = Number(btn.dataset.rating) || 5;
      document.querySelectorAll(".star-btn").forEach((b) => {
        b.classList.toggle("is-selected", Number(b.dataset.rating) <= reviewRating);
      });
      updateReviewButton();
    });
  });

  [el.revName, el.revBody, el.revConsent].forEach((input) => {
    input.addEventListener("input", updateReviewButton);
    input.addEventListener("change", updateReviewButton);
  });

  el.sendReviewBtn.addEventListener("click", (e) => {
    if (el.sendReviewBtn.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
    }
  });

  // Initial render
  applyTranslations();
})();
