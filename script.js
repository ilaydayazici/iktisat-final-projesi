
// Cyberpunk Escape Interactive Story Game

// --- HİKAYE VERİ YAPISI (STORY NODES) ---
const storyNodes = {
    start: {
        text: "Gözlerini açıyorsun. Kafatasının içinde metalik bir vızıltı var. Son yüklediğin yasadışı yazılımın (cyberware) etkisi olmalı. Karanlık, beton bir odadasın. Duvarlarda yeşil devre hatları hafifçe parıldıyor. Önünde yan yana duran iki ağır metal kapı var:\n\nBiri neon [KIRMIZI] ışık şeritleriyle çevrelenmiş, diğeri ise soğuk [MAVİ] bir ışık yayıyor.",
        options: [
            { text: "Kırmızı kapıyı aç ve içeri gir", nextNode: "red_door", type: "danger" },
            { text: "Mavi kapıyı aç ve içeri gir", nextNode: "blue_door", type: "blue" }
        ]
    },

    // ================= KIRMIZI YOL: SUNUCU VE HACK ALANI =================
    red_door: {
        text: "Kapı tıslayarak yukarı doğru açılıyor. Burası devasa sunucu bloklarının bulunduğu bir Megacorp veri merkezi alt katı. Havada ozon ve aşırı ısınmış bakır kokusu var. Tam ortadaki terminalde yeşil bir ekran yanıp sönüyor. Ancak koridorun sonunda devriye gezen bir [ARASAKA GÜVENLİK DRONE'U] görüyorsun.\n\nKöşede ise elinde bir fener tutan, yırtık pırtık pelerinli tekinsiz bir sokak satıcısı gizlenmiş.",
        options: [
            { text: "Konsola koş ve güvenlik sistemini hacklemeyi dene", nextNode: "hack_terminal", type: "danger" },
            { text: "Gözetleme menzilinden çıkmak için gölgeleri kullanıp sessizce ilerle", nextNode: "sneak_past", type: "default" },
            { text: "Sokak satıcısı ile konuş", nextNode: "bribe_vendor", type: "blue" }
        ]
    },

    hack_terminal: {
        text: "Terminalin önüne atılıyorsun. Parmakların klavyede uçuyor. Ekranda koruma duvarları yükseliyor: [ICE-WALL ACTIVE]. Siber-güverten (cyberdeck) aşırı ısınıyor. Sisteme sızmak için son bir protokol çalıştırman gerek. Hangi sızma vektörünü kullanacaksın?",
        options: [
            { text: "Buffer Aşımı (Buffer Overflow) saldırısı başlat", nextNode: "decrypted_data", type: "default" },
            { text: "Kaba Kuvvet (Brute Force) şifre kırıcıyı çalıştır", nextNode: "hack_failure", type: "danger" }
        ]
    },

    hack_failure: {
        text: "Kaba kuvvet saldırısı Megacorp'un yapay zekasını tetikliyor! Terminal ekranı kırmızıya dönüyor: [COUNTER-MEASURES ENGAGED]. Beynine doğrudan yüksek voltajlı bir siber şok gönderiliyor. Gözlerin kararırken yere yığılıyorsun.\n\n<span class='ending-text ending-death'>[SON: ÖLÜM - BEYİN YANMASI]</span>",
        options: [
            { text: "Son Yedekten Yükle (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    decrypted_data: {
        text: "Ekranda yeşil kodlar hızla akıyor. Güvenlik duvarını aşmayı başardın! Megacorp'un gizli insan deneyleri ve yasadışı zihin kontrol yazılımı planlarını barındıran [PROJECT_APEX] veri diskini indirdin. Ancak o sırada tesiste alarmlar ötmeye başlıyor ve uzaktan ağır postal sesleri geliyor. Şirket ajanları yaklaşıyor!",
        options: [
            { text: "Ağa bağlanıp veriyi doğrudan küresel yayına ver (Yüksek Risk)", nextNode: "net_broadcast", type: "danger" },
            { text: "Zemindeki paslı lağım kapağını kaldırıp kanalizasyona kaç", nextNode: "sewer_maze", type: "blue" }
        ]
    },

    net_broadcast: {
        text: "Hızlıca siber-bağlantıyı kafana takıyor ve veriyi yaymaya başlıyorsun. Ekranda veri transferi %60'a ulaştığında koridor kapısı patlıyor! Ajanlar içeri giriyor. Veriyi korumak için bir seçim yapmalısın. Veriyi nereye yönlendireceksin?",
        options: [
            { text: "Şehir Polis Gücünün (NCPD) şifreli kanalına gönder", nextNode: "police_betrayal", type: "blue" },
            { text: "Biyonik Hacker Grubu 'Byte-Viper'ın sunucularına yönlendir", nextNode: "bionic_hackers_meet", type: "danger" }
        ]
    },

    police_betrayal: {
        text: "Veriyi polise yönlendiriyorsun. Ancak saniyeler içinde polis departmanının aslında Megacorp tarafından satın alındığını anlıyorsun. Ajanlar seni yere seriyor. Şakaklarındaki siber-güverte sökülüyor ve zihnin kelepçeleniyor. Megacorp'un gizli laboratuvarlarında uyanıyorsun; hafızan tamamen silinmiş ve artık bir laboratuvar deneğisin.\n\n<span class='ending-text ending-death'>[SON: KÖTÜ - HAFIZA SİLİNDİ]</span>",
        options: [
            { text: "Reboot Et (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    bionic_hackers_meet: {
        text: "Veri transferi başarıyla tamamlanıyor. Odayı basan ajanlar seni vurmak üzereyken, tavan havalandırmasından atlayan sibernetik kollu bionic hackerlar ajanları etkisiz hale getiriyor. Faction lideri 'Byte-Viper' sana bakıyor: 'Bu veri şirketin sonunu getirebilir. Şimdi ne yapıyoruz dostum?'",
        options: [
            { text: "Birlikte veri virüsünü ana şebekeye enjekte edip şirketi çökertin", nextNode: "epic_ending", type: "danger" },
            { text: "Diski onlara siber-donanım ve para karşılığı satıp yeraltına çekil", nextNode: "syndicate_ending", type: "blue" }
        ]
    },

    epic_ending: {
        text: "Siber-deckinizi birleştirip virüsü Megacorp'un ana sunucu çekirdeğine enjekte ediyorsunuz. Şehrin tüm gökdelenlerindeki logolar parazit yapıyor ve çöküyor. Şirket hesapları sıfırlanıyor, binlerce köleleştirilmiş zihin özgür kalıyor. Sen ve Byte-Viper şehrin yeni kahramanlarısınız.\n\n<span class='ending-text ending-success'>[SON: DESTANSI - ŞİRKETİN ÇÖKÜŞÜ]</span>",
        options: [
            { text: "Yeni Bir Operasyon Başlat (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    syndicate_ending: {
        text: "Byte-Viper teklifini kabul ediyor. Sana yepyeni askeri sınıf göz implantları ve yüklü miktarda kripto para veriyor. Megacorp ifşa olmaktan kurtuluyor ama artık senin peşini bırakıyor. Artık yeraltı dünyasının en saygın ve donanımlı paralı askerlerinden (cyber-runner) birisin.\n\n<span class='ending-text ending-success'>[SON: TARAFSIZ - YERALTI PARALI ASKERİ]</span>",
        options: [
            { text: "Sokaklara Geri Dön (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    sneak_past: {
        text: "Gölgelere sığınıyorsun. Drone yanından geçerken nefesini tutuyorsun. Sensör ışığı milimetrelerle seni ıskalıyor. Koridorun sonundaki havalandırma tüneline kendini atıyorsun. Tünel daralıyor, eğriliyor ve kollara ayrılıyor. Haritan veya navigasyonun yok. Bir süre sonra tünellerde sıkışıp yönünü kaybediyorsun.",
        options: [
            { text: "Karanlıkta ilerlemeye çalış", nextNode: "lost_shafts", type: "blue" }
        ]
    },

    lost_shafts: {
        text: "Günler geçiyor. Metal boruların tıkırtısı ve buhar üfleyen vanaların sesi dışında hiçbir şey yok. Zifiri karanlıkta yavaşça akıl sağlığını kaybediyorsun. Megacorp'un devasa mega-yapısının bakım tünellerinde kayıp bir gölge olarak kaldın.\n\n<span class='ending-text ending-lost'>[SON: KAYBOLMA - TÜNELLERDE KAYIP]</span>",
        options: [
            { text: "Siber-Bilinci Sıfırla (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    bribe_vendor: {
        text: "Satıcıya yaklaşıyorsun. Pelerinini araladığında göğsündeki kabloları ve scrap parçaları görüyorsun. Adı Kazuo. 'Buradan çıkış zor dostum,' diye fısıldıyor. 'Ajanlar her yerde. Eğer bana şakaklarındaki yedek siber-çiplerini söküp verirsen seni gizli asansöre götürürüm. Yoksa...' Kazuo göz kırpıyor.",
        options: [
            { text: "Çipleri söküp Kazuo'ya ver (Gücünü ve hafızanı riske at)", nextNode: "kazuo_deal", type: "blue" },
            { text: "Onu silahınla tehdit edip asansörün yerini söylemeye zorla", nextNode: "vendor_betrayal", type: "danger" }
        ]
    },

    kazuo_deal: {
        text: "Acı içinde şakaklarındaki çiplerden iki tanesini söküp Kazuo'ya veriyorsun. Kazuo sırıtıyor ve arkasındaki sahte sunucu dolabını kaydırıyor. Arkasında eski bir servis asansörü var. 'Bu asansör doğrudan çatıdaki gizli kata veya sunucu katına gider,' diyor.",
        options: [
            { text: "Servis asansörüne bin", nextNode: "secret_elevator", type: "default" },
            { text: "Asansörü es geçip yan kapıdan neon balkona çık", nextNode: "blue_door", type: "blue" }
        ]
    },

    vendor_betrayal: {
        text: "Kazuo'ya silah doğrultuyorsun. Kazuo korkmuş gibi yapıyor ama aniden pelerinindeki gizli bir butona basıyor. Odada kırmızı ışıklar yanıp sönüyor: [SECURITY INTRUSION ALERT]. Kazuo gülerek kaçarken, koridor kapıları kilitleniyor ve ağır silahlı şirket ajanları odayı basıyor!",
        options: [
            { text: "Ajanlarla çatışmaya gir", nextNode: "ambush", type: "danger" }
        ]
    },

    ambush: {
        text: "Ajanlara ateş açıyorsun fakat zırhları çok kalın. Birkaç saniye içinde etrafın sarılıyor. Bir ajan kafana ağır bir darbe indiriyor. Gözlerini açtığında Megacorp'un sorgu odasındasın. Karşındaki ekran parıldıyor: [MEMORY_WIPE_INITIATED].",
        options: [
            { text: "Hafıza silme işlemini kabullen", nextNode: "memory_wipe_ending", type: "danger" }
        ]
    },

    memory_wipe_ending: {
        text: "Zihnindeki tüm anılar, ismin, geçmişin saniyeler içinde siliniyor. Megacorp seni sokak temizleme robotlarının kontrol ünitesi olarak kullanmak üzere sisteme bağlıyor. Artık sadece şirketin ruhsuz bir dişlisisin.\n\n<span class='ending-text ending-death'>[SON: KÖTÜ - KUKLA YAŞAM]</span>",
        options: [
            { text: "Sistemi Yeniden Yükle (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    secret_elevator: {
        text: "Asansör gıcırdayarak yükseliyor. Gösterge panelinde kat numaraları yerine tuhaf iki seçenek çıkıyor. Biri '13. KAT', diğeri ise yeşil renkte parıldayan retro bir konsol simgesi (PONG). Hangisine basacaksın?",
        options: [
            { text: "PONG simgesine dokun", nextNode: "secret_ending", type: "danger" },
            { text: "13. Kat düğmesine bas", nextNode: "ambush", type: "default" }
        ]
    },

    secret_ending: {
        text: "Asansör ekranında yeşil çizgiler belirmeye başlıyor. Ekran seni içine çekiyor. Bir anda kendini iki boyutlu bir kod düzleminde buluyorsun. Karşında bir yazı beliriyor: 'Tebrikler User. Antigravity Geliştirici Sunucusundaki simülasyonu kırdınız. Siz aslında bir insan değilsiniz, sadece test edilen bir yapay zekasınız.' Kodların arasında eriyorsun.\n\n<span class='ending-text ending-lost'>[SON: GİZLİ - MATRİX SİMÜLASYONU]</span>",
        options: [
            { text: "Simülasyonu Yeniden Başlat", nextNode: "start", type: "danger" }
        ]
    },

    // ================= MAVİ YOL: NEON BALKON VE ŞEHİR KAÇIŞI =================
    blue_door: {
        text: "Kapıyı açtığında yüzüne asit yağmuru ve devasa reklam panolarının mor-mavi neon ışıkları çarpıyor. 120. kattaki bir balkondasıyız. Aşağıda siber-şehir uçsuz bucaksız bir ışık denizi gibi uzanıyor. Balkonun kenarında terk edilmiş eski bir [UÇAN TAKSİ] duruyor. Ayrıca balkonda yaralı bir kadından bozma Netrunner duvara yaslanmış, titreyen elleriyle bir cyberdeck'e kablolar bağlıyor.",
        options: [
            { text: "Netrunner'a yaklaş ve ona yardım etmeyi teklif et", nextNode: "meet_hacker_balcony", type: "blue" },
            { text: "Uçan taksiye koş ve onu düz kontak yapmayı dene", nextNode: "hotwire_cab", type: "default" },
            { text: "Binanın dışından aşağıya inen paslı acil durum merdivenini kullan", nextNode: "sewer_maze", type: "danger" }
        ]
    },

    meet_hacker_balcony: {
        text: "Yaralı Netrunner sana bakıyor. Gözleri sibernetik mavi ışıkla parlıyor. 'Şirket veri ağını çökertmeye çalışıyordum ama beni vurdular,' diyor. 'Eğer cyberdeck'imi terminale bağlamama yardım edersen, sana bu binadan kaçışın anahtar kodunu veririm.' Ancak polis sirenleri çok yakında duyuluyor.",
        options: [
            { text: "Ona yardım et ve siber-bağlantıyı kurması için zaman kazan", nextNode: "help_hacker", type: "blue" },
            { text: "Onu balkondan aşağı it ve elindeki değerli siber-decki çal", nextNode: "steal_deck", type: "danger" }
        ]
    },

    help_hacker: {
        text: "Netrunner'ı destekleyip terminale bağlıyorsun. Polis helikopterleri yaklaşırken o son kodu giriyor. 'Tamamdır!' diye bağırıyor. 'Taksiyi çalıştırmak için bypass kodunu siber-deckine yükledim. Ayrıca lağımların güvenli çıkış haritası da bende.' Sana kodları verip kaçmanı söylüyor.",
        options: [
            { text: "Bypass koduyla uçan taksiye bin ve kaç", nextNode: "cab_escape_hacked", type: "blue" },
            { text: "Onu da yanına alıp lağım tünellerine in", nextNode: "sewer_hacked_map", type: "default" }
        ]
    },

    cab_escape_hacked: {
        text: "Taksiye atlıyorsun. Bypass kodu sayesinde motor saniyeler içinde pürüzsüzce çalışıyor. Polis helikopterleri arkandan ateş açsa da, taksinin kalkanları sayesinde kurtuluyorsun. Şehrin neon bulutlarını aşıp Badlands'in özgür çöllerine doğru uçuyorsun.\n\n<span class='ending-text ending-success'>[SON: BAŞARI - BULUTLARIN ÜZERİNDE ÖZGÜRLÜK]</span>",
        options: [
            { text: "Siber-Rüyadan Uyan (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    steal_deck: {
        text: "Karanlık siberpunk dürtülerine yenik düşüyorsun. Kadını balkondan aşağı itiyorsun. Çığlığı neon vadisinde kaybolurken siber-decki kapıyorsun. Ancak deckte aktif bir koruma yazılımı varmış: [BIO-METRIC LOCK ENGAGED]. Deck elinde patlıyor ve yüksek voltaj sinir sistemine hücum ediyor!",
        options: [
            { text: "Sistemi stabilize etmeye çalış", nextNode: "death_guilt", type: "danger" }
        ]
    },

    death_guilt: {
        text: "Sinir sistemin aşırı yüklenmeden dolayı eriyor. Balkonda kasılarak yere düşüyorsun. Aşağıya doğru bakarken yaptığın ihanetin bedelini hayatınla ödediğini anlıyorsun. Gözlerin neon ışıklar altında son kez kapanıyor.\n\n<span class='ending-text ending-death'>[SON: ÖLÜM - İHANETİN BEDELİ]</span>",
        options: [
            { text: "Yedekten Yeniden Yükle", nextNode: "start", type: "danger" }
        ]
    },

    sewer_hacked_map: {
        text: "Netrunner'ı sırtlayıp lağımlara iniyorsun. Elindeki harita sayesinde tuzaklı ve kimyasal atıklı yollardan kaçınarak yeraltı sığınağına ulaşıyorsunuz. Byte-Viper ve yeraltı çetesi sizi karşılıyor. Kadını kurtardığın için sana büyük saygı duyuyorlar. Artık bu yeraltı topluluğunun bir liderisin.",
        options: [
            { text: "Yeraltı dünyasını yönetmeye başla", nextNode: "syndicate_ending", type: "blue" }
        ]
    },

    hotwire_cab: {
        text: "Taksinin içine atlıyorsun. Kokpit darmadağın. Direksiyon panelinin altındaki kaplamayı söküp renkli kabloları açığa çıkarıyorsun. Hangilerini birleştireceksin? Zamanın az, polis sirenleri yaklaşıyor.",
        options: [
            { text: "Mavi ve Sarı kabloları birleştir (Güç & Marş)", nextNode: "cab_escape", type: "blue" },
            { text: "Kırmızı ve Siyah kabloları birleştir (Alternatör & Akü)", nextNode: "cab_trap", type: "danger" }
        ]
    },

    cab_escape: {
        text: "Kabloları birleştirdiğinde motor kükrüyor! Gösterge paneli siber-mavi ışıkla canlanıyor. Hemen gaz kolunu çekiyorsun. Taksi gökdelenlerin arasından hızla süzülerek geceye karışıyor. Megacorp'un sınırlarını aşıp özgür çöllere doğru uçuyorsun.\n\n<span class='ending-text ending-success'>[SON: BAŞARI - ŞEHİRDEN KAÇIŞ]</span>",
        options: [
            { text: "Yeni Bir Run Başlat (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    },

    cab_trap: {
        text: "Kablolar birleştiği an bir kıvılcım çıkıyor ve araçtan tiz bir alarm sesi yükseliyor: [CORP_LOCATOR ENGAGED]. Taksinin otomatik kapıları kilitleniyor. Ajanlar helikopterlerle balkona iniyor. Kaçışın yok, teslim oluyorsun.",
        options: [
            { text: "Ajanların sorgu odasına götürül", nextNode: "ambush", type: "danger" }
        ]
    },

    sewer_maze: {
        text: "Merdivenden aşağıya, asit yağmurunun altında kayarak iniyorsun. En alt kata, mega-şehrin atık kanallarına ulaşıyorsun. Havada kimyasal atık kokusu var. Tüneller birbirinin aynısı ve karanlık sular ayak bileklerine kadar geliyor. Gitgide daha derine indikçe yön duygunu tamamen kaybediyorsun.",
        options: [
            { text: "Kanalizasyon akıntısını takip et", nextNode: "lost_sewers", type: "blue" }
        ]
    },

    lost_sewers: {
        text: "Kanalizasyonun derinliklerinde günlerce yürüyorsun. Temiz suyun yok, kimyasal zehirlenme başlamış durumda. Şehrin altındaki bu unutulmuş labirentten çıkış yok. Yavaşça çöküp gözlerini kapatıyorsun. Kanalizasyondaki siber-fareler ve atık sular seni yavaşça yutuyor.\n\n<span class='ending-text ending-lost'>[SON: KAYBOLMA - ATIK SULARDA BİR HİÇ]</span>",
        options: [
            { text: "Reboot Et (Yeniden Başla)", nextNode: "start", type: "danger" }
        ]
    }
};

// --- SES MODÜLÜ (WEB AUDIO API SYNTHESIZER) ---
let audioCtx = null;
let soundEnabled = true;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// Bip sesi üreteci (Genel kullanım)
function playTone(freq, type, duration, volume = 0.1) {
    if (!soundEnabled) return;
    initAudio();

    try {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.warn("Audio Error:", e);
    }
}

// Daktilo harf sesi (Klavye tıkırtısı)
function playTypeSound() {
    // Hafif rastgele frekanslar ile gerçekçi mekanik hissi
    const freq = 600 + Math.random() * 400;
    playTone(freq, 'sine', 0.03, 0.03);
}

// Hover/Seçim sesi
function playHoverSound() {
    playTone(800, 'sine', 0.08, 0.05);
}

// Düğüm geçiş sesi
function playTransitionSound(type = 'default') {
    if (!soundEnabled) return;
    initAudio();

    if (type.includes('success')) {
        // Galibiyet arpeji
        setTimeout(() => playTone(523.25, 'triangle', 0.15, 0.08), 0);   // C5
        setTimeout(() => playTone(659.25, 'triangle', 0.15, 0.08), 100); // E5
        setTimeout(() => playTone(783.99, 'triangle', 0.15, 0.08), 200); // G5
        setTimeout(() => playTone(1046.50, 'triangle', 0.3, 0.08), 300); // C6
    } else if (type.includes('death')) {
        // Ölüm sireni / Hata sesi
        setTimeout(() => playTone(220, 'sawtooth', 0.2, 0.1), 0);   // Low A
        setTimeout(() => playTone(180, 'sawtooth', 0.3, 0.1), 150);  // Lower
    } else if (type.includes('lost')) {
        // Kaybolma gizemli sesi
        setTimeout(() => playTone(300, 'sine', 0.2, 0.08), 0);
        setTimeout(() => playTone(250, 'sine', 0.4, 0.08), 200);
    } else {
        // Standart geçiş sesi
        playTone(440, 'triangle', 0.1, 0.05);
        setTimeout(() => playTone(554, 'triangle', 0.1, 0.05), 80);
    }
}

// --- DAKTİLO EFEKTİ VE OYUN MANTIĞI ---
let currentNodeId = 'start';
let isTyping = false;
let typeInterval = null;
let currentTextToType = '';
let typedSoFar = '';
let currentOptions = [];

const storyTextEl = document.getElementById('story-text');
const choicesContainerEl = document.getElementById('choices-container');
const skipTipEl = document.getElementById('skip-tip');
const screenClickAreaEl = document.getElementById('screen-clickarea');
const soundToggleBtn = document.getElementById('sound-toggle');
const systemTimeEl = document.getElementById('system-time');

// Ses Durumu Butonu Kontrolü
soundToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Butona basıldığında daktilo geçişini tetiklemesin
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
        soundToggleBtn.innerText = "[ SES: AÇIK ]";
        soundToggleBtn.classList.remove('btn-danger');
        initAudio();
        playHoverSound();
    } else {
        soundToggleBtn.innerText = "[ SES: KAPALI ]";
        soundToggleBtn.classList.add('btn-danger');
    }
});

// Zamanı Güncel tut
function updateSystemTime() {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    systemTimeEl.textContent = timeStr;
}
setInterval(updateSystemTime, 1000);
updateSystemTime();

// Hikaye Düğümünü Göster
function goToNode(nodeId) {
    if (isTyping) {
        completeTyping();
    }

    currentNodeId = nodeId;
    const node = storyNodes[nodeId];
    if (!node) {
        console.error("Düğüm bulunamadı: " + nodeId);
        return;
    }

    currentTextToType = node.text;
    currentOptions = node.options || [];

    // Seçenekleri temizle, yazı bitince yüklenecekler
    choicesContainerEl.innerHTML = '';
    skipTipEl.classList.remove('hidden');

    // Daktilo efekti başlat
    startTyping(currentTextToType);
}

// Daktilo Yazımını Başlat
function startTyping(text) {
    isTyping = true;
    typedSoFar = '';
    storyTextEl.innerHTML = '';

    if (typeInterval) clearInterval(typeInterval);

    let index = 0;

    typeInterval = setInterval(() => {
        if (index < text.length) {
            // HTML Etiketlerini kontrol et (kalın yazı, span son efektleri vb.)
            if (text[index] === '<') {
                const closingIndex = text.indexOf('>', index);
                if (closingIndex !== -1) {
                    typedSoFar += text.substring(index, closingIndex + 1);
                    index = closingIndex + 1;
                }
            } else {
                typedSoFar += text[index];
                index++;
            }

            storyTextEl.innerHTML = typedSoFar;

            // Her 2 harfte bir klavye sesi çal (daha doğal ve gürültüsüz hissetmesi için)
            if (index % 2 === 0) {
                playTypeSound();
            }

            // Ekranı otomatik kaydır
            screenClickAreaEl.scrollTop = screenClickAreaEl.scrollHeight;
        } else {
            finishTyping();
        }
    }, 20); // 20ms harf hızı
}

// Daktiloyu Hemen Tamamla (Skip)
function completeTyping() {
    if (!isTyping) return;
    if (typeInterval) clearInterval(typeInterval);
    storyTextEl.innerHTML = currentTextToType;
    finishTyping();
}

// Daktilo Bitince Butonları Ekle ve Durumu Güncelle
function finishTyping() {
    isTyping = false;
    if (typeInterval) clearInterval(typeInterval);
    skipTipEl.classList.add('hidden');

    // Son kelimelerine göre ses efekti ver (Ending-success, ending-death vb.)
    let nodeType = 'default';
    if (currentTextToType.includes('ending-success')) nodeType = 'success';
    else if (currentTextToType.includes('ending-death')) nodeType = 'death';
    else if (currentTextToType.includes('ending-lost')) nodeType = 'lost';

    playTransitionSound(nodeType);

    // Seçenek butonlarını oluştur
    currentOptions.forEach((option, idx) => {
        const btn = document.createElement('button');
        btn.innerHTML = `[ ${option.text} ]`;
        btn.classList.add('terminal-btn');

        // CSS Sınıflarını ata
        if (option.type === 'danger') {
            btn.classList.add('btn-danger');
        } else if (option.type === 'blue') {
            btn.classList.add('btn-blue');
        }

        // Klavye kısayolu için attribute ata
        btn.setAttribute('data-index', idx + 1);

        // Olay dinleyicileri
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            playHoverSound();
            goToNode(option.nextNode);
        });

        btn.addEventListener('mouseenter', () => {
            playHoverSound();
        });

        choicesContainerEl.appendChild(btn);
    });

    // Ekranı butonları gösterecek şekilde aşağı kaydır
    setTimeout(() => {
        screenClickAreaEl.scrollTop = screenClickAreaEl.scrollHeight;
    }, 50);
}

// --- KLAVYE VE TIKLAMA HIZLANDIRMA OYLARI ---

// Ekrana tıklayınca yazmayı tamamla
screenClickAreaEl.addEventListener('click', () => {
    if (isTyping) {
        completeTyping();
    }
});

// Klavye Kısayolları (ENTER: Geç/Seçenek 1, Space: Geç, 1-9: Seçenekler)
document.addEventListener('keydown', (e) => {
    if (isTyping) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            completeTyping();
        }
    } else {
        // Butonlar aktifken
        if (e.key === 'Enter') {
            // Eğer varsa ilk seçeneğe git
            const firstBtn = choicesContainerEl.querySelector('.terminal-btn');
            if (firstBtn) {
                firstBtn.click();
            }
        } else if (e.key >= '1' && e.key <= '9') {
            const btn = choicesContainerEl.querySelector(`.terminal-btn[data-index="${e.key}"]`);
            if (btn) {
                btn.click();
            }
        }
    }
});

// Oyunu Başlat
window.addEventListener('DOMContentLoaded', () => {
    goToNode('start');
});
