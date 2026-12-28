# Linuxda terminal buyruqlari

Ubuntu / Linux Mint kabi tizimlarda kompyuter holatini tekshirish va unga xizmat ko'rsatish uchun foydali terminal buyruqlari, o'zbekcha tushuntirishlar bilan.

## 🌐 [Veb-saytni ochish →](https://abduaziz2004.github.io/linuxda-terminal-buyruqlari/)

**https://abduaziz2004.github.io/linuxda-terminal-buyruqlari/**: 80 dan ortiq buyruq, qidiruv, bir bosishda nusxalash va viktorina.

> Terminalni ochish: **Ctrl + Alt + T**
> `sudo` bilan boshlanadigan buyruqlar administrator parolini so'raydi.

---

## Mundarija

1. [Tizim holati](#1-tizim-holati)
2. [Protsessor va jarayonlar](#2-protsessor-va-jarayonlar)
3. [Operativ xotira (RAM)](#3-operativ-xotira-ram)
4. [Disklar va bo'limlar](#4-disklar-va-bolimlar)
5. [Harorat va batareya](#5-harorat-va-batareya)
6. [Xatolar va xizmatlar](#6-xatolar-va-xizmatlar)
7. [Linux yadrolari](#7-linux-yadrolari)
8. [SSD holatini tekshirish](#8-ssd-holatini-tekshirish)
9. [Paketlarni boshqarish](#9-paketlarni-boshqarish)

---

## 1. Tizim holati

| Buyruq | Nima qiladi |
|---|---|
| `uptime` | Kompyuter qancha vaqtdan beri yoniqligi va o'rtacha yuklama |
| `uname -r` | Hozir ishlayotgan Linux yadrosi versiyasi |
| `hostnamectl` | Tizim nomi, OS versiyasi, yadro va arxitektura |
| `lsb_release -a` | Distributiv (Ubuntu, Mint) versiyasi |

**O'rtacha yuklama (load average)** uchta son bilan ko'rsatiladi: oxirgi 1, 5 va 15 daqiqa uchun. Agar son protsessor yadrolari sonidan (`nproc`) kichik bo'lsa, tizim bemalol ishlayapti.

## 2. Protsessor va jarayonlar

| Buyruq | Nima qiladi |
|---|---|
| `nproc` | Protsessor yadrolari soni |
| `lscpu` | Protsessor haqida batafsil ma'lumot |
| `top` yoki `htop` | Jarayonlarni jonli kuzatish (chiqish uchun `q`) |
| `ps aux --sort=-%cpu \| head` | Protsessorni eng ko'p ishlatayotgan jarayonlar |
| `ps aux --sort=-%mem \| head` | Xotirani eng ko'p ishlatayotgan jarayonlar |
| `kill <PID>` | Jarayonni to'xtatish (PID — jarayon raqami) |

## 3. Operativ xotira (RAM)

| Buyruq | Nima qiladi |
|---|---|
| `free -h` | RAM va swap qancha band / bo'shligi |
| `swapon --show` | Swap (almashtirish xotirasi) haqida ma'lumot |

`free -h` natijasida **available** ustuniga qarang: dasturlar uchun haqiqatda qancha xotira bo'shligini shu ko'rsatadi. `buff/cache` — tizim tezlik uchun vaqtincha ishlatayotgan xotira, kerak bo'lsa o'zi bo'shatadi.

## 4. Disklar va bo'limlar

| Buyruq | Nima qiladi |
|---|---|
| `lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINTS` | Barcha disklar va bo'limlar ro'yxati |
| `df -h` | Har bir bo'limda qancha joy band / bo'shligi |
| `du -sh <papka>` | Papka qancha joy egallashi |
| `du -sh ~/* \| sort -h` | Uy papkangizda eng katta papkalar |

**Fayl tizimi turlari:** `ext4` — Linux, `ntfs` — Windows, `vfat` — EFI yuklovchi bo'limi.

> ⚠️ `/boot/efi` papkasidagi fayllarni **qo'lda o'chirmang** — u yerda Windows va Linux yuklovchilari turadi.

## 5. Harorat va batareya

| Buyruq | Nima qiladi |
|---|---|
| `sensors` | Protsessor, videokarta va SSD harorati (`lm-sensors` paketi kerak) |
| `cat /sys/class/power_supply/BAT0/capacity` | Batareya zaryadi (%) |
| `cat /sys/class/power_supply/BAT0/status` | Zaryadlanyaptimi yoki yo'q |
| `upower -i $(upower -e \| grep BAT)` | Batareya haqida to'liq ma'lumot, jumladan eskirish darajasi |

**Normal harorat:** protsessor dam olganda 35–55°C, yuklama ostida 85°C gacha; SSD 70°C dan past bo'lgani yaxshi.

## 6. Xatolar va xizmatlar

| Buyruq | Nima qiladi |
|---|---|
| `systemctl --failed` | Ishdan chiqqan tizim xizmatlari |
| `journalctl -p 3 -b` | Oxirgi yuklanishdan beri bo'lgan xatolar |
| `journalctl -b -1 -p 3` | Oldingi yuklanishdagi xatolar |
| `dmesg --level=err,warn` | Yadro xabarlari (xato va ogohlantirishlar) |

`ACPI Error: AE_NOT_FOUND` kabi xabarlar ko'p noutbuklarda uchraydi va odatda zararsiz.

## 7. Linux yadrolari

| Buyruq | Nima qiladi |
|---|---|
| `uname -r` | Hozirgi yadro |
| `dpkg -l 'linux-image-*' \| grep ^ii` | O'rnatilgan barcha yadrolar |
| `ls /lib/modules` | Yadro modullari papkalari |
| `du -sh /boot` | Yadrolar `/boot` da qancha joy egallashi |
| `apt-get -s autoremove` | Nima o'chirilishini **simulyatsiya** qilish (hech narsa o'chmaydi) |

Har bir yangilanishda yangi yadro qo'shiladi (~300 MB). Eski yadrolar zaxira sifatida foydali: yangi yadro bilan muammo chiqsa, kompyuter yoqilayotganda **Esc** yoki **Shift** bosib, GRUB menyusidagi **"Advanced options"** orqali eskisini tanlash mumkin.

**Eski yadrolarni o'chirish** (joriy va bitta zaxira yadroni qoldiring!):

```bash
# 1. Avval simulyatsiya qilib ko'ring:
apt-get -s purge linux-image-X.Y.Z-N-generic

# 2. Keyin haqiqiy o'chirish:
sudo apt purge linux-image-X.Y.Z-N-generic linux-modules-X.Y.Z-N-generic linux-headers-X.Y.Z-N-generic
```

> ⚠️ `uname -r` ko'rsatgan yadroni **hech qachon o'chirmang**.

## 8. SSD holatini tekshirish

```bash
sudo smartctl -a /dev/nvme0n1     # NVMe SSD uchun
sudo smartctl -a /dev/sda         # SATA disk uchun
sudo smartctl -H /dev/nvme0n1     # Faqat umumiy xulosa (PASSED / FAILED)
```

`smartctl` yo'q bo'lsa: `sudo apt install smartmontools`

**Nimalarga qarash kerak:**

| Ko'rsatkich | Ma'nosi | Yaxshi qiymat |
|---|---|---|
| `Percentage Used` | SSD qancha eskirgani | 0–80% |
| `Available Spare` | Zaxira bloklar qancha qolgani | 100% ga yaqin |
| `Media and Data Integrity Errors` | Ma'lumot xatolari | 0 |
| `Critical Warning` | Jiddiy ogohlantirish | 0x00 |
| `Temperature` | Harorat | 70°C dan past |
| `Unsafe Shutdowns` | Noto'g'ri o'chirishlar soni | Qancha kam bo'lsa, shuncha yaxshi |

## 9. Paketlarni boshqarish

| Buyruq | Nima qiladi |
|---|---|
| `sudo apt update` | Paketlar ro'yxatini yangilash |
| `sudo apt upgrade` | O'rnatilgan dasturlarni yangilash |
| `sudo apt install <nom>` | Dastur o'rnatish |
| `sudo apt remove <nom>` | Dasturni o'chirish |
| `sudo apt purge <nom>` | Dasturni sozlamalari bilan birga o'chirish |
| `sudo apt autoremove` | Keraksiz qolgan paketlarni o'chirish |
| `sudo apt clean` | Yuklab olingan paket fayllari keshini tozalash |
| `apt list --installed` | O'rnatilgan barcha paketlar |

---

## Maslahatlar

- O'chirish buyruqlaridan oldin `-s` (simulyatsiya) bilan nima bo'lishini ko'rib oling.
- `apt` o'chirishdan oldin ro'yxatni ko'rsatib **Y/n** so'raydi — ro'yxatni diqqat bilan o'qing.
- Batareya umrini uzaytirish uchun zaryadni 20–80% oralig'ida ushlang.
- Har qanday buyruq haqida yordam: `man <buyruq>` yoki `<buyruq> --help`.
