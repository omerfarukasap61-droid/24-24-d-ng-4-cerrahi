

// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (4. Döngü Sınavı - 66 Soru)
const questions = [
    {
        question: "1-Herhangi bir anastomoz uygulanmadan gerçekleştinien obezite cerrahisi tekniği aşağıdakilerden hangisidir?",
        options: [
            "Laparoskopiksleevegastrektomi",
            "LaparoskopikRoux-en-Y Gastrik bypass (RYGB)",
            "Laparoskopik mini-gastrik bypass",
            "Laparoskopikbiliyopankreatikdiversiyon (BPD) ve Duedonal Switch (DS)",
            "Laparoskopik SADI-S (SingleAnastomosisDuodeno-llealby-pass)"
        ],
        correctAnswer: "Laparoskopiksleevegastrektomi"
    },
    {
        question: "2-54 yaşında viral hepatit nedeniyle takipli hastada hepatoselülerkarsinom gelişmesi nedeniyle karaciğer nakli öneriliyor. Hastaya üçüncü derece akrabasından uygun canlı donör bulunması sonrası nakil hazırlıkları tamamlanıyor. Hastalıklı karaciğer çıkartılarak yerine canlıdan alınan parça karaciğer trasplante ediliyor. Yapılan bu nakille ilgili aşağıdaki seçeneklerden hangisi doğrudur?",
        options: [
            "Ortotopik, allojeniktranspantasyon uygulanmıştır.",
            "Ortotopik, ototransplantasyon uygulanmıştır",
            "Heterotopik, allojeniktranspantasvon uygulanırmıştır.",
            "Heterotopik, ototransplantasyon uygulanmıştır",
            "Heterotopik, singenetiktransplantasyon uygulanmıştır"
        ],
        correctAnswer: "Ortotopik, allojeniktranspantasyon uygulanmıştır."
    },
    {
        question: "3-\"En sık doğum sonrası (ilk birkaç haftasında) görülür. Meme ucu fissürü ve süt staziretrograd bakteriyel enfeksiyona neden olur. Sıcak kompres uygulaması ve antibiyotikler çoğunlukla tedavide yeterli olur.\" Tarif edilen özellikler aşağıdaki hastalıklardan hangisine aittir?",
        options: [
            "Puerperalmastit",
            "Meme apsesi",
            "PeriduktalMastit",
            "Granülomatozmastit",
            "Hidradenitissupurativa"
        ],
        correctAnswer: "Puerperalmastit"
    },
    {
        question: "4-Asağıdakilerden hangisi meme kanseri çeşitlerinden değildir?",
        options: [
            "Fibroadenom",
            "Lenfoma",
            "Sarkom",
            "Nöroendokrin kanser",
            "Malignadenoepitelyoma"
        ],
        correctAnswer: "Fibroadenom"
    },
    {
        question: "5-Tarama amaçlı çekilen mamografisi BIRADS 1 olarak bildirilen hasta için aşağıdakilerden hangisi doğrudur?",
        options: [
            "Negatif demektir. Yıllık mamografi ile takibe devam edilir.",
            "Yaklaşık % 2'lik malignite ihtimali vardır. Oran düşük olmakla beraber biyopsi almması içın yönlendirilir.",
            "Malignite şüphesinin kuvvetli olduğunu gösterir. Biyopsi alınması için yönlendirilir.",
            "Yetersiz tetkik demektir. İleri merkezde mamografi konsülte edilmeli yada meme ultrasonografi ile desteklenmelidir.",
            "Malignite ihtimalı yoktur ancak yakın takıp gerektiren benign lezyonlar mevcuttur. Ultrasonograti ile desteklenmeli, 4-6 ay sonra ultrasonografi ve yıllık mamografi ile takip edilmelidir."
        ],
        correctAnswer: "Negatif demektir. Yıllık mamografi ile takibe devam edilir."
    },
    {
        question: "6-Aşağıda inguinal bölge fıtıkları ile ilgili verilen bilgilerden yanlış olan seçenek hangisidir?",
        options: [
            "Kadınlarda en sık gözüken kasık fıtığı femoralhernidir.",
            "Femoralhernifemoral kanaldan çıkar ve uyluğun ön iç kısmında görülür",
            "Femoralherniler kadımlarda erkeklere göre daha sık gözükür",
            "Femoralhernilerdeinkarserasyon ve strangulasyon daha sık gözükür.",
            "Apandiksininguinalherm kesesi içinde yer aldığı fıtık türünün ismi Amyandhermisidir"
        ],
        correctAnswer: "Kadınlarda en sık gözüken kasık fıtığı femoralhernidir."
    },
    {
        question: "9-I-Ekstravaskülerhemoliz\nII-Koledokolitiazis\nIII-Pankreas başı kanseri\nIV-Intravaskülerhemoliz\nV-Primersklerozankolanjit\nDirekt bilirubin yüksekliği ile seyreden durumların hepsi hangi bir arada verildiği seçenek hangisidir?",
        options: [
            "II-III-V",
            "I-II-III",
            "I-II-III-V",
            "II-III-IV-V",
            "I-II-III-IV-V"
        ],
        correctAnswer: "II-III-V"
    },
    {
        question: "10-Safra yolu obstrüksiyonu durumlarında hem tanısal hem de tedavi edici olan en az invaziv yöntem hangisidir?",
        options: [
            "ERCP",
            "MRCP",
            "Perkütanbiliyer drenaj",
            "Laparotomi ile kolesistektomi, koledokotomi ve T-Tüp",
            "Laparotomi ile kolesistektomi + koledokoduodenostomi"
        ],
        correctAnswer: "ERCP"
    },
    {
        question: "11-Kist hidatiği ile aşağıda verilen seçeneklerden hangisi yanlıştır?",
        options: [
            "Kist hidatiğinin tanısı klinik, radyolojik ve serolojik testler ile konulmaktadır. Serolojinin negatif olması tanıyı tamamen dışlar ve ayırıcı tanıda kiste sebep olabilecek başka nedenlere bizi yönlendirir.",
            "Kist hidatiği klinik; kist boyutu ve yerleşimine bağlı olmakla çoğunlukla asemptomatiktir. Komplikasyonların beklenmedik bir anı olan komşu organlarda bası etkisi oluşturabilir.",
            "Etkeni Echinococcus granulosus'tur.",
            "Tanıda USG altın standarttır",
            "Echinococcus granulosus'un neden olduğu kistlerin % 50-70'i karaciğerdedir. İkinci sıklıkta akciğerde kistler gözükür"
        ],
        correctAnswer: "Kist hidatiğinin tanısı klinik, radyolojik ve serolojik testler ile konulmaktadır. Serolojinin negatif olması tanıyı tamamen dışlar ve ayırıcı tanıda kiste sebep olabilecek başka nedenlere bizi yönlendirir."
    },
    {
        question: "12-Karaciğerde en sık görülen benign solid tümör aşağıdakilerden hangisidir?",
        options: [
            "Hemanjiom",
            "Fokalnodülerhiperplazi",
            "Adenom",
            "Lipom",
            "Anjiyomyolipom"
        ],
        correctAnswer: "Hemanjiom"
    },
    {
        question: "13-İleri evre kalın bağırsak kanseri olan hastalarda kanser hücrelerinin karın boşluğunu ve karın boşluğunun içerisinde bulunan organların üzerini kaplayan karın zarını tutmasına ne denir?",
        options: [
            "Peritoneal karsinomatozis",
            "Lokal ileri tümör",
            "Sitoredüksiyon",
            "Sister Mary Joseph nodülü",
            "Krukenberg tümörü"
        ],
        correctAnswer: "Peritoneal karsinomatozis"
    },
    {
        question: "15-I-Adezyon\nII-Fitobezoar\nIII-İnternal herniasyon\nIV-Volvulus\nV-İnkarserefemoralherni\nİnce barsak obstrüksiyonuna sebep olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "I-III-IV-V",
            "I-II-III-IV-V",
            "I-II-III-IV",
            "I-II-IV-V",
            "I-II-III-V"
        ],
        correctAnswer: "I-III-IV-V"
    },
    {
        question: "16-Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
        options: [
            "E-cadherin delesyonu",
            "p53 delesyonu",
            "APC delesyonu",
            "COX-2 amplifikasyonu",
            "C-erb B2 overexpresyonu"
        ],
        correctAnswer: "E-cadherin delesyonu"
    },
    {
        question: "17-Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
        options: [
            "Pepsinojen",
            "Gastrik asit",
            "Mukus",
            "Gastrin",
            "Intrensek faktör"
        ],
        correctAnswer: "Pepsinojen"
    },
    {
        question: "18-Aşağıdakilerden hangisi Özofagus squamöz hücreli kanseri için risk faktörleri arasında değildir?",
        options: [
            "Obesite",
            "Alkol",
            "Sigara",
            "Tylosis",
            "Akalazya"
        ],
        correctAnswer: "Obesite"
    },
    {
        question: "19-Aşağıdakilerden hangisi özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
        options: [
            "pH metre",
            "Impedans",
            "Özofagus transit sintigrafisi",
            "Özofageal manometre",
            "Endoskopi"
        ],
        correctAnswer: "pH metre"
    },
    {
        question: "20-Aşağıdaki ifadelerden doğru olan ifadeyi işaretleyiniz",
        options: [
            "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için tüm kan tahlillerini istememiz gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için Bilgisayarlı Tomografi çektirmek gerekir",
            "Fizik muayeneye başlarken önce palpasyon ile başlanır, sonra oskültasyon ve en son inspeksiyon yapılır",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için PET-BT çektirmek gerekir"
        ],
        correctAnswer: "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir"
    },
    {
        question: "21-Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir",
            "Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir",
            "Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir",
            "GİS kanamadan şüphelenilen hastalarda hematokezya ve ya melena olup olmadığı değerlendirilebilir",
            "İşlem öncesi hastaya muayenenin nasıl yapılacağı ve neden yapılacağı konusunda bilgi verilmelidir."
        ],
        correctAnswer: "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir"
    },
    {
        question: "22-Aşağıdaki ifadelerden yanlış olanı işaretleyiniz",
        options: [
            "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir",
            "Pankreas batın içerisinde retroperitoneal yerleşimli bir organımızdır.",
            "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir",
            "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur",
            "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır"
        ],
        correctAnswer: "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir"
    },
    {
        question: "23-Hastanede yatan hastalarda hiperkalseminin en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Malignite",
            "Akut böbrek yetmezliği",
            "Sarkoidoz",
            "Paratiroid kanseri",
            "Paratiroid adenomu"
        ],
        correctAnswer: "Malignite"
    },
    {
        question: "24-Hiperkalsemiye bağlı olarak aşağıdakilerden hangisinin görülmesi beklenmez?",
        options: [
            "Tetani",
            "Hipertansiyon",
            "Kabızlık",
            "Nefrolitiazis",
            "Poliüri"
        ],
        correctAnswer: "Tetani"
    },
    {
        question: "25-Hangi fizik muayene bulgusu akut kolesistitte inspirasyonla artan sağ üst kadran palpasyon ağrısını gösterir?",
        options: [
            "Murphy",
            "Kovising",
            "McBurney",
            "Psoas",
            "Cullen"
        ],
        correctAnswer: "Murphy"
    },
    {
        question: "26-Akut apandisit ile ilgili patolojilerde visseral ağrı aşağıdaki lokalizasyonlardan hangisinde hissedilmektedir?",
        options: [
            "Periumblikal",
            "Epigastrium",
            "Hipogastrium",
            "Sağ hipokondrium",
            "Sol hipokondrium"
        ],
        correctAnswer: "Periumblikal"
    },
    {
        question: "27-Kan değerlerinde hipertiroidi saptanan hastada tiroid bezi ve nodüllerin fonksiyonel durumunu belirlemek amacıyla istenen görüntüleme yöntemi hangisidir?",
        options: [
            "Tiroid sintigrafisi",
            "USG",
            "BT",
            "MR",
            "Elastografi"
        ],
        correctAnswer: "Tiroid sintigrafisi"
    },
    {
        question: "28-Aşağıdaki ifadelerden hangisi yanlıştır? (Anal Apse)",
        options: [
            "En sık gözüken anal apse iskiorektal apsedir",
            "Anal apse gelişen hastaların %15-40’ında fistül gelişir",
            "Anal apse acil cerrahi müdahale gerektiren bir durumdur. Apsenin hızlı ve doğru cerrahi teknikle boşaltılması gerekir",
            "Erkek cinsiyette daha sık gözükür",
            "Anüs çevresinde bulunan salgı bezlerinin enfeksiyonundan kaynaklanır"
        ],
        correctAnswer: "En sık gözüken anal apse iskiorektal apsedir"
    },
    {
        question: "29-I-İnternal hemoroid, anal kanalın 1/3 proksimal kısmından, squamoz epitelle örtülü bölgesinden gelişir...\nII-Kabızlık, diyare, gebelik, doğum... predispozasyon oluşturan faktörlerdendir.\nIII-Hemoroidal hastalıkta kanama parlak kırmızı renkli, genellikle ağrılı...\nIV-Evre 3 hemoroidal hastalıkta hemoroid pakeler sürekli dışarıda ve irreduktabldır.\nV-Hemoroidal hastalıkta tedavinin ana kuralı konstipasyonun... önlenmesidir...\nHemoroidal hastalık ile ilgili yukarıdaki bilgilerden doğru olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "II, V",
            "I, II, III, IV, V",
            "I, II, V",
            "II, III, V",
            "II, III, IV, V"
        ],
        correctAnswer: "II, V"
    },
    {
        question: "30-Aşağıda belirtilen durumlardan hangisinde safra kesesi duvar kalınlığında artış olması beklenmez?",
        options: [
            "Hiçbiri",
            "Akut non-kalkülöz kolesistit",
            "Safra kesesi kanseri",
            "Batında asit varlığı",
            "Akut taşlı kolesistit"
        ],
        correctAnswer: "Hiçbiri"
    },
    {
        question: "31-10 gün önce sağ alt kadranda ağrısı başlayan... 70 yaşındaki erkek hasta şiddetli ve yaygın karın ağrısı... Bu aşamadan sonra aşağıdaki yaklaşımlardan hangisi yanlıştır?",
        options: [
            "Hastaya antibiyotik tedavisi başlanmalı ve poliklinik kontrolleri ile takip edilmelidir",
            "Hastaya antibiyotik tedavisi başlanmalıdır",
            "Hastaya yoğun bakım şartlarında intravenöz sıvı tedavisi başlanmalıdır",
            "Hastaya acil laparotomi planlanmalı, batın yıkaması ve olası perforasyon (apandiks) kaynağına yönelik cerrahi işlem yapılmalıdır",
            "Hastaya yapılacak laparotomide orta hat insizyonu tercih edilmelidir"
        ],
        correctAnswer: "Hastaya antibiyotik tedavisi başlanmalı ve poliklinik kontrolleri ile takip edilmelidir"
    },
    {
        question: "32-Akut taşsız kolesistit nedeni ile perkütan kolesistostomi konulan 90 yaşındaki kalp ve böbrek yetmezliği tanıları olan kadın hastanın takibi ile ilgili aşağıdaki hangi yaklaşım uygundur?",
        options: [
            "Hastanın perkütan kolesistostomi kateteri kesildikten 30 gün sonra çekilmelidir",
            "Hasta hayatının geri kalan kısmını perkütan kolesistostomi kateteri ile geçirmelidir.",
            "Hastanın perkütan kolesistostomi kateteri 3 ay sonra çekilmeli, ancak öncesinde safra yollarına perkütan transhepatik kolanjiografi (PTK) yapılmalı ve PTK kateteri konulmalıdır",
            "Hastanın perkütan kolesistostomi kateteri 3 ay sonra çekilmeli, ancak öncesinde endoskopik retrograt kolanji-pankreatografi (ERCP) işlemi yapılarak sfinkterotomi ve koledoka stent konulmalıdır",
            "Hastanın perkütan kolesistostomi kateteri konulduktan 10 gün sonra çekilmelidir"
        ],
        correctAnswer: "Hastanın perkütan kolesistostomi kateteri kesildikten 30 gün sonra çekilmelidir"
    },
    {
        question: "33-Aşağıdaki komplikasyonlardan hangisinin gelişimi hepatolitiazis tanısı olan hastada beklenmez?",
        options: [
            "Hepatoselüler kanser gelişim",
            "Kolanjit",
            "Karaciğer apsesi",
            "Pankreatit",
            "Kolanjiokarsinoma kanser gelişim"
        ],
        correctAnswer: "Hepatoselüler kanser gelişim"
    },
    {
        question: "34-UÇEP 2020 de Obstrüktif Üropati ile ilişkilendirilmeyen semptom hangisi/hangileridir?\nI. Pelvik kitle\nII. Pollaküri\nIII. Dizüri\nIV. Kolik ağrı",
        options: [
            "II ve III",
            "I, II ve III",
            "I ve IV",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "35-Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. 3 yaşında ateşli ÜSE geçiren... 10 günlük uygun antibiyotik tedavi vermek yeterlidir\nII. Gebelerde üriner sistem enfeksiyon tedavisi 7 güne tamamlanmalıdır.\nIII. EAU kılavuzuna göre sistit atağı geçiren bir kadın hastada 3 günlük trimetoprim/sulfmetaksazol... yeterlidir.\nIV. Sistit atağı geçiren bir gebede... kinolon grubu... geçmemiz gerekir.",
        options: [
            "II ve III",
            "I, II ve III",
            "II, III ve IV",
            "I, II ve IV",
            "I ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "36-Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi/ hangileri doğru değildir?\nI. Akut üriner retansiyonlar genellikle asemptomatiktir.\nII. Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.\nIII. Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır.\nIV. Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmesi zaruri değildir.",
        options: [
            "I ve IV",
            "I, II ve III",
            "II ve III",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        question: "37-Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi/hangileri doğrudur?\nI. AFP tüm hastaların %50-70'inde yükselir.\nII. LDH koryokarsinomda yükselmez.\nIII. Serum yarılanma ömrü AFP=5-7 gün, hCG=2-3 gündür\nIV. HCG seminomda yükselebilir.",
        options: [
            "I ve IV",
            "I, II ve IV",
            "I, III ve IV",
            "I ve III",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        question: "38-Prostat kanseri ile ilgili aşağıdakilerden hangisi/hangileri doğrudur?\nI. Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür\nII. Prostat kanserlerinin en sık semptomu ağrısız hematüridir.\nIII. Prostat kanserleri için en önemli risk faktörü yaş ve ırktır",
        options: [
            "I ve III",
            "Yalnız I",
            "I, II ve III",
            "I ve II",
            "II ve III"
        ],
        correctAnswer: "I ve III"
    },
    {
        question: "39-Aşağıdakilerden hangisi/hangileri böbrek tümörleri için doğrudur?\nI. Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.\nII. Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.\nIII. Wilms tümörü malign karakterli bir tümördür.",
        options: [
            "II ve III",
            "Yalnız I",
            "I ve II",
            "Yalnız II",
            "I, II ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "40-Aşağıdakilerden hangisi/hangileri hematüri ile ilgili doğru bir tanımlamadır?\nI. Hematüri ile gelen her hastada travma öncelikle sorgulanmalıdır.\nII. Hematüriye sıklıkla hemotokezya eşlik eder.\nIII. Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir",
        options: [
            "I ve III",
            "I, II ve III",
            "Yalnız I",
            "Yalnız II",
            "Yalnız III"
        ],
        correctAnswer: "I ve III"
    },
    {
        question: "41-Aşağıdakilerden hangisi ürolojik acillerden biri değildir?",
        options: [
            "Vezikoüreteral reflü",
            "Fournier Gangreni",
            "Priapizm",
            "Parafimozis",
            "Akut üriner retansiyon"
        ],
        correctAnswer: "Vezikoüreteral reflü"
    },
    {
        question: "42-Testis tümörleri ile ilgili aşağıdaki histolojik tiplerden hangisi/hangileri germ hücreli testis tümörü sınıfına girer?\nI. Disgerminom\nII. Koryokarsinom\nIII. Leydig hücreli tümör\nIV. Sertoli hücreli tümör",
        options: [
            "Yalnız II",
            "I ve II",
            "II, III ve IV",
            "I, II, III ve IV",
            "I, III ve IV"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        question: "43-Aşağıdaki önermelerden hangisi/hangileri prostat kanserleri için doğrudur?\nI. Prostatta en sık malign histolojik tip adenokanserdir\nII. Nöroendokrin prostat kanserlerinde serum PSA değeri yükselmeyebilir.\nIII. Günümüzde prostat kanserlerinin çoğu radyoterapi ile tedavi edilmektedir.\nIV. Aktif izlemin prostat kanserinin tedavisinde yeri yoktur.",
        options: [
            "I ve II",
            "Yalnız I",
            "Yalnız II",
            "I, II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "44-Aşağıdakilerden hangisi/hangileri mesane tümörleri ile ilgili olarak doğru bir tanımlamadır?\nI. Schistosoma haematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörüdür.\nII. En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır.\nIII. En önemli tanısal değerlendirme yöntemi sistoskopidir.\nIV. Tüm hastalarda üst üriner sistem değerlendirilmelidir.",
        options: [
            "I, II, III ve IV",
            "II, III ve IV",
            "II ve III",
            "I, III ve IV",
            "I, II ve III"
        ],
        correctAnswer: "I, II, III ve IV"
    },
    {
        question: "45-Mesane tümörleri ile ilgili aşağıdakilerden hangisi yanlıştır?",
        options: [
            "E.coli enfeksiyonu predispozan faktörlerden biridir.",
            "Hastaların yaklaşık yarısında tütün kullanımı mevcuttur",
            "En sık olarak üreter orifisleri ve trigon çevresinde izlenir",
            "T2 mesane tümörlerinin tedavisinde Radikal sistektomi en uygun seçenektir.",
            "Intravezikal BCG kasa invaze olmayan ürotelyal mesane tümörlerinin tedavisinde kullanılmaktadır"
        ],
        correctAnswer: "E.coli enfeksiyonu predispozan faktörlerden biridir."
    },
    {
        question: "46-Alt üriner sistem disfonksiyonları ile ilgili yanlış ifadelerin bulunduğu seçenek hangisidir?\nI) İdrarın depolanma fazında, α-1 adrenerjik uyarım...\nII) İdrarın boşaltım fazında, β-2 ve β-3 uyarımın kesilmesi...\nIII) Mesanenin... uyumuna kompliyans denir.\nIV) İdrarın boşaltım fazında parasempatik uyarım detrüsör relaksasyonuna sebep olur\nV) İdrarın depolanma fazında... parasempatik uyarım engellenir.",
        options: [
            "II-IV",
            "I-II-III",
            "II-III-IV",
            "IV-V",
            "I-V"
        ],
        correctAnswer: "II-IV"
    },
    {
        question: "47-Alt üriner sistem disfonksiyonları ile ilgili doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Alt üriner sistem disfonksiyonlarının 1. basamak değerlendirilmesinde ürodinami yer alır.\nII) Kadınlarda demans ve kognitif bozukluklar stres tip üriner inkontinans risk faktörleri içerisinde yer alır.\nIII) Üriner inkontinans tedavisinde artifisiyal üriner sfinkter takılması kadınlarda bir cerrahi tedavi seçeneği değildir.\nIV) Aşırı aktif mesane hastalarında sıkışma tipi idrar kaçırma görülür.\nV) Stres tip idrar kaçırma tedavisinde kegel egzersizlerinin herhangi bir etkisi yoktur.",
        options: [
            "II-IV",
            "I-V",
            "III-IV-V",
            "I-III-V",
            "I-II"
        ],
        correctAnswer: "II-IV"
    },
    {
        question: "48-Üretral kateterizasyonla ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir",
            "Kullanılan kateterlerin boyutları French (Fr) skalası ile belirtilir",
            "Kateterizasyon sırasında direnç varsa zorlanmamalı ve obstrüksiyon seviyesi belirlenmelidir.",
            "Üretra darlığı, zorlu bir üretral kateterizasyon işlemi sonrası gelişebilecek bir komplikasyondur",
            "Üretral kateterizasyon yapılamayan hastalarda, perkütan sistostomi konulması alternatif bir üriner diversiyon metodudur"
        ],
        correctAnswer: "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir"
    },
    {
        question: "49-Hangisi fleksible sistoskop aletinin avantajlarından birisi değildir?",
        options: [
            "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar",
            "Sistoskopun distal ucu 180° ye kadar dönebilir.",
            "Daha az invaziv bir işlem olup hasta konforu daha iyidir.",
            "Yüksek mesane boynunda aletin mesaneye daha kolay geçmesini sağlar.",
            "Mesanenin her alanının iyi değerlendirilebilmesini sağlar."
        ],
        correctAnswer: "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar"
    },
    {
        question: "50-Üriner sistem taş hastalığında aşağıdakilerden hangisi cerrahi endikasyon oluşturmaz?",
        options: [
            "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması",
            "Üriner sistem taşlarına bağlı inatçı kolik ağrı şikayeti",
            "Üriner sistem taşına bağlı piyonefroz ya da ürosepsis riski olması durumu",
            "Üriner sistem taşının yaptığı obstrüksiyona bağlı gelişecek akut böbrek yetmezliği riski durumu",
            "Çapı 27 mm olan üreter taşı olması durumu"
        ],
        correctAnswer: "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması"
    },
    {
        question: "51-Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir",
            "Gut hastalığı, malabsorbsiyon, distal renal tübüler asidoz taş oluşumuna yatkınlık yaratan hastalıklardandır",
            "Süpersatürasyon, nükleasyon ve agregasyon taş oluşumu teorileri arasında yer almaktadır.",
            "Magnezyum, sitrat, sülfatlar, pirofosfat taş oluşumu inhibitörleri arasında yer almaktadır.",
            "Kalıtım, cinsiyet ve obezite taş oluşumunda etkili epidemiyolojik faktörlerdir"
        ],
        correctAnswer: "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir"
    },
    {
        question: "52-Doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Unilateral renal agenezi 1/5.000-10.000 doğumda görülür ve erkeklerde daha sıktır.\nII) En sık görülen ektopik böbrek türü at nalı böbrektir.\nIII) Böbrek füzyon anomalilerine iskelet sistemi anomalileri eşlik edebilir.\nIV) Hipospadias cerrahi tedavisinde serbest greftler kullanılmaz.\nV) Epispadias ile birlikte inkontinans görülmez",
        options: [
            "I-III",
            "II-III-IV",
            "I-V",
            "III-IV",
            "IV-V"
        ],
        correctAnswer: "I-III"
    },
    {
        question: "53-At nalı böbrek ile ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir.",
            "Böbrek füzyon anomalileri arasında en sık görülenidir.",
            "Üreteropelvik darlık ve vezikoüretral reflü gibi patolojiler eşlik edebilir.",
            "Obstrüksiyona sebep olarak taş oluşumu, hidronefroz ve hematüri görülebilir",
            "At nalı böbrekte birleşme yerine istmus adı verilir."
        ],
        correctAnswer: "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir."
    },
    {
        question: "54-Erkekte fertilite potansiyelini kötü yönde etkileyebilen durumları en iyi tanımlayan seçeneği bulunuz\nI. sigara\nII. obezite\nIII. egzersiz",
        options: [
            "I ve II",
            "I ve III",
            "I",
            "II",
            "I, II, III"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "55-Erektil disfonksiyon varlığında akla gelmesi gereken sorunlar listesini en iyi tanımlayan seçeneği bulunuz.\nI. Kardiyolojik sorunlar\nII. Endokrinolojik sorunlar\nIII. Nörolojik sorunlar",
        options: [
            "I ve II ve III",
            "yalnızca I",
            "I ve II",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III"
    },
    {
        question: "56-İntraskrotal ekstratestiküler kitle tanımına uyanları en iyi tanımlayan seçeneği bulunuz\nI. inguinal herni\nII. varikosel\nIII. hidrosel\nIV. spermatik kord kisti",
        options: [
            "I ve II ve III ve IV",
            "yalnızca I",
            "yalnızca III",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III ve IV"
    },
    {
        question: "57-Pelvik ağrı ile ilişkilendirilmiş... \"acil durumu tanımlayarak ilk tedavisini yapabilmeli...\" düzeyine de sahip olan seçeneği bulunuz (UÇEP 2020 kapsamında)",
        options: [
            "üriner sistem taş hastalığı",
            "üriner sistem enfeksiyonları",
            "premenstrüel sendrom",
            "pelvik enflamatuvar hastalık",
            "pelvik ağrı sendromu"
        ],
        correctAnswer: "üriner sistem taş hastalığı"
    },
    {
        question: "58-Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade V böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır.\nII. İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır.\nIII. Üreter travmalarının çoğu iyatrojenik şekilde oluşur",
        options: [
            "II ve III",
            "I, II ve III",
            "I ve III",
            "Yalnız I",
            "Yalnız III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "59-Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade I böbrek yaralanması subkapsüler hematomu tanımlar\nII. Mesane rüptüründe en iyi tanı yöntemi sistografidir.\nIII. Penil fraktür vakalarının çoğu acil servise idrar yapamama şikayeti ile başvurur.\nIV. Skrotum travmasına bağlı tunika vajinalisin iki yaprağının arasına kan toplanmasına travmatik hidrosel denir.",
        options: [
            "I ve II",
            "I, II ve III",
            "I ve IV",
            "II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "60-Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Sistit tedavisinden sonra iki hafta içinde aynı bakteri ile gelişen enfeksiyona reenfeksiyon denir.\nII. 50 yaşından sonra üriner sistem enfeksiyonları BPH nedeniyle erkeklerde... daha sık görülür.\nIII. Patojenler en sık asendan yolla enfeksiyona sebebiyet verirler.\nIV. Patogenezde en sık izole edilen mikroorganizma... enterokoklardır.\nV. Pollaküri/noktüri UÇEP'de... semptomlardandır.",
        options: [
            "III ve V",
            "I, III ve V",
            "II, III ve IV",
            "II, IV ve V",
            "I, II, III ve V"
        ],
        correctAnswer: "III ve V"
    },
    {
        question: "61-Üretritler için aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Gonokoksik üretritlerde ilk seçenek antibiyotik kinolon grubu olmalıdır.\nII. Gonokoksik üretritli bir hastaya tedavi verirken mutlaka non-gonokoksik üretritleri de kapsamalıdır.\nIII. Antibiyotik tedavisi başlamadan önce mutlaka tanı kültür ile doğrulanmalıdır.",
        options: [
            "Yalnız II",
            "Yalnız I",
            "I ve II",
            "II ve III",
            "I, II ve III"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        question: "62-CYBE ile ilgili etken hastalık eşleştirmelerinden hangisi yanlıştır?",
        options: [
            "Şankroid - HSV Tip 2",
            "Condyloma Accuminata - HPV",
            "Lenfogronuloma Venerum - Clamydia Trachomatis",
            "Sifiliz - Treponema Pallidum",
            "Üretrit - Neisseria Gonorrhocae"
        ],
        correctAnswer: "Şankroid - HSV Tip 2"
    },
    {
        question: "63-BPH ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Prostat bezinin fizik incelemesi yalnızca rektal yoldan yapılabilir.\nII. Prostat bezinin hacmi ne kadar artarsa hastanın obstrüktif semptomları o derecede fazla olur.\nIII. Prostat bezi hiperplazisi için çoğunlukla ortamda androjenlerin bulunması gerekir.\nIV. BPH hastaları tedavisiz kaldığında hastalar tarafımıza KBY ile başvurabilirler.",
        options: [
            "I, III ve IV",
            "I ve II",
            "I, II ve III",
            "II, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "I, III ve IV"
    },
    {
        question: "64-BPH tedavisi ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Akut üriner retansiyon ve cerrahi riskini azaltan medikal ajan PDE5 inhibitörü olan ajanlardır\nII. Alfa blokörler etkileri hızlı görüldüğü için... yalnızca semptomatik iyileşme sağlarlar.\nIII. Tekrarlayan üriner enfeksiyon kesin cerrahi endikasyonlardandır.\nIV. Konservatif izlemde hastaya soğuktan korunması... önerilmelidir.",
        options: [
            "II, III ve IV",
            "I ve II",
            "I, II ve IV",
            "I, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "II, III ve IV"
    },
    {
        question: "97-Dizüri şikayeti olan ve üriner sistem enfeksiyonu tanısı düşünülen bir hasta hakkında doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Hamile olan kadınlarda gelişen... komplike... kabul edilir\nII) Florokinon grubu antibiyotikler... profilaksi amacıyla kullanılır\nIII) Üriner sistem enfeksiyonlarında en sık... asendan yayılımdır.\nIV) Hastanın idrar kültüründe vankomisin dirençli enterekok... panik bir değer değildir\nV) Üriner sistem enfeksiyonu tanısında altın standart idrar kültürüdür.",
        options: [
            "I-III-V",
            "I-III",
            "II-V",
            "I-V",
            "II-III-IV"
        ],
        correctAnswer: "I-III-V"
    },
    {
        question: "98-Aşağıdakilerden hangisi karın ağrısı sebebiyle acile başvuran 18 yaşındaki kadın hastadan ilk istenecek tetkikler arasında değildir?",
        options: [
            "Manyetik Rezonans Görüntüleme",
            "Hemogram",
            "Akut faz reaktanları",
            "Beta hcg",
            "İdrar tahlili"
        ],
        correctAnswer: "Manyetik Rezonans Görüntüleme"
    },
    {
        question: "99-Menopoz döneminde bir kadının vajinal phı aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "6-7,5",
            "3-4",
            "2-2,5",
            "4-4,5",
            "8-9"
        ],
        correctAnswer: "6-7,5"
    },
    {
        question: "100-Aşağıdaki dönemlerden hangisi intrauterin hayatta teratojenlere en duyarlı dönem olarak kabul edilir?",
        options: [
            "Organogenez dönemi (4-10 hafta)",
            "Blastogenez dönemi (0-4. hafta)",
            "Morula dönemi (2-6. gün)",
            "Fetal dönem (10-40. hafta)",
            "İkinci 3 aylık dönem (14-28 hafta)"
        ],
        correctAnswer: "Organogenez dönemi (4-10 hafta)"
    },
    {
        question: "[101]-Aşağıdaki maternal hastalıklardan hangileri konjenital anomaliye yol açabilir?\nI: Tip 1 Diabetes mellitus\nII: Gestasyonel Diyabet\nIII: Fenil ketonüri\nIV: Androjen salgılayan tümörler",
        options: [
            "I-III-IV",
            "I-II-III-IV",
            "III-IV",
            "I-II",
            "I-II-III"
        ],
        correctAnswer: "I-III-IV"
    }
];


let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını (örn: "7-") ve metnini ayır
    let questionText = question.question;
    let questionNumber = currentQuestionIndex + 1;

    if (question.question.includes('-')) {
         questionText = question.question.substring(question.question.indexOf('-') + 1).trim();
         questionNumber = question.question.split('-')[0].trim();
    }
    
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${questionNumber}):</strong><br>${questionText.replace(/\n/g, '<br>')}`;
    
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
