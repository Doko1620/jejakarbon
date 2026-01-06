# Jejakarbon Platform - Phase 2 Enhancement Features PRD

## Document Information
**Version**: 2.0 - Phase 2 Enhancements  
**Date**: January 2026  
**Status**: Ready for Implementation  
**Parent Document**: Jejakarbon Platform PRD v1.0  
**Target**: Hackathon Demo Optimization & Post-Launch Features

---

## Overview

This document outlines Phase 2 enhancements to the Jejakarbon platform, focusing on features that:
1. Increase user engagement and retention
2. Strengthen the value proposition through visualization
3. Build trust through social proof
4. Expand market reach through localization
5. Support multiple stakeholder groups

These features are designed to be implemented after the MVP launch or integrated into the hackathon demo for maximum impact.

---

## Enhancement Priority Matrix

| Feature | Impact | Effort | Demo Value | Production Value | Priority |
|---------|--------|--------|------------|------------------|----------|
| Before/After Comparison | High | Medium | Very High | High | ⭐⭐⭐ |
| Multi-language Toggle | High | Low | High | Very High | ⭐⭐⭐ |
| Success Stories | Medium | Low | High | Medium | ⭐⭐ |
| Export Report | Medium | Medium | Medium | High | ⭐⭐ |
| Notification Center | Medium | Low | Low | High | ⭐ |
| Carbon Offset Calculator | Medium | Low | High | Medium | ⭐⭐ |
| Admin Dashboard | Low | High | Medium | Very High | ⭐ |

---

## Feature 1: Before/After Comparison Tool

### Priority: ⭐⭐⭐ HIGHEST IMPACT

### 1.1 Overview
An interactive comparison tool that visualizes the financial and environmental impact of adopting Jejakarbon's recommendations, allowing farmers to see potential savings and emission reductions over time.

### 1.2 Business Value
- **Conversion tool**: Turns interested farmers into active users
- **ROI clarity**: Removes adoption barriers by quantifying benefits
- **Pitch strength**: Powerful storytelling element for demos
- **Decision support**: Helps farmers justify investment to family/partners

### 1.3 User Stories
- As a farmer, I want to see how much money I can save by following recommendations, so I can decide if it's worth changing my practices
- As a cooperative leader, I want to show members the potential collective impact, so I can encourage adoption
- As a government official, I want to project policy impact, so I can evaluate subsidy programs

### 1.4 Feature Requirements

#### 1.4.1 Core Functionality
**Toggle View:**
- Two-column comparison layout: "Current Practices" vs "With Jejakarbon"
- Smooth animated transition between views
- Mobile: Swipe between views or vertical stack
- Desktop: Side-by-side columns

**Metrics Displayed:**
1. **Annual CO₂ Emissions** (tonnes)
   - Current baseline
   - Projected reduction
   - Percentage change with visual indicator
   
2. **Annual Operating Costs** (RM)
   - Current costs breakdown
   - Projected costs with optimizations
   - Absolute savings amount

3. **Carbon Credit Income** (RM)
   - Current: RM 0
   - Projected: Based on emission reductions
   - Credits earned per year

4. **Net Annual Benefit** (RM)
   - Combined savings + credit income
   - ROI percentage
   - Payback period (if any upfront investment)

#### 1.4.2 Time Progression Slider
**Implementation:**
- Horizontal slider: 6 months | 1 year | 2 years | 5 years
- All metrics update dynamically based on timeframe
- Compound benefits shown (e.g., year 2 has additional 5% efficiency gain)
- Cumulative totals displayed

**Example Output:**
```
At 1 Year:
Current          →  With Jejakarbon       Impact
45 tonnes CO₂    →  33 tonnes CO₂         -27% ↓
RM 35,000 costs  →  RM 26,600 costs      -RM 8,400 ↓
0 credits        →  12 credits            +RM 540 ↑
                    Net Benefit: RM 8,940/year
```

#### 1.4.3 Visual Design
- **Color coding:**
  - Red/orange for "Current" (problem state)
  - Green for "With Jejakarbon" (solution state)
  - Large arrows showing transformation
  
