import { useState, useEffect } from 'react'
import { firstVisitEmail } from '../emails/firstVisitEmail.js'
import { solarCampaignEmail } from '../emails/solarCampaignEmail.js'
import { solarLeads } from '../data/solarLeads.js'
import Seo from '../components/seo/Seo'
import {
  BarChart3,
  BookOpen,
  FileText,
  Zap
} from 'lucide-react'

const savingItems = [
  {
    icon: FileText,
    title: 'Contratos renovados automáticamente',
    text: 'Muchas empresas mantienen precios firmados cuando el mercado energético estaba más alto.'
  },
  {
    icon: BarChart3,
    title: 'Condiciones poco competitivas',
    text: 'Tarifas y márgenes que incrementan el coste final sin resultar evidentes.'
  },
  {
    icon: Zap,
    title: 'Potencias mal ajustadas',
    text: 'Sobrecostes recurrentes por configuraciones alejadas del consumo real.'
  }
]

function PreviewSavingCard({
  icon: Icon,
  title,
  text
}) {
  return (
    <div className="flex gap-4 rounded-[14px] border border-[#ECE7DD] bg-[#FCFBF8] p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF6E7] text-[#5BA449]">
        <Icon size={21} strokeWidth={1.9} />
      </div>

      <div>
        <h3 className="text-[14px] font-bold leading-snug text-[#18375D]">
          {title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-[1.55] text-[#556274]">
          {text}
        </p>
      </div>
    </div>
  )
}

function ObservatoryRecommendation() {
  return (
    <div className="mt-7 rounded-[18px] border border-[#ECE7DD] bg-[#F8F6F1] px-6 py-6">
      <div className="flex gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#367E45] shadow-[0_8px_22px_rgba(24,55,93,0.06)]">
          <BookOpen size={19} strokeWidth={1.8} />
        </div>

        <div>
          <h3 className="text-[17px] font-bold leading-tight text-[#18375D]">
            Observatorio Arcoplaza
          </h3>

          <p className="mt-3 text-[14px] leading-[1.72] text-[#556274]">
            Analizamos con frecuencia cuestiones relacionadas con contratos energéticos,
            facturas, potencia contratada y funcionamiento del mercado eléctrico. Si te
            interesa comprender mejor cómo funciona tu suministro, encontrarás artículos
            escritos en un lenguaje claro y accesible.
          </p>

          <a
            href="https://www.arcoplazaasesores.com/blog"
            className="mt-4 inline-flex text-[14px] font-semibold text-[#367E45]"
          >
            Visitar el Observatorio →
          </a>
        </div>
      </div>
    </div>
  )
}

function DesktopEmailPreview({
  clientName,
  finalMessage,
  marketPrice,
  marketComment
}) {
  const paragraphs = finalMessage
    .split('\n\n')
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return (
    <div className="hidden bg-[#FCFBF8] lg:block">
      <div className="rounded-[18px] border border-[#ECE7DD] bg-white shadow-[0_24px_70px_rgba(24,55,93,0.08)]">
        <div className="flex items-center justify-start border-b border-[#ECE7DD] px-8 py-5">
          <img
            src="/logo-arcoplaza.png"
            alt="Arcoplaza Asesores"
            className="h-14 w-auto"
          />
        </div>

        <div className="grid lg:grid-cols-[65fr_35fr]">
          <div className="border-r border-[#ECE7DD] px-8 py-8">
            <h2 className="heading-h2 text-[36px] leading-[1.04] text-[#18375D]">
              Gracias por recibirnos
            </h2>

            <div className="mt-7 space-y-4 text-[16px] leading-[1.68] text-[#3E4B5B]">
              <p>
                Hola {clientName || 'Álvaro del Arco'},
              </p>

              {paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <ObservatoryRecommendation />

            <div className="mt-7 border-t border-[#ECE7DD] pt-6">
              <div className="grid max-w-xl grid-cols-2 gap-10">
                <div>
                  <div className="font-['Segoe_Script','Brush_Script_MT',cursive] text-[24px] leading-none text-[#18375D]">
                    Álvaro del Arco
                  </div>
                  <div className="mt-3 text-sm font-bold text-[#18375D]">
                    Álvaro del Arco
                  </div>
                  <div className="text-sm text-[#556274]">
                    Socio fundador
                  </div>
                </div>

                <div>
                  <div className="font-['Segoe_Script','Brush_Script_MT',cursive] text-[24px] leading-none text-[#18375D]">
                    Enrique Plaza
                  </div>
                  <div className="mt-3 text-sm font-bold text-[#18375D]">
                    Enrique Plaza
                  </div>
                  <div className="text-sm text-[#556274]">
                    Socio fundador
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="px-7 py-8">
            <h2 className="text-[24px] font-bold leading-tight text-[#18375D]">
              Dónde solemos encontrar ahorro
            </h2>

            <div className="mt-5 space-y-3">
              {savingItems.map((item) => (
                <PreviewSavingCard
                  key={item.title}
                  {...item}
                />
              ))}
            </div>

            <div className="mt-4 rounded-[18px] border border-[#DDEBD7] bg-[#F7FBF4] px-7 py-6 text-center">
              <h3 className="text-[21px] font-bold leading-tight text-[#18375D]">
                ¿Revisamos vuestro contrato energético?
              </h3>
              <p className="mx-auto mt-3 max-w-[320px] text-[14px] leading-[1.55] text-[#556274]">
                Podemos revisar condiciones, potencias y precios actuales para detectar posibles sobrecostes.
              </p>
              <div className="mx-auto mt-5 inline-flex rounded-[10px] bg-[#18375D] px-7 py-3 text-sm font-bold text-white shadow-[0_14px_28px_rgba(24,55,93,0.18)]">
                Solicitar revisión energética
              </div>
              <div className="mt-4 text-sm font-semibold text-[#367E45]">
                Ver análisis de mercado →
              </div>
            </div>

            <div className="mt-4 rounded-[18px] border border-[#ECE7DD] bg-[#FCFBF8] p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#367E45]">
                Mercado eléctrico ibérico
              </div>

              <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-5">
                <div className="flex items-start gap-3 text-[14px] leading-[1.55] text-[#3E4B5B]">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#6BCB5B]" />
                  <span>
                    {marketComment}
                  </span>
                </div>

                <div className="flex h-[112px] w-[112px] shrink-0 flex-col items-center justify-center rounded-full border-[6px] border-[#5BA449] bg-white text-center">
                  <div className="text-[25px] font-bold leading-none text-[#18375D]">
                    {marketPrice || '--'}
                  </div>
                  <div className="mt-1 text-[13px] text-[#556274]">
                    €/MWh
                  </div>
                </div>
              </div>

              <div className="mt-4 text-[12px] leading-relaxed text-[#7C8795]">
                Referencia semanal OMIP
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default function CommercialEmail() {

const [authorized, setAuthorized] =
  useState(false)

const [password, setPassword] =
  useState('')

const [loading, setLoading] =
  useState(false)

const [success, setSuccess] =
  useState(false)

const [clientName, setClientName] =
  useState('')
  
const [clientEmail, setClientEmail] =
  useState('')
const [campaignRows, setCampaignRows] = useState([])
const [campaignSource, setCampaignSource] = useState('solar')
const [campaignSending, setCampaignSending] = useState(false)
const [campaignResult, setCampaignResult] = useState('')
const [campaignSubject, setCampaignSubject] = useState('Propuesta de colaboración · Arcoplaza Asesores')
const [campaignMessage, setCampaignMessage] = useState('')
const [campaignChecked, setCampaignChecked] = useState(false)
const [campaignSelected, setCampaignSelected] = useState(0)
const [campaignSearch, setCampaignSearch] = useState('')
const [campaignEdits, setCampaignEdits] = useState(() => {
  try { return JSON.parse(localStorage.getItem('arcoplaza-solar-editor-v4') || '{}') } catch { return {} }
})

function updateCampaignRow(index, changes) {
  setCampaignRows(rows => rows.map((row, i) => i === index ? { ...row, ...changes } : row))
  setCampaignChecked(false)
}

async function copySolarRich() {
  const row = campaignRows[campaignSelected]
  if (!row || row.source !== 'solar') return
  const plain = String(row.message || '').replace(/\\*\\*/g, '').replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^)]+)\\)/g, '$1 ($2)')
  try {
    if (navigator.clipboard?.write && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([solarPreviewHtml], { type: 'text/html' }),
        'text/plain': new Blob([plain], { type: 'text/plain' })
      })])
    } else {
      await navigator.clipboard.writeText(plain)
    }
    setCampaignResult('Correo solar copiado. Puedes pegarlo en Gmail u Outlook.')
  } catch {
    setCampaignResult('El navegador no ha permitido copiar el formato. Utiliza «Guardar HTML».')
  }
}

