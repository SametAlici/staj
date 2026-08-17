# Türkiye Finans Uygulaması 💳📊

Türkiye Finans staj programı kapsamında geliştirilen, **Next.js (App Router)** ve **SSR (Server-Side Rendering)** mimarisine sahip modern kurumsal finans ve portföy yönetim platformu.

---

## 📌 Proje Hakkında

Bu proje, kurum içi finansal süreçleri optimize etmek, bütçe/raporlama yönetimini kolaylaştırmak ve sunucu taraflı hızlı veri işleme (SSR) yetenekleriyle yüksek performanslı kurumsal göstergeler sunmak amacıyla geliştirilmektedir.

### 🌟 Temel Özellikler
- **Server-Side Rendering (SSR):** Sunucuda anlık render edilen ve sıfır bekleme süresiyle yüklenen dinamik finansal veriler.
- **Finansal Analiz & Raporlama:** Portföy büyüklüğü, nakit akışı, net varlık ve işlem geçmişi takibi.
- **Piyasa & Döviz Kurları:** Canlı borsa endeksleri ve döviz kuru takibi.
- **Modern & Estetik Arayüz:** Glassmorphism, karanlık tema, mikro-animasyonlar ve tam responsive tasarım.

---

## 🏗️ Mimari ve Kullanılan Teknolojiler

- **Frontend & SSR Çatısı:** Next.js 15 (App Router & React Server Components)
- **Kütüphaneler:** React 19, Lucide React (İkon Seti)
- **Tip Güvenliği:** TypeScript
- **Stil & Tasarım:** Vanilla CSS Tasarım Sistemi (Custom Properties, Glassmorphism)
- **Versiyon Kontrolü:** Git & GitHub

---

## 🚀 Kurulum ve Çalıştırma

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/SametAlici/staj.git
cd staj
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. Geliştirme Sunucusunu Başlatın (Development)
```bash
npm run dev
```
Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine giderek uygulamayı görüntüleyebilirsiniz.

### 4. Üretim Derlemesi ve SSR Çalıştırma (Production)
```bash
npm run build
npm start
```

---

## 💡 SSR (Server-Side Rendering) Nedir?

Next.js App Router mimarisi sayesinde `src/app/page.tsx` sayfası bir **Server Component** olarak çalışır. 
- Her sayfa isteğinde veriler sunucuda çekilir, HTML olarak derlenir ve istemciye gönderilir.
- Böylece istemci (tarayıcı) tarafında ekstra API bekleme süresi olmadan içerik anında açılır.

---

## 🌿 Git & Branch İş Akışı

Ekip çalışmasında çakışma (conflict) yaşamamak için her geliştirici kendi özelliği için ayrı bir branch (dal) açmalıdır:

```bash
# 1. Güncel main dalını çekin
git checkout main
git pull origin main

# 2. Yeni özellik dalı açın
git checkout -b ozellik/<kullanici_adi-veya-ozellik>

# 3. Değişikliklerinizi yapıp commit oluşturun
git add .
git commit -m "feat: Yapılan geliştirmenin özeti"

# 4. Değişiklikleri GitHub'a gönderin
git push origin ozellik/<kullanici_adi-veya-ozellik>
```

---

## 👥 Geliştirici Ekibi

- **Semih Alıcı**
- **Samet Alıcı**
- **Ali Solmaz**

*Türkiye Finans Staj Projesi — 2026*
