'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

type Lang = 'en' | 'es';

interface ProductItem {
  id: string;
  category: 'pelagic' | 'shellfish';
  nameEn: string;
  nameEs: string;
  scientific: string;
  formatsEn: string;
  formatsEs: string;
  complianceEn: string;
  complianceEs: string;
  schedule: Array<number>;
}

export default function Home() {
  const params = useParams();
  const router = useRouter();
  const rawLocale = typeof params?.locale === 'string' ? params.locale : 'en';
  const initialLang: Lang = rawLocale === 'es' ? 'es' : 'en';

  const [lang, setLang] = useState<Lang>(initialLang);
  const [activeCategory, setActiveCategory] = useState<'all' | 'pelagic' | 'shellfish'>('all');
  const [quoteType, setQuoteType] = useState<'trading' | 'logistics'>('trading');

  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    email: '',
    country: '',
    species: 'Chilean Blue Mussels / Choritos (Mytilus chilensis)',
    format: 'IQF Meat / Half-Shell / Vac-Pack',
    volume: '1 x 40ft High Cube Reefer FCL',
    incoterm: 'CIF Destination Port',
    serviceType: 'Ocean Reefer Freight + Customs Clearance Chile',
    originDest: '',
    notes: '',
  });

  const switchLanguage = (targetLang: Lang) => {
    setLang(targetLang);
    try {
      router.push(`/${targetLang}`);
    } catch {
      // Fallback handled by state
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject =
      quoteType === 'trading'
        ? `[Seafood Trading RFQ] ${formData.company} - ${formData.species}`
        : `[Logistics & Comex RFQ] ${formData.company} - ${formData.serviceType}`;

    const body =
      quoteType === 'trading'
        ? `Company: ${formData.company}\nContact: ${formData.contactName}\nEmail: ${formData.email}\nCountry / Port: ${formData.country}\n\n--- SEAFOOD TRADING REQUEST ---\nSpecies: ${formData.species}\nFormat & Specs: ${formData.format}\nEstimated Volume: ${formData.volume}\nPreferred Incoterm: ${formData.incoterm}\nNotes: ${formData.notes}`
        : `Company: ${formData.company}\nContact: ${formData.contactName}\nEmail: ${formData.email}\nCountry / Port: ${formData.country}\n\n--- LOGISTICS & COMEX REQUEST ---\nService Required: ${formData.serviceType}\nOrigin / Destination: ${formData.originDest}\nCargo Details: ${formData.notes}`;

    window.location.href = `mailto:ventas@andescontinental.cl?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const whatsappUrl = 'https://' + 'wa.me/56977452483';

  const copy = {
    en: {
      nav: {
        home: 'Home',
        trading: 'Seafood Trading',
        seasonality: 'Seasonality',
        logistics: 'Logistics & Comex',
        quote: 'Request a Quote',
      },
      hero: {
        badge: 'CHILEAN SEAFOOD EXPORTER & END-TO-END LOGISTICS',
        title: 'Direct Chilean Seafood Supply & Global Cold Chain Logistics',
        subtitle:
          'We bridge EU-approved Chilean processing plants with high-volume international importers. Seasonal pelagic and shellfish supply tailored to your specifications, backed by full origin-to-destination logistics.',
        ctaTrading: 'Explore Seafood Catalog',
        ctaLogistics: 'Logistics & Comex Services',
        trust1: 'EU-Approved Processing Plants (SERNAPESCA)',
        trust2: 'Custom Specs & Private Label (OEM)',
        trust3: 'Full Reefer Chain & Customs Clearance',
      },
      pillars: {
        heading: 'Two Integrated Divisions, One Reliable Partner in Chile',
        subheading:
          'Whether you need to source container-load seafood directly from Chile or manage complex refrigerated cargo, our team controls every link of the chain.',
        card1Title: 'International Seafood Trading',
        card1Desc:
          'Direct commercial representation of certified Chilean processing plants. We supply frozen pelagic fish and bivalve molluscs in bulk or customized retail and foodservice formats according to buyer specifications.',
        card1Points: [
          'Seasonal volume sourcing (FCL 20ft / 40ft Reefer)',
          'Tailor-made cuts, glazing, and packaging',
          'Pre-shipment quality inspection in Chile',
        ],
        card2Title: 'Foreign Trade & Cold Chain Logistics',
        card2Desc:
          'Years of operational expertise in Chilean ports (Valparaiso, San Antonio, Coronel, Puerto Montt). We handle inland transport, customs brokerage, sanitary certification, and international freight.',
        card2Points: [
          'End-to-end Reefer & Dry container management',
          'Licensed Customs Brokerage & SERNAPESCA filings',
          'Flexible FOB, CFR, and CIF delivery terms',
        ],
      },
      catalog: {
        badge: 'EXPORT PORTFOLIO',
        title: 'Chilean Seafood Products',
        subtitle:
          'All products are processed in EU-authorized facilities and packed according to client technical specifications and target market regulations.',
        filterAll: 'All Species',
        filterPelagic: 'Pelagic Fish',
        filterShellfish: 'Shellfish & Molluscs',
        specsLabel: 'Available Formats:',
        originLabel: 'Origin & Compliance:',
        ctaProduct: 'Request Spec Sheet & Quote',
      },
      seasonality: {
        badge: 'SUPPLY PLANNING',
        title: 'Chilean Harvest & Availability Calendar',
        subtitle:
          'Plan your quarterly and annual procurement programs around natural fishing and harvesting windows in Chile (subject to official biological closures).',
        colSpecies: 'Species',
        months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        legendHigh: 'Peak Availability',
        legendMed: 'Moderate / Frozen Stock',
        legendClosed: 'Biological Closure / Low',
      },
      logisticsSection: {
        badge: 'OPERATIONAL BACKBONE',
        title: 'End-to-End Foreign Trade & Logistics',
        subtitle:
          'Our trading operations rely on our in-house logistics division—ensuring zero cold-chain breaks and seamless customs clearance from Chile to Europe, Asia, and the Americas.',
        items: [
          {
            title: 'Reefer & Cold Chain Control',
            desc: 'Continuous temperature monitoring (-18C to -25C) from southern Chilean processing plants to port of discharge.',
          },
          {
            title: 'Customs & Sanitary Documentation',
            desc: 'Full management of SERNAPESCA health certificates, Catch Certificates, Chile-EU Trade Agreement origin proofs, and B/L.',
          },
          {
            title: 'Multimodal & Ocean Freight',
            desc: 'Direct coordination of refrigerated trucking, port consolidation, and competitive ocean freight contracts with major shipping lines.',
          },
          {
            title: '24/7 Operational Desk in Chile',
            desc: 'Based in Vina del Mar / Valparaiso, providing real-time shipment tracking and immediate contingency resolution.',
          },
        ],
      },
      quoteSection: {
        badge: 'B2B INQUIRIES',
        title: 'Start a Commercial or Logistics Operation',
        subtitle:
          'Select your area of interest below. Our commercial desk in Chile responds within 24 business hours.',
        tabTrading: 'Buy Seafood (Trading RFQ)',
        tabLogistics: 'Logistics & Comex Quote',
        company: 'Company Name *',
        contactName: 'Contact Person & Title *',
        email: 'Corporate Email *',
        country: 'Country / Destination Port *',
        species: 'Species of Interest',
        format: 'Required Format / Specs',
        volume: 'Estimated Volume',
        incoterm: 'Preferred Incoterm',
        serviceType: 'Logistics Service Required',
        originDest: 'Origin & Destination',
        notes: 'Technical Specifications / Additional Notes',
        submit: 'Send Inquiry to ventas@andescontinental.cl',
      },
      footer: {
        desc: 'Chilean Seafood Trading & International Logistics Solutions. Connecting certified Chilean supply with global markets.',
        address: 'Renaca Norte 265, Office 510, Vina del Mar, Valparaiso, Chile',
        hours: '24/7 Operational Support',
        rights: '© 2026 Andes Continental. All rights reserved.',
      },
    },
    es: {
      nav: {
        home: 'Inicio',
        trading: 'Seafood Trading',
        seasonality: 'Estacionalidad',
        logistics: 'Logística & Comex',
        quote: 'Cotizar',
      },
      hero: {
        badge: 'EXPORTACIÓN DE PRODUCTOS DEL MAR Y LOGÍSTICA INTEGRAL',
        title: 'Suministro Directo de Productos del Mar de Chile y Logística Global',
        subtitle:
          'Conectamos plantas procesadoras chilenas habilitadas para la UE con importadores internacionales de volumen. Oferta estacional de pelágicos y moluscos según especificaciones del cliente, respaldada por gestión logística integral de origen a destino.',
        ctaTrading: 'Ver Catálogo Seafood',
        ctaLogistics: 'Servicios Logísticos y Comex',
        trust1: 'Plantas Habilitadas UE (SERNAPESCA)',
        trust2: 'Formatos a Medida y Marca Propia',
        trust3: 'Cadena de Frío Reefer y Aduana',
      },
      pillars: {
        heading: 'Dos Áreas Integradas, Un Solo Socio Estratégico en Chile',
        subheading:
          'Ya sea que busque abastecerse por contenedores de productos del mar chilenos o coordinar operaciones complejas de carga refrigerada, controlamos toda la cadena.',
        card1Title: 'Trading Internacional de Productos del Mar',
        card1Desc:
          'Representación comercial directa de plantas procesadoras certificadas en Chile. Suministramos pescados pelágicos y moluscos bivalvos congelados a granel o en formatos personalizados según ficha técnica del comprador.',
        card1Points: [
'Abastecimiento estacional en volumen (FCL 20 / 40 Reefer)',
'Cortes, glaseo y empaque según especificación del cliente',
'Inspección de calidad previa al embarque en Chile',
],
card2Title: 'Comercio Exterior y Logística de Cadena de Frío',
card2Desc:
'Años de experiencia operativa en los principales puertos de Chile (Valparaíso, San Antonio, Coronel, Puerto Montt). Gestionamos transporte terrestre, agenciamiento aduanero, certificación sanitaria y flete internacional.',
card2Points: [
'Gestión integral de contenedores Reefer y carga seca',
'Agente de Aduana y tramitación sanitaria SERNAPESCA',
'Flexibilidad de entrega en términos FOB, CFR y CIF',
],
},
catalog: {
badge: 'PORTAFOLIO DE EXPORTACIÓN',
title: 'Productos del Mar de Chile',
subtitle:
'Todos nuestros productos se procesan en plantas autorizadas para exportación y se elaboran bajo los requerimientos técnicos y de empaque de cada cliente.',
filterAll: 'Todas las Especies',
filterPelagic: 'Pescados Pelágicos',
filterShellfish: 'Moluscos y Mariscos',
specsLabel: 'Formatos Disponibles:',
originLabel: 'Origen y Certificación:',
ctaProduct: 'Solicitar Ficha Técnica y Cotización',
},
seasonality: {
badge: 'PLANIFICACIÓN DE COMPRA',
title: 'Calendario de Estacionalidad y Disponibilidad en Chile',
subtitle:
'Planifique sus programas de compra trimestrales o anuales según las ventanas naturales de captura y cosecha en Chile (sujeto a vedas biológicas oficiales).',
colSpecies: 'Especie',
months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
legendHigh: 'Disponibilidad Alta',
legendMed: 'Moderada / Stock Congelado',
legendClosed: 'Veda Biológica / Baja',
},
logisticsSection: {
badge: 'RESPALDO OPERATIVO',
title: 'Comercio Exterior y Logística de Origen a Destino',
subtitle:
'Nuestra división de trading se apoya en nuestra estructura logística propia, asegurando continuidad de cadena de frío y cumplimiento documental desde Chile hacia Europa, Asia y América.',
items: [
{
title: 'Control Reefer y Cadena de Frío',
desc: 'Monitoreo continuo de temperatura (-18C a -25C) desde plantas procesadoras en Chile hasta el puerto de destino.',
},
{
title: 'Aduana y Documentación Sanitaria',
desc: 'Gestión completa de certificados sanitarios SERNAPESCA, Certificados de Captura, prueba de origen Acuerdo Chile-UE y B/L.',
},
{
title: 'Transporte Multimodal y Marítimo',
desc: 'Coordinación terrestre refrigerada, consolidación portuaria y contratos competitivos con navieras globales.',
},
{
title: 'Soporte Operativo 24/7 en Chile',
desc: 'Base operativa en Viña del Mar / Valparaíso con seguimiento en tiempo real y resolución inmediata de contingencias.',
},
],
},
quoteSection: {
badge: 'CONTACTO COMERCIAL B2B',
title: 'Inicie una Operación Comercial o Logística',
subtitle:
'Seleccione el área de su interés. Nuestro equipo comercial en Chile responde en menos de 24 horas hábiles.',
tabTrading: 'Comprar Productos del Mar (Trading)',
tabLogistics: 'Cotizar Logística / Comex',
company: 'Nombre de la Empresa *',
contactName: 'Persona de Contacto y Cargo *',
email: 'Correo Corporativo *',
country: 'País / Puerto de Destino *',
species: 'Especie de Interés',
format: 'Formato / Especificación Requerida',
volume: 'Volumen Estimado',
incoterm: 'Incoterm Preferido',
serviceType: 'Servicio Logístico Requerido',
originDest: 'Origen y Destino',
notes: 'Especificaciones Técnicas / Comentarios',
submit: 'Enviar Solicitud a ventas@andescontinental.cl',
},
footer: {
desc: 'Comercialización Internacional de Productos del Mar y Soluciones Logísticas desde Chile. Conectando oferta certificada con mercados globales.',
address: 'Reñaca Norte 265, Of. 510, Viña del Mar, Valparaíso, Chile',
hours: 'Soporte Operativo 24/7',
rights: '© 2026 Andes Continental. Todos los derechos reservados.',
},
},
};
const t = copy[lang];
const products: Array<ProductItem> = [
{
id: 'mussels',
category: 'shellfish',
nameEn: 'Chilean Blue Mussels (Choritos)',
nameEs: 'Mejillón Chileno (Chorito)',
scientific: 'Mytilus chilensis',
formatsEn: 'IQF Cooked Meat, Half-Shell, Whole Vacuum-Packed (Retail & Bulk)',
formatsEs: 'Carne Cocida IQF, Media Concha, Entero Cocido al Vacío (Granel y Retail)',
complianceEn: 'EU-Approved Harvest Zones · ASC / BRCGS Plants Available',
complianceEs: 'Zonas Autorizadas UE · Plantas con Certificación ASC / BRCGS',
schedule: Array.of(2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2),
},
{
id: 'scallops',
category: 'shellfish',
nameEn: 'Chilean Scallops (Ostiones)',
nameEs: 'Ostión del Norte',
scientific: 'Argopecten purpuratus',
formatsEn: 'IQF Roe-On / Roe-Off Meat, Half-Shell (Sizes 10/20, 20/30, 30/40)',
formatsEs: 'Carne IQF con/sin Coral, Media Concha (Calibres 10/20, 20/30, 30/40)',
complianceEn: 'EU-Approved Aquaculture · Custom Glazing & Master Cartons',
complianceEs: 'Cultivo Autorizado UE · Glaseo y Cajas Master a Medida',
schedule: Array.of(2, 2, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2),
},
{
id: 'oysters',
category: 'shellfish',
nameEn: 'Pacific & Chilean Oysters',
nameEs: 'Ostra Japonesa y Chilena',
scientific: 'Crassostrea gigas / Ostrea chilensis',
formatsEn: 'Frozen Half-Shell, IQF Oyster Meat, Fresh Air-Freight (On Request)',
formatsEs: 'Media Concha Congelada, Carne IQF, Fresca Aérea (A Pedido)',
complianceEn: 'Strict Biotoxin Monitoring · EU Health Certified',
complianceEs: 'Control Estricto de Biotoxinas · Certificación Sanitaria UE',
schedule: Array.of(1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1),
},
{
id: 'jack-mackerel',
category: 'pelagic',
nameEn: 'Chilean Jack Mackerel (Jurel)',
nameEs: 'Jurel Chileno',
scientific: 'Trachurus murphyi',
formatsEn: 'Whole Round BQF, H&G (Headed & Gutted), Fillets, Canning Raw Material',
formatsEs: 'Entero Congelado en Bloque (BQF), H&G, Filetes, Materia Prima Conservas',
complianceEn: 'MSC Certified Fisheries Available · High-Volume Industrial Supply',
complianceEs: 'Pesquerías Certificadas MSC Disponibles · Suministro Industrial en Volumen',
schedule: Array.of(2, 2, 2, 2, 2, 2, 1, 1, 0, 0, 1, 2),
},
{
id: 'sardine',
category: 'pelagic',
nameEn: 'Chilean & Fuegian Sardine',
nameEs: 'Sardina Común y Austral',
scientific: 'Strangomera bentincki / Sprattus fuegensis',
formatsEn: 'Whole Frozen Block (BQF), H&G, Custom Grading for Canning & Processing',
formatsEs: 'Entero Congelado en Bloque (BQF), H&G, Calibres para Industria Conservera',
complianceEn: 'EU-Approved Plants · Traceable Quota Management',
complianceEs: 'Plantas Habilitadas UE · Trazabilidad y Control de Cuotas',
schedule: Array.of(0, 1, 2, 2, 2, 2, 1, 0, 0, 1, 2, 1),
},
{
id: 'chub-mackerel',
category: 'pelagic',
nameEn: 'Chub Mackerel (Caballa)',
nameEs: 'Caballa',
scientific: 'Scomber japonicus',
formatsEn: 'Whole Round Frozen, H&G, Fillets (Customized Packaging & Weight)',
formatsEs: 'Entero Congelado, H&G, Filetes (Empaque y Gramaje Personalizado)',
complianceEn: 'EU Sanitary Compliance · BRCGS / HACCP Certified Facilities',
complianceEs: 'Cumplimiento Sanitario UE · Plantas Certificadas BRCGS / HACCP',
schedule: Array.of(2, 2, 2, 2, 1, 1, 1, 0, 0, 1, 2, 2),
},
];
const filteredProducts =
activeCategory === 'all'
? products
: products.filter((p) => p.category === activeCategory);
return React.createElement(
'div',
{ className: 'min-h-screen bg-slate-50 text-slate-900 font-sans' },
React.createElement(
'div',
{ className: 'bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2' },
React.createElement(
'div',
{ className: 'flex items-center gap-4' },
React.createElement('span', null, 'Viña del Mar / Valparaíso, Chile'),
React.createElement(
'a',
{ href: 'mailto:ventas@andescontinental.cl', className: 'hover:text-white transition' },
'ventas@andescontinental.cl'
)
),
React.createElement(
'div',
{ className: 'flex items-center gap-4' },
React.createElement(
'a',
{
href: whatsappUrl,
target: '_blank',
rel: 'noopener noreferrer',
className: 'text-emerald-400 hover:text-emerald-300 font-medium transition',
},
'WhatsApp: +56 9 7745 2483'
),
React.createElement(
'div',
{ className: 'flex items-center bg-slate-800 rounded p-0.5' },
React.createElement(
'button',
{
type: 'button',
onClick: () => switchLanguage('en'),
className: px-2 py-0.5 rounded text-xs font-semibold transition ${ lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white' },
},
'EN'
),
React.createElement(
'button',
{
type: 'button',
onClick: () => switchLanguage('es'),
className: px-2 py-0.5 rounded text-xs font-semibold transition ${ lang === 'es' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white' },
},
'ES'
)
)
)
)
),
React.createElement(
'div',
{ className: 'sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between' },
React.createElement(
'a',
{ href: '#home', className: 'flex items-center gap-3' },
React.createElement('img', {
src: '/logonuevo.png',
alt: 'Andes Continental',
className: 'h-12 w-auto object-contain',
})
),
React.createElement(
'div',
{ className: 'hidden md:flex items-center gap-8 text-sm font-medium text-slate-700' },
React.createElement('a', { href: '#home', className: 'hover:text-blue-700 transition' }, t.nav.home),
React.createElement('a', { href: '#trading', className: 'hover:text-blue-700 transition' }, t.nav.trading),
React.createElement('a', { href: '#seasonality', className: 'hover:text-blue-700 transition' }, t.nav.seasonality),
React.createElement('a', { href: '#logistics', className: 'hover:text-blue-700 transition' }, t.nav.logistics)
),
React.createElement(
'div',
{ className: 'flex items-center gap-3' },
React.createElement(
'a',
{
href: '#quote',
className: 'bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition',
},
t.nav.quote
)
)
)
),
React.createElement(
'div',
{
id: 'home',
className: 'relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-20 lg:py-28 overflow-hidden',
},
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10' },
React.createElement(
'div',
{ className: 'max-w-3xl' },
React.createElement(
'span',
{ className: 'inline-block bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-full mb-6' },
t.hero.badge
),
React.createElement(
'h1',
{ className: 'text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6' },
t.hero.title
),
React.createElement(
'p',
{ className: 'text-lg sm:text-xl text-slate-300 leading-relaxed mb-10' },
t.hero.subtitle
),
React.createElement(
'div',
{ className: 'flex flex-col sm:flex-row gap-4 mb-12' },
React.createElement(
'a',
{
href: '#trading',
className: 'bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-4 rounded-xl text-center shadow-lg transition',
},
${t.hero.ctaTrading} ->
),
React.createElement(
'a',
{
href: '#logistics',
className: 'bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-4 rounded-xl text-center backdrop-blur transition',
},
t.hero.ctaLogistics
)
),
React.createElement(
'div',
{ className: 'grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-sm text-slate-200' },
React.createElement('div', { className: 'flex items-center gap-2' }, React.createElement('span', { className: 'text-emerald-400 font-bold' }, '✓'), React.createElement('span', null, t.hero.trust1)),
React.createElement('div', { className: 'flex items-center gap-2' }, React.createElement('span', { className: 'text-emerald-400 font-bold' }, '✓'), React.createElement('span', null, t.hero.trust2)),
React.createElement('div', { className: 'flex items-center gap-2' }, React.createElement('span', { className: 'text-emerald-400 font-bold' }, '✓'), React.createElement('span', null, t.hero.trust3))
)
)
)
),
React.createElement(
'div',
{ className: 'py-20 bg-white border-b border-slate-200' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
React.createElement(
'div',
{ className: 'text-center max-w-3xl mx-auto mb-14' },
React.createElement('h2', { className: 'text-3xl sm:text-4xl font-bold text-slate-900 mb-4' }, t.pillars.heading),
React.createElement('p', { className: 'text-slate-600 text-lg' }, t.pillars.subheading)
),
React.createElement(
'div',
{ className: 'grid md:grid-cols-2 gap-8' },
React.createElement(
'div',
{ className: 'bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-10 shadow-sm hover:shadow-md transition' },
React.createElement('div', { className: 'inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-lg text-xs font-extrabold tracking-wider mb-6' }, 'SEAFOOD TRADING'),
React.createElement('h3', { className: 'text-2xl font-bold text-slate-900 mb-3' }, t.pillars.card1Title),
React.createElement('p', { className: 'text-slate-600 leading-relaxed mb-6' }, t.pillars.card1Desc),
React.createElement(
'ul',
{ className: 'space-y-3 text-sm font-medium text-slate-800' },
t.pillars.card1Points.map((pt, i) =>
React.createElement(
'li',
{ key: i, className: 'flex items-start gap-2.5' },
React.createElement('span', { className: 'text-blue-600 font-bold' }, '•'),
React.createElement('span', null, pt)
)
)
)
),
React.createElement(
'div',
{ className: 'bg-slate-50 border border-slate-200 rounded-2xl p-8 lg:p-10 shadow-sm hover:shadow-md transition' },
React.createElement('div', { className: 'inline-block px-3 py-1 bg-sky-100 text-sky-800 rounded-lg text-xs font-extrabold tracking-wider mb-6' }, 'LOGISTICS & COMEX'),
React.createElement('h3', { className: 'text-2xl font-bold text-slate-900 mb-3' }, t.pillars.card2Title),
React.createElement('p', { className: 'text-slate-600 leading-relaxed mb-6' }, t.pillars.card2Desc),
React.createElement(
'ul',
{ className: 'space-y-3 text-sm font-medium text-slate-800' },
t.pillars.card2Points.map((pt, i) =>
React.createElement(
'li',
{ key: i, className: 'flex items-start gap-2.5' },
React.createElement('span', { className: 'text-sky-600 font-bold' }, '•'),
React.createElement('span', null, pt)
)
)
)
)
)
)
),
React.createElement(
'div',
{ id: 'trading', className: 'py-20 bg-slate-50' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
React.createElement(
'div',
{ className: 'flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6' },
React.createElement(
'div',
{ className: 'max-w-2xl' },
React.createElement('span', { className: 'text-blue-700 font-bold text-xs uppercase tracking-wider' }, t.catalog.badge),
React.createElement('h2', { className: 'text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-3' }, t.catalog.title),
React.createElement('p', { className: 'text-slate-600' }, t.catalog.subtitle)
),
React.createElement(
'div',
{ className: 'flex flex-wrap gap-2' },
React.createElement(
'button',
{
type: 'button',
onClick: () => setActiveCategory('all'),
className: px-4 py-2 rounded-lg text-sm font-semibold transition ${ activeCategory === 'all' ? 'bg-blue-800 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100' },
},
t.catalog.filterAll
),
React.createElement(
'button',
{
type: 'button',
onClick: () => setActiveCategory('pelagic'),
className: px-4 py-2 rounded-lg text-sm font-semibold transition ${ activeCategory === 'pelagic' ? 'bg-blue-800 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100' },
},
t.catalog.filterPelagic
),
React.createElement(
'button',
{
type: 'button',
onClick: () => setActiveCategory('shellfish'),
className: px-4 py-2 rounded-lg text-sm font-semibold transition ${ activeCategory === 'shellfish' ? 'bg-blue-800 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100' },
},
t.catalog.filterShellfish
)
)
),
React.createElement(
'div',
{ className: 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' },
filteredProducts.map((product) =>
React.createElement(
'div',
{
key: product.id,
className: 'bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition',
},
React.createElement(
'div',
null,
React.createElement(
'div',
{ className: 'flex items-center justify-between gap-2 mb-3' },
React.createElement(
'span',
{ className: 'text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-blue-50 text-blue-800' },
product.category === 'pelagic' ? t.catalog.filterPelagic : t.catalog.filterShellfish
),
React.createElement('span', { className: 'text-xs italic text-slate-500' }, product.scientific)
),
React.createElement('h3', { className: 'text-xl font-bold text-slate-900 mb-4' }, lang === 'en' ? product.nameEn : product.nameEs),
React.createElement(
'div',
{ className: 'space-y-3 text-sm text-slate-600 mb-6' },
React.createElement(
'div',
null,
React.createElement('span', { className: 'font-semibold text-slate-800 block' }, t.catalog.specsLabel),
React.createElement('span', null, lang === 'en' ? product.formatsEn : product.formatsEs)
),
React.createElement(
'div',
null,
React.createElement('span', { className: 'font-semibold text-slate-800 block' }, t.catalog.originLabel),
React.createElement('span', { className: 'text-emerald-700 font-medium' }, lang === 'en' ? product.complianceEn : product.complianceEs)
)
)
),
React.createElement(
'a',
{
href: '#quote',
onClick: () => {
setQuoteType('trading');
setFormData((prev) => ({
...prev,
species: ${product.nameEn} (${product.scientific}),
}));
},
className: 'block w-full text-center bg-slate-900 hover:bg-blue-800 text-white text-sm font-semibold py-3 rounded-xl transition',
},
t.catalog.ctaProduct
)
)
)
)
)
),
React.createElement(
'div',
{ id: 'seasonality', className: 'py-20 bg-white border-y border-slate-200' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
React.createElement(
'div',
{ className: 'max-w-3xl mb-10' },
React.createElement('span', { className: 'text-blue-700 font-bold text-xs uppercase tracking-wider' }, t.seasonality.badge),
React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mt-2 mb-3' }, t.seasonality.title),
React.createElement('p', { className: 'text-slate-600' }, t.seasonality.subtitle)
),
React.createElement(
'div',
{ className: 'overflow-x-auto rounded-2xl border border-slate-200 shadow-sm' },
React.createElement(
'div',
{ className: 'min-w-[820px]' },
React.createElement(
'div',
{
className: 'grid bg-slate-900 text-white text-sm font-semibold py-4 px-5',
style: { gridTemplateColumns: '240px repeat(12, minmax(0, 1fr))' },
},
React.createElement('div', null, t.seasonality.colSpecies),
t.seasonality.months.map((m) => React.createElement('div', { key: m, className: 'text-center' }, m))
),
products.map((p) =>
React.createElement(
'div',
{
key: p.id,
className: 'grid items-center border-t border-slate-200 py-3.5 px-5 hover:bg-slate-50 text-sm',
style: { gridTemplateColumns: '240px repeat(12, minmax(0, 1fr))' },
},
React.createElement(
'div',
{ className: 'font-semibold text-slate-900 pr-3' },
React.createElement('div', null, lang === 'en' ? p.nameEn : p.nameEs),
React.createElement('div', { className: 'text-xs font-normal italic text-slate-500' }, p.scientific)
),
p.schedule.map((level, idx) =>
React.createElement(
'div',
{ key: idx, className: 'flex justify-center' },
React.createElement('span', {
className: inline-block w-6 h-6 rounded-md ${ level === 2 ? 'bg-emerald-500' : level === 1 ? 'bg-amber-300' : 'bg-slate-200' },
})
)
)
)
)
)
),
React.createElement(
'div',
{ className: 'flex flex-wrap items-center gap-6 mt-5 text-xs font-medium text-slate-600' },
React.createElement('div', { className: 'flex items-center gap-2' }, React.createElement('span', { className: 'w-4 h-4 rounded bg-emerald-500 inline-block' }), React.createElement('span', null, t.seasonality.legendHigh)),
React.createElement('div', { className: 'flex items-center gap-2' }, React.createElement('span', { className: 'w-4 h-4 rounded bg-amber-300 inline-block' }), React.createElement('span', null, t.seasonality.legendMed)),
React.createElement('div', { className: 'flex items-center gap-2' }, React.createElement('span', { className: 'w-4 h-4 rounded bg-slate-200 inline-block' }), React.createElement('span', null, t.seasonality.legendClosed))
)
)
),
React.createElement(
'div',
{ id: 'logistics', className: 'py-20 bg-slate-900 text-white' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
React.createElement(
'div',
{ className: 'max-w-3xl mb-14' },
React.createElement('span', { className: 'text-sky-400 font-bold text-xs uppercase tracking-wider' }, t.logisticsSection.badge),
React.createElement('h2', { className: 'text-3xl sm:text-4xl font-bold mt-2 mb-4' }, t.logisticsSection.title),
React.createElement('p', { className: 'text-slate-300 text-lg' }, t.logisticsSection.subtitle)
),
React.createElement(
'div',
{ className: 'grid sm:grid-cols-2 lg:grid-cols-4 gap-6' },
t.logisticsSection.items.map((item, idx) =>
React.createElement(
'div',
{ key: idx, className: 'bg-slate-800/80 border border-slate-700 rounded-2xl p-6 hover:border-sky-500/50 transition' },
React.createElement('div', { className: 'text-sky-400 font-bold text-lg mb-2' }, 0${idx + 1}.),
React.createElement('h3', { className: 'text-lg font-bold text-white mb-2' }, item.title),
React.createElement('p', { className: 'text-sm text-slate-300 leading-relaxed' }, item.desc)
)
)
)
)
),
React.createElement(
'div',
{ id: 'quote', className: 'py-20 bg-slate-50' },
React.createElement(
'div',
{ className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8' },
React.createElement(
'div',
{ className: 'text-center mb-10' },
React.createElement('span', { className: 'text-blue-700 font-bold text-xs uppercase tracking-wider' }, t.quoteSection.badge),
React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mt-2 mb-3' }, t.quoteSection.title),
React.createElement('p', { className: 'text-slate-600' }, t.quoteSection.subtitle)
),
React.createElement(
'div',
{ className: 'bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden' },
React.createElement(
'div',
{ className: 'grid grid-cols-2 border-b border-slate-200' },
React.createElement(
'button',
{
type: 'button',
onClick: () => setQuoteType('trading'),
className: py-4 px-4 text-sm sm:text-base font-bold transition ${ quoteType === 'trading' ? 'bg-blue-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200' },
},
t.quoteSection.tabTrading
),
React.createElement(
'button',
{
type: 'button',
onClick: () => setQuoteType('logistics'),
className: py-4 px-4 text-sm sm:text-base font-bold transition ${ quoteType === 'logistics' ? 'bg-blue-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200' },
},
t.quoteSection.tabLogistics
)
),
React.createElement(
'form',
{ onSubmit: handleFormSubmit, className: 'p-6 sm:p-10 space-y-6' },
React.createElement(
'div',
{ className: 'grid sm:grid-cols-2 gap-6' },
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.company),
React.createElement('input', {
type: 'text',
required: true,
value: formData.company,
onChange: (e) => setFormData({ ...formData, company: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.contactName),
React.createElement('input', {
type: 'text',
required: true,
value: formData.contactName,
onChange: (e) => setFormData({ ...formData, contactName: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.email),
React.createElement('input', {
type: 'email',
required: true,
value: formData.email,
onChange: (e) => setFormData({ ...formData, email: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.country),
React.createElement('input', {
type: 'text',
required: true,
placeholder: 'e.g. Sweden / Gothenburg',
value: formData.country,
onChange: (e) => setFormData({ ...formData, country: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
)
),
quoteType === 'trading'
? React.createElement(
'div',
{ className: 'grid sm:grid-cols-2 gap-6 pt-2' },
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.species),
React.createElement('input', {
type: 'text',
value: formData.species,
onChange: (e) => setFormData({ ...formData, species: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.format),
React.createElement('input', {
type: 'text',
value: formData.format,
onChange: (e) => setFormData({ ...formData, format: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.volume),
React.createElement(
'select',
{
value: formData.volume,
onChange: (e) => setFormData({ ...formData, volume: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
},
React.createElement('option', { value: '1 x 20ft Reefer FCL' }, '1 x 20ft Reefer FCL'),
React.createElement('option', { value: '1 x 40ft High Cube Reefer FCL' }, '1 x 40ft High Cube Reefer FCL'),
React.createElement('option', { value: '2 - 5 Containers / Month (Contract)' }, '2 - 5 Containers / Month (Contract)'),
React.createElement('option', { value: '5+ Containers / Month (Program)' }, '5+ Containers / Month (Program)')
)
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.incoterm),
React.createElement(
'select',
{
value: formData.incoterm,
onChange: (e) => setFormData({ ...formData, incoterm: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
},
React.createElement('option', { value: 'CIF Destination Port' }, 'CIF Destination Port'),
React.createElement('option', { value: 'CFR Destination Port' }, 'CFR Destination Port'),
React.createElement('option', { value: 'FOB Chilean Port' }, 'FOB Chilean Port')
)
)
)
: React.createElement(
'div',
{ className: 'grid sm:grid-cols-2 gap-6 pt-2' },
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.serviceType),
React.createElement('input', {
type: 'text',
value: formData.serviceType,
onChange: (e) => setFormData({ ...formData, serviceType: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.originDest),
React.createElement('input', {
type: 'text',
placeholder: 'e.g. Valparaiso, Chile -> Gothenburg, Sweden',
value: formData.originDest,
onChange: (e) => setFormData({ ...formData, originDest: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
)
),
React.createElement(
'div',
null,
React.createElement('div', { className: 'text-sm font-semibold text-slate-700 mb-1.5' }, t.quoteSection.notes),
React.createElement('textarea', {
rows: 3,
value: formData.notes,
onChange: (e) => setFormData({ ...formData, notes: e.target.value }),
className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-600 outline-none',
})
),
React.createElement(
'button',
{
type: 'submit',
className: 'w-full bg-blue-800 hover:bg-blue-900 text-white font-bold py-4 rounded-xl shadow transition',
},
t.quoteSection.submit
)
)
)
)
),
React.createElement(
'div',
{ className: 'bg-slate-950 text-slate-400 py-14 border-t border-slate-800' },
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10' },
React.createElement(
'div',
null,
React.createElement('img', {
src: '/logonuevo.png',
alt: 'Andes Continental',
className: 'h-11 w-auto mb-4 brightness-0 invert',
}),
React.createElement('p', { className: 'text-sm leading-relaxed' }, t.footer.desc)
),
React.createElement(
'div',
null,
React.createElement('h4', { className: 'text-white font-bold mb-3' }, t.nav.quote),
React.createElement(
'ul',
{ className: 'space-y-2 text-sm' },
React.createElement('li', null, 'ventas@andescontinental.cl'),
React.createElement(
'li',
null,
React.createElement(
'a',
{
href: whatsappUrl,
target: '_blank',
rel: 'noopener noreferrer',
className: 'text-emerald-400 hover:underline',
},
'WhatsApp: +56 9 7745 2483'
)
),
React.createElement('li', null, t.footer.address),
React.createElement('li', null, t.footer.hours)
)
),
React.createElement(
'div',
null,
React.createElement('h4', { className: 'text-white font-bold mb-3' }, 'Divisions'),
React.createElement(
'ul',
{ className: 'space-y-2 text-sm' },
React.createElement('li', null, React.createElement('a', { href: '#trading', className: 'hover:text-white transition' }, • ${t.pillars.card1Title})),
React.createElement('li', null, React.createElement('a', { href: '#seasonality', className: 'hover:text-white transition' }, • ${t.nav.seasonality})),
React.createElement('li', null, React.createElement('a', { href: '#logistics', className: 'hover:text-white transition' }, • ${t.pillars.card2Title}))
)
)
),
React.createElement(
'div',
{ className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-900 text-xs text-center' },
t.footer.rights
)
)
);
}