async function copySolarSubject() {
  const row = campaignRows[campaignSelected]
  if (!row) return
  try {
    await navigator.clipboard.writeText(row.subject || '')
    setCampaignResult('Asunto copiado.')
  } catch {
    setCampaignResult('No se ha podido copiar el asunto desde este navegador.')
  }
}

function downloadSolarHtml() {
  const row = campaignRows[campaignSelected]
  if (!row || !solarPreviewHtml) return
  const blob = new Blob([solarPreviewHtml], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `arcoplaza-${String(row.id || row.name || 'solar').toLowerCase().replace(/[^a-z0-9-]+/g, '-')}-correo.html`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
  setCampaignResult('Archivo HTML descargado. No se ha enviado ningún correo.')
}

function loadSolarLeads() {
  const rows = solarLeads.filter(x => x.email && !String(x.status || '').startsWith('NO ENVIAR')).map(x => {
    const edit = campaignEdits[x.id] || {}
    return { id: x.id, name: x.name, email: x.email, subject: edit.subject ?? x.subject, headline: edit.headline ?? x.headline, message: edit.body ?? x.body, status: x.status, caution: x.caution, approach: x.approach, url: x.url, source: 'solar' }
  })
  setCampaignRows(rows)
  setCampaignSelected(0)
  setCampaignSource('solar')
  setCampaignChecked(false)
  setCampaignResult(`Cargadas ${rows.length} fichas con correo. Las fichas sin dirección y las marcadas «NO ENVIAR» quedan excluidas.`)
}

function parseCsv(text) {
  const firstLine = text.split(/\r?\n/, 1)[0] || ''
  const delimiter = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ';' : ','
  const rows = []
  let row = [], value = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '"' && quoted && text[i + 1] === '"') { value += '"'; i++ }
    else if (ch === '"') quoted = !quoted
    else if (ch === delimiter && !quoted) { row.push(value); value = '' }
    else if ((ch === '\n' || ch === '\r') && !quoted) {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(value); if (row.some(cell => cell.trim())) rows.push(row)
      row = []; value = ''
    } else value += ch
  }
  row.push(value); if (row.some(cell => cell.trim())) rows.push(row)
  const headers = (rows.shift() || []).map(h => h.replace(/^\uFEFF/, '').trim())
  return rows.map(values => Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ''])))
}

