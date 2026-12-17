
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
  schedule: number[];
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

 
               
       
        
  
