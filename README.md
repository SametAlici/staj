# Türkiye Finans Uygulaması 💳📊

Türkiye Finans staj programı kapsamında geliştirilen, modern mimariye ve kullanıcı dostu arayüze sahip kapsamlı finans ve yönetim platformu.

---

## 📌 Proje Hakkında

Bu proje, kurum içi finansal süreçleri optimize etmek, bütçe/raporlama yönetimini kolaylaştırmak ve yapay zeka destekli finansal analizler sunmak amacıyla staj süreci boyunca geliştirilmektedir.

### 🌟 Temel Özellikler
- **Finansal Analiz & Raporlama:** Bilanço, gelir tablosu ve mizan raporlarının takibi.
- **Kullanıcı & Firma Yönetimi:** Yetkilendirme (Admin / Kullanıcı) ve firma onay süreçleri.
- **Modern Arayüz:** Hızlı, responsive ve estetik kullanıcı deneyimi.
- **Yapay Zeka Destekli Öngörüler:** Finansal veriler üzerinden otomatik tahminleme ve içgörüler.

---

## 🏗️ Mimari ve Kullanılan Teknolojiler

- **Frontend:** Flutter (Web & Mobil)
- **Backend:** Python (FastAPI, Uvicorn, SQLAlchemy)
- **Yapay Zeka / LLM:** Google Gemini AI / LLM Entegrasyonu
- **Veritabanı:** SQLite / PostgreSQL
- **Versiyon Kontrolü:** Git & GitHub

---

## 🚀 Kurulum ve Çalıştırma

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/SametAlici/staj.git
cd staj
```

### 2. Backend Kurulumu
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows için: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend (Flutter) Kurulumu
```bash
cd flutter_app
flutter pub get
flutter run -d chrome
```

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

---

## 📝 Geliştirme Notları & Günlük

- `v0.1.0`: İlk proje deposu ve temel dizin yapısı oluşturuldu.
- `v0.1.1`: README dökümantasyonu zenginleştirildi, mimari ve çalıştırma adımları eklendi.
- `v0.1.2`: Ekip iş akışı (branching strategy) ve geliştirici bilgileri güncellendi.