async function ensureXlsx() {
  if (window.XLSX) return window.XLSX
  await new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'
    script.onload = resolve
    script.onerror = () => reject(new Error('No se pudo cargar el lector Excel. Para CSV, la importación funciona sin esta librería.'))
    document.head.appendChild(script)
  })
  if (!window.XLSX) throw new Error('El lector Excel no está disponible.')
  return window.XLSX
}

async function importCampaignFile(event) {
  const file = event.target.files?.[0]
  if (!file) return
  try {
    let records
    if (file.name.toLowerCase().endsWith('.csv')) {
      records = parseCsv(await file.text())
    } else {
      const XLSX = await ensureXlsx()
      const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array' })
      records = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { defval: '' })
    }
    const keys = Object.keys(records[0] || {})
    const normalized = key => key.toLocaleLowerCase('es').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]/g, '')
    const findKey = terms => keys.find(k => terms.some(t => normalized(k).includes(t)))
    const emailKey = findKey(['email', 'correo', 'mail'])
    const companyKey = findKey(['empresa', 'razonsocial', 'compania', 'sociedad'])
    const personKey = findKey(['nombre', 'contacto', 'persona'])
    if (!emailKey) throw new Error('No se ha encontrado una columna de email. Usa un encabezado que contenga EMAIL, CORREO o MAIL.')
    const rows = records.map(row => ({
      name: String((companyKey && row[companyKey]) || (personKey && row[personKey]) || '').trim(),
      contactName: String((personKey && row[personKey]) || '').trim(),
      email: String(row[emailKey] || '').trim(),
      subject: campaignSubject,
      message: campaignMessage || customMessage,
      source: 'excel'
    })).filter(row => row.email)
    const seen = new Set()
    const unique = rows.filter(row => { const key = row.email.toLowerCase(); if (seen.has(key)) return false; seen.add(key); return true })
    setCampaignRows(unique)
    setCampaignSelected(0)
    setCampaignSource('excel')
    setCampaignChecked(false)
    setCampaignResult(`Importados ${unique.length} contactos únicos. ${rows.length - unique.length} duplicados internos descartados.`)
  } catch (error) {
    setCampaignResult(error.message || 'No se ha podido leer el archivo. Comprueba que sea un Excel o CSV válido.')
  } finally {
    event.target.value = ''
  }
}