- **Charts:**
  - Bar chart showing before/after for each metric
  - Area chart showing cumulative savings over time
  - Donut chart breaking down where savings come from

- **Animations:**
  - Count-up animation for numbers
  - Smooth color transitions
  - Progress bars filling to show improvements

#### 1.4.4 Calculation Logic
**Emission Reductions (based on recommendation adoption):**
- Fertilizer optimization: 15-25% reduction
- Fuel efficiency: 10-20% reduction
- Energy improvements: 5-15% reduction
- Combined effect: 20-40% total reduction

**Cost Savings:**
- Reduced fertilizer use: RM 3,000-8,000/year
- Fuel savings: RM 2,000-5,000/year
- Energy savings: RM 500-2,000/year
- Reduced waste: RM 1,000-3,000/year

**Carbon Credits:**
- Calculate credits from emission reductions
- Apply current BCX market rate
- Factor in verification costs (10-15% of credit value)
- Net credit income

### 1.5 Technical Specifications

#### 1.5.1 Data Structure
```typescript
interface ComparisonData {
  current: {
    emissions: number; // tonnes CO2
    costs: number; // RM
    credits: number; // always 0
  };
  withJejakarbon: {
    emissions: number;
    costs: number;
    credits: number;
    creditValue: number; // RM
  };
  timeframe: '6months' | '1year' | '2years' | '5years';
  breakdown: {
    fertilizerSavings: number;
    fuelSavings: number;
    energySavings: number;
  };
}
```

#### 1.5.2 UI Components
- `ComparisonToggle`: Switch between views
- `MetricCard`: Individual metric comparison
- `ImpactChart`: Visual representation
- `TimeSlider`: Time progression control
- `SavingsBreakdown`: Detailed cost analysis

#### 1.5.3 Responsive Behavior
- **Mobile (< 768px)**: Vertical stack with swipe gestures
- **Tablet (768-1024px)**: Condensed side-by-side
- **Desktop (> 1024px)**: Full side-by-side with charts

### 1.6 Success Metrics
- 80%+ users interact with comparison tool
- Average time on feature: 2+ minutes
- 60%+ proceed to full calculation after viewing comparison
- Feature mentioned in 90%+ of positive user feedback

### 1.7 Future Enhancements
- Comparison sharing via social media
- "Challenge" feature: Compare with similar farms
- Historical tracking: Show actual vs projected over time
- What-if scenarios: Custom recommendation selection

---

## Feature 2: Success Stories / Testimonials Section

### Priority: ⭐⭐ HIGH IMPACT

### 2.1 Overview
A curated collection of farmer success stories showcasing real-world results, building trust and demonstrating the platform's effectiveness through social proof.

### 2.2 Business Value
- **Trust building**: Overcomes skepticism about new technology
- **Relatability**: Farmers see peers succeeding
- **Proof of concept**: Demonstrates real results, not just promises
- **Marketing content**: Reusable for promotional materials

### 2.3 User Stories
- As a skeptical farmer, I want to see real examples of others who succeeded, so I feel confident trying the platform
- As a cooperative leader, I want to share success stories with members, so I can encourage adoption
- As a marketing team member, I want compelling case studies, so I can promote the platform

### 2.4 Feature Requirements

#### 2.4.1 Story Card Components
Each success story includes:

**Profile Information:**
- Farmer name (real or anonymized with consent)
- Profile photo (professional, in their farm setting)
- Location (state/district in Malaysia)
- Farm size and crop type
- Years of experience

**Results Summary:**
- Time using Jejakarbon (e.g., "6 months")
- Key metric improvements:
  - Emissions reduced (% and tonnes)
  - Costs saved (RM and %)
  - Credits earned (number and RM value)
  - Additional benefits (e.g., "MSPO certified")

**Testimonial Quote:**
- 2-3 sentence quote from farmer
- Authentic, conversational tone
- Focuses on specific benefit or transformation
- Example: "Saya tidak sangka boleh jimat RM 8,000 setahun sambil bantu alam sekitar. Jejakarbon senang digunakan walaupun saya baru belajar guna smartphone."

**Call-to-Action:**
- "Read Full Story" button
- Expands to modal with detailed case study

#### 2.4.2 Initial Story Profiles

