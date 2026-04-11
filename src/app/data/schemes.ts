export interface Scheme {
  id: string;
  name: string;
  type: 'government' | 'tamilnadu';
  category: 'education' | 'loans' | 'healthcare';
  shortDescription: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  documents: string[];
  howToApply: string;
  link: string;
}

export const schemes: Scheme[] = [
  // Government Education Schemes
  {
    id: 'bbbp',
    name: 'Beti Bachao Beti Padhao',
    type: 'government',
    category: 'education',
    shortDescription: 'Central scheme promoting girl child education and welfare',
    description: 'Beti Bachao Beti Padhao (BBBP) is a Government of India scheme aimed at generating awareness and improving the efficiency of welfare services for girls. The scheme focuses on preventing gender-biased sex selection and ensuring survival & protection of the girl child.',
    eligibility: [
      'Girl child born in India',
      'Age should be below 10 years at the time of opening account',
      'One account per girl child',
    ],
    benefits: [
      'Financial support for girl child education',
      'Government contribution to savings account',
      'Tax benefits under Section 80C',
      'Maturity amount after girl turns 21',
    ],
    documents: [
      'Birth certificate of the girl child',
      'Identity proof of parents',
      'Address proof',
      'Bank account details',
    ],
    howToApply: 'Visit your nearest post office or authorized bank branch. Fill the account opening form with required details. Submit the necessary documents along with initial deposit. The account can be opened with minimum Rs. 1000.',
    link: 'https://wcd.nic.in/bbbp-schemes',
  },
  {
    id: 'sukanya-samriddhi',
    name: 'Sukanya Samriddhi Yojana',
    type: 'government',
    category: 'education',
    shortDescription: 'Small deposit scheme for girl child development',
    description: 'Sukanya Samriddhi Yojana is a government-backed savings scheme for the girl child. It offers attractive interest rates and tax benefits, making it an ideal investment for securing your daughter\'s future education and marriage expenses.',
    eligibility: [
      'Account can be opened for girl child below 10 years',
      'Only 2 accounts per family (one for each daughter)',
      'Parents or legal guardians can open the account',
    ],
    benefits: [
      'High interest rate (currently 8.2% p.a.)',
      'Tax deduction under Section 80C up to Rs 1.5 lakhs',
      'Tax-free interest and maturity amount',
      'Partial withdrawal allowed after girl turns 18',
    ],
    documents: [
      'Birth certificate of girl child',
      'Identity proof of guardian (Aadhaar, PAN, Passport)',
      'Address proof of guardian',
      'Passport size photographs',
    ],
    howToApply: 'Visit any authorized bank or post office. Fill SSY account opening form. Submit required documents with minimum deposit of Rs 250. Account can be maintained with annual minimum deposit of Rs 250 and maximum Rs 1.5 lakhs.',
    link: 'https://www.india.gov.in/sukanya-samriddhi-yojana',
  },

  // Government Loan Schemes
  {
    id: 'pmmy',
    name: 'Pradhan Mantri Mudra Yojana (PMMY)',
    type: 'government',
    category: 'loans',
    shortDescription: 'Micro-financing scheme for small businesses',
    description: 'PMMY provides loans up to Rs 10 lakhs to non-corporate, non-farm small/micro enterprises. These loans are classified as MUDRA loans under three categories - Shishu (up to Rs 50,000), Kishore (Rs 50,001 to Rs 5 lakhs), and Tarun (Rs 5 lakhs to Rs 10 lakhs).',
    eligibility: [
      'Any Indian citizen with a business plan',
      'Small manufacturing, trading, or service enterprises',
      'Income generating activities in agriculture sector',
      'No age limit or educational qualification required',
    ],
    benefits: [
      'Collateral-free loans',
      'No processing fees',
      'Flexible repayment terms',
      'Special focus on women entrepreneurs',
    ],
    documents: [
      'Identity proof (Aadhaar, Voter ID, Passport)',
      'Address proof',
      'Business plan/proposal',
      'Bank account statements (last 6 months)',
      'Quotations for equipment/machinery',
    ],
    howToApply: 'Contact your nearest bank or NBFC that offers MUDRA loans. Submit business plan and required documents. Loan officer will verify details and assess viability. Upon approval, loan amount will be disbursed.',
    link: 'https://www.mudra.org.in/',
  },
  {
    id: 'standup-india',
    name: 'Stand Up India Scheme',
    type: 'government',
    category: 'loans',
    shortDescription: 'Loans for SC/ST and women entrepreneurs',
    description: 'Stand Up India facilitates bank loans between Rs 10 lakhs and Rs 1 crore to at least one Scheduled Caste or Scheduled Tribe borrower and at least one woman borrower per bank branch for setting up greenfield enterprises.',
    eligibility: [
      'Scheduled Caste, Scheduled Tribe, or Women entrepreneurs',
      'Age should be 18 years or above',
      'Loan for greenfield enterprise (new business)',
      'Enterprise in manufacturing, services, or trading sector',
    ],
    benefits: [
      'Loan amount: Rs 10 lakhs to Rs 1 crore',
      'Composite loan including term loan and working capital',
      'No collateral up to Rs 10 lakhs (under CGTMSE)',
      'Repayment period up to 7 years',
    ],
    documents: [
      'Proof of identity and category certificate (SC/ST)',
      'Business plan/project report',
      'Address proof',
      'Bank statements',
      'Educational qualifications',
    ],
    howToApply: 'Apply online through Stand Up India portal (www.standupmitra.in). Fill application form with business details. Submit documents and business plan. Branch will process application and schedule interview. Loan sanctioned after approval.',
    link: 'https://www.standupmitra.in/',
  },
  {
    id: 'nsfdc-loan',
    name: 'NSFDC Micro Finance Scheme',
    type: 'government',
    category: 'loans',
    shortDescription: 'Microfinance for safai karamcharis and low-income groups',
    description: 'National Safai Karamcharis Finance & Development Corporation provides financial assistance to safai karamcharis and their dependents for income generating activities and skill development.',
    eligibility: [
      'Safai karamcharis and their dependents',
      'Members of low-income groups',
      'Annual family income below Rs 3 lakhs',
    ],
    benefits: [
      'Loans up to Rs 2 lakhs',
      'Low interest rates (4-6%)',
      'Simple application process',
      'Subsidy on interest',
    ],
    documents: [
      'Income certificate',
      'Caste certificate',
      'Identity and address proof',
      'Bank account details',
      'Business plan',
    ],
    howToApply: 'Contact state channelizing agency or NSFDC regional office. Submit application form with required documents. Agency will verify credentials. Upon approval, loan disbursed through bank account.',
    link: 'http://www.nskfdc.nic.in/',
  },

  // Government Healthcare Schemes
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana',
    type: 'government',
    category: 'healthcare',
    shortDescription: 'Free health insurance coverage up to Rs 5 lakhs',
    description: 'Ayushman Bharat PM-JAY is the world\'s largest health insurance scheme providing coverage of Rs 5 lakhs per family per year for secondary and tertiary care hospitalization. It covers over 10.74 crore poor and vulnerable families.',
    eligibility: [
      'Families identified through Socio-Economic Caste Census (SECC) 2011',
      'Deprived families based on deprivation criteria',
      'Occupational category beneficiaries in rural and urban areas',
      'No age limit or family size restriction',
    ],
    benefits: [
      'Health cover of Rs 5 lakhs per family per year',
      'Covers over 1,500 procedures',
      'Cashless and paperless access',
      'Pre and post-hospitalization expenses covered',
    ],
    documents: [
      'Ration card',
      'Aadhaar card',
      'SECC 2011 data',
      'Mobile number',
    ],
    howToApply: 'Check eligibility on official website using mobile number or name. Visit nearest Common Service Centre (CSC) or empanelled hospital. Provide required documents to generate Ayushman card. Card is generated instantly and can be used immediately.',
    link: 'https://pmjay.gov.in/',
  },
  {
    id: 'pmsma',
    name: 'Pradhan Mantri Surakshit Matritva Abhiyan',
    type: 'government',
    category: 'healthcare',
    shortDescription: 'Free antenatal care for pregnant women',
    description: 'PMSMA aims to provide assured, comprehensive and quality antenatal care, free of cost, universally to all pregnant women on the 9th of every month. It includes free health check-ups, diagnostics, and necessary referrals.',
    eligibility: [
      'All pregnant women in their 2nd and 3rd trimester',
      'Minimum 3 months of pregnancy',
      'No income or age restrictions',
    ],
    benefits: [
      'Free health check-ups on 9th of every month',
      'Free diagnostics including ultrasound',
      'Blood tests and urine tests',
      'Specialist consultation if needed',
    ],
    documents: [
      'Aadhaar card or any identity proof',
      'Previous medical records if any',
      'Address proof',
    ],
    howToApply: 'Visit nearest government health facility on 9th of any month. Register at PMSMA counter. Provide basic details and identity proof. Get token for check-up. Consult with doctor and get free diagnostic tests.',
    link: 'https://pmsma.nhp.gov.in/',
  },

  // Tamil Nadu Education Schemes
  {
    id: 'pudhumai-penn',
    name: 'Pudhumai Penn Scheme',
    type: 'tamilnadu',
    category: 'education',
    shortDescription: 'Financial assistance for girl students in higher education',
    description: 'Pudhumai Penn (Progressive Girl) scheme provides monthly financial assistance of Rs 1,000 to girl students pursuing higher education. The scheme aims to increase enrollment of girl students in colleges and reduce dropout rates.',
    eligibility: [
      'Girl students studying in Government Arts and Science colleges',
      'Students in aided colleges and government quota in self-financing colleges',
      'Family annual income below Rs 2.5 lakhs',
    ],
    benefits: [
      'Rs 1,000 per month during course duration',
      'Direct benefit transfer to bank account',
      'Encourages higher education for girls',
      'Reduces financial burden on families',
    ],
    documents: [
      'College ID card',
      'Income certificate',
      'Community certificate',
      'Bank account details',
      'Aadhaar card',
    ],
    howToApply: 'College will collect details from eligible students. Fill application form provided by college. Submit required documents. Bank account will be verified. Amount will be credited monthly after verification.',
    link: 'https://www.tn.gov.in/scheme/data_view/47228',
  },
  {
    id: 'moovalur-ramamirtham-scheme',
    name: 'Moovalur Ramamirtham Higher Education Assurance Scheme',
    type: 'tamilnadu',
    category: 'education',
    shortDescription: 'Support for girl students from government schools',
    description: 'This scheme provides financial assistance to girl students who studied from Class 6 to 12 in Government schools and pursue higher education. It aims to ensure that economic constraints do not prevent girls from accessing higher education.',
    eligibility: [
      'Girl students who studied Class 6 to 12 in Government schools',
      'Currently enrolled in undergraduate/diploma courses',
      'Family annual income below Rs 2.5 lakhs',
    ],
    benefits: [
      'Rs 1,000 per month during degree/diploma course',
      'Direct bank transfer',
      'No need to repay',
      'Covers all higher education courses',
    ],
    documents: [
      'School leaving certificate (Class 6-12 from Government school)',
      'College admission proof',
      'Income certificate',
      'Bank account details',
      'Aadhaar card',
    ],
    howToApply: 'Register through college or online portal. Upload certificates proving Government school education. Submit income certificate and other documents. Application will be verified. Monthly amount credited after approval.',
    link: 'https://www.tn.gov.in/scheme/data_view/46729',
  },

  // Tamil Nadu Loan Schemes
  {
    id: 'tn-shg',
    name: 'Tamil Nadu Women Self-Help Group Scheme',
    type: 'tamilnadu',
    category: 'loans',
    shortDescription: 'Interest subsidy for women SHG loans',
    description: 'The Tamil Nadu government provides interest subsidy to women Self-Help Groups (SHGs) to promote entrepreneurship and economic empowerment. SHGs can avail loans with reduced interest rates for income-generating activities.',
    eligibility: [
      'Women Self-Help Groups registered under Mahalir Thittam',
      'Group should have at least 10 members',
      'Regular savings and meeting records',
      'Group should be active for at least 6 months',
    ],
    benefits: [
      'Interest subsidy of 3-5% on bank loans',
      'Loans up to Rs 10 lakhs per SHG',
      'No collateral for loans up to Rs 5 lakhs',
      'Training and capacity building support',
    ],
    documents: [
      'SHG registration certificate',
      'Minutes of meetings (last 6 months)',
      'Savings passbook',
      'Identity proof of all members',
      'Business plan',
    ],
    howToApply: 'Contact Block Development Officer or Mahalir Thittam office. Register SHG if not already done. Maintain regular meetings and savings. Apply for loan through Mahalir Thittam with business plan. Bank will process loan application.',
    link: 'https://cms.tn.gov.in/sites/default/files/documents/mahalir_e_policy_note_2023_2024.pdf',
  },
  {
    id: 'amma-creches',
    name: 'Amma Creches and Working Women Hostels',
    type: 'tamilnadu',
    category: 'loans',
    shortDescription: 'Support services enabling women workforce participation',
    description: 'While primarily a childcare initiative, this program enables women to participate in the workforce by providing affordable childcare. This indirectly supports women\'s economic activities and loan repayment capabilities.',
    eligibility: [
      'Working women with children aged 6 months to 5 years',
      'Family income below Rs 1.5 lakhs per annum',
      'Both parents should be working',
    ],
    benefits: [
      'Free/subsidized childcare facilities',
      'Nutritious meals for children',
      'Safe and hygienic environment',
      'Enables women to pursue employment',
    ],
    documents: [
      'Income certificate',
      'Employment proof',
      'Child\'s birth certificate',
      'Residence proof',
      'Aadhaar card',
    ],
    howToApply: 'Visit nearest Amma Creche center. Fill application form with required details. Submit income and employment certificates. Priority given based on income and need. Child can be enrolled after approval.',
    link: 'https://www.tn.gov.in/scswd',
  },

  // Tamil Nadu Healthcare Schemes
  {
    id: 'cm-health-insurance',
    name: 'Chief Minister\'s Comprehensive Health Insurance Scheme',
    type: 'tamilnadu',
    category: 'healthcare',
    shortDescription: 'Free health insurance for families in Tamil Nadu',
    description: 'CMCHIS provides comprehensive health insurance coverage up to Rs 5 lakhs per family per year. The scheme covers all members of eligible families with no age limit or family size restrictions.',
    eligibility: [
      'All ration card holders in Tamil Nadu',
      'No income limit',
      'Covers entire family',
      'No age restrictions',
    ],
    benefits: [
      'Coverage up to Rs 5 lakhs per family per year',
      'Over 1,500 procedures covered',
      'Cashless treatment',
      'Pre and post-hospitalization covered',
    ],
    documents: [
      'Ration card',
      'Aadhaar card',
      'Family card',
      'Address proof',
    ],
    howToApply: 'Eligible families are automatically covered. Visit empanelled hospital with ration card and Aadhaar. Hospital will verify eligibility online. Treatment provided cashless. No prior registration needed.',
    link: 'https://www.cmchistn.com/',
  },
  {
    id: 'amma-baby-care',
    name: 'Amma Baby Care Kit Scheme',
    type: 'tamilnadu',
    category: 'healthcare',
    shortDescription: 'Free baby care kit for newborns',
    description: 'The Tamil Nadu government provides free baby care kits to all pregnant women who deliver in government hospitals. The kit contains essential items for newborn care worth approximately Rs 2,500.',
    eligibility: [
      'All women delivering in Government hospitals',
      'No income restrictions',
      'Available for all deliveries',
    ],
    benefits: [
      'Free baby care kit worth Rs 2,500',
      'Contains 16 essential items',
      'Baby clothes, diapers, mosquito net',
      'Soap, oil, powder and other necessities',
    ],
    documents: [
      'Hospital delivery certificate',
      'Mother\'s identity proof',
      'Address proof',
    ],
    howToApply: 'No separate application needed. Kit is automatically provided at government hospital after delivery. Collect kit from hospital authorities before discharge. Sign acknowledgment receipt.',
    link: 'https://www.tn.gov.in/dph',
  },
  {
    id: 'amma-unavagam',
    name: 'Amma Unavagam (Subsidized Canteen)',
    type: 'tamilnadu',
    category: 'healthcare',
    shortDescription: 'Affordable nutritious meals for all',
    description: 'Amma Unavagam provides wholesome meals at subsidized rates. While not directly a healthcare scheme, it ensures nutritional security which is fundamental to health, especially for low-income families.',
    eligibility: [
      'Open to all citizens',
      'No income or identity restrictions',
      'Available in urban areas across Tamil Nadu',
    ],
    benefits: [
      'Breakfast at Rs 5',
      'Lunch and dinner at Rs 10',
      'Curd rice at Rs 3',
      'Hygienic and nutritious meals',
    ],
    documents: [
      'No documents required',
      'Walk-in and order',
    ],
    howToApply: 'Visit nearest Amma Unavagam center. Order desired meal. Pay at counter. No registration or documentation needed. Open to everyone.',
    link: 'https://www.chennai.tn.nic.in/departments/amma-unavagam.html',
  },

  // Additional Central Government Loan Schemes
  {
    id: 'pm-svanidhi',
    name: 'PM SVANidhi (Street Vendors AtmaNirbhar Nidhi)',
    type: 'government',
    category: 'loans',
    shortDescription: 'Microcredit scheme for street vendors',
    description: 'PM SVANidhi is a special micro-credit facility scheme for street vendors to help them resume their livelihoods that have been affected due to COVID-19. The scheme provides affordable working capital loans with no collateral to street vendors including women vendors.',
    eligibility: [
      'Street vendors vending in urban areas as on or before 24th March 2020',
      'Certificate of Vending/Identity Card issued by Urban Local Bodies',
      'Letter of Recommendation by ULB/Town Vending Committee',
      'No existing overdue loans',
    ],
    benefits: [
      'Collateral-free working capital loan up to Rs 10,000',
      'No processing fee or penalty on early repayment',
      'Digital payment incentive - cashback up to Rs 100/month',
      'Interest subsidy of 7% on regular repayment',
    ],
    documents: [
      'Aadhaar card',
      'Certificate of Vending/Identity Card from ULB',
      'Letter of Recommendation',
      'Bank account details',
      'Passport size photograph',
    ],
    howToApply: 'Apply online through PM SVANidhi portal (pmsvanidhi.mohua.gov.in). Fill the application form with personal and vending details. Upload required documents. Select preferred lending institution. Track application status online. Loan disbursed after verification.',
    link: 'https://pmsvanidhi.mohua.gov.in/',
  },
  {
    id: 'rashtriya-mahila-kosh',
    name: 'Rashtriya Mahila Kosh (RMK)',
    type: 'government',
    category: 'loans',
    shortDescription: 'Microfinance for poor women',
    description: 'Rashtriya Mahila Kosh (RMK) is a national level organization dedicated to providing microfinance services to bring about socio-economic upliftment of poor women. RMK provides credit to poor women through NGO-MFIs at concessional interest rates.',
    eligibility: [
      'Poor women from marginalized sections',
      'Members of Self-Help Groups or women collectives',
      'Living below poverty line or low income group',
      'Age 18 years or above',
    ],
    benefits: [
      'Loans ranging from Rs 10,000 to Rs 10 lakhs',
      'Low interest rates (6-8%)',
      'No collateral required',
      'Capacity building and training support',
    ],
    documents: [
      'Identity proof (Aadhaar, Voter ID)',
      'Income certificate',
      'SHG membership proof',
      'Bank account details',
      'Business plan/purpose of loan',
    ],
    howToApply: 'Contact RMK approved NGO-MFI or intermediary organization in your area. Join or form a Self-Help Group. Apply through the intermediary with required documents. Attend orientation and training sessions. Loan disbursed after group verification and approval.',
    link: 'http://rmk.nic.in/',
  },
  {
    id: 'sidbi-mahila-udyam-nidhi',
    name: 'SIDBI Mahila Udyam Nidhi',
    type: 'government',
    category: 'loans',
    shortDescription: 'Equity support for women entrepreneurs',
    description: 'SIDBI Mahila Udyam Nidhi is a special fund to support women entrepreneurs by providing equity-type assistance to small-scale industries owned and managed by women. The scheme aims to promote women entrepreneurship and help women-owned businesses grow.',
    eligibility: [
      'Women entrepreneur owning at least 51% stake',
      'Existing or new small-scale manufacturing unit',
      'Total investment up to Rs 10 crores',
      'Good track record and viable business plan',
    ],
    benefits: [
      'Equity/quasi-equity support up to Rs 10 lakhs',
      'Lower interest rates',
      'Flexible repayment terms',
      'Business advisory and mentoring support',
    ],
    documents: [
      'Business registration/incorporation documents',
      'Project report and financial projections',
      'Ownership proof (minimum 51% women ownership)',
      'Identity and address proof',
      'Bank statements and financial records',
    ],
    howToApply: 'Submit detailed project report to nearest SIDBI branch or regional office. Fill application form with business details. Provide proof of women ownership (minimum 51%). Submit financial projections and documents. SIDBI will evaluate and conduct due diligence. Funding disbursed after approval.',
    link: 'https://www.sidbi.in/',
  },

  // Additional Tamil Nadu Schemes
  {
    id: 'tn-mudra-facilitation',
    name: 'Tamil Nadu MUDRA Facilitation Scheme',
    type: 'tamilnadu',
    category: 'loans',
    shortDescription: 'State support for accessing MUDRA loans',
    description: 'The Tamil Nadu government provides additional support and facilitation services to help women entrepreneurs access MUDRA loans more easily. This includes handholding support, documentation assistance, and interest subvention in some cases.',
    eligibility: [
      'Women entrepreneurs in Tamil Nadu',
      'Existing or proposed micro/small enterprise',
      'Eligible for MUDRA loan (up to Rs 10 lakhs)',
      'Valid business plan',
    ],
    benefits: [
      'Free guidance for MUDRA loan application',
      'Interest subsidy up to 2% (subject to conditions)',
      'Documentation and handholding support',
      'Fast-track processing',
    ],
    documents: [
      'Identity proof (Aadhaar card)',
      'Address proof',
      'Business plan/proposal',
      'Proof of residence in Tamil Nadu',
      'Bank account details',
    ],
    howToApply: 'Visit nearest District Industries Centre (DIC) or MSME Development Institute. Express interest in MUDRA loan with state facilitation. Submit business plan and documents. DIC will guide through MUDRA application process. Apply to bank with DIC recommendation. Track status through DIC.',
    link: 'https://www.msmeonline.tn.gov.in/',
  },
  {
    id: 'pudhumai-penn-entrepreneur',
    name: 'Pudhumai Penn - State Entrepreneurship Grants',
    type: 'tamilnadu',
    category: 'loans',
    shortDescription: 'Seed grants for young women entrepreneurs',
    description: 'Building on the Pudhumai Penn education scheme, this entrepreneurship component provides seed grants and soft loans to young women graduates who want to start their own businesses. The scheme aims to convert educated women into job creators.',
    eligibility: [
      'Women graduates who received Pudhumai Penn education support',
      'Age between 21-35 years',
      'Resident of Tamil Nadu',
      'Have a viable business idea/plan',
    ],
    benefits: [
      'Seed grant up to Rs 50,000 (non-repayable)',
      'Soft loan up to Rs 5 lakhs at 4% interest',
      'Entrepreneurship training and mentorship',
      '6-month repayment holiday',
    ],
    documents: [
      'Pudhumai Penn beneficiary certificate',
      'Educational qualification certificates',
      'Detailed business plan',
      'Identity and address proof',
      'Bank account details',
    ],
    howToApply: 'Apply online through Tamil Nadu Skill Development Corporation portal. Fill entrepreneur application form. Upload educational certificates and business plan. Attend mandatory entrepreneurship training. Submit final business proposal. Grant and loan sanctioned after evaluation.',
    link: 'https://www.tnskill.tn.gov.in/',
  },

  // Additional Central Government Education Scheme
  {
    id: 'national-scholarship-portal',
    name: 'National Scholarship Portal (NSP) - Central Scholarships for Girls',
    type: 'government',
    category: 'education',
    shortDescription: 'Centralized portal for various girl child scholarships',
    description: 'The National Scholarship Portal (NSP) is a one-stop solution through which various services starting from student application, application receipt, processing, sanction and disbursement of various scholarships to students are enabled. Multiple central and state scholarships for girl students are available.',
    eligibility: [
      'Girl students from Class 1 to Post-graduation',
      'Various income criteria based on specific scholarship',
      'Good academic performance',
      'Indian citizen studying in recognized institution',
    ],
    benefits: [
      'Scholarships ranging from Rs 3,000 to Rs 30,000 per year',
      'Direct benefit transfer to student account',
      'Multiple schemes under one portal',
      'Covers tuition fees, hostel fees, books',
    ],
    documents: [
      'Aadhaar card (mandatory)',
      'Bank account details (Aadhaar linked)',
      'Income certificate',
      'Caste certificate (if applicable)',
      'Previous year mark sheets',
      'Admission proof/bonafide certificate',
    ],
    howToApply: 'Register on National Scholarship Portal (scholarships.gov.in). Complete one-time registration with Aadhaar. Login and select applicable scholarship schemes. Fill online application form. Upload required documents. Submit application before deadline. Track status online.',
    link: 'https://scholarships.gov.in/',
  },

  // Additional Tamil Nadu Mobility and Housing Schemes
  {
    id: 'amma-two-wheeler',
    name: 'Amma Two-Wheeler Subsidy / Mobility Pilots',
    type: 'tamilnadu',
    category: 'loans',
    shortDescription: 'Subsidized two-wheeler scheme for working women',
    description: 'The Amma Two-Wheeler scheme provides subsidized two-wheelers or financial assistance to purchase two-wheelers for working women and women entrepreneurs. This helps improve mobility and enables women to access employment opportunities more easily.',
    eligibility: [
      'Working women in Tamil Nadu',
      'Age between 18-45 years',
      'Family annual income below Rs 2.5 lakhs',
      'Valid driving license',
    ],
    benefits: [
      'Subsidy of 50% on two-wheeler cost (up to Rs 25,000)',
      'Low-interest loan for remaining amount',
      'Free helmet and insurance for first year',
      'Driving training support',
    ],
    documents: [
      'Employment proof/Self-employment certificate',
      'Income certificate',
      'Driving license',
      'Identity and address proof',
      'Bank account details',
    ],
    howToApply: 'Apply through nearest Amma Two-Wheeler facilitation center or online portal. Submit employment and income proof. Provide driving license. Select preferred two-wheeler model from approved list. Down payment required (after subsidy). Loan disbursed through bank for balance amount.',
    link: 'https://www.tn.gov.in/',
  },
  {
    id: 'tn-housing-assistance',
    name: 'TN Housing Assistance - Women Priority',
    type: 'tamilnadu',
    category: 'loans',
    shortDescription: 'Housing loans and grants with women priority',
    description: 'Tamil Nadu Housing Board provides special housing assistance to women-headed households with priority allocation and additional subsidies. The scheme aims to ensure safe and secure housing for women and their families.',
    eligibility: [
      'Women as primary applicant or head of household',
      'Resident of Tamil Nadu for at least 10 years',
      'Family annual income below Rs 3 lakhs',
      'No existing house in urban area',
    ],
    benefits: [
      'Priority allocation in housing schemes',
      'Grant up to Rs 2 lakhs for house construction',
      'Subsidized housing loan interest rate',
      'Waiver of registration charges for women applicants',
    ],
    documents: [
      'Income certificate',
      'Residence proof (10 years)',
      'Identity proof (Aadhaar)',
      'Non-possession certificate of house',
      'Bank account details',
    ],
    howToApply: 'Visit Tamil Nadu Housing Board office or apply online. Fill application form marking women priority category. Submit income and residence proof. Provide land documents if constructing on own land. Application evaluated based on income and need. Allotment letter issued for approved cases.',
    link: 'https://www.tnhb.tn.gov.in/',
  },
  {
    id: 'tn-sanitation-toilet',
    name: 'TN Sanitation / Toilet Grants (Women Priority)',
    type: 'tamilnadu',
    category: 'healthcare',
    shortDescription: 'Toilet construction grants with focus on women dignity',
    description: 'Tamil Nadu government provides grants for construction of individual household toilets with special priority for women applicants. The scheme recognizes that proper sanitation facilities are crucial for women\'s health, dignity, and safety.',
    eligibility: [
      'Households without toilet facility',
      'Women applicants given priority',
      'Family income below Rs 1.5 lakhs per year',
      'Ownership or long-term lease of land',
    ],
    benefits: [
      'Grant of Rs 12,000 for toilet construction',
      'Technical guidance for construction',
      'Additional Rs 3,000 for water connection',
      'Priority for women-headed households',
    ],
    documents: [
      'Income certificate',
      'House ownership/lease documents',
      'Identity proof of woman applicant',
      'No toilet declaration',
      'Bank account details',
    ],
    howToApply: 'Apply through Village Panchayat or Urban Local Body office. Fill application form with women applicant as primary. Submit income and house ownership proof. Panchayat will verify non-existence of toilet. Grant sanctioned and released in installments. Submit completion certificate for final installment.',
    link: 'https://www.tn.gov.in/ruraldevelopment',
  },
];

export const getSchemeById = (id: string): Scheme | undefined => {
  return schemes.find(scheme => scheme.id === id);
};

export const getSchemesByType = (type: 'government' | 'tamilnadu'): Scheme[] => {
  return schemes.filter(scheme => scheme.type === type);
};

export const getSchemesByCategory = (category: 'education' | 'loans' | 'healthcare'): Scheme[] => {
  return schemes.filter(scheme => scheme.category === category);
};

export const getSchemesByTypeAndCategory = (
  type: 'government' | 'tamilnadu',
  category: 'education' | 'loans' | 'healthcare'
): Scheme[] => {
  return schemes.filter(scheme => scheme.type === type && scheme.category === category);
};