async function sendCampaign() {
  if (!campaignChecked || !campaignRows.length) return
  setCampaignSending(true)
  setCampaignResult('')
  let totalSent = 0, totalFailed = 0, totalCrmErrors = 0
  try {
    for (let offset = 0; offset < campaignRows.length; offset += 50) {
      const batch = campaignRows.slice(offset, offset + 50)
      const response = await fetch('/api/sendCommercialCampaign', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipients: batch, subject: campaignSubject, customMessage: campaignMessage || customMessage, marketPrice, marketComment })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error en el envío')
      totalSent += data.sent || 0
      totalFailed += data.failed || 0
      totalCrmErrors += data.crmFailures?.length || 0
      setCampaignResult(`Procesados ${Math.min(offset + batch.length, campaignRows.length)} de ${campaignRows.length}. ${totalSent} enviados; ${totalFailed} fallidos; ${totalCrmErrors} incidencias de registro CRM.`)
    }
    setCampaignResult(`Proceso finalizado: ${totalSent} enviados, ${totalFailed} fallidos y ${totalCrmErrors} incidencias de registro CRM. Revisa el CRM antes de repetir cualquier envío.`)
  } catch (error) {
    setCampaignResult(`Proceso interrumpido: ${error.message}. Ya se habían enviado ${totalSent} correos; no repitas la campaña completa sin revisar el CRM.`)
  } finally { setCampaignSending(false) }
}
const [marketPrice, setMarketPrice] =
  useState('')

const [marketPriceLoading, setMarketPriceLoading] =
  useState(true)

  useEffect(() => {

  const loadMarketPrice =
    async () => {

      try {

        const response =
          await fetch(
            '/api/getMarketData'
          )

        const data =
          await response.json()

        if (data?.price) {

          setMarketPrice(
            data.price
          )

        }

      }

      catch (error) {

        console.error(error)

      }
      finally {

        setMarketPriceLoading(false)

      }

    }

  loadMarketPrice()

}, [])

const [marketComment, setMarketComment] =
  useState(
    'Mercado estable con ligeras tensiones en horas punta.'
  )

