# Jejakarbon Platform - Product Requirements Document

## 1. Executive Summary

### 1.1 Product Overview
Jejakarbon is a comprehensive digital platform designed to empower Malaysian farmers to combat climate change through sustainable agriculture. The platform simplifies carbon tracking, enables MSPO compliance monitoring, and integrates farmers into the carbon credit economy via the Bursa Carbon Exchange (BCX).

### 1.2 Vision Statement
To create a sustainable agricultural ecosystem in Malaysia where farmers are rewarded for climate-positive practices, driving both environmental impact and economic prosperity.

### 1.3 Strategic Alignment
- **SDG 12**: Responsible Consumption and Production
- **SDG 13**: Climate Action
- **SDG 17**: Partnerships for the Goals

---

## 2. Problem Statement

### 2.1 Current Challenges
- Malaysian farmers lack accessible tools to measure their carbon footprint
- Limited awareness and access to carbon credit markets
- Complex MSPO certification requirements create barriers to compliance
- No clear economic incentive for adopting sustainable farming practices
- Fragmented data makes it difficult to demonstrate collective environmental impact

### 2.2 Target Impact
Enable Malaysian farmers to reduce agricultural emissions while generating additional income through carbon credits, creating a win-win scenario for climate and economic development.

---

## 3. Target Users & Stakeholders

### 3.1 Primary Users
- **Small to Medium-Scale Farmers**: Individual farmers managing 5-100 hectares
- **Plantation Owners**: Larger agricultural operations seeking MSPO certification
- **Agricultural Cooperatives**: Groups of farmers working collectively

### 3.2 Secondary Stakeholders
- Bursa Carbon Exchange (BCX)
- MSPO Certification Bodies
- Agricultural Extension Services
- Environmental NGOs
- Government Agricultural Departments

---

## 4. Product Goals & Success Metrics

### 4.1 Goals
1. Onboard 5,000+ Malaysian farmers within the first year
2. Help farmers reduce carbon emissions by an average of 15-20%
3. Facilitate at least 10,000 carbon credit transactions via BCX
4. Achieve 80% MSPO compliance among participating farmers
5. Create a community of climate-conscious farmers

### 4.2 Key Performance Indicators (KPIs)
- Number of active users (monthly/quarterly)
- Total carbon emissions tracked (tonnes CO2e)
- Total emissions reduction achieved (tonnes CO2e)
- Number of carbon credits traded
- Revenue generated for farmers through carbon credits
- MSPO compliance rate among users
- User engagement rate (login frequency, feature usage)
- Net Promoter Score (NPS)

---

## 5. Core Features & Functionality

### 5.1 AI-Powered Carbon Emissions Calculator

#### 5.1.1 Purpose
Enable farmers to measure their agricultural carbon footprint accurately and consistently.

#### 5.1.2 Input Parameters
- Land size (hectares)
- Crop types
- Fertilizer types and quantities
- Fuel consumption (machinery, transport)
- Water usage
- Livestock data (if applicable)
- Energy consumption

#### 5.1.3 Output
- Total carbon footprint (tonnes CO2e)
- Breakdown by emission source
- Comparison to baseline/industry average
- Trend analysis over time
- Visual dashboards and charts

#### 5.1.4 Technical Requirements
- Real-time calculation engine
- Support for multiple agricultural scenarios
- Mobile-responsive interface
- Offline data entry capability with sync
- Export functionality (PDF, CSV)

---

### 5.2 MSPO Compliance Tracker

#### 5.2.1 Purpose
Help farmers monitor and achieve Malaysian Sustainable Palm Oil (MSPO) certification standards.

#### 5.2.2 Features
- Compliance checklist based on MSPO requirements
- Document upload and management
- Deadline tracking and reminders
- Gap analysis and recommendations
- Progress dashboard
- Certification readiness score

#### 5.2.3 Key Functionality
- Track compliance across all MSPO principles
- Alert system for upcoming deadlines
- Integration with document verification systems
- Historical compliance records

---

### 5.3 Carbon Market Connection (BCX Integration)