**Story 1: Ahmad bin Hassan (Perak)**
- **Profile**: 52 years old, palm oil farmer, 25 hectares
- **Challenge**: High fertilizer costs, wanted MSPO certification
- **Results after 8 months**:
  - 23% cost reduction (RM 7,200 saved)
  - 18% emissions reduction (8.5 tonnes CO₂)
  - 8 carbon credits earned (RM 360)
  - MSPO certified
- **Quote**: "Jejakarbon showed me I was using too much fertilizer. Now my costs are lower, and I got MSPO certification which helped me get better prices for my palm oil."

**Story 2: Siti Aminah binti Ibrahim (Johor)**
- **Profile**: 38 years old, rice farmer, 15 hectares, cooperative member
- **Challenge**: Struggling with low profit margins, fuel costs
- **Results after 6 months**:
  - 31% fuel cost reduction (RM 4,800 saved)
  - 15% emissions reduction (6.2 tonnes CO₂)
  - 6 carbon credits earned (RM 270)
  - Shared recommendations with 12 cooperative members
- **Quote**: "The AI told me how to plan my transport better. I save on fuel, and now my whole cooperative is using Jejakarbon. Together we're making bigger impact."

**Story 3: Raj Kumar a/l Selvam (Kedah)**
- **Profile**: 29 years old, vegetable farmer, 8 hectares, second generation
- **Challenge**: Wanted to modernize family farm, reduce environmental impact
- **Results after 4 months**:
  - 19% cost reduction (RM 3,400 saved)
  - 22% emissions reduction (4.1 tonnes CO₂)
  - 4 carbon credits earned (RM 180)
  - Increased farm reputation with sustainability badge
- **Quote**: "Young farmers like me care about climate change. Jejakarbon helps me run a modern, sustainable farm while honoring my father's legacy."

#### 2.4.3 Layout & Design

**Grid View (Main Page):**
- 3 cards in a row (desktop)
- 2 cards per row (tablet)
- 1 card per row (mobile)
- Card design:
  - Farmer photo at top (circular crop)
  - Name and location
  - Key stats in green badges
  - Quote snippet (truncated to 2 lines)
  - "Read More" button

**Expanded View (Modal):**
- Full-screen modal overlay
- Larger photo
- Complete case study with sections:
  - Background
  - Challenge
  - Solution (how they used Jejakarbon)
  - Results (detailed metrics with charts)
  - What's next (future plans)
- Image gallery (3-4 photos from their farm)
- Video testimonial placeholder or embed
- Social share buttons
- "Calculate Your Impact" CTA

#### 2.4.4 Content Strategy

**Phase 1 (Hackathon/Demo):**
- Use 3 fictional but realistic profiles
- Stock photos or AI-generated farmer portraits
- Placeholder video thumbnails

**Phase 2 (Production):**
- Record actual video testimonials
- Professional photography at farms
- Legal consent and release forms
- Monthly addition of new stories

**Content Guidelines:**
- Authentic voice (not overly polished)
- Specific numbers and results
- Relatable challenges
- Diverse representation (age, gender, region, crop type)
- Bilingual (English and Bahasa Malaysia)

### 2.5 Technical Specifications

#### 2.5.1 Data Structure
```typescript
interface SuccessStory {
  id: string;
  farmer: {
    name: string;
    age: number;
    location: string;
    profilePhoto: string;
    farmSize: number;
    cropType: string;
    yearsExperience: number;
  };
  duration: string; // "6 months", "1 year"
  results: {
    costReduction: { percentage: number; amount: number };
    emissionsReduction: { percentage: number; tonnes: number };
    creditsEarned: { count: number; value: number };
    additionalBenefits: string[];
  };
  testimonial: {
    quote: string;
    quoteLanguage: 'en' | 'ms';
  };
  caseStudy: {
    background: string;
    challenge: string;
    solution: string;
    detailedResults: string;
    futureGoals: string;
  };
  media: {
    photos: string[];
    videoUrl?: string;
  };
  featured: boolean;
  publishDate: string;
}
```

