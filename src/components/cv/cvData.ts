// Copy comes from cv-latex/cv-en-supply-chain.tex. Update both together.
// **double asterisks** mark the keywords that the LaTeX CV wraps in \kw{}.
import logoAccenture from '../../../cv-latex/logo-accenture.jpg'
import logoAmazon from '../../../cv-latex/logo-amazon.png'
import logoMqa from '../../../cv-latex/logo-mqa.png'
import logoNeuroelectrics from '../../../cv-latex/logo-neuroelectrics.jpg'
import logoUb from '../../../cv-latex/logo-ub.jpg'
import logoUpf from '../../../cv-latex/logo-upf.jpg'
import logoUzh from '../../../cv-latex/logo-uzh.png'

export const header = {
  name: 'David Branes',
  tagline: ['Supply Chain Planning', 'Data Analytics', 'ERP'],
  email: 'david.brhi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/david-branes/',
  github: 'https://github.com/valent-bcn?tab=repositories',
}

export const profile =
  'Business-oriented data scientist with hands-on supply chain experience: spare-part inventory planning, supplier performance and purchase control in the supply chain department of **Acciona Energía**, and defect analysis in production at a device manufacturer. I combine user level ERP experience (**SAP**, **Odoo**) with **Python**, **SQL** and **Power BI** to make planning and purchasing decisions faster and more reliable.'

export interface Job {
  logo: string
  company: string
  dates: string
  role: string
  context?: string
  duties?: string[]
  results?: { title: string; text: string }[]
}

export const jobs: Job[] = [
  {
    logo: logoAccenture,
    company: 'Accenture',
    dates: 'December 2022 – January 2024',
    role: 'Data Analyst – Supply Chain Planning • Client: Acciona Energía',
    context:
      'Embedded in the client’s supply chain & procurement department, responsible for spare-part inventory across its warehouses.',
    duties: [
      'Planned **minimum stock levels** for spare parts across the client’s warehouses',
      'Monitored supplier service level and delivery performance',
      'Reviewed **purchase requisitions** in **SAP** for the procurement team: adjusting quantities, postponing or cancelling purchases, within a two-step human approval process',
    ],
    results: [
      {
        title: 'Minimum-stock planning',
        text: 'automated extraction of stock requests from the warehouse partner’s portal, which had no API (**Python**) – fewer spare-part stock-outs, **EUR 2M** impact',
      },
      {
        title: 'Supplier service-level KPI',
        text: 'early warning for suppliers at risk of missing the required service level (**SQL**, **DAX**, **Power BI**) – claims reduced by **60%**',
      },
      {
        title: 'MRP double-check',
        text: 'second control for purchases over EUR 50K (**Python** ETL on the client’s Microsoft database) – errors reduced to **zero**',
      },
    ],
  },
  {
    logo: logoAmazon,
    company: 'Amazon EU',
    dates: 'October 2022 – December 2022',
    role: 'Data Analyst – Transportation Performance',
    duties: [
      'Built the business case for onboarding new delivery nodes and vendors in the Amazon XL Europe network, assessing their profitability (**Redshift SQL**, **QuickSight**)',
    ],
  },
  {
    logo: logoNeuroelectrics,
    company: 'Neuroelectrics',
    dates: 'September 2021 – September 2022',
    role: 'Business Intelligence Intern – Production Department',
    context:
      'Neurotechnology device manufacturer with in-house production, shipping and repairs; worked in the production department as an **Odoo** (ERP) user.',
    results: [
      {
        title: 'Defect analysis dashboard',
        text: 'tracked the causes of defective devices over time, including when each defect was detected, with a first analysis to support better design and lower repair costs (**SQL**, **Python**, **Power BI**)',
      },
      {
        title: 'Batch release report',
        text: 'standardised the regulatory documentation for each production batch (**SQL**, **Excel VBA**) – **25 min** saved per batch',
      },
    ],
  },
]

export interface Education {
  logo: string
  school: string
  dates: string
  degree: string
  grade?: string
  subjects: string
}

export const education: Education[] = [
  {
    logo: logoUzh,
    school: 'Universität Zürich',
    dates: 'Sept. 2023 – Dec. 2026',
    degree: 'MSc in **Data Science**',
    subjects:
      'AI, Machine Learning, LLM, NLP, Blockchain technologies, Software Development, Deep Learning.',
  },
  {
    logo: logoUpf,
    school: 'Pompeu Fabra University',
    dates: '2018 – 2022',
    degree: 'BSc in **Economics**',
    grade: 'Academic transcript: 7/10',
    subjects:
      'Forecasting Techniques, Real Analysis, Operations Research, Financial Risk Management',
  },
  {
    logo: logoMqa,
    school: 'Pompeu Fabra University',
    dates: '2021 – 2022',
    degree: 'Advanced **Quantitative Methods** certificate',
    grade: 'Academic transcript: 7/10',
    subjects:
      'Machine Learning and Optimisation, Modern Computation with R; Network, Crowds and Markets',
  },
  {
    logo: logoUpf,
    school: 'Pompeu Fabra University',
    dates: '2019 – 2021',
    degree: 'Minor in **Programming**',
    grade: 'Academic transcript: 7.5/10',
    subjects:
      'Functional Programming, Object Oriented Programming, Software Engineering, Operating Systems.',
  },
  {
    logo: logoUb,
    school: 'University of Barcelona',
    dates: '2016 – 2018',
    degree: 'Bachelor Degree in **Fine Arts**',
    subjects: 'Graphic design, UX, Digital graphics, Post-prod editing.',
  },
]

export const skills = [
  {
    label: 'Supply chain & ERP',
    text: 'inventory planning (minimum stock), MRP, supplier KPIs, purchase requisitions; SAP (end user, procurement), Odoo (ERP)',
  },
  {
    label: 'Data & BI',
    text: 'Python (Pandas, NumPy, scikit-learn, PyTorch), SQL, Power BI / DAX, Excel VBA, R, Amazon QuickSight & Redshift',
  },
]

export const languages = [
  { name: 'Spanish', level: 'native' },
  { name: 'English', level: 'C1' },
  { name: 'German', level: 'B2–C1.1' },
  { name: 'Italian', level: 'B2' },
  { name: 'French', level: 'B1' },
  { name: 'Catalan', level: 'native' },
]
