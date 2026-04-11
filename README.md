# Arthika - Financial Literacy Platform for Rural Women

**Arthika** is a comprehensive web platform designed to empower rural women through financial literacy education and easy access to government schemes information.

## 🌟 Overview

Arthika provides:
- **Financial Literacy Education**: Learn about savings, expense management, investment basics, and emergency planning
- **Government Schemes Database**: Comprehensive information about 14+ central and state schemes
- **Easy Navigation**: Browse schemes by category (Education, Loans, Healthcare) or by government type
- **Detailed Information**: Each scheme includes eligibility, benefits, required documents, and step-by-step application instructions
- **Official Links**: Direct links to official scheme websites for applications

## 🎯 Target Audience

Rural women in India, particularly in Tamil Nadu, looking to:
- Learn financial management skills
- Access government benefits and schemes
- Start or grow their businesses
- Secure healthcare and education for their families
- Build financial independence

## 📱 Pages & Features

### 1. **Home Page** (`/`)
   - Hero section with platform introduction
   - Quick access cards to main features
   - Statistics showcase
   - Financial literacy importance section
   - Call-to-action buttons

### 2. **Financial Literacy** (`/financial-literacy`)
   - **Understanding Savings**: Why save, how to save, savings tips
   - **Managing Expenses**: Types of expenses, budgeting, expense tracking
   - **Growing Your Money**: Safe investment options (FDs, Post Office, Mutual Funds)
   - **Emergency Planning**: Building emergency fund, financial safety net
   - **FAQ Section**: Common questions answered

### 3. **Categories** (`/categories`)
   - **Education Schemes**: Girl child education, scholarships, higher education support
   - **Loan Schemes**: Microfinance, business loans, entrepreneurship support
   - **Healthcare Schemes**: Health insurance, maternal care, wellness programs
   - Each category shows example schemes and links to filtered scheme list

### 4. **All Schemes** (`/schemes`)
   - **Dual Filtering System**:
     - Filter by Type: All / Central Government / Tamil Nadu
     - Filter by Category: All / Education / Loans / Healthcare
   - **Scheme Cards** displaying:
     - Scheme name and type badge
     - Category icon
     - Short description
     - Key benefits (top 2)
     - View Details button
     - External link to official website
   - Real-time filter count

### 5. **Scheme Detail Pages** (`/scheme/:id`)
   - Full scheme information:
     - Comprehensive description
     - Complete eligibility criteria
     - All benefits listed
     - Required documents with numbering
     - Detailed "How to Apply" instructions
     - Official website link
   - **FAQ Section**: Common application questions
   - **Important Notice**: Warnings about scams and verification
   - Navigation: Back button and "View Other Schemes" link

## 📊 Schemes Database

### Central Government Schemes (7)

**Education:**
1. Beti Bachao Beti Padhao
2. Sukanya Samriddhi Yojana

**Loans:**
3. Pradhan Mantri Mudra Yojana (PMMY)
4. Stand Up India Scheme
5. NSFDC Micro Finance Scheme

**Healthcare:**
6. Ayushman Bharat PM-JAY
7. Pradhan Mantri Surakshit Matritva Abhiyan

### Tamil Nadu Schemes (7)

**Education:**
8. Pudhumai Penn Scheme
9. Moovalur Ramamirtham Higher Education Assurance Scheme

**Loans:**
10. Tamil Nadu Women Self-Help Group Scheme
11. Amma Creches and Working Women Hostels

**Healthcare:**
12. Chief Minister's Comprehensive Health Insurance Scheme
13. Amma Baby Care Kit Scheme
14. Amma Unavagam (Subsidized Canteen)

## 🎨 Design Features

- **Color Scheme**: Purple and pink gradients representing empowerment and femininity
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Accessible Navigation**: Sticky header with clear menu items
- **Icon System**: Lucide React icons for visual clarity
- **Card-based Layout**: Clean, modern card designs for easy scanning
- **Gradient Buttons**: Eye-catching CTAs with hover effects
- **Badge System**: Visual indicators for scheme types and categories

## 🛠️ Technical Stack

- **Framework**: React with TypeScript
- **Routing**: React Router v7 (Data mode)
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📁 Project Structure

```
src/app/
├── App.tsx                 # Main app entry with RouterProvider
├── Root.tsx                # Root layout with Navigation and Footer
├── routes.ts               # Route configuration
├── components/
│   ├── Navigation.tsx      # Top navigation bar
│   ├── Footer.tsx         # Footer with links and info
│   └── ui/                # Reusable UI components
├── data/
│   └── schemes.ts         # Complete schemes database
└── pages/
    ├── Home.tsx           # Homepage
    ├── FinancialLiteracy.tsx  # Educational content
    ├── Categories.tsx     # Category browse page
    ├── Schemes.tsx        # Schemes listing with filters
    └── SchemeDetail.tsx   # Individual scheme details
```

## 🚀 Key Features

### For Users:
- ✅ No registration required
- ✅ Free access to all information
- ✅ Mobile-friendly design
- ✅ Simple, clear language
- ✅ Direct links to official scheme websites
- ✅ Step-by-step application guidance

### For Education:
- ✅ Comprehensive financial literacy content
- ✅ Practical tips for rural women
- ✅ Real-world examples and scenarios
- ✅ Investment safety guidelines
- ✅ Scam awareness information

### For Scheme Discovery:
- ✅ Multiple ways to browse (category, type, search)
- ✅ Clear eligibility criteria
- ✅ Complete document requirements
- ✅ Official government links
- ✅ Application process explained

## 🌐 Navigation Flow

```
Home
├── Financial Literacy → Learn basics → Schemes
├── Categories → Select category → Filtered schemes → Scheme detail
├── All Schemes → Apply filters → Scheme detail
└── Scheme Detail → Official website (external)
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px - Single column layout, hamburger menu
- **Tablet**: 768px - 1024px - 2 column grids
- **Desktop**: > 1024px - 3-4 column grids, expanded navigation

## 🔗 Important Links

All schemes link to their official government websites for applications:
- Central Government: india.gov.in, respective ministry sites
- Tamil Nadu: tn.gov.in and department-specific portals

## ⚠️ Disclaimers

The website includes clear disclaimers:
- Information verification through official sources
- Warning against scams and fraud
- No guarantee of scheme approval
- Not for collecting PII or sensitive data

## 🎯 User Journey Examples

### Journey 1: Learning Financial Basics
Home → Financial Literacy → Read about savings → Explore Schemes → Apply

### Journey 2: Finding Education Scheme
Home → Categories → Education → View schemes → Select scheme → Read details → Apply

### Journey 3: Browsing Tamil Nadu Schemes
Home → All Schemes → Filter: Tamil Nadu → Browse → Select → Apply

## 📈 Future Enhancements (Not Implemented)

Potential features for future development:
- Multilingual support (Tamil, Hindi)
- Scheme eligibility calculator
- Application status tracking (requires backend)
- Community forum for women (requires backend)
- Success stories section
- Downloadable guides (PDF)
- Scheme comparison tool
- Notification system for new schemes

## 🤝 Support & Help

Users can find help through:
- FAQ sections on each page
- Official scheme helplines listed
- CSC (Common Service Centre) locations
- Gram Panchayat offices
- Government bank branches

## 📄 License

This is an educational/informational platform providing public information about government schemes.

---

**Built with ❤️ for rural women empowerment**

*Last Updated: March 27, 2026*