#### 2.5.2 UI Components
- `StoryCard`: Preview card component
- `StoryModal`: Expanded case study view
- `StoryGrid`: Layout container
- `VideoPlayer`: Testimonial video component

### 2.6 Success Metrics
- Click-through rate on "Read More": 40%+
- Average time in expanded view: 90+ seconds
- Story section leads to 25%+ calculator usage
- User feedback mentions stories as trust factor

### 2.7 Future Enhancements
- User-submitted stories
- Community voting on most inspiring stories
- "Similar Farmer" recommendations
- Regional filtering
- Success story newsletter

---

## Feature 3: Multi-language Toggle (Bahasa Malaysia)

### Priority: ⭐⭐⭐ CRITICAL FOR MARKET

### 3.1 Overview
Language localization enabling users to switch between English and Bahasa Malaysia, making the platform accessible to all Malaysian farmers regardless of language preference.

### 3.2 Business Value
- **Market reach**: 60%+ of Malaysian farmers prefer Bahasa Malaysia
- **Accessibility**: Removes language barriers for rural farmers
- **Cultural respect**: Shows understanding of local context
- **Competitive advantage**: Most agtech platforms are English-only

### 3.3 User Stories
- As a rural farmer who speaks primarily Bahasa Malaysia, I want the interface in my language, so I can use the platform confidently
- As a cooperative administrator, I want to toggle languages during training sessions, so I can accommodate diverse members
- As an older farmer, I want familiar terminology, so I don't feel intimidated by technology

### 3.4 Feature Requirements

#### 3.4.1 Language Switcher UI
**Header Placement:**
- Top-right corner of navigation
- Simple toggle design: `EN | BM`
- Current language highlighted in green
- Smooth transition when switching

**Mobile Behavior:**
- Accessible in hamburger menu if space constrained
- Persistent across all pages
- Remembers user preference (localStorage)

**Visual Design:**
```
┌──────────────────────────────┐
│  🌱 Jejakarbon    [EN | BM]  │
└──────────────────────────────┘
```

#### 3.4.2 Translation Scope

**Phase 1 (Essential - 30 strings):**
- Navigation menu items
- Section headings
- Button labels (Calculate, Submit, Download, etc.)
- Form field labels
- Key metric names
- Success/error messages

**Phase 2 (Extended - 100+ strings):**
- All UI text
- Help text and tooltips
- Error messages
- Recommendations text
- Success story content

**Phase 3 (Complete - 300+ strings):**
- Full content localization
- Regional terminology variations
- Context-specific agricultural terms

#### 3.4.3 Key Translations

**Navigation & Core UI:**
| English | Bahasa Malaysia |
|---------|-----------------|
| Home | Laman Utama |
| Dashboard | Papan Pemuka |
| Calculator | Kalkulator |
| Recommendations | Cadangan |
| Community | Komuniti |
| About | Tentang |
| Help | Bantuan |

**Carbon Calculator:**
| English | Bahasa Malaysia |
|---------|-----------------|
| Carbon Emissions Calculator | Kalkulator Pelepasan Karbon |
| Land Size (hectares) | Saiz Tanah (hektar) |
| Fertilizer Type | Jenis Baja |
| Fuel Consumption | Penggunaan Bahan Api |
| Calculate Emissions | Kira Pelepasan |
| Your Results | Keputusan Anda |
| Total Emissions | Jumlah Pelepasan |

**Metrics & Results:**
| English | Bahasa Malaysia |
|---------|-----------------|
| tonnes CO₂ | tan CO₂ |
| Annual Savings | Penjimatan Tahunan |
| Carbon Credits | Kredit Karbon |
| Recommendations | Cadangan |
| Compliance Score | Skor Pematuhan |
| Community Impact | Impak Komuniti |

**Action Buttons:**
| English | Bahasa Malaysia |
|---------|-----------------|
| Get Started | Mulakan |
| Calculate | Kira |
| Submit | Hantar |
| Download Report | Muat Turun Laporan |
| Try Sample | Cuba Sampel |
| Learn More | Ketahui Lebih Lanjut |

**Success Stories:**
| English | Bahasa Malaysia |
|---------|-----------------|
| Success Stories | Kisah Kejayaan |
| Farmer Profile | Profil Petani |
| Results Achieved | Keputusan Dicapai |
| Read Full Story | Baca Kisah Penuh |

