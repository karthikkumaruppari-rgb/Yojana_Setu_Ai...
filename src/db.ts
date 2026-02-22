import Database from 'better-sqlite3';

const db = new Database('schemes.db');

// Create schemes table
db.exec(`
  CREATE TABLE IF NOT EXISTS schemes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    min_age INTEGER DEFAULT 0,
    max_age INTEGER DEFAULT 120,
    max_income INTEGER DEFAULT 10000000,
    gender TEXT DEFAULT 'All',
    state TEXT DEFAULT 'All',
    caste TEXT DEFAULT 'All',
    occupation TEXT DEFAULT 'All',
    documents TEXT,
    link TEXT
  )
`);

// Seed data - 10 schemes
const schemes = [
  {
    name: "PM-Kisan Samman Nidhi",
    description: "Financial benefit of Rs. 6000 per year to all landholding farmer families.",
    min_age: 18,
    max_age: 100,
    max_income: 10000000,
    gender: "All",
    state: "All",
    caste: "All",
    occupation: "Farmer",
    documents: "Aadhaar Card, Land Records, Bank Account Details",
    link: "https://pmkisan.gov.in/"
  },
  {
    name: "Pradhan Mantri Awas Yojana (Gramin)",
    description: "Providing pucca houses with basic amenities to all houseless householders.",
    min_age: 18,
    max_age: 100,
    max_income: 300000,
    gender: "All",
    state: "All",
    caste: "All",
    occupation: "All",
    documents: "Aadhaar Card, Income Certificate, Bank Details, MGNREGA Job Card",
    link: "https://pmayg.nic.in/"
  },
  {
    name: "Sukanya Samriddhi Yojana",
    description: "A small deposit scheme for the girl child to meet her education and marriage expenses.",
    min_age: 0,
    max_age: 10,
    max_income: 10000000,
    gender: "Female",
    state: "All",
    caste: "All",
    occupation: "All",
    documents: "Birth Certificate of Girl Child, Aadhaar Card of Parent",
    link: "https://www.indiapost.gov.in/"
  },
  {
    name: "PM Shram Yogi Maan-dhan (PM-SYM)",
    description: "Old age protection and social security for Unorganized Workers.",
    min_age: 18,
    max_age: 40,
    max_income: 180000,
    gender: "All",
    state: "All",
    caste: "All",
    occupation: "Unorganized Worker",
    documents: "Aadhaar Card, Savings Bank Account / Jan Dhan account number with IFSC",
    link: "https://maandhan.in/"
  },
  {
    name: "Ayushman Bharat (PM-JAY)",
    description: "Health cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization.",
    min_age: 0,
    max_age: 120,
    max_income: 250000,
    gender: "All",
    state: "All",
    caste: "All",
    occupation: "All",
    documents: "Aadhaar Card, Ration Card",
    link: "https://pmjay.gov.in/"
  },
  {
    name: "Rythu Bandhu (Telangana)",
    description: "Investment support to farmers for two crops a year.",
    min_age: 18,
    max_age: 100,
    max_income: 10000000,
    gender: "All",
    state: "Telangana",
    caste: "All",
    occupation: "Farmer",
    documents: "Pattadar Passbook, Aadhaar Card, Bank Details",
    link: "http://rythubandhu.telangana.gov.in/"
  },
  {
    name: "PM Mudra Yojana",
    description: "Loans up to 10 lakh to non-corporate, non-farm small/micro enterprises.",
    min_age: 18,
    max_age: 65,
    max_income: 10000000,
    gender: "All",
    state: "All",
    caste: "All",
    occupation: "Business Owner",
    documents: "Identity Proof, Address Proof, Business Plan",
    link: "https://www.mudra.org.in/"
  },
  {
    name: "Atal Pension Yojana",
    description: "Pension scheme for citizens in the unorganized sector.",
    min_age: 18,
    max_age: 40,
    max_income: 10000000,
    gender: "All",
    state: "All",
    caste: "All",
    occupation: "All",
    documents: "Aadhaar Card, Bank Account",
    link: "https://www.npscra.nsdl.co.in/"
  },
  {
    name: "Ujjwala Yojana 2.0",
    description: "Providing LPG connections to women from BPL households.",
    min_age: 18,
    max_age: 100,
    max_income: 200000,
    gender: "Female",
    state: "All",
    caste: "All",
    occupation: "All",
    documents: "BPL Ration Card, Aadhaar Card, Bank Account",
    link: "https://www.pmuy.gov.in/"
  },
  {
    name: "Stand Up India",
    description: "Facilitating bank loans between 10 lakh and 1 Crore to at least one SC/ST borrower and one woman borrower per bank branch.",
    min_age: 18,
    max_age: 100,
    max_income: 10000000,
    gender: "Female",
    state: "All",
    caste: "SC/ST",
    occupation: "Entrepreneur",
    documents: "Caste Certificate, Business Plan, Identity Proof",
    link: "https://www.standupmitra.in/"
  }
];

const insert = db.prepare(`
  INSERT INTO schemes (name, description, min_age, max_age, max_income, gender, state, caste, occupation, documents, link)
  VALUES (@name, @description, @min_age, @max_age, @max_income, @gender, @state, @caste, @occupation, @documents, @link)
`);

const count = db.prepare('SELECT count(*) as count FROM schemes').get() as { count: number };
if (count.count === 0) {
  for (const scheme of schemes) {
    insert.run(scheme);
  }
  console.log('Database seeded with 10 schemes.');
}

export default db;
