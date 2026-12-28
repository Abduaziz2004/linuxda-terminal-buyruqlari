// Buyruqlar bazasi.
// c = buyruq, d = tavsif, a = hayotiy o'xshatish, o = namuna natija,
// w = ogohlantirish, l = daraja (safe | care | danger), t = qidiruv uchun qo'shimcha so'zlar
const CATEGORIES = [
  {
    id: "navigatsiya", icon: "🧭", name: "Papkalar bo'ylab yurish",
    intro: "Terminalda siz doim biror papkaning «ichida» turasiz. Bu buyruqlar qayerdaligingizni bilish va boshqa joyga o'tish uchun.",
    items: [
      { c: "pwd", l: "safe", d: "Hozir qaysi papkada turganingizni ko'rsatadi.", a: "Xaritadagi «Siz shu yerdasiz» belgisi.", o: "/home/ali/Desktop", t: "qayerdaman joy manzil" },
      { c: "ls", l: "safe", d: "Papkadagi fayl va papkalar ro'yxati.", a: "Shkaf eshigini ochib ichiga qarash.", o: "Desktop  Documents  Downloads  Music  Pictures", t: "ro'yxat fayllar ko'rish" },
      { c: "ls -la", l: "safe", d: "Hamma narsani, jumladan yashirin fayllarni (nuqta bilan boshlanadiganlar) hajmi va ruxsatlari bilan ko'rsatadi.", o: "drwxr-xr-x  5 ali ali 4096 Dec 28 .\n-rw-r--r--  1 ali ali  220 Dec 28 .bashrc", t: "yashirin batafsil" },
      { c: "cd Documents", l: "safe", d: "Documents papkasiga kirish.", a: "Xonadan boshqa xonaga o'tish.", t: "o'tish kirish papka" },
      { c: "cd ..", l: "safe", d: "Bir pog'ona yuqoriga, ota papkaga chiqish.", t: "orqaga yuqori" },
      { c: "cd ~", l: "safe", d: "Uy papkangizga qaytish. Shunchaki <code>cd</code> yozsangiz ham bo'ladi.", a: "Adashib qolsangiz uyga qaytish tugmasi.", t: "uy home" },
      { c: "cd -", l: "safe", d: "Oldingi turgan papkangizga qaytish.", t: "oldingi orqaga" },
      { c: "tree -L 2", l: "safe", d: "Papkalar tuzilishini daraxt ko'rinishida chizadi (2 qavat chuqurlikkacha). <code>sudo apt install tree</code> kerak bo'lishi mumkin.", o: ".\n├── Documents\n│   └── hisobot.pdf\n└── Music", t: "daraxt tuzilma" },
    ]
  },
  {
    id: "fayllar", icon: "📁", name: "Fayllar bilan ishlash",
    intro: "Yaratish, nusxalash, ko'chirish va o'chirish. Fayl menejerida qiladigan ishlaringizning terminaldagi ko'rinishi.",
    items: [
      { c: "mkdir loyiha", l: "care", d: "«loyiha» nomli yangi papka yaratadi. <code>mkdir -p a/b/c</code> ichma-ich papkalarni birdaniga yaratadi.", t: "papka yaratish yangi" },
      { c: "touch eslatma.txt", l: "care", d: "Bo'sh fayl yaratadi. Fayl bor bo'lsa, faqat vaqtini yangilaydi.", t: "fayl yaratish yangi" },
      { c: "cp fayl.txt nusxa.txt", l: "care", d: "Faylni nusxalaydi. Papkani nusxalash uchun <code>cp -r</code>.", a: "Kseroks.", w: "Agar nusxa.txt allaqachon bo'lsa, ogohlantirmasdan ustidan yozadi. <code>cp -i</code> so'rab oladi.", t: "nusxa ko'chirish copy" },
      { c: "mv eski.txt yangi.txt", l: "care", d: "Faylni ko'chiradi yoki nomini o'zgartiradi. Bir buyruq, ikki vazifa.", a: "Narsani bir qutidan ikkinchisiga solish.", t: "ko'chirish nom o'zgartirish rename move" },
      { c: "rm fayl.txt", l: "danger", d: "Faylni o'chiradi.", w: "Savatga (korzina) tushmaydi, butunlay o'chadi! <code>rm -i</code> har safar so'raydi.", t: "o'chirish delete" },
      { c: "rm -r papka", l: "danger", d: "Papkani ichidagi hamma narsa bilan o'chiradi.", w: "Hech qachon <code>sudo rm -rf /</code> yoki <code>rm -rf ~</code> yozmang. Butun tizim yoki uy papkangiz o'chib ketadi.", t: "papka o'chirish" },
      { c: "ln -s /yo'l/manba yorliq", l: "care", d: "Yorliq (symlink) yaratadi: boshqa joydagi fayl yoki papkaga havola.", a: "Ish stolidagi yorliq.", t: "yorliq havola link" },
    ]
  },
  {
    id: "oqish", icon: "📖", name: "Fayllarni o'qish va qidirish",
    intro: "Faylni ochmasdan ichini ko'rish, kerakli so'zni topish va yo'qolgan faylni qidirish.",
    items: [
      { c: "cat fayl.txt", l: "safe", d: "Fayl ichidagi hamma matnni ekranga chiqaradi.", t: "o'qish ko'rish" },
      { c: "less katta_fayl.log", l: "safe", d: "Katta faylni sahifama-sahifa o'qish. Strelkalar bilan yuring, <code>/so'z</code> bilan qidiring, <code>q</code> bilan chiqing.", a: "Kitobni varaqlash.", t: "sahifa o'qish" },
      { c: "head -n 20 fayl.txt", l: "safe", d: "Faylning birinchi 20 qatori. <code>tail</code> esa oxirgi qatorlarni ko'rsatadi.", t: "bosh boshi" },
      { c: "tail -f /var/log/syslog", l: "safe", d: "Fayl oxirini jonli kuzatadi: yangi qator qo'shilsa, darhol ko'rinadi. Chiqish uchun Ctrl+C.", t: "jonli log kuzatish oxiri" },
      { c: "nano eslatma.txt", l: "care", d: "Terminal ichidagi oddiy matn muharriri. Saqlash Ctrl+O, chiqish Ctrl+X.", a: "Terminaldagi «Bloknot».", t: "tahrirlash muharrir editor" },
      { c: "grep \"xato\" fayl.log", l: "safe", d: "Faylda «xato» so'zi bor qatorlarni topadi. <code>-i</code> katta-kichik harfni farqlamaydi, <code>-r</code> butun papka bo'ylab qidiradi.", a: "Kitobdan Ctrl+F.", t: "qidirish matn topish search" },
      { c: "find ~ -name \"*.pdf\"", l: "safe", d: "Uy papkangizdan barcha PDF fayllarni qidiradi.", o: "/home/ali/Documents/hisobot.pdf\n/home/ali/Downloads/kitob.pdf", t: "fayl qidirish topish" },
      { c: "wc -l fayl.txt", l: "safe", d: "Faylda nechta qator borligini sanaydi. <code>-w</code> so'zlarni sanaydi.", t: "sanash qator" },
    ]
  },
  {
    id: "tizim", icon: "🖥️", name: "Tizim holati",
    intro: "Kompyuter qanday ishlayotganini bir qarashda bilish uchun.",
    items: [
      { c: "uptime", l: "safe", d: "Kompyuter qancha vaqtdan beri yoniqligi va o'rtacha yuklama.", o: " 13:42:40 up 15 min,  1 user,  load average: 0.33, 0.59, 0.46", a: "Yuklamadagi 3 son: oxirgi 1, 5 va 15 daqiqa. Ular yadrolar sonidan kichik bo'lsa, kompyuter bemalol ishlayapti.", t: "yoniq vaqt yuklama load" },
      { c: "uname -r", l: "safe", d: "Hozir ishlayotgan Linux yadrosi versiyasi.", o: "7.0.0-56-generic", t: "yadro kernel versiya" },
      { c: "hostnamectl", l: "safe", d: "Kompyuter nomi, OS versiyasi, yadro va arxitektura bitta joyda.", t: "tizim ma'lumot os" },
      { c: "lsb_release -a", l: "safe", d: "Distributiv nomi va versiyasi (Ubuntu, Mint...).", o: "Distributor ID: Ubuntu\nRelease:        24.04", t: "versiya ubuntu mint" },
      { c: "neofetch", l: "safe", d: "Tizim haqida chiroyli logotip bilan ma'lumot. Do'stlarga ko'rsatish uchun! O'rnatish: <code>sudo apt install neofetch</code> (yangi tizimlarda <code>fastfetch</code>).", t: "chiroyli logotip ma'lumot" },
    ]
  },
  {
    id: "protsessor", icon: "⚙️", name: "Protsessor va jarayonlar",
    intro: "Jarayon bu ishlab turgan dastur. Qaysi dastur kompyuterni «qiynayotganini» shu buyruqlar bilan topasiz.",
    items: [
      { c: "nproc", l: "safe", d: "Protsessor yadrolari soni.", o: "8", t: "yadro soni cpu" },
      { c: "lscpu", l: "safe", d: "Protsessor modeli, chastotasi va boshqa tafsilotlar.", t: "protsessor model cpu" },
      { c: "htop", l: "safe", d: "Jarayonlarni rangli va jonli ko'rsatadi. Yuqorida protsessor va RAM grafigi bor. Chiqish uchun <code>q</code>. Oddiyrog'i <code>top</code>.", a: "Windows'dagi «Vazifalar dispetcheri» (Task Manager).", t: "jarayon dispetcher task manager jonli" },
      { c: "ps aux --sort=-%cpu | head", l: "safe", d: "Protsessorni eng ko'p ishlatayotgan 10 ta jarayon.", t: "eng ko'p cpu jarayon" },
      { c: "ps aux --sort=-%mem | head", l: "safe", d: "Xotirani eng ko'p ishlatayotgan jarayonlar.", t: "eng ko'p xotira ram jarayon" },
      { c: "kill 1234", l: "care", d: "1234 raqamli (PID) jarayonni yopishni so'raydi. Javob bermasa: <code>kill -9 1234</code>.", w: "Faqat o'zingiz bilgan jarayonni to'xtating. Tizim jarayonini to'xtatsangiz, ekran qotib qolishi mumkin.", t: "to'xtatish yopish o'ldirish" },
      { c: "pkill firefox", l: "care", d: "Nomi bo'yicha jarayonni yopadi. Qotib qolgan dasturni yopish uchun qulay.", t: "qotgan dastur yopish" },
    ]
  },
  {
    id: "xotira", icon: "🧠", name: "Operativ xotira (RAM)",
    intro: "RAM bu kompyuterning «ish stoli»: ochiq dasturlar shu yerda turadi.",
    items: [
      { c: "free -h", l: "safe", d: "RAM va swap qancha band va qancha bo'shligi. <b>available</b> ustuniga qarang: dasturlar uchun haqiqatda qancha joy borligini shu ko'rsatadi.", o: "        total   used   free  buff/cache  available\nMem:    7.0Gi  2.4Gi  600Mi       4.3Gi      4.6Gi\nSwap:   8.0Gi    4Ki  8.0Gi", a: "<b>buff/cache</b>: tizim tezlik uchun vaqtincha olib turgan joy. Kerak bo'lsa, o'zi bo'shatadi. Bundan qo'rqmang.", t: "ram xotira bo'sh" },
      { c: "swapon --show", l: "safe", d: "Swap haqida ma'lumot. Swap bu RAM to'lganda diskdan foydalaniladigan zaxira xotira.", a: "Stol to'lsa, narsalarni yerga qo'yish: ishlaydi, lekin sekinroq.", t: "swap zaxira" },
    ]
  },
  {
    id: "disk", icon: "💾", name: "Disklar va bo'limlar",
    intro: "Qaysi disk qancha to'lgan, qaysi papka eng ko'p joy egallaydi.",
    items: [
      { c: "df -h", l: "safe", d: "Har bir bo'limda qancha joy band va qancha bo'sh. <code>-h</code> «odam tushunadigan» o'lchov: GB, MB.", o: "Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p4  137G   53G   77G  41% /", t: "joy bo'sh disk to'lgan" },
      { c: "lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINTS", l: "safe", d: "Barcha disklar va bo'limlar. <b>ext4</b> bu Linux, <b>ntfs</b> bu Windows, <b>vfat</b> bu EFI yuklovchi.", t: "bo'lim partition disklar windows" },
      { c: "du -sh ~/Downloads", l: "safe", d: "Papka qancha joy egallashini ko'rsatadi.", o: "4.2G\t/home/ali/Downloads", t: "papka hajmi" },
      { c: "du -sh ~/* | sort -h", l: "safe", d: "Uy papkangizdagi papkalarni kichigidan kattasigacha tartiblaydi. Joyni nima yeyayotganini topish uchun.", t: "eng katta papka joy" },
      { c: "ncdu ~", l: "safe", d: "Disk joyini interaktiv ko'rish: strelkalar bilan papkalarga kirasiz. O'rnatish: <code>sudo apt install ncdu</code>.", t: "interaktiv joy tahlil" },
      { c: "ls /boot/efi", l: "safe", d: "EFI bo'limini ko'rish. Unda Windows va Linux yuklovchilari turadi.", w: "<code>/boot/efi</code> ichidagi fayllarni qo'lda o'chirmang, aks holda kompyuter yuklanmay qolishi mumkin.", t: "efi yuklovchi boot" },
    ]
  },
  {
    id: "harorat", icon: "🌡️", name: "Harorat va batareya",
    intro: "Noutbuk qizib ketyaptimi? Batareya qanchalik eskirgan?",
    items: [
      { c: "sensors", l: "safe", d: "Protsessor, videokarta va SSD harorati. <code>lm-sensors</code> paketi kerak.", o: "Tctl:       +40.9°C\nedge:       +40.0°C\nComposite:  +20.9°C", a: "Me'yor: protsessor dam olganda 35–55°C, yuklamada 85°C gacha. SSD 70°C dan past bo'lsin.", t: "issiq qizish temperatura" },
      { c: "cat /sys/class/power_supply/BAT0/capacity", l: "safe", d: "Batareya zaryadi foizda.", o: "79", t: "zaryad foiz" },
      { c: "upower -i $(upower -e | grep BAT)", l: "safe", d: "Batareya haqida to'liq ma'lumot: zaryad, holat, eskirish darajasi (<b>capacity</b>).", a: "Batareyani uzoq ishlatish uchun zaryadni 20–80% oralig'ida ushlang.", t: "batareya eskirish sog'liq" },
    ]
  },
  {
    id: "tarmoq", icon: "🌐", name: "Internet va tarmoq",
    intro: "Internet ishlamayaptimi? Qaysi Wi-Fi'ga ulangansiz? Sababini shu yerdan topasiz.",
    items: [
      { c: "ping -c 4 google.com", l: "safe", d: "Saytga 4 ta signal yuborib, javob kelishini tekshiradi. Javob kelsa, internet bor.", o: "64 bytes from ...: time=28.4 ms\n4 packets transmitted, 4 received, 0% packet loss", a: "«Alo, eshityapsizmi?» deb so'rash.", t: "internet tekshirish aloqa" },
      { c: "ip a", l: "safe", d: "Tarmoq qurilmalari va IP manzillar. <b>wlan</b> yoki <b>wlp</b> Wi-Fi, <b>eth</b> yoki <b>enp</b> kabel.", t: "ip manzil address" },
      { c: "nmcli device wifi list", l: "safe", d: "Atrofdagi Wi-Fi tarmoqlar va ularning signal kuchi.", t: "wifi tarmoqlar signal" },
      { c: "curl ifconfig.me", l: "safe", d: "Internetdagi tashqi IP manzilingiz.", t: "tashqi ip" },
      { c: "ss -tulpn", l: "safe", d: "Qaysi dasturlar qaysi portlarni tinglayotgani.", t: "port tinglash" },
    ]
  },
  {
    id: "xatolar", icon: "🚨", name: "Xatolar va xizmatlar",
    intro: "Tizim nimadan «shikoyat» qilayotganini o'qish.",
    items: [
      { c: "systemctl --failed", l: "safe", d: "Ishdan chiqqan tizim xizmatlari. «0 loaded units» chiqsa, hammasi joyida.", o: "0 loaded units listed.", t: "xizmat service ishlamayapti" },
      { c: "journalctl -p 3 -b", l: "safe", d: "Oxirgi yuklanishdan beri bo'lgan xatolar. <code>-b -1</code> oldingi yuklanishdagilarni ko'rsatadi.", a: "«ACPI Error: AE_NOT_FOUND» kabi xabarlar noutbuklarda tez-tez uchraydi va odatda zararsiz.", t: "jurnal log xato" },
      { c: "dmesg --level=err,warn", l: "safe", d: "Yadro xabarlari: qurilmalar, drayverlar va apparat bilan bog'liq muammolar.", t: "yadro drayver apparat" },
      { c: "systemctl status bluetooth", l: "safe", d: "Bitta xizmatning holatini ko'rish (bu misolda Bluetooth).", t: "xizmat holati" },
      { c: "sudo systemctl restart bluetooth", l: "care", d: "Xizmatni qayta ishga tushirish. Bluetooth yoki tarmoq «qotib qolsa» yordam beradi.", t: "qayta ishga tushirish restart" },
    ]
  },
  {
    id: "yadro", icon: "🧬", name: "Linux yadrolari",
    intro: "Yadro (kernel) bu tizimning yuragi. Har bir yangilanish yangi yadro qo'shadi (~300 MB), eskilari zaxira bo'lib qoladi.",
    items: [
      { c: "dpkg -l 'linux-image-*' | grep ^ii", l: "safe", d: "O'rnatilgan barcha yadrolar ro'yxati.", t: "yadrolar ro'yxat kernel" },
      { c: "du -sh /boot", l: "safe", d: "Yadrolar <code>/boot</code> papkasida qancha joy egallashi.", o: "1.5G\t/boot", t: "boot hajm" },
      { c: "apt-get -s autoremove", l: "safe", d: "Nima o'chirilishini <b>simulyatsiya</b> qiladi. Hech narsa o'chmaydi, faqat ko'rsatadi.", a: "Kiyim olishdan oldin kiyib ko'rish.", t: "simulyatsiya sinov" },
      { c: "sudo apt purge linux-image-X.Y.Z-N-generic", l: "danger", d: "Bitta eski yadroni o'chirish. X.Y.Z-N o'rniga aniq versiyani yozing.", w: "<code>uname -r</code> ko'rsatgan yadroni hech qachon o'chirmang. Kamida bitta zaxira yadro qoldiring.", t: "yadro o'chirish" },
    ]
  },
  {
    id: "ssd", icon: "🩺", name: "SSD sog'lig'i",
    intro: "Disk ham inson kabi «tibbiy ko'rik»dan o'tadi. Buning nomi SMART.",
    items: [
      { c: "sudo smartctl -H /dev/nvme0n1", l: "safe", d: "Qisqa xulosa: <b>PASSED</b> bo'lsa, disk sog'.", o: "SMART overall-health self-assessment test result: PASSED", t: "ssd sog'liq tekshirish" },
      { c: "sudo smartctl -a /dev/nvme0n1", l: "safe", d: "To'liq hisobot. Asosiy ko'rsatkichlar: <b>Percentage Used</b> (eskirish, 0–80% yaxshi), <b>Available Spare</b> (100% ga yaqin bo'lsin), <b>Media Errors</b> (0 bo'lishi kerak).", a: "SATA disk bo'lsa, <code>/dev/sda</code> deb yozing. O'rnatish: <code>sudo apt install smartmontools</code>.", t: "ssd to'liq hisobot smart" },
    ]
  },
  {
    id: "paketlar", icon: "📦", name: "Dasturlarni o'rnatish (apt)",
    intro: "apt bu Linux'ning «dastur do'koni». Faqat u terminal orqali ishlaydi.",
    items: [
      { c: "sudo apt update", l: "care", d: "Dasturlar ro'yxatini yangilaydi: qaysi yangi versiyalar chiqqanini bilib oladi. Hech narsa o'rnatmaydi.", a: "Do'kon katalogini yangilash.", t: "yangilash ro'yxat" },
      { c: "sudo apt upgrade", l: "care", d: "O'rnatilgan dasturlarni yangi versiyaga yangilaydi. Avval <code>apt update</code> qiling.", t: "yangilash upgrade" },
      { c: "sudo apt install vlc", l: "care", d: "Dastur o'rnatadi (bu misolda VLC pleyeri).", t: "o'rnatish install" },
      { c: "apt search pleyer", l: "safe", d: "Nomi yoki tavsifida «pleyer» bor dasturlarni qidiradi.", t: "dastur qidirish" },
      { c: "sudo apt remove vlc", l: "care", d: "Dasturni o'chiradi, sozlamalari qoladi. <code>purge</code> sozlamalarni ham o'chiradi.", t: "o'chirish dastur" },
      { c: "sudo apt autoremove", l: "care", d: "Boshqa dasturlarga endi kerak bo'lmagan «yetim» paketlarni o'chiradi.", t: "keraksiz tozalash" },
      { c: "sudo apt clean", l: "care", d: "Yuklab olingan o'rnatish fayllari keshini tozalaydi. Bu xavfsiz, o'rnatilgan dasturlarga tegmaydi.", t: "kesh tozalash joy" },
      { c: "apt list --installed", l: "safe", d: "O'rnatilgan barcha paketlar ro'yxati.", t: "o'rnatilgan ro'yxat" },
    ]
  },
  {
    id: "ruxsat", icon: "🔐", name: "Ruxsatlar va administrator",
    intro: "Linux'da har bir faylning egasi va ruxsatlari bor: kim o'qiy oladi, kim o'zgartira oladi.",
    items: [
      { c: "whoami", l: "safe", d: "Siz qaysi foydalanuvchi nomi bilan kirgansiz.", o: "ali", t: "foydalanuvchi kim" },
      { c: "sudo buyruq", l: "care", d: "Buyruqni administrator huquqi bilan bajaradi. Parolingizni so'raydi. Parol yozilayotganda ekranda hech narsa ko'rinmaydi, bu normal holat.", a: "Qo'riqchiga ruxsatnoma ko'rsatib, xodimlar eshigidan kirish.", w: "<code>sudo</code> bilan tizim hamma narsaga «ha» deydi. Buyruq nima qilishini bilmasangiz, ishlatmang.", t: "administrator root parol" },
      { c: "chmod +x skript.sh", l: "care", d: "Faylni ishga tushiriladigan qiladi. Keyin uni <code>./skript.sh</code> bilan ishga tushirasiz.", t: "ruxsat bajarish" },
      { c: "chown ali:ali fayl.txt", l: "care", d: "Fayl egasini o'zgartiradi (ko'pincha <code>sudo</code> bilan).", t: "egasi o'zgartirish" },
    ]
  },
  {
    id: "foydali", icon: "✨", name: "Foydali hiylalar",
    intro: "Terminalda vaqt tejaydigan kichik sirlar.",
    items: [
      { c: "history", l: "safe", d: "Oldin yozgan buyruqlaringiz ro'yxati. <code>!123</code> 123-raqamli buyruqni qayta bajaradi.", t: "tarix oldingi" },
      { c: "clear", l: "safe", d: "Ekranni tozalaydi. Qisqasi: <b>Ctrl+L</b>.", t: "tozalash ekran" },
      { c: "man ls", l: "safe", d: "Buyruqning rasmiy qo'llanmasi. Chiqish uchun <code>q</code>.", a: "Har qanday buyruqning «yo'riqnomasi».", t: "yordam qo'llanma help" },
      { c: "alias yangila='sudo apt update && sudo apt upgrade'", l: "care", d: "Uzun buyruqqa qisqa nom beradi. Doimiy saqlash uchun uni <code>~/.bashrc</code> fayliga yozing.", t: "qisqartma alias" },
      { c: "buyruq1 && buyruq2", l: "safe", d: "Birinchisi muvaffaqiyatli bo'lsa, ikkinchisini bajaradi.", t: "ketma-ket zanjir" },
      { c: "ls | grep pdf", l: "safe", d: "<code>|</code> (quvur) bir buyruq natijasini ikkinchisiga uzatadi.", a: "Suv quvuri: bir tomondan kiradi, ikkinchi tomonda filtrlanadi.", t: "quvur pipe" },
      { c: "ls > royxat.txt", l: "care", d: "Natijani ekranga emas, faylga yozadi. <code>>></code> faylning oxiriga qo'shadi.", w: "<code>></code> fayldagi eski ma'lumotni o'chirib, ustidan yozadi.", t: "faylga yozish yo'naltirish" },
    ]
  },
];