#### 3.4.4 Agricultural Terminology
Use locally familiar terms:
- Palm Oil: Kelapa Sawit
- Rice: Padi
- Fertilizer: Baja
- Pesticide: Racun Perosak
- Irrigation: Pengairan
- Harvest: Tuaian
- Yield: Hasil
- Sustainable: Mampan / Lestari

#### 3.4.5 Cultural Adaptations
**Name Localization:**
- English mode: "Ahmad Hassan"
- BM mode: "Ahmad bin Hassan" (include patronymic)

**Currency:**
- Both modes use "RM" (standard in Malaysia)
- Numbers: Use Malaysian formatting (comma for thousands)

**Date Format:**
- English: "Jan 4, 2026"
- BM: "4 Jan 2026"

### 3.5 Technical Specifications

#### 3.5.1 Implementation Approach
**Option 1: React Context + JSON files (Recommended)**
```typescript
// translations/en.json
{
  "nav.home": "Home",
  "calculator.title": "Carbon Emissions Calculator",
  "button.calculate": "Calculate"
}

// translations/ms.json
{
  "nav.home": "Laman Utama",
  "calculator.title": "Kalkulator Pelepasan Karbon",
  "button.calculate": "Kira"
}
```

**Option 2: i18next Library**
- More robust for scaling
- Supports pluralization, interpolation
- Larger bundle size

#### 3.5.2 Data Structure
```typescript
interface Translation {
  locale: 'en' | 'ms';
  strings: Record<string, string>;
}

interface LanguageContext {
  currentLanguage: 'en' | 'ms';
  setLanguage: (lang: 'en' | 'ms') => void;
  t: (key: string) => string; // translation function
}
```

#### 3.5.3 State Management
- Use React Context for global language state
- Persist preference in localStorage: `jejakarbon_language`
- Default to browser language if Malay, else English
- Allow URL parameter override: `?lang=ms`

#### 3.5.4 Component Pattern
```typescript
import { useTranslation } from './contexts/LanguageContext';

function Calculator() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('calculator.title')}</h1>
      <button>{t('button.calculate')}</button>
    </div>
  );
}
```

### 3.6 Quality Assurance

**Translation Review:**
- Native speaker review required
- Agricultural expert consultation for terminology
- User testing with Bahasa Malaysia speakers
- Avoid direct Google Translate (often inaccurate for context)

**Testing Checklist:**
- ✅ All UI elements translate correctly
- ✅ No text overflow or layout breaks
- ✅ Numbers and currency format correctly
- ✅ Date formatting is appropriate
- ✅ Language preference persists across sessions
- ✅ Charts and graphs use translated labels

### 3.7 Success Metrics
- 55%+ of users choose Bahasa Malaysia
- Zero layout breaks due to translation
- User satisfaction score equal across both languages
- Reduced support inquiries about "app too difficult"

### 3.8 Future Enhancements
- Tamil language support (for estate workers)
- Chinese language support (for Chinese-Malaysian farmers)
- Regional dialect variations
- Voice interface in local languages
- WhatsApp bot in Bahasa Malaysia

---

## Feature 4: Export Report Feature

### Priority: ⭐⭐ MEDIUM-HIGH IMPACT

### 4.1 Overview
Generate and export comprehensive PDF reports summarizing farm carbon footprint, recommendations, and projected savings for sharing with stakeholders.

### 4.2 Business Value
- **Credibility**: Professional reports increase trust
- **Shareability**: Farmers can show family, banks, cooperatives
- **Compliance**: Documentation for MSPO or other certifications
- **Referral mechanism**: Reports contain Jejakarbon branding

### 4.3 User Stories
- As a farmer seeking a loan, I want a professional report, so I can show the bank my sustainable practices
- As a cooperative member, I want to share my results with leadership, so they see the value of Jejakarbon
- As an MSPO auditor, I want documented evidence of emissions tracking, so I can verify compliance

### 4.4 Feature Requirements

#### 4.4.1 Report Contents

