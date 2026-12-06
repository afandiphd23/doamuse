import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpenText,
  Check,
  ChevronDown,
  Copy,
  HandHeart,
  Home,
  LayoutDashboard,
  LibraryBig,
  MoonStar,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { DOA_LIST, KATEGORI_DOA } from './doa-data.js'

const DOA_ARAB = "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ"
const DOA_RUMI = 'Rabbi inni lima anzalta ilayya min khairin faqir.'
const DOA_MAKSUD =
  'Ya Tuhanku, sesungguhnya aku sangat berhajat kepada segala kebaikan yang Engkau turunkan kepadaku.'

const SASARAN = [33, 100, 1000]

// ---- localStorage (versi Render tiada pelayan/backend) ----
// Dalam versi Muse, kiraan bacaan dan hajat disimpan pada pelayan.
// Versi standalone ini menyimpannya dalam localStorage pelayar pengguna.
const KUNCI_BACAAN = 'app-doa-bacaan'
const KUNCI_HAJAT = 'app-doa-hajat'

function tarikhHariIni() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function formatTarikh(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function muatBacaan() {
  const kosong = { tarikh: tarikhHariIni(), hariIni: 0, jumlah: 0, sasaran: 33 }
  try {
    const raw = localStorage.getItem(KUNCI_BACAAN)
    if (!raw) return kosong
    const data = JSON.parse(raw)
    // Hari baharu: kiraan hari ini ditetapkan semula, jumlah keseluruhan kekal.
    if (data.tarikh !== tarikhHariIni()) {
      return { ...kosong, jumlah: data.jumlah || 0, sasaran: data.sasaran || 33 }
    }
    return {
      tarikh: tarikhHariIni(),
      hariIni: data.hariIni || 0,
      jumlah: data.jumlah || 0,
      sasaran: data.sasaran || 33,
    }
  } catch {
    return kosong
  }
}

function muatHajat() {
  try {
    const raw = localStorage.getItem(KUNCI_HAJAT)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

async function salinTeks(teks) {
  try {
    await navigator.clipboard.writeText(teks)
    return true
  } catch {
    return false
  }
}

// ---- Koleksi 100 doa ----
function KoleksiDoa() {
  const [carian, setCarian] = useState('')
  const [kategori, setKategori] = useState('Semua')
  const [terbukaId, setTerbukaId] = useState(null)
  const [disalinId, setDisalinId] = useState(null)

  const tapisan = carian.trim().toLowerCase()
  const senarai = DOA_LIST.filter((d) => {
    if (kategori !== 'Semua' && d.kategori !== kategori) return false
    if (!tapisan) return true
    const hay = `${d.tajuk} ${d.rumi} ${d.maksud} ${d.sumber} ${d.kategori}`.toLowerCase()
    return hay.includes(tapisan)
  })

  const salin = async (d) => {
    const teks = `${d.tajuk}\n\n${d.arab}\n\n${d.rumi}\n\nMaksud: "${d.maksud}"\n— ${d.sumber}`
    if (await salinTeks(teks)) {
      setDisalinId(d.id)
      setTimeout(() => setDisalinId((cur) => (cur === d.id ? null : cur)), 2000)
    }
  }

  return (
    <section aria-labelledby="tajuk-koleksi" className="section">
      <h2 id="tajuk-koleksi">
        <LibraryBig size={24} aria-hidden />
        Koleksi 100 Doa
      </h2>
      <p className="lead">
        100 doa daripada al-Quran dan hadis — lengkap dengan teks Arab, bacaan
        Rumi, maksud dan sumbernya. Cari mengikut kata kunci atau tapis
        mengikut kategori, kemudian ketik mana-mana doa untuk membacanya.
      </p>

      <div className="search-box">
        <Search size={20} aria-hidden />
        <label htmlFor="carian-doa" className="sr-only">Cari doa</label>
        <input
          id="carian-doa"
          type="search"
          value={carian}
          onChange={(e) => setCarian(e.target.value)}
          placeholder="Cari doa… contoh: rezeki, ibu bapa, sakit"
        />
      </div>

      <div className="chip-row" style={{ justifyContent: 'flex-start' }} role="group" aria-label="Tapis mengikut kategori doa">
        {['Semua', ...KATEGORI_DOA].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKategori(k)}
            aria-pressed={kategori === k}
            className={`chip${kategori === k ? ' active' : ''}`}
          >
            {k}
          </button>
        ))}
      </div>

      <p className="status-teks" role="status">
        Memaparkan {senarai.length} daripada {DOA_LIST.length} doa
        {kategori !== 'Semua' ? ` dalam kategori ${kategori}` : ''}
        {tapisan ? ` untuk carian “${carian.trim()}”` : ''}.
      </p>

      {senarai.length === 0 ? (
        <div className="empty-box">
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            Tiada doa yang sepadan. Cuba kata kunci lain atau pilih kategori “Semua”.
          </p>
          <button
            type="button"
            onClick={() => { setCarian(''); setKategori('Semua') }}
            className="btn-accent"
            style={{ marginTop: '.75rem' }}
          >
            Tunjuk semua doa
          </button>
        </div>
      ) : (
        <ul className="doa-list">
          {senarai.map((d) => {
            const terbuka = terbukaId === d.id
            return (
              <li key={d.id} className="doa-item">
                <button
                  type="button"
                  onClick={() => setTerbukaId(terbuka ? null : d.id)}
                  aria-expanded={terbuka}
                  className="doa-head"
                >
                  <span className="doa-num" aria-hidden>{d.id}</span>
                  <span className="doa-head-text">
                    <span className="doa-head-tajuk">{d.tajuk}</span>
                    <span className="doa-head-meta">{d.kategori} · {d.sumber}</span>
                  </span>
                  <ChevronDown size={20} className={terbuka ? 'open' : ''} aria-hidden />
                </button>

                {terbuka && (
                  <div className="doa-body">
                    <p dir="rtl" lang="ar" className="doa-arab">{d.arab}</p>
                    <p className="doa-rumi">{d.rumi}</p>
                    <p className="doa-maksud">&ldquo;{d.maksud}&rdquo;</p>
                    <p className="doa-sumber">{d.sumber}</p>
                    <div className="center-row" style={{ marginTop: '1rem' }}>
                      <button type="button" onClick={() => salin(d)} className="btn-salin">
                        {disalinId === d.id ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                        {disalinId === d.id ? 'Doa disalin' : 'Salin doa'}
                      </button>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export function App() {
  // Paparan: landing | dashboard | koleksi (state dalam halaman, bukan URL)
  const [paparan, setPaparan] = useState('landing')

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [paparan])

  // ---- Kiraan bacaan (localStorage) ----
  const [bacaan, setBacaan] = useState(muatBacaan)

  useEffect(() => {
    try {
      localStorage.setItem(KUNCI_BACAAN, JSON.stringify(bacaan))
    } catch {
      // Abaikan jika localStorage tidak tersedia (mod privasi dsb.)
    }
  }, [bacaan])

  const ketikKiraan = () => {
    setBacaan((cur) => {
      // Semak hari baharu juga semasa mengetik.
      if (cur.tarikh !== tarikhHariIni()) {
        return { ...cur, tarikh: tarikhHariIni(), hariIni: 1, jumlah: cur.jumlah + 1 }
      }
      return { ...cur, hariIni: cur.hariIni + 1, jumlah: cur.jumlah + 1 }
    })
  }

  const setSemula = () => {
    setBacaan((cur) => ({ ...cur, tarikh: tarikhHariIni(), hariIni: 0 }))
  }

  const kiraanDipapar = bacaan.tarikh === tarikhHariIni() ? bacaan.hariIni : 0
  const capaiSasaran = kiraanDipapar >= bacaan.sasaran

  // ---- Salin doa utama ----
  const [disalin, setDisalin] = useState(false)
  const salinDoa = async () => {
    const teks = `${DOA_ARAB}\n\n${DOA_RUMI}\n\nMaksud: "${DOA_MAKSUD}"\n— Surah al-Qasas, ayat 24`
    if (await salinTeks(teks)) {
      setDisalin(true)
      setTimeout(() => setDisalin(false), 2000)
    }
  }

  // ---- Hajat saya (localStorage) ----
  const [hajat, setHajat] = useState(muatHajat)
  const [teksHajat, setTeksHajat] = useState('')
  const [hajatError, setHajatError] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(KUNCI_HAJAT, JSON.stringify(hajat))
    } catch {
      // Abaikan jika localStorage tidak tersedia.
    }
  }, [hajat])

  const simpanHajat = () => {
    const teks = teksHajat.trim()
    if (!teks) {
      setHajatError('Sila tulis hajat anda terlebih dahulu.')
      return
    }
    setHajat((cur) => [
      { id: Date.now(), teks, diciptaPada: new Date().toISOString() },
      ...cur,
    ])
    setTeksHajat('')
    setHajatError(null)
  }

  const padamHajat = (id) => {
    setHajat((cur) => cur.filter((h) => h.id !== id))
  }

  const kreditBar = (
    <div className="kredit-bar">
      Dibina oleh{' '}
      <a href="mailto:drfendiameen@gmail.com">drfendiameen@gmail.com</a>
      {' · '}Powered by Muse
    </div>
  )

  // ---- Halaman utama (landing page) ----
  if (paparan === 'landing') {
    return (
      <div className="landing">
        {kreditBar}
        <main>
          <p className="welcome">
            <MoonStar size={16} aria-hidden />
            Selamat datang ke App Doa
          </p>

          <p dir="rtl" lang="ar" className="arab-hero">{DOA_ARAB}</p>

          <div className="gold-line" aria-hidden />

          <p className="rumi-hero">{DOA_RUMI}</p>
          <p className="maksud-hero">&ldquo;{DOA_MAKSUD}&rdquo;</p>
          <p className="sumber-hero">Doa Nabi Musa AS · Surah al-Qasas, ayat 24</p>

          <div className="cta-col">
            <button type="button" onClick={() => setPaparan('dashboard')} className="btn-gold">
              Mula Sekarang
              <ArrowRight size={20} aria-hidden />
            </button>
            <button type="button" onClick={() => setPaparan('koleksi')} className="btn-outline-gold">
              <LibraryBig size={20} aria-hidden />
              Lihat Senarai 100 Doa
            </button>
          </div>

          <ul className="ciri-list">
            <li>
              <LayoutDashboard size={20} aria-hidden />
              <span>
                <span className="tajuk">Papan pemuka amalan</span>
                <span className="huraian">
                  Kira bacaan doa, baca kisah di sebaliknya dan simpan hajat anda di satu tempat.
                </span>
              </span>
            </li>
            <li>
              <LibraryBig size={20} aria-hidden />
              <span>
                <span className="tajuk">Koleksi 100 doa</span>
                <span className="huraian">
                  Doa daripada al-Quran dan hadis — boleh dicari dan ditapis mengikut kategori.
                </span>
              </span>
            </li>
            <li>
              <HandHeart size={20} aria-hidden />
              <span>
                <span className="tajuk">Hajat Saya</span>
                <span className="huraian">
                  Tuliskan hajat yang sedang anda pohonkan supaya setiap bacaan dibaca dengan hajat itu di hati.
                </span>
              </span>
            </li>
          </ul>
        </main>
      </div>
    )
  }

  return (
    <div>
      {kreditBar}
      {/* ---------- Navigasi utama ---------- */}
      <nav aria-label="Navigasi utama" className="topnav">
        <div className="wrap">
          <button
            type="button"
            onClick={() => setPaparan('landing')}
            aria-label="Kembali ke halaman utama"
            className="nav-btn nav-home"
          >
            <Home size={20} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setPaparan('dashboard')}
            aria-current={paparan === 'dashboard' ? 'page' : undefined}
            className={`nav-btn${paparan === 'dashboard' ? ' active' : ''}`}
          >
            <LayoutDashboard size={16} aria-hidden />
            Papan Pemuka
          </button>
          <button
            type="button"
            onClick={() => setPaparan('koleksi')}
            aria-current={paparan === 'koleksi' ? 'page' : undefined}
            className={`nav-btn${paparan === 'koleksi' ? ' active' : ''}`}
          >
            <LibraryBig size={16} aria-hidden />
            Senarai Doa
          </button>
        </div>
      </nav>

      {/* ---------- Hero: doa utama ---------- */}
      {paparan === 'dashboard' && (
        <header className="hero">
          <div className="wrap">
            <p className="kicker">
              <MoonStar size={16} aria-hidden />
              Doa Nabi Musa AS — memohon rezeki, pertolongan dan segala kebaikan daripada Allah SWT
            </p>

            <p dir="rtl" lang="ar" className="arab-hero">{DOA_ARAB}</p>

            <div className="gold-line" aria-hidden />

            <p className="rumi-hero">{DOA_RUMI}</p>
            <p className="maksud-hero">&ldquo;{DOA_MAKSUD}&rdquo;</p>

            <p className="sumber-hero">Surah al-Qasas, ayat 24</p>

            <div className="center-row">
              <button type="button" onClick={salinDoa} className="btn-salin-hero">
                {disalin ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                {disalin ? 'Doa disalin' : 'Salin doa'}
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="wrap">
        {paparan === 'dashboard' && (
          <>
            {/* ---------- Kira bacaan ---------- */}
            <section aria-labelledby="tajuk-kiraan" className="section">
              <h2 id="tajuk-kiraan">Kira Bacaan</h2>
              <p className="lead">
                Ketik bulatan setiap kali selesai membaca doa ini. Kiraan hari ini
                dan jumlah keseluruhan anda disimpan dalam pelayar ini.
              </p>

              <div className="counter-col">
                <button
                  type="button"
                  onClick={ketikKiraan}
                  aria-label={`Tambah satu bacaan. Kiraan hari ini: ${kiraanDipapar}`}
                  className="counter-circle"
                >
                  <span className="counter-num">{kiraanDipapar}</span>
                  <span className="counter-label">bacaan hari ini</span>
                </button>

                {capaiSasaran ? (
                  <p className="sasaran-capai">
                    <Sparkles size={20} aria-hidden />
                    Sasaran {bacaan.sasaran} bacaan tercapai. Alhamdulillah.
                  </p>
                ) : (
                  <p className="sasaran-teks">
                    Sasaran: <strong>{kiraanDipapar} / {bacaan.sasaran}</strong> bacaan
                  </p>
                )}

                <div className="chip-row" role="group" aria-label="Pilih sasaran bacaan">
                  {SASARAN.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setBacaan((cur) => ({ ...cur, sasaran: n }))}
                      aria-pressed={bacaan.sasaran === n}
                      className={`chip${bacaan.sasaran === n ? ' active' : ''}`}
                    >
                      {n} kali
                    </button>
                  ))}
                </div>

                <p className="jumlah-teks">
                  Jumlah keseluruhan: <strong>{bacaan.jumlah}</strong> bacaan
                </p>

                <button type="button" onClick={setSemula} className="btn-reset">
                  <RotateCcw size={16} aria-hidden />
                  Set semula kiraan hari ini
                </button>
              </div>
            </section>

            <div className="divider" aria-hidden />

            {/* ---------- Kisah di sebalik doa ---------- */}
            <section aria-labelledby="tajuk-kisah" className="section">
              <h2 id="tajuk-kisah">
                <BookOpenText size={24} aria-hidden />
                Kisah di Sebalik Doa Ini
              </h2>
              <div className="body-text" style={{ marginTop: '1rem' }}>
                <p>
                  Doa ini dibaca oleh Nabi Musa AS ketika baginda berada di Madyan.
                  Baginda baru sahaja membantu dua orang wanita memberikan minuman
                  kepada ternakan mereka.
                </p>
                <p>
                  Selepas itu, baginda berlindung di bawah teduhan dan berdoa
                  kepada Allah kerana memerlukan pertolongan dan kebaikan-Nya.
                </p>
                <p>
                  Kemudian Allah mengurniakan kepadanya pertolongan, tempat
                  tinggal dan kehidupan yang lebih baik.
                </p>
              </div>
            </section>

            <div className="divider" aria-hidden />

            {/* ---------- Amalkan doa ini ---------- */}
            <section aria-labelledby="tajuk-amalkan" className="section">
              <h2 id="tajuk-amalkan">
                <HandHeart size={24} aria-hidden />
                Amalkan Doa Ini
              </h2>
              <ul className="amal-list">
                {[
                  'Ketika memohon rezeki.',
                  'Ketika menghadapi kesempitan hidup.',
                  'Ketika mencari pekerjaan atau peluang baharu.',
                  'Ketika memerlukan pertolongan Allah.',
                  'Ketika mempunyai hajat yang besar.',
                ].map((item) => (
                  <li key={item}>
                    <span className="diamond" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <div className="divider" aria-hidden />

            {/* ---------- Pautan ke senarai doa ---------- */}
            <section aria-labelledby="tajuk-senarai" className="section">
              <h2 id="tajuk-senarai">
                <LibraryBig size={24} aria-hidden />
                Senarai Doa
              </h2>
              <p className="lead">
                Terokai koleksi 100 doa daripada al-Quran dan hadis — lengkap
                dengan teks Arab, bacaan Rumi, maksud dan sumbernya.
              </p>
              <button
                type="button"
                onClick={() => setPaparan('koleksi')}
                className="btn-accent"
                style={{ marginTop: '1.25rem' }}
              >
                Buka Senarai 100 Doa
                <ArrowRight size={16} aria-hidden />
              </button>
            </section>
          </>
        )}

        {paparan === 'koleksi' && <KoleksiDoa />}

        {paparan === 'dashboard' && (
          <>
            <div className="divider" aria-hidden />

            {/* ---------- Hajat saya ---------- */}
            <section aria-labelledby="tajuk-hajat" className="section">
              <h2 id="tajuk-hajat">Hajat Saya</h2>
              <p className="lead">
                Tuliskan hajat yang sedang anda pohonkan, supaya setiap bacaan doa
                ini dibaca dengan hajat itu di hati.
              </p>

              <form
                className="hajat-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  simpanHajat()
                }}
              >
                <label htmlFor="teks-hajat" className="sr-only">Tulis hajat anda</label>
                <textarea
                  id="teks-hajat"
                  name="teks"
                  rows={3}
                  value={teksHajat}
                  onChange={(e) => {
                    setTeksHajat(e.target.value)
                    if (hajatError) setHajatError(null)
                  }}
                  placeholder="Contoh: Ya Allah, lapangkanlah rezekiku dan permudahkan urusan pekerjaanku…"
                />
                {hajatError && (
                  <p role="alert" className="error-teks">{hajatError}</p>
                )}
                <button type="submit" className="btn-accent" style={{ marginTop: '.75rem' }}>
                  <Plus size={16} aria-hidden />
                  Simpan hajat
                </button>
              </form>

              <div>
                {hajat.length === 0 ? (
                  <p className="muted-sm" style={{ marginTop: '1.5rem' }}>
                    Belum ada hajat yang disimpan. Tuliskan hajat pertama anda di atas.
                  </p>
                ) : (
                  <ul className="hajat-list">
                    {hajat.map((h) => (
                      <li key={h.id} className="hajat-item">
                        <div className="hajat-row">
                          <p className="hajat-teks">{h.teks}</p>
                          <button
                            type="button"
                            onClick={() => padamHajat(h.id)}
                            aria-label={`Padam hajat: ${h.teks}`}
                            className="btn-padam"
                          >
                            <Trash2 size={16} aria-hidden />
                          </button>
                        </div>
                        <p className="hajat-tarikh">{formatTarikh(h.diciptaPada)}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            <div className="divider" aria-hidden />

            {/* ---------- Penghayatan ---------- */}
            <section aria-labelledby="tajuk-penghayatan" className="section pb-besar">
              <h2 id="tajuk-penghayatan">Penghayatan</h2>
              <div className="body-text" style={{ marginTop: '1rem' }}>
                <p>
                  Jangan merasa diri terlalu kuat sehingga lupa meminta kepada
                  Allah. Jangan juga merasa terlalu lemah sehingga berputus asa
                  daripada rahmat-Nya.
                </p>
                <p>Bacalah dengan penuh pengharapan dan keikhlasan.</p>
              </div>

              <div className="penghayatan-box">
                <p dir="rtl" lang="ar" className="arab">{DOA_ARAB}</p>
                <p className="ayat">Ya Allah, aku berhajat kepada segala kebaikan daripada-Mu.</p>
                <p dir="rtl" lang="ar" className="amin">آمين</p>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
