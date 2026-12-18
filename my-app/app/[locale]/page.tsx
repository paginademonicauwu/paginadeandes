'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

type Lang = 'en' | 'es';

export default function Home() {
  const params = useParams();
  const router = useRouter();
  const initialLang: Lang = params?.locale === 'es' ? 'es' : 'en';

  const [lang, setLang] = useState<Lang>(initialLang);
  const [cat, setCat] = useState<'all' | 'pelagic' | 'shellfish'>('all');
  const [qType, setQType] = useState<'trading' | 'logistics'>('trading');
  const [form, setForm] = useState({
    company: '',
    contact: '',
    email: '',
    country: '',
    species: 'Chilean Blue Mussels / Choritos (Mytilus chilensis)',
    format: 'IQF Meat / Half-Shell / Vac-Pack',
    volume: '1 x 40ft High Cube Reefer FCL',
    incoterm: 'CIF Destination Port',
    service: 'Ocean Reefer Freight + Customs Clearance Chile',
    route: '',
    notes: '',
  });

  const switchLang = (l: Lang) => {
    setLang(l);
    try {
      router.push('/' + l);
    } catch {
      // state updated
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject =
      qType === 'trading'
        ? '[Seafood Trading RFQ] ' + form.company + ' - ' + form.species
        : '[Logistics & Comex RFQ] ' + form.company + ' - ' + form.service;
    const body =
      qType === 'trading'
        ? 'Company: ' + form.company + '\nContact: ' + form.contact + '\nEmail: ' + form.email + '\nCountry: ' + form.country + '\nSpecies: ' + form.species + '\nFormat: ' + form.format + '\nVolume: ' + form.volume + '\nIncoterm: ' + form.incoterm + '\nNotes: ' + form.notes
        : 'Company: ' + form.company + '\nContact: ' + form.contact + '\nEmail: ' + form.email + '\nCountry: ' + form.country + '\nService: ' + form.service + '\nRoute: ' + form.route + '\nNotes: ' + form.notes;
    window.location.href = 'mailto:ventas@andescontinental.cl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };

  const wa = 'https://' + 'wa.me/56977452483';
  const data = {
    en: {
      nav: { home: 'Home', trading: 'Seafood Trading', season: 'Seasonality', log: 'Logistics & Comex', quote: 'Request a Quote' },
      badge: 'CHILEAN SEAFOOD EXPORTER & END-TO-END LOGISTICS',
      h1: 'Direct Chilean Seafood Supply & Global Cold Chain Logistics',
      sub: 'We bridge EU-approved Chilean processing plants with high-volume international importers. Seasonal pelagic and shellfish supply tailored to your specifications, backed by full origin-to-destination logistics.',
      cta1: 'Explore Seafood Catalog ->',
      cta2: 'Logistics & Comex Services',
      trust: Array.of('EU-Approved Plants (SERNAPESCA)', 'Custom Specs & Private Label (OEM)', 'Full Reefer Chain & Customs Clearance'),
      pTitle: 'Two Integrated Divisions, One Reliable Partner in Chile',
      pSub: 'Whether you need container-load seafood directly from Chile or end-to-end refrigerated cargo management, we control every link.',
      p1Title: 'International Seafood Trading',
      p1Desc: 'Direct commercial representation of certified Chilean processing plants. Frozen pelagic fish and bivalve molluscs in bulk or customized formats according to buyer specifications.',
      p1List: Array.of('Seasonal volume sourcing (FCL 20ft / 40ft Reefer)', 'Tailor-made cuts, glazing, and packaging', 'Pre-shipment quality inspection in Chile'),
      p2Title: 'Foreign Trade & Cold Chain Logistics',
      p2Desc: 'Operational expertise across major Chilean ports (Valparaiso, San Antonio, Coronel, Puerto Montt). Inland transport, customs brokerage, sanitary certification, and international freight.',
      p2List: Array.of('End-to-end Reefer & Dry container management', 'Licensed Customs Brokerage & SERNAPESCA filings', 'Flexible FOB, CFR, and CIF delivery terms'),
      cTitle: 'Chilean Seafood Export Portfolio',
      cSub: 'Processed in EU-authorized facilities and packed according to client technical specifications.',
      fAll: 'All Species',
      fPel: 'Pelagic Fish',
      fShl: 'Shellfish & Molluscs',
      cBtn: 'Request Spec Sheet & Quote',
      sTitle: 'Chilean Harvest & Availability Calendar',
      sSub: 'Plan procurement programs around natural harvesting windows in Chile (subject to official biological closures).',
      months: Array.of('Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'),
      leg: Array.of('Peak Availability', 'Moderate / Frozen Stock', 'Biological Closure / Low'),
      lTitle: 'End-to-End Foreign Trade & Logistics',
      lSub: 'Our trading operations rely on our in-house logistics division—ensuring zero cold-chain breaks from Chile to Europe and global ports.',
      lCards: Array.of(
        { t: '01. Reefer Cold Chain', d: 'Continuous temperature control (-18C to -25C) from southern Chilean plants to destination port.' },
        { t: '02. Customs & Sanitary Docs', d: 'Full management of SERNAPESCA health certificates, Catch Certificates, Chile-EU origin proofs, and B/L.' },
        { t: '03. Multimodal & Ocean Freight', d: 'Refrigerated trucking, port consolidation, and competitive ocean freight with major shipping lines.' },
        { t: '04. 24/7 Desk in Chile', d: 'Based in Vina del Mar / Valparaiso with real-time tracking and immediate operational support.' }
      ),
      qTitle: 'Start a Commercial or Logistics Operation',
      qSub: 'Select your area of interest. Our commercial desk in Chile responds within 24 business hours.',
      qTab1: 'Buy Seafood (Trading RFQ)',
      qTab2: 'Logistics & Comex Quote',
      qBtn: 'Send Inquiry to ventas@andescontinental.cl',
      addr: 'Renaca Norte 265, Office 510, Vina del Mar, Valparaiso, Chile · 24/7 Support',
      rights: '© 2026 Andes Continental. All rights reserved.',
    },
    es: {
      nav: { home: 'Inicio', trading: 'Seafood Trading', season: 'Estacionalidad', log: 'Logística & Comex', quote: 'Cotizar' },
      badge: 'EXPORTACIÓN DE PRODUCTOS DEL MAR Y LOGÍSTICA INTEGRAL',
      h1: 'Suministro Directo de Productos del Mar de Chile y Logística Global',
      sub: 'Conectamos plantas procesadoras chilenas habilitadas para la UE con importadores internacionales de volumen. Oferta estacional de pelágicos y moluscos según especificaciones del cliente, respaldada por logística integral de origen a destino.',
      cta1: 'Ver Catálogo Seafood ->',
      cta2: 'Servicios Logísticos y Comex',
      trust: Array.of('Plantas Habilitadas UE (SERNAPESCA)', 'Formatos a Medida y Marca Propia', 'Cadena de Frío Reefer y Aduana'),
      pTitle: 'Dos Áreas Integradas, Un Solo Socio Estratégico en Chile',
      pSub: 'Ya sea que busque abastecerse por contenedores desde Chile o coordinar carga refrigerada, controlamos toda la cadena.',
      p1Title: 'Trading Internacional de Productos del Mar',
      p1Desc: 'Representación comercial directa de plantas procesadoras certificadas en Chile. Pescados pelágicos y moluscos bivalvos congelados a granel o en formatos personalizados según ficha técnica.',
      p1List: Array.of('Abastecimiento estacional en volumen (FCL 20 / 40 Reefer)', 'Cortes, glaseo y empaque según especificación del cliente', 'Inspección de calidad previa al embarque en Chile'),
      p2Title: 'Comercio Exterior y Logística de Cadena de Frío',
      p2Desc: 'Experiencia operativa en los principales puertos de Chile (Valparaíso, San Antonio, Coronel, Puerto Montt). Transporte terrestre, aduana, certificación sanitaria y flete internacional.',
      p2List: Array.of('Gestión integral de contenedores Reefer y carga seca', 'Agente de Aduana y tramitación sanitaria SERNAPESCA', 'Flexibilidad de entrega en términos FOB, CFR y CIF'),
      cTitle: 'Portafolio de Productos del Mar de Chile',
      cSub: 'Procesados en plantas autorizadas para exportación y elaborados bajo requerimientos técnicos de cada cliente.',
      fAll: 'Todas las Especies',
      fPel: 'Pescados Pelágicos',
      fShl: 'Moluscos y Mariscos',
      cBtn: 'Solicitar Ficha Técnica y Cotización',
      sTitle: 'Calendario de Estacionalidad y Disponibilidad en Chile',
      sSub: 'Planifique sus programas de compra según las ventanas naturales de captura y cosecha en Chile (sujeto a vedas oficiales).',
      months: Array.of('Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'),
      leg: Array.of('Disponibilidad Alta', 'Moderada / Stock Congelado', 'Veda Biológica / Baja'),
      lTitle: 'Comercio Exterior y Logística de Origen a Destino',
      lSub: 'Nuestra división de trading se apoya en nuestra estructura logística propia, asegurando continuidad de cadena de frío hacia Europa y mercados globales.',
      lCards: Array.of(
        { t: '01. Control Reefer y Frío', d: 'Monitoreo continuo de temperatura (-18C a -25C) desde plantas en Chile hasta puerto de destino.' },
        { t: '02. Aduana y Sanidad', d: 'Certificados sanitarios SERNAPESCA, Certificados de Captura, prueba de origen Acuerdo Chile-UE y B/L.' },
        { t: '03. Transporte Multimodal', d: 'Coordinación terrestre refrigerada, consolidación portuaria y contratos competitivos con navieras.' },
        { t: '04. Soporte 24/7 en Chile', d: 'Base operativa en Viña del Mar / Valparaíso con seguimiento en tiempo real y resolución inmediata.' }
      ),
      qTitle: 'Inicie una Operación Comercial o Logística',
      qSub: 'Seleccione el área de su interés. Nuestro equipo comercial en Chile responde en menos de 24 horas hábiles.',
      qTab1: 'Comprar Productos del Mar (Trading)',
      qTab2: 'Cotizar Logística / Comex',
      qBtn: 'Enviar Solicitud a ventas@andescontinental.cl',
      addr: 'Reñaca Norte 265, Of. 510, Viña del Mar, Valparaíso, Chile · Soporte 24/7',
      rights: '© 2026 Andes Continental. Todos los derechos reservados.',
    },
  };

  const t = data[lang];
  const items = Array.of(
    { id: 'mussels', cat: 'shellfish', nEn: 'Chilean Blue Mussels (Choritos)', nEs: 'Mejillón Chileno (Chorito)', sci: 'Mytilus chilensis', fEn: 'IQF Cooked Meat, Half-Shell, Whole Vacuum-Packed', fEs: 'Carne Cocida IQF, Media Concha, Entero Cocido al Vacío', cEn: 'EU-Approved Harvest Zones · ASC / BRCGS Available', cEs: 'Zonas Autorizadas UE · Certificación ASC / BRCGS Disponible', sch: Array.of(2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2) },
    { id: 'scallops', cat: 'shellfish', nEn: 'Chilean Scallops (Ostiones)', nEs: 'Ostión del Norte', sci: 'Argopecten purpuratus', fEn: 'IQF Roe-On/Off Meat, Half-Shell (10/20, 20/30, 30/40)', fEs: 'Carne IQF con/sin Coral, Media Concha (10/20, 20/30, 30/40)', cEn: 'EU-Approved Aquaculture · Custom Glazing & Cartons', cEs: 'Cultivo Autorizado UE · Glaseo y Empaque a Medida', sch: Array.of(2, 2, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2) },
    { id: 'oysters', cat: 'shellfish', nEn: 'Pacific & Chilean Oysters', nEs: 'Ostra Japonesa y Chilena', sci: 'Crassostrea gigas / Ostrea chilensis', fEn: 'Frozen Half-Shell, IQF Oyster Meat, Fresh Air-Freight', fEs: 'Media Concha Congelada, Carne IQF, Fresca Aérea', cEn: 'Strict Biotoxin Monitoring · EU Health Certified', cEs: 'Control Estricto de Biotoxinas · Certificación Sanitaria UE', sch: Array.of(1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1) },
    { id: 'jurel', cat: 'pelagic', nEn: 'Chilean Jack Mackerel (Jurel)', nEs: 'Jurel Chileno', sci: 'Trachurus murphyi', fEn: 'Whole Round BQF, H&G, Fillets, Canning Raw Material', fEs: 'Entero Bloque (BQF), H&G, Filetes, Materia Prima Conservas', cEn: 'MSC Certified Fisheries Available · High-Volume Supply', cEs: 'Pesquerías MSC Disponibles · Suministro Industrial en Volumen', sch: Array.of(2, 2, 2, 2, 2, 2, 1, 1, 0, 0, 1, 2) },
    { id: 'sardine', cat: 'pelagic', nEn: 'Chilean & Fuegian Sardine', nEs: 'Sardina Común y Austral', sci: 'Strangomera bentincki / Sprattus fuegensis', fEn: 'Whole Frozen Block (BQF), H&G, Custom Industrial Grading', fEs: 'Entero Bloque (BQF), H&G, Calibres para Industria Conservera', cEn: 'EU-Approved Plants · Traceable Quota Management', cEs: 'Plantas Habilitadas UE · Trazabilidad y Control de Cuotas', sch: Array.of(0, 1, 2, 2, 2, 2, 1, 0, 0, 1, 2, 1) },
    { id: 'caballa', cat: 'pelagic', nEn: 'Chub Mackerel (Caballa)', nEs: 'Caballa', sci: 'Scomber japonicus', fEn: 'Whole Round Frozen, H&G, Fillets (Custom Weight & Pack)', fEs: 'Entero Congelado, H&G, Filetes (Empaque Personalizado)', cEn: 'EU Sanitary Compliance · BRCGS / HACCP Facilities', cEs: 'Cumplimiento Sanitario UE · Plantas BRCGS / HACCP', sch: Array.of(2, 2, 2, 2, 1, 1, 1, 0, 0, 1, 2, 2) }
  );

  const visible = cat === 'all' ? items : items.filter((i) => i.cat === cat);

  return React.createElement(
    'div',
    { className: 'min-h-screen bg-slate-50 text-slate-900 font-sans' },
    React.createElement(
      'div',
      { className: 'bg-slate-900 text-slate-300 text-xs py-2 px-4' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2' },
        React.createElement('span', null, 'Viña del Mar / Valparaíso, Chile · ventas@andescontinental.cl'),
        React.createElement(
          'div',
          { className: 'flex items-center gap-4' },
          React.createElement('a', { href: wa, target: '_blank', rel: 'noopener noreferrer', className: 'text-emerald-400 font-semibold' }, 'WhatsApp: +56 9 7745 2483'),
          React.createElement(
            'div',
            { className: 'flex bg-slate-800 rounded p-0.5' },
            React.createElement('button', { type: 'button', onClick: () => switchLang('en'), className: lang === 'en' ? 'px-2 py-0.5 rounded bg-blue-600 text-white font-bold' : 'px-2 py-0.5 text-slate-400' }, 'EN'),
            React.createElement('button', { type: 'button', onClick: () => switchLang('es'), className: lang === 'es' ? 'px-2 py-0.5 rounded bg-blue-600 text-white font-bold' : 'px-2 py-0.5 text-slate-400' }, 'ES')
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto px-4 h-20 flex items-center justify-between' },
        React.createElement('img', { src: '/logonuevo.png', alt: 'Andes Continental', className: 'h-12 w-auto' }),
        React.createElement(
          'div',
          { className: 'hidden md:flex gap-7 text-sm font-medium text-slate-700' },
          React.createElement('a', { href: '#home', className: 'hover:text-blue-700' }, t.nav.home),
          React.createElement('a', { href: '#trading', className: 'hover:text-blue-700' }, t.nav.trading),
          React.createElement('a', { href: '#season', className: 'hover:text-blue-700' }, t.nav.season),
          React.createElement('a', { href: '#logistics', className: 'hover:text-blue-700' }, t.nav.log)
        ),
        React.createElement('a', { href: '#quote', className: 'bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold px-5 py-2.5 rounded-lg' }, t.nav.quote)
      )
    ),
    React.createElement(
      'div',
      { id: 'home', className: 'bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white py-20 px-4' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement('div', { className: 'max-w-3xl' },
          React.createElement('span', { className: 'inline-block bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold px-3.5 py-1.5 rounded-full mb-6' }, t.badge),
          React.createElement('h1', { className: 'text-4xl sm:text-5xl font-extrabold leading-tight mb-6' }, t.h1),
          React.createElement('p', { className: 'text-lg text-slate-300 mb-10' }, t.sub),
          React.createElement(
            'div',
            { className: 'flex flex-col sm:flex-row gap-4 mb-10' },
            React.createElement('a', { href: '#trading', className: 'bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-4 rounded-xl text-center' }, t.cta1),
            React.createElement('a', { href: '#logistics', className: 'bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-4 rounded-xl text-center' }, t.cta2)
          ),
          React.createElement(
            'div',
            { className: 'grid sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-sm text-slate-200' },
            t.trust.map((item, idx) => React.createElement('div', { key: idx }, '✓ ' + item))
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'py-20 px-4 bg-white border-b border-slate-200' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement('h2', { className: 'text-3xl font-bold text-center mb-3' }, t.pTitle),
        React.createElement('p', { className: 'text-slate-600 text-center max-w-3xl mx-auto mb-12' }, t.pSub),
        React.createElement(
          'div',
          { className: 'grid md:grid-cols-2 gap-8' },
          React.createElement(
            'div',
            { className: 'bg-slate-50 border border-slate-200 rounded-2xl p-8' },
            React.createElement('span', { className: 'inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs font-bold mb-4' }, 'SEAFOOD TRADING'),
            React.createElement('h3', { className: 'text-2xl font-bold mb-3' }, t.p1Title),
            React.createElement('p', { className: 'text-slate-600 mb-5' }, t.p1Desc),
            React.createElement('ul', { className: 'space-y-2 text-sm font-medium' }, t.p1List.map((x, i) => React.createElement('li', { key: i }, '• ' + x)))
          ),
          React.createElement(
            'div',
            { className: 'bg-slate-50 border border-slate-200 rounded-2xl p-8' },
            React.createElement('span', { className: 'inline-block px-3 py-1 bg-sky-100 text-sky-800 rounded text-xs font-bold mb-4' }, 'LOGISTICS & COMEX'),
            React.createElement('h3', { className: 'text-2xl font-bold mb-3' }, t.p2Title),
            React.createElement('p', { className: 'text-slate-600 mb-5' }, t.p2Desc),
            React.createElement('ul', { className: 'space-y-2 text-sm font-medium' }, t.p2List.map((x, i) => React.createElement('li', { key: i }, '• ' + x)))
          )
        )
      )
    ),
    React.createElement(
      'div',
      { id: 'trading', className: 'py-20 px-4 bg-slate-50' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement(
          'div',
          { className: 'flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4' },
          React.createElement('div', null,
            React.createElement('h2', { className: 'text-3xl font-bold mb-2' }, t.cTitle),
            React.createElement('p', { className: 'text-slate-600' }, t.cSub)
          ),
          React.createElement(
            'div',
            { className: 'flex gap-2' },
            React.createElement('button', { type: 'button', onClick: () => setCat('all'), className: cat === 'all' ? 'px-4 py-2 rounded-lg text-sm font-semibold bg-blue-800 text-white' : 'px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300' }, t.fAll),
            React.createElement('button', { type: 'button', onClick: () => setCat('pelagic'), className: cat === 'pelagic' ? 'px-4 py-2 rounded-lg text-sm font-semibold bg-blue-800 text-white' : 'px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300' }, t.fPel),
            React.createElement('button', { type: 'button', onClick: () => setCat('shellfish'), className: cat === 'shellfish' ? 'px-4 py-2 rounded-lg text-sm font-semibold bg-blue-800 text-white' : 'px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300' }, t.fShl)
          )
        ),
        React.createElement(
          'div',
          { className: 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' },
          visible.map((p) =>
            React.createElement(
              'div',
              { key: p.id, className: 'bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm' },
              React.createElement(
                'div',
                null,
                React.createElement('div', { className: 'text-xs italic text-slate-500 mb-1' }, p.sci),
                React.createElement('h3', { className: 'text-xl font-bold mb-3' }, lang === 'en' ? p.nEn : p.nEs),
                React.createElement('p', { className: 'text-sm text-slate-600 mb-3' }, lang === 'en' ? p.fEn : p.fEs),
                React.createElement('p', { className: 'text-xs text-emerald-700 font-semibold mb-6' }, lang === 'en' ? p.cEn : p.cEs)
              ),
              React.createElement(
                'a',
                {
                  href: '#quote',
                  onClick: () => {
                    setQType('trading');
                    setForm((prev) => ({ ...prev, species: p.nEn + ' (' + p.sci + ')' }));
                  },
                  className: 'block w-full text-center bg-slate-900 hover:bg-blue-800 text-white text-sm font-semibold py-3 rounded-xl',
                },
                t.cBtn
              )
            )
          )
        )
      )
    ),
    React.createElement(
      'div',
      { id: 'season', className: 'py-20 px-4 bg-white border-y border-slate-200' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement('h2', { className: 'text-3xl font-bold mb-2' }, t.sTitle),
        React.createElement('p', { className: 'text-slate-600 mb-8' }, t.sSub),
        React.createElement(
          'div',
          { className: 'overflow-x-auto border border-slate-200 rounded-2xl' },
          React.createElement(
            'div',
            { className: 'min-w-[780px]' },
            React.createElement(
              'div',
              { className: 'grid bg-slate-900 text-white text-xs font-bold py-3.5 px-4', style: { gridTemplateColumns: '230px repeat(12, minmax(0, 1fr))' } },
              React.createElement('div', null, 'SPECIES'),
              t.months.map((m) => React.createElement('div', { key: m, className: 'text-center' }, m))
            ),
            items.map((p) =>
              React.createElement(
                'div',
                { key: p.id, className: 'grid items-center border-t border-slate-200 py-3 px-4 text-sm', style: { gridTemplateColumns: '230px repeat(12, minmax(0, 1fr))' } },
                React.createElement('div', { className: 'font-semibold' }, lang === 'en' ? p.nEn : p.nEs),
                p.sch.map((v, idx) =>
                  React.createElement(
                    'div',
                    { key: idx, className: 'flex justify-center' },
                    React.createElement('span', { className: v === 2 ? 'w-5 h-5 rounded bg-emerald-500 inline-block' : v === 1 ? 'w-5 h-5 rounded bg-amber-300 inline-block' : 'w-5 h-5 rounded bg-slate-200 inline-block' })
                  )
                )
              )
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'flex flex-wrap gap-6 mt-4 text-xs font-medium text-slate-600' },
          React.createElement('span', null, '🟩 ' + t.leg.at(0)),
          React.createElement('span', null, '🟨 ' + t.leg.at(1)),
          React.createElement('span', null, '⬜ ' + t.leg.at(2))
        )
      )
    ),
    React.createElement(
      'div',
      { id: 'logistics', className: 'py-20 px-4 bg-slate-900 text-white' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement('h2', { className: 'text-3xl font-bold mb-3' }, t.lTitle),
        React.createElement('p', { className: 'text-slate-300 max-w-3xl mb-12' }, t.lSub),
        React.createElement(
          'div',
          { className: 'grid sm:grid-cols-2 lg:grid-cols-4 gap-6' },
          t.lCards.map((c, i) =>
            React.createElement(
              'div',
              { key: i, className: 'bg-slate-800 border border-slate-700 rounded-2xl p-6' },
              React.createElement('h3', { className: 'font-bold text-sky-400 mb-2' }, c.t),
              React.createElement('p', { className: 'text-sm text-slate-300' }, c.d)
            )
          )
        )
      )
    ),
    React.createElement(
      'div',
      { id: 'quote', className: 'py-20 px-4 bg-slate-50' },
      React.createElement(
        'div',
        { className: 'max-w-3xl mx-auto' },
        React.createElement('h2', { className: 'text-3xl font-bold text-center mb-2' }, t.qTitle),
        React.createElement('p', { className: 'text-slate-600 text-center mb-8' }, t.qSub),
        React.createElement(
          'div',
          { className: 'bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm' },
          React.createElement(
            'div',
            { className: 'grid grid-cols-2 border-b border-slate-200' },
            React.createElement('button', { type: 'button', onClick: () => setQType('trading'), className: qType === 'trading' ? 'py-4 font-bold bg-blue-800 text-white text-sm' : 'py-4 font-bold bg-slate-100 text-slate-600 text-sm' }, t.qTab1),
            React.createElement('button', { type: 'button', onClick: () => setQType('logistics'), className: qType === 'logistics' ? 'py-4 font-bold bg-blue-800 text-white text-sm' : 'py-4 font-bold bg-slate-100 text-slate-600 text-sm' }, t.qTab2)
          ),
                    React.createElement(
            'form',
            { onSubmit: handleSubmit, className: 'p-6 sm:p-8 space-y-4' },
            React.createElement(
              'div',
              { className: 'grid sm:grid-cols-2 gap-4' },
              React.createElement('input', { required: true, placeholder: 'Company Name *', value: form.company, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, company: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
              React.createElement('input', { required: true, placeholder: 'Contact Person & Title *', value: form.contact, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, contact: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
              React.createElement('input', { required: true, type: 'email', placeholder: 'Corporate Email *', value: form.email, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
              React.createElement('input', { required: true, placeholder: 'Country / Destination Port *', value: form.country, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, country: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' })
            ),
            qType === 'trading'
              ? React.createElement(
                  'div',
                  { className: 'grid sm:grid-cols-2 gap-4' },
                  React.createElement('input', { value: form.species, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, species: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
                  React.createElement('input', { value: form.format, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, format: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
                  React.createElement('input', { value: form.volume, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, volume: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
                  React.createElement('input', { value: form.incoterm, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, incoterm: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' })
                )
              : React.createElement(
                  'div',
                  { className: 'grid sm:grid-cols-2 gap-4' },
                  React.createElement('input', { value: form.service, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, service: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
                  React.createElement('input', { placeholder: 'Origin -> Destination (e.g. Valparaiso -> Gothenburg)', value: form.route, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, route: e.target.value }), className: 'border border-slate-300 rounded-lg px-4 py-2.5 text-sm' })
                ),
            React.createElement('textarea', { rows: 3, placeholder: 'Technical specs / Packaging / Target dates...', value: form.notes, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setForm({ ...form, notes: e.target.value }), className: 'w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm' }),
            React.createElement('button', { type: 'submit', className: 'w-full bg-blue-800 hover:bg-blue-900 text-white font-bold py-4 rounded-xl' }, t.qBtn)
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'bg-slate-950 text-slate-400 py-10 px-4 text-center text-sm space-y-2' },
      React.createElement('div', { className: 'text-white font-bold' }, 'ANDES CONTINENTAL'),
      React.createElement('div', null, 'ventas@andescontinental.cl · WhatsApp: +56 9 7745 2483'),
      React.createElement('div', null, t.addr),
      React.createElement('div', { className: 'text-xs text-slate-500 pt-2' }, t.rights)
    )
  );
}

            
                 
     
    
  