**Cover Page:**
- Jejakarbon logo and branding
- Report title: "Carbon Footprint Assessment Report"
- Farm name and location
- Report date
- Reference number (for tracking)

**Section 1: Farm Profile**
- Farmer name and contact
- Location (state, district)
- Farm size and crop type
- Years in operation
- Date of assessment

**Section 2: Current Emissions Summary**
- Total annual emissions (tonnes CO₂e)
- Emissions breakdown by source (chart)
- Comparison to regional average
- Emissions intensity (CO₂/hectare)

**Section 3: Detailed Analysis**
- Fertilizer emissions (type, quantity, impact)
- Fuel and energy emissions
- Water usage impact
- Livestock emissions (if applicable)
- Methodology and calculation standards

**Section 4: Recommendations**
- List of 3-5 prioritized recommendations
- For each recommendation:
  - Description and implementation steps
  - Estimated cost savings
  - Emissions reduction potential
  - Difficulty rating and timeline
  - ROI calculation

**Section 5: Projected Impact**
- Before/after comparison table
- Savings timeline (1 year, 2 years, 5 years)
- Carbon credit potential
- Net financial benefit

**Section 6: MSPO Compliance Status** (if applicable)
- Current compliance score
- Areas of strength
- Gap analysis
- Steps to full compliance

**Section 7: Community Context**
- Regional aggregated data
- Farmer's ranking (optional, with consent)
- Collective impact statistics

**Footer on Each Page:**
- Jejakarbon branding
- Page numbers
- Report reference number
- Disclaimer: "This assessment is based on self-reported data..."

#### 4.4.2 Report Formats

**PDF (Primary):**
- Standard A4 size
- Professional layout with consistent styling
- Embedded charts and graphs
- File size: < 2MB
- Filename: `Jejakarbon_Report_[FarmName]_[Date].pdf`

**CSV (Data Export - Secondary):**
- Raw data for farmers who want to analyze further
- All metrics in structured format
- Compatible with Excel/Google Sheets

**Print-Friendly Version:**
- Black and white optimized
- Reduced graphics
- Larger fonts for older farmers

#### 4.4.3 UI/UX Flow

**Report Generation:**
1. User clicks "Download Report" button (on results page)
2. Loading modal appears: "Generating your report..."
3. Progress indicator (3-5 seconds)
4. Success message: "Report ready!"
5. Auto-download PDF + option to email

**Email Option:**
- Input email address (pre-filled if available)
- "Send Report to Email" button
- Confirmation: "Report sent to [email]"
- Includes link to view online version

**Customization Options (Future):**
- Include/exclude certain sections
- Add custom notes
- Choose language (EN/BM)
- Add farm logo or photo

#### 4.4.4 Visual Design