#### 5.3.1 Purpose
Connect farmers directly to the Bursa Carbon Exchange to trade verified carbon credits.

#### 5.3.2 Features
- Carbon credit calculation and verification
- Real-time BCX market pricing
- Credit listing and trading interface
- Transaction history and reporting
- Payment processing integration
- Carbon credit portfolio management

#### 5.3.3 User Journey
1. Farmer implements sustainable practices
2. Platform tracks and verifies emission reductions
3. Credits are calculated and tokenized
4. Credits are listed on BCX marketplace
5. Trading occurs
6. Payment is processed to farmer's account

#### 5.3.4 Technical Requirements
- Secure API integration with BCX
- Blockchain or verification system for credit authenticity
- Payment gateway integration
- KYC/compliance checks

---

### 5.4 AI-Powered Personalized Recommendations

#### 5.4.1 Purpose
Provide actionable, context-specific advice to farmers for reducing emissions and costs.

#### 5.4.2 Recommendation Categories
- Fertilizer optimization
- Transport and logistics efficiency
- Energy consumption reduction
- Water management
- Crop rotation strategies
- Equipment upgrade suggestions
- Alternative sustainable practices

#### 5.4.3 AI Capabilities
- Machine learning models trained on agricultural data
- Personalization based on farm profile
- ROI calculations for each recommendation
- Success rate indicators based on similar farms
- Seasonal and weather-based recommendations

---

### 5.5 Community Impact Dashboard

#### 5.5.1 Purpose
Showcase collective environmental impact of all platform users to foster community engagement.

#### 5.5.2 Features
- Aggregate emissions data (regional, national)
- Total carbon credits generated
- Number of farmers participating
- Environmental impact metrics (equivalent to trees planted, cars off the road)
- Regional leaderboards
- Success stories and case studies
- Community forum/discussion board

#### 5.5.3 Data Visualization
- Interactive maps showing regional impact
- Time-series graphs of collective progress
- Comparative analytics
- Social sharing capabilities

---

## 6. User Experience & Interface Requirements

### 6.1 Design Principles
- Mobile-first design (majority of farmers use smartphones)
- Simple, intuitive navigation
- Multi-language support (Bahasa Malaysia, English, Chinese, Tamil)
- Accessibility compliance (WCAG 2.1 Level AA)
- Minimal data input burden

### 6.2 Key User Flows
1. **Onboarding**: Farm profile creation → Initial carbon assessment → Feature tour
2. **Regular Usage**: Log in → View dashboard → Input monthly data → Review recommendations
3. **Carbon Trading**: Generate credits → Review market → List for sale → Complete transaction
4. **MSPO Tracking**: Check compliance status → Upload documents → Address gaps → Monitor progress

### 6.3 Platform Channels
- Web application
- Mobile application (iOS and Android)
- SMS notifications for critical alerts
- WhatsApp integration for support

---

## 7. Technical Architecture

### 7.1 System Components
- Frontend (Web & Mobile Apps)
- Backend API Server
- AI/ML Processing Engine
- Database (User data, emissions data, transactions)
- Integration Layer (BCX, payment gateways, MSPO systems)
- Analytics & Reporting Engine

### 7.2 Technology Stack (Recommended)
- **Frontend**: React.js (Web), React Native (Mobile)
- **Backend**: Node.js or Python (Django/FastAPI)
- **Database**: PostgreSQL with TimescaleDB for time-series data
- **AI/ML**: TensorFlow or PyTorch for recommendation engine
- **Cloud**: AWS or Google Cloud Platform
- **APIs**: RESTful APIs with GraphQL for complex queries

### 7.3 Security & Compliance
- End-to-end encryption for sensitive data
- GDPR/PDPA compliance for data privacy
- Role-based access control (RBAC)
- Regular security audits
- Secure API authentication (OAuth 2.0)
- Data backup and disaster recovery plans

---

## 8. Data Requirements

### 8.1 Data Collection
- Farm profile data
- Carbon emission data (multiple sources)
- MSPO compliance documentation
- Transaction records
- User activity logs