const messageOptions = [

  {

    label:
      'MAIL EMPRESA',

    value:
`Encantados de conocerte hoy en {{lugar}}.

Como hemos hablado, Álvaro y yo nos dedicamos al asesoramiento energético para empresas. Actualmente trabajamos con compañías con necesidades tan diferentes como Wetaca, Dulca SL o Perfumerías Avenida, ayudándoles a optimizar costes, revisar contratos y detectar oportunidades de ahorro.

Si te parece interesante, podéis enviarnos una factura reciente y os preparamos un estudio sin compromiso para que veáis de forma clara qué margen de mejora podríamos conseguir en vuestro caso.

Además del posible ahorro, nuestro objetivo es que todo el proceso sea sencillo y transparente. Nuestro objetivo es crear relaciones laborales lo suficientemente buenas para que sean duraderas en el tiempo.

A vuestra disposición para cualquier duda,`

  },

  {

    label:
      'MAIL AAFF',

    value:
`Encantados de conocerte hoy en {{lugar}}.

Como hemos hablado, Álvaro y yo nos dedicamos al asesoramiento energético, trabajando especialmente con administradores de fincas y comunidades de propietarios para optimizar costes y quitaros de encima trámites y gestiones relacionadas con los suministros.

Si te parece interesante, podéis enviarnos una factura reciente y os preparamos un estudio sin compromiso para que veáis de forma clara qué margen de mejora podríamos conseguir en vuestras comunidades.

Nuestro objetivo es que todo el proceso sea sencillo, transparente y así crear relaciones laborales duraderas en el tiempo.

A vuestra disposición para cualquier duda,`

  },

  {

    label:
      'PARTICULAR',

    value:
`Encantados de conocerte hoy en {{lugar}}.

Como hemos hablado, Álvaro y yo nos dedicamos al asesoramiento energético, ayudando tanto a particulares como a empresas como Wetaca, Dulca SL o Perfumerías Avenida a optimizar costes y mejorar sus contratos de luz y gas.

Si te parece interesante, puedes enviarnos una de tus facturas particulares recientes y te preparamos un estudio sin compromiso para que veas de forma clara qué opciones de ahorro o mejora podríamos conseguir en tu caso.

Nuestro objetivo es que todo el proceso sea sencillo, transparente y generar relaciones de confianza duraderas en el tiempo.

A vuestra disposición para cualquier duda,`

  },

  {

    label:
      'EMPRESA REFERIDO',

    value:
`Te escribo porque {{referido}} nos ha pasado este contacto y pensó que podría tener sentido que contactáramos.

Álvaro y yo nos dedicamos al asesoramiento energético para empresas. Actualmente trabajamos con compañías con necesidades tan diferentes como Wetaca, Dulca SL o Perfumerías Avenida, ayudándoles a optimizar costes, revisar contratos y detectar oportunidades de ahorro.

Además del posible ahorro, nuestro objetivo es que todo el proceso sea sencillo, transparente y generar relaciones laborales duraderas en el tiempo.

Si te parece interesante, podemos mantener una conversación o haceros una visita rápida para conocernos.`

  },

  {

    label:
      'MAIL DUDA',

    value:
`Encantados de conocerte hoy en {{lugar}}.

Como hemos hablado, Álvaro y yo nos dedicamos al asesoramiento energético, ayudando tanto a empresas como a particulares a optimizar costes y mejorar sus condiciones de suministro.

Entendemos que antes de valorar algo a nivel profesional puede ser interesante verlo de primera mano, así que si te parece, puedes enviarnos una factura personal y te preparamos un estudio sin compromiso para que veas cómo trabajamos y qué margen de mejora podríamos conseguir.

Nuestro objetivo es que todo el proceso sea sencillo, transparente y generar relaciones de confianza duraderas en el tiempo.

A vuestra disposición para cualquier duda,`

  }

]

const [selectedMessage, setSelectedMessage] =
  useState(0)

const [customMessage, setCustomMessage] =
  useState(
    messageOptions[0].value
  )
const finalMessage =
  customMessage
    .replace(
      '{{lugar}}',
      'vuestras oficinas'
    )
    .replace(
      '{{referido}}',
      'un contacto común'
    )