**Color Scheme:**
- Primary: Jejakarbon green (#059669)
- Secondary: Neutral grays
- Accent: Gold for highlights
- Charts: Green gradient palette

**Typography:**
- Headers: Serif font (professional feel)
- Body: Sans-serif (readability)
- Consistent hierarchy

**Layout:**
- Clean, modern design
- Ample white space
- Professional charts (no clipart)
- Consistent margins and spacing

### 4.5 Technical Specifications

#### 4.5.1 PDF Generation Options

**Option 1: Client-side with jsPDF + html2canvas**
```typescript
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

async function generateReport(data: ReportData) {
  const pdf = new jsPDF();
  // Render report content
  pdf.save('Jejakarbon_Report.pdf');
}
```
- Pros: No server required, instant generation
- Cons: Limited styling control, larger bundle

**Option 2: Server-side with Puppeteer**
- Pros: Better quality, full CSS support
- Cons: Requires backend, slower generation

**Option 3: Template-based with PDFKit**
- Pros: Precise control, professional quality
- Cons: More development time

**Recommendation for Hackathon:** Option 1 (client-side)
**Recommendation for Production:** Option 2 (server-side)

#### 4.5.2 Data Structure
```typescript
interface ReportData {
  farmProfile: FarmProfile;
  currentEmissions: EmissionsData;
  recommendations: Recommendation[];
  projectedImpact: ComparisonData;
  complianceStatus?: ComplianceData;
  generatedDate: string;
  referenceNumber: string;
}
```

#### 4.5.3 Email Integration
- Use SendGrid or similar service
- Template for email body
- Attach PDF or include download link
- Track email opens (analytics)

### 4.6 Success Metrics
- 40%+ users download report
- Reports shared 2+ times on average
- 15%+ referrals come from shared reports
- Zero complaints about report quality

### 4.7 Future Enhancements
- Multi-year trend reports
- Comparison with similar farms
- Interactive online version with live data
- Blockchain-verified reports (tamper-proof)
- White-label reports for cooperatives

---

## Feature 5: Real-time Notification Center

### Priority: ⭐ LOW-MEDIUM IMPACT

### 5.1 Overview
An in-app notification system that keeps farmers informed about carbon market changes, compliance deadlines, community updates, and personalized alerts.

### 5.2 Business Value
- **Engagement**: Brings users back to the app regularly
- **Timeliness**: Alerts about price changes increase trading
- **Value delivery**: Proactive suggestions feel like personal assistant
- **Retention**: Reduces app abandonment

### 5.3 User Stories
- As a farmer with carbon credits to sell, I want alerts when prices spike, so I can maximize my earnings
- As an MSPO applicant, I want deadline reminders, so I don't miss important dates
- As a community member, I want to see what others are achieving, so I feel motivated

### 5.4 Feature Requirements

#### 5.4.1 Notification Types

**Market Updates:**
- "Carbon prices up 8% today! Good time to sell your 12 credits"
- "BCX trading volume increased 40% this week"
- "New buyer looking for agricultural credits in your region"

**Compliance Alerts:**
- "MSPO document deadline: 15 days remaining"
- "Your compliance score dropped to 68% - action needed"
- "Congratulations! You've achieved MSPO certification"

**Community Updates:**
- "Pak Yusof from Perak reduced emissions by 34%"
- "Your region (Johor) has collectively saved 450 tonnes CO₂ this month"
- "5 new farmers from your district joined Jejakarbon"

**Personalized Recommendations:**
- "Monsoon season approaching - time to adjust fertilizer schedule"
- "You haven't logged data in 7 days - stay on track!"
- "New recommendation available based on recent farm performance"

**System Announcements:**
- "New feature: Before/After comparison tool now available"
- "Jejakarbon now supports Bahasa Malaysia"
- "Scheduled maintenance: Jan 15, 2-4 AM"

#### 5.4.2 UI Components

**Notification Bell Icon:**
- Location: Top-right header
- Badge shows unread count (red circle)
- Animated pulse when new notification arrives
- Click to open dropdown panel

**Notification Panel:**
- Dropdown from header (desktop)
- Full-screen panel (mobile)
- Shows 5 most recent notifications
- "View All" link to full notifications page
- Mark all as read button

**Notification Card:**
- Icon (based on type: chart, bell, users, etc.)
- Title (bold, 1 line)
- Description (2-3 lines)
- Timestamp ("2 hours ago", "yesterday")
- Action button if applicable ("View Details", "Sell Now")
- Read/unread indicator

**Full Notifications Page:**
- Tabs: All | Market | Compliance | Community | System
- Infinite scroll or pagination
- Filter by date range
- Search functionality
- Delete/archive options

#### 5.4.3 Notification Settings

**User Preferences:**
- Toggle on/off for each notification type
- Frequency control: Immediate | Daily digest | Weekly summary
- Quiet hours (e.g., 10 PM - 7 AM)
- Delivery method: In-app | Email | SMS | WhatsApp

**Smart Defaults:**
- Market alerts: ON (critical for trading)
- Compliance: ON (important deadlines)
- Community: ON (moderate engagement)
- System: ON (but low priority)

#### 5.4.4 Notification Logic

**Trigger Conditions:**

Market Notifications:
- Carbon price changes > 5%
- Trading volume > 2x average
- New credit buyers in region
- Weekly market summary every Monday

Compliance Notifications:
- 30 days before deadline
- 14 days before deadline
- 7 days before deadline
- Score drops > 10 points
- New document uploaded/approved

Community Notifications:
- Someone in your district joins
- Regional milestone reached (1000 farmers, 10k tonnes reduced)
- Weekly community