### 8.2 Data Quality
- Validation rules for all inputs
- Data verification mechanisms
- Third-party audit capability
- Data accuracy monitoring

### 8.3 Data Privacy
- User consent management
- Anonymized aggregate data for community dashboards
- Right to data deletion
- Transparent data usage policies

---

## 9. Integration Requirements

### 9.1 External Systems
- **Bursa Carbon Exchange (BCX)**: Real-time market data, trading APIs
- **MSPO Certification Bodies**: Compliance status verification
- **Payment Gateways**: Secure payment processing
- **Weather Services**: Weather data for seasonal recommendations
- **Government Databases**: Agricultural subsidies, land registry

### 9.2 API Requirements
- RESTful API documentation
- Rate limiting and throttling
- Versioning strategy
- Webhook support for real-time updates

---

## 10. Monetization Strategy

### 10.1 Revenue Streams
- **Transaction Fees**: Small percentage on carbon credit trades
- **Premium Features**: Advanced analytics, priority support
- **Enterprise Plans**: For cooperatives and large plantations
- **Data Services**: Anonymized insights for research organizations
- **Partnerships**: Referral fees from equipment suppliers, certification bodies

### 10.2 Pricing Model
- Free tier for basic carbon tracking
- Tiered subscription for advanced features
- Commission-based on successful carbon credit sales

---

## 11. Launch Strategy & Roadmap

### 11.1 Phase 1 - MVP (Months 1-4)
- AI-Powered Carbon Emissions Calculator
- Basic user profiles and dashboards
- Simple recommendations engine
- Community impact dashboard (basic version)

### 11.2 Phase 2 - Market Connection (Months 5-8)
- BCX integration and carbon credit trading
- MSPO Compliance Tracker
- Enhanced AI recommendations
- Mobile app launch

### 11.3 Phase 3 - Scale & Optimize (Months 9-12)
- Advanced analytics
- Community features (forums, success stories)
- Partnership integrations
- Multi-language support expansion

### 11.4 Phase 4 - Expansion (Year 2+)
- Regional expansion beyond Malaysia
- Additional certification standards
- Blockchain-based credit verification
- Predictive analytics and forecasting

---

## 12. Risk Assessment & Mitigation

### 12.1 Potential Risks
| Risk | Impact | Likelihood | Mitigation Strategy |
|------|--------|------------|---------------------|
| Low farmer adoption | High | Medium | Extensive training programs, simple UX, offline capability |
| BCX integration delays | High | Medium | Develop platform independently, add integration later |
| Data accuracy concerns | High | Low | Third-party verification, audit trails, quality checks |
| Regulatory changes | Medium | Medium | Stay engaged with regulators, flexible architecture |
| Competition | Medium | Medium | Focus on local market, strong partnerships, unique AI |

---

## 13. Success Criteria

### 13.1 Launch Success
- 500+ farmers registered in first 3 months
- 80%+ user satisfaction score
- Less than 10% critical bug rate
- 60%+ monthly active user rate

### 13.2 Long-term Success
- Measurable carbon reduction across user base
- Sustainable revenue model established
- Recognition as leading agtech platform in Malaysia
- Partnership with major agricultural organizations
- Expansion to neighboring countries

---

## 14. Support & Documentation

### 14.1 User Support
- In-app help center
- Video tutorials in multiple languages
- WhatsApp support line
- Field agents for on-ground assistance
- Community-driven knowledge base

### 14.2 Training Programs
- Farmer orientation workshops
- Digital literacy programs
- Sustainable agriculture training
- Carbon market education

---

## 15. Appendices

### 15.1 Glossary
- **BCX**: Bursa Carbon Exchange
- **MSPO**: Malaysian Sustainable Palm Oil
- **CO2e**: Carbon Dioxide Equivalent
- **SDG**: Sustainable Development Goals

### 15.2 References
- MSPO Certification Standards
- Malaysian Agricultural Statistics
- Carbon Credit Market Guidelines
- Relevant Environmental Regulations

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Document Owner**: Product Management Team  
**Status**: Draft for Review