const selectedSolarRow = campaignRows[campaignSelected]
const solarPreviewHtml = selectedSolarRow?.source === 'solar' ? solarCampaignEmail({ name: selectedSolarRow.name, subject: selectedSolarRow.subject, headline: selectedSolarRow.headline, message: selectedSolarRow.message }) : ''

const previewHtml = firstVisitEmail({

  clientName,

  marketPrice,

  marketComment,

  customMessage: finalMessage

})

  async function handleSubmit(e) {

    e.preventDefault()

    setLoading(true)

    setSuccess(false)

    try {

      const response = await fetch(
        '/api/sendCommercialEmail',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json'
          },

          body: JSON.stringify({

            clientName,

            clientEmail,

            marketPrice,

            marketComment,

            customMessage: finalMessage
            
          })
        }
      )

      if (response.ok) {

        setSuccess(true)

      }

    } catch (error) {

      console.error(error)

    }

    setLoading(false)

  }

function handleLogin(e) {

  e.preventDefault()

  if (
    password ===
    import.meta.env.VITE_COMMERCIAL_PASSWORD
  ) {

    setAuthorized(true)

  }

}

if (!authorized) {

  return (

    <div className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-white
      px-16
    ">
      <Seo
        title="Preview email comercial | Arcoplaza Asesores"
        description="Página interna de previsualización de email comercial de Arcoplaza Asesores."
        path="/commercial-email"
        robots="noindex, nofollow"
      />

      <form
        onSubmit={handleLogin}
        className="
          w-full
          max-w-md
          flex
          flex-col
          gap-4
        "
      >

        <h1 className="
          heading-h1
          text-corporate
          mb-4
        ">
          Acceso interno
        </h1>

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="
            border
            border-gray-300
            rounded-xl
            px-4
            py-3
          "
        />
        <button
          type="submit"
          className="
            bg-black
            text-white
            rounded-xl
            py-3
          "
        >
          Entrar
        </button>

      </form>

    </div>

  )

}

return (

  <>
    <Seo
      title="Preview email comercial | Arcoplaza Asesores"
      description="Página interna de previsualización de email comercial de Arcoplaza Asesores."
      path="/commercial-email"
      robots="noindex, nofollow"
    />

    <div className="
      min-h-screen
      bg-white
      px-4
      py-6
      sm:px-6
      lg:py-6
    ">

      <div className="
        w-full
        max-w-[1600px]
        mx-auto
        grid
        grid-cols-1
        xl:grid-cols-[360px_minmax(0,1fr)]
        gap-10
        xl:gap-8
        px-0
        py-0
      ">
 
        <div className="lg:hidden">

          <h1 className="
            heading-h1
            text-corporate
            mb-10
          ">
            Email Comercial
          </h1>

        </div>

        <form
          id="commercial-email-form"
          onSubmit={handleSubmit}
          className="
            flex
            flex-col
            gap-6
          "
        >

          <input
            type="text"
            placeholder="Nombre cliente"
            value={clientName}
            onChange={(e) =>
              setClientName(e.target.value)
            }
            className="
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
            "
          />

          <input
            type="email"
            placeholder="Email cliente"
            value={clientEmail}
            onChange={(e) =>
              setClientEmail(e.target.value)
            }
            className="
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
            "
          />


          <div className="mb-4">

  <label className="
    block
    text-sm
    text-slate-600
    mb-2
  ">
    Plantilla de mensaje
  </label>

  <select

    value={selectedMessage}

    onChange={(e) => {

      const index = Number(e.target.value)

      setSelectedMessage(index)

      setCustomMessage(
        messageOptions[index].value
      )

    }}

    className="
      w-full
      rounded-xl
      border
      border-[#D8D2C5]
      bg-white
      px-4
      py-3
      text-sm
      text-[#163A70]
      outline-none
    "
  >

    {messageOptions.map(
      (option, index) => (

        <option
          key={option.label}
          value={index}
        >
          {option.label}
        </option>

      )
    )}

  </select>

</div>
          <textarea
            rows="5"
            placeholder="Mensaje personalizado"
            value={customMessage}
            onChange={(e) =>
              setCustomMessage(e.target.value)
            }
            className="
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
            "
          />

          <textarea
            rows="5"
            placeholder="Comentario mercado"
            value={marketComment}
            onChange={(e) =>
              setMarketComment(e.target.value)
            }
            className="
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
            "
          />

          <button
            type="submit"
            disabled={loading}
            className={`
              bg-gradient-to-r
              from-[#42B883]
              via-[#0F8BB8]
              to-[#0B56B3]
              text-white
              rounded-xl
              px-16
              py-4
              font-medium
              transition-all
              hover:opacity-90
              active:scale-[0.98]
              shadow-sm
              hover:shadow-md

              ${
                loading
                  ? 'opacity-60 cursor-not-allowed'
                  : ''
              }
            `}
          >

            {
              loading
                ? 'Procesando envío...'
                : 'Enviar email'
            }

          </button>

          {
            success && (

          <div className="
            text-green-600
            font-medium
            bg-green-50
            border
            border-green-200
            rounded-xl
            px-4
            py-3
          ">

            Email enviado correctamente.

          </div>
            )
          }

        </form>

        <section className="xl:col-span-2 w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-[#18375D]">Campañas · contactos y plantillas</h2>
          <p className="mt-1 text-sm text-slate-600">Carga las fichas solares o importa un Excel/CSV. Revisa los destinatarios antes de enviar.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={loadSolarLeads} className="rounded-lg bg-[#18375D] px-4 py-2 text-sm font-medium text-white">Cargar fichas solares (99)</button>
            <label className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700">Importar Excel / CSV
              <input type="file" accept=".xlsx,.xls,.csv" onChange={importCampaignFile} className="hidden" />
            </label>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <input value={campaignSubject} onChange={e => setCampaignSubject(e.target.value)} placeholder="Asunto de campaña" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <textarea value={campaignMessage} onChange={e => setCampaignMessage(e.target.value)} placeholder="Mensaje común (si se deja vacío, se utiliza la plantilla comercial actual)" rows={3} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          {campaignSource === 'solar' && campaignRows.length > 0 && <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(230px,0.8fr)_minmax(0,1.5fr)]">
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-medium text-slate-700">Buscar y seleccionar ficha</label>
              <input value={campaignSearch} onChange={e => setCampaignSearch(e.target.value)} placeholder="Buscar empresa o código…" className="mb-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              <div className="max-h-72 overflow-auto rounded-lg border border-slate-200">
                {campaignRows.map((row, i) => ({...row, index:i})).filter(row => (row.name+' '+row.id).toLocaleLowerCase('es').includes(campaignSearch.toLocaleLowerCase('es'))).map(row => <button type="button" key={row.id} onClick={() => setCampaignSelected(row.index)} className={`block w-full border-b border-slate-100 px-3 py-2 text-left text-sm hover:bg-slate-50 ${campaignSelected===row.index?'bg-blue-50 text-[#18375D] font-semibold':''}`}><span className="block">{row.name}</span><span className="text-xs text-slate-500">{row.id} · {row.email}</span></button>)}
              </div>
            </div>
            {campaignRows[campaignSelected] && <div className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-sm text-[#18375D]">Editar ficha individual</strong><span className="text-xs text-slate-500">{campaignRows[campaignSelected].approach}</span></div>
              <label className="block text-xs font-medium text-slate-600">Asunto<input value={campaignRows[campaignSelected].subject || ''} onChange={e => updateCampaignRow(campaignSelected,{subject:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
              <label className="block text-xs font-medium text-slate-600">Titular del correo<input value={campaignRows[campaignSelected].headline || ''} onChange={e => updateCampaignRow(campaignSelected,{headline:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
              <label className="block text-xs font-medium text-slate-600">Texto del mensaje<textarea rows={10} value={campaignRows[campaignSelected].message || ''} onChange={e => updateCampaignRow(campaignSelected,{message:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></label>
              <p className="text-xs leading-relaxed text-amber-800">{campaignRows[campaignSelected].caution}</p>
              <button type="button" onClick={() => {const row=campaignRows[campaignSelected];const next={...campaignEdits,[row.id]:{subject:row.subject,headline:row.headline,body:row.message}};setCampaignEdits(next);localStorage.setItem('arcoplaza-solar-editor-v4',JSON.stringify(next));setCampaignResult('Cambios guardados en este navegador para esta ficha.')}} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium">Guardar cambios de esta ficha</button>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={copySolarRich} className="rounded-lg bg-[#18375D] px-3 py-2 text-xs font-semibold text-white">Copiar correo con diseño</button>
                <button type="button" onClick={copySolarSubject} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium">Copiar asunto</button>
                <button type="button" onClick={downloadSolarHtml} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium">Guardar correo HTML</button>
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <div className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">Vista previa · diseño solar original</div>
                <iframe title="Vista previa del correo solar" srcDoc={solarPreviewHtml} className="block h-[760px] w-full bg-white" />
              </div>
            </div>}
          </div>}
          <div className="mt-4 max-h-64 overflow-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[620px] text-left text-xs">
              <thead className="sticky top-0 bg-slate-50"><tr><th className="p-2">Empresa / contacto</th><th className="p-2">Email</th><th className="p-2">Estado</th></tr></thead>
              <tbody>{campaignRows.map((row, i) => <tr key={i} onClick={() => setCampaignSelected(i)} className={`cursor-pointer border-t border-slate-100 ${campaignSelected===i?'bg-blue-50':''}`}><td className="p-2">{row.name || '—'}</td><td className="p-2">{row.email}</td><td className="p-2">{row.status || 'Pendiente de revisión'}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">{campaignRows.length} destinatarios cargados. El Excel debe incluir una columna de email/correo/mail y, opcionalmente, empresa o nombre.</p>
          <label className="mt-4 flex items-start gap-2 text-xs text-slate-600"><input type="checkbox" checked={campaignChecked} onChange={e => setCampaignChecked(e.target.checked)} className="mt-0.5" /> He revisado la lista, la legitimidad del contacto y las exclusiones aplicables. Confirmo que estos destinatarios pueden recibir esta comunicación.</label>
          <button type="button" disabled={!campaignChecked || !campaignRows.length || campaignSending} onClick={sendCampaign} className="mt-4 rounded-lg bg-[#18375D] px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">{campaignSending ? 'Enviando campaña…' : `Enviar campaña a ${campaignRows.length} contactos`}</button>
          {campaignResult && <p className="mt-3 text-sm text-slate-700">{campaignResult}</p>}
        </section>

        <div
          className="
            border
            border-gray-200
            rounded-2xl
            overflow-hidden
            bg-white
            shadow-sm
            lg:border-0
            lg:rounded-none
            lg:bg-transparent
            lg:shadow-none
            lg:overflow-visible
          "
        >

          <div className="
            px-16
            py-4
            border-b
            border-gray-200
            font-medium
            lg:hidden
          ">
            Preview email
          </div>

          
          {/* Keep the previous component mounted but hidden while the shared
              email HTML becomes the only preview and sending source. */}
          <div className="hidden" aria-hidden="true">
            <DesktopEmailPreview
              clientName={clientName}
              finalMessage={finalMessage}
              marketPrice={
                marketPrice ||
                (
                  marketPriceLoading
                    ? '...'
                    : '--'
                )
              }
              marketComment={marketComment}
            />
          </div>

          <iframe
            title="email-preview"
            srcDoc={previewHtml}
            className="block w-full h-[1600px] lg:h-[1120px] border-0 bg-white"
          />


        </div>

      </div>

    </div>

  </>

)
}
