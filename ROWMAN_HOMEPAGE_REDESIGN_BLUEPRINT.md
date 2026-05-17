# ROWMAN HOMEPAGE REDESIGN BLUEPRINT
## Clinical Luxury Streetwear Experience

**Version**: 1.0  
**Project**: ROWMAN Shopify Homepage Redesign  
**Brand**: Clinical holistic luxury streetwear with patient-centric experience layer  
**Reference Visual**: Clinical greenhouse with neon fuchsia lighting, transparent glass UI, floating data widgets  

---

## PART 1: VISUAL DIRECTION SUMMARY

### Core Aesthetic Identity
- **Primary Environment**: Dark clinical greenhouse / holistic medical lab fusion
- **Lighting**: Fuchsia/magenta neon accents cutting through dark cool-toned space
- **Material Language**: Transparent frosted glass UI panels with backdrop blur
- **Atmosphere**: Cinematic, immersive, premium without being inaccessible
- **Luxury Positioning**: Streetwear meets wellness technology meets high-fashion retail

### Design Philosophy
This is NOT a SaaS dashboard. This is NOT cyberpunk. This IS luxury streetwear designed for conscious consumers who value purpose, transparency, and intentional participation in a brand community called "Patients."

The "Patient" framing is metaphorical—it signifies deep, ongoing engagement with ROWMAN as a lifestyle choice, not a transaction.

### Visual Hierarchy
1. **Hero**: Full-screen cinematic environment with integrated product/lifestyle imagery
2. **Floating Widgets**: Transparent data & discovery layers that float over content
3. **Collection Cards**: Large horizontal product-focused modules below the fold
4. **Navigation**: Floating header with zero visual weight—integrated into the space

---

## PART 2: HOMEPAGE SECTION-BY-SECTION LAYOUT

### SECTION 1: HEADER (Persistent Float)

**Layout Structure:**
```
[LEFT NAV] ┄ [CENTER LOGO] ┄ [RIGHT ACTIONS]
```

**Left Navigation:**
- Season Drop
- Collections
- Philosophy
- Journal

**Center:**
- `+ (I AM) ROWMAN™` (wordmark with plus icon as icon mark)

**Right Actions:**
- Become a Patient
- Cart (0)
- Plus / Greek Cross Icon

**CSS Approach:**
```css
.header {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  background: transparent;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px 48px;
  mix-blend-mode: normal;
  backdrop-filter: none; /* No blur—pure transparency */
}

.header::before {
  position: absolute;
  content: '';
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 0%, rgba(255,255,255,0.02) 0%, transparent 70%);
  pointer-events: none;
}

.nav-link {
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  opacity: 0.9;
  transition: opacity 200ms ease;
}

.nav-link:hover {
  opacity: 1;
  color: #FF1493; /* Fuchsia on hover */
}
```

---

### SECTION 2: HERO SECTION (Full Screen, Cinematic)

**Hero Container:**
- Full viewport height (100vh minimum)
- Dark cinematic background with layered depth
- Integrated lifestyle photography (clinical greenhouse, models in ROWMAN pieces)
- Subtle animated elements (optional: very slow zoom, particle float effects)

**Background Treatment:**
```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a0f1f 50%, #0d1a1a 100%);
  background-attachment: fixed;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 25% 50%, rgba(139, 50, 100, 0.15) 0%, transparent 40%),
    radial-gradient(circle at 75% 30%, rgba(100, 50, 139, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.hero::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /></filter><rect width="1920" height="1080" fill="%23000" filter="url(%23noise)" opacity="0.03"/></svg>');
  opacity: 0.5;
  pointer-events: none;
}
```

**Hero Content Grid:**
```
[LEFT TEXT BLOCK]     [CENTER / RIGHT: PRODUCT IMAGE + WIDGETS]
```

**Left Content Block (Hero Text):**
```css
.hero-content-left {
  position: absolute;
  bottom: 15%;
  left: 48px;
  width: 45%;
  z-index: 10;
  display: flex;
  flex-direction: column;
}

.hero-headline {
  font-size: 64px;
  font-weight: 300;
  line-height: 1.1;
  letter-spacing: -1px;
  color: #FFFFFF;
  margin-bottom: 24px;
  text-transform: uppercase;
}

.hero-headline .accent {
  color: #E91E8C; /* Dark fuchsia */
  font-weight: 400;
}

.hero-supporting-text {
  font-size: 16px;
  font-weight: 300;
  line-height: 1.6;
  color: #CCCCCC;
  margin-bottom: 32px;
  max-width: 480px;
  letter-spacing: 0.5px;
}

.hero-cta-group {
  display: flex;
  gap: 16px;
  align-items: center;
}

.hero-cta-button {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #FFFFFF;
  padding: 14px 28px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 300ms ease;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 2px;
}

.hero-cta-button::after {
  content: '↗';
  font-size: 14px;
  opacity: 0.7;
}

.hero-cta-button:hover {
  border-color: #FF1493;
  color: #FF1493;
  background: rgba(255, 20, 147, 0.05);
  backdrop-filter: blur(4px);
}

.hero-cta-button.accent::before {
  content: '+';
  font-size: 16px;
  color: #FF1493;
  margin-right: 4px;
}
```

---

### SECTION 3: FLOATING WIDGET SYSTEM (Overlay Hero)

**Global Widget Styling:**

```css
.widget {
  position: absolute;
  background: rgba(20, 20, 30, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  backdrop-filter: blur(12px);
  padding: 24px;
  z-index: 20;
  box-shadow: 
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 8px 32px rgba(0, 0, 0, 0.4);
  transition: all 300ms ease;
}

.widget:hover {
  border-color: rgba(255, 20, 147, 0.4);
  background: rgba(20, 20, 30, 0.75);
  box-shadow: 
    inset 0 1px 0 rgba(255, 255, 255, 0.15),
    0 12px 40px rgba(255, 20, 147, 0.15),
    0 0 20px rgba(255, 20, 147, 0.1);
}

.widget-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #FFFFFF;
}

.widget-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FF1493;
  font-size: 14px;
  font-weight: bold;
}

.widget-label {
  font-size: 10px;
  color: #999999;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 8px;
}

.widget-value {
  font-size: 24px;
  font-weight: 300;
  color: #FFFFFF;
  margin-bottom: 4px;
}

.widget-subtext {
  font-size: 12px;
  color: #888888;
}
```

---

#### WIDGET 1: IMPACT TRACKER (Lower Left)

**Positioning:**
```css
.widget-impact-tracker {
  position: absolute;
  bottom: 48px;
  left: 48px;
  width: 240px;
}
```

**Content Structure:**
```
┌─────────────────────────┐
│ ♦ IMPACT TRACKER        │
├─────────────────────────┤
│ LIVES IMPACTED          │
│ 12,746                  │
│ +1,243 this month       │
├─────────────────────────┤
│ [FUCHSIA LINE GRAPH]    │
└─────────────────────────┘
```

---

#### WIDGET 2: NEW DROP (Upper Right)

**Positioning:**
```css
.widget-new-drop {
  position: absolute;
  top: 140px;
  right: 48px;
  width: 260px;
}
```

**Content Structure:**
```
┌─────────────────────────┐
│ NEW DROP                │
├─────────────────────────┤
│ [PRODUCT IMAGE]         │
├─────────────────────────┤
│ PURPOSE SS26            │
│ AVAILABLE NOW       ↗   │
└─────────────────────────┘
```

---

#### WIDGET 3: PATIENT INFO (Right Side, Below New Drop)

**Positioning:**
```css
.widget-patient-info {
  position: absolute;
  top: 380px;
  right: 48px;
  width: 260px;
}
```

**Content Structure:**
```
┌─────────────────────────┐
│ ⊕ PATIENT INFO          │
├─────────────────────────┤
│ STATUS                  │
│ {{ status }}            │
│ {{ status_reason }}     │
├─────────────────────────┤
│ PROTOCOL                │
│ {{ protocol }}          │
│ {{ protocol_reason }}   │
├─────────────────────────┤
│ COLLECTION TIER         │
│ {{ tier }}              │
├─────────────────────────┤
│ MEMBER SINCE            │
│ {{ member_since }}      │
└─────────────────────────┘
```

---

#### WIDGET 4: PATIENT INSIGHTS (Right Side, Below Patient Info)

**Positioning:**
```css
.widget-patient-insights {
  position: absolute;
  top: 640px;
  right: 48px;
  width: 260px;
}
```

**Content Structure:**
```
┌─────────────────────────┐
│ ⊕ PATIENT INSIGHTS      │
├─────────────────────────┤
│ WELLNESS SCORE          │
│ {{ score }}/100         │
├─────────────────────────┤
│ JOURNAL ENTRIES         │
│ {{ entries }}           │
├─────────────────────────┤
│ COLLECTION PROGRESS     │
│ {{ collected }}/{{ total }}         │
├─────────────────────────┤
│ PURCHASE PROGRESS       │
│ ${{ spent }}/{{ goal }} │
└─────────────────────────┘
```

---

### SECTION 4: BELOW THE FOLD - COLLECTION CARDS

**General Card Styling:**

```css
.collection-card {
  position: relative;
  width: 100%;
  height: 500px;
  background: linear-gradient(135deg, rgba(20, 20, 30, 0.8), rgba(30, 20, 40, 0.8));
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 40px;
  transition: all 300ms ease;
  backdrop-filter: blur(8px);
}

.collection-card:hover {
  border-color: rgba(255, 20, 147, 0.3);
  box-shadow: 0 12px 40px rgba(255, 20, 147, 0.1);
}

.collection-card-media {
  position: relative;
  overflow: hidden;
  background: radial-gradient(circle at 50% 50%, rgba(139, 50, 100, 0.1), transparent);
}

.collection-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 500ms ease;
}

.collection-card:hover .collection-card-media img {
  transform: scale(1.05);
}

.collection-card-content {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 10;
}

.collection-card-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #CCCCCC;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.collection-card-label::before {
  content: '●';
  color: #FF1493;
  font-size: 8px;
}

.collection-card-title {
  font-size: 48px;
  font-weight: 300;
  letter-spacing: -1px;
  color: #FFFFFF;
  margin-bottom: 24px;
  text-transform: uppercase;
}

.collection-card-description {
  font-size: 16px;
  font-weight: 300;
  line-height: 1.8;
  color: #CCCCCC;
  margin-bottom: 32px;
  max-width: 90%;
}

.collection-card-cta {
  align-self: flex-start;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #FFFFFF;
  padding: 12px 24px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 300ms ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 2px;
}

.collection-card-cta::after {
  content: '↗';
  font-size: 12px;
}

.collection-card-cta:hover {
  border-color: #FF1493;
  color: #FF1493;
  background: rgba(255, 20, 147, 0.05);
}

.collection-card-accent-dot {
  position: absolute;
  bottom: 32px;
  right: 32px;
  width: 12px;
  height: 12px;
  background: #FF1493;
  border-radius: 50%;
  opacity: 0.6;
}
```

---

## PART 3: SHOPIFY THEME IMPLEMENTATION RECOMMENDATIONS

### Theme Architecture

**Recommended Approach:**
1. **Base Theme**: Dawn (latest version) or Sensation (for premium feel)
2. **Customization**: Custom CSS + Liquid theme modifications
3. **File Structure**:
```
theme/
├── sections/
│   ├── header.liquid (custom floating header)
│   ├── hero-clinical.liquid (hero section)
│   ├── widget-system.liquid (all widgets)
│   ├── collection-cards.liquid (season + essentials)
│   └── footer.liquid (custom minimal footer)
├── assets/
│   ├── clinic-theme.css (all custom styling)
│   ├── widgets.js (Chart.js integration)
│   └── clinical-animations.js (micro-interactions)
├── config/
│   └── settings_schema.json (theme configuration)
└── snippets/
    ├── product-image.liquid
    ├── patient-data.liquid
    └── widget-template.liquid
```

### Theme Settings Configuration

**Theme Schema (settings_schema.json) excerpt:**

```json
{
  "sections": [
    {
      "name": "Hero Settings",
      "settings": [
        {
          "type": "image_picker",
          "id": "hero_image",
          "label": "Hero Background Image"
        },
        {
          "type": "url",
          "id": "shop_collection_url",
          "label": "Shop Collection Link"
        },
        {
          "type": "url",
          "id": "ethos_url",
          "label": "Our Ethos Link"
        }
      ]
    },
    {
      "name": "Impact Tracker Widget",
      "settings": [
        {
          "type": "text",
          "id": "impact_number",
          "label": "Lives Impacted Number",
          "default": "12,746"
        },
        {
          "type": "text",
          "id": "impact_monthly",
          "label": "Monthly Impact Increase",
          "default": "1,243"
        }
      ]
    },
    {
      "name": "New Drop Widget",
      "settings": [
        {
          "type": "product",
          "id": "featured_product",
          "label": "Featured Product"
        }
      ]
    },
    {
      "name": "Collection Cards",
      "settings": [
        {
          "type": "image_picker",
          "id": "season_collection_image",
          "label": "Season Collection Image"
        },
        {
          "type": "text",
          "id": "season_title",
          "label": "Season Collection Title",
          "default": "Purpose SS26"
        },
        {
          "type": "url",
          "id": "season_collection_url",
          "label": "Season Collection URL"
        },
        {
          "type": "image_picker",
          "id": "essentials_collection_image",
          "label": "Essentials Collection Image"
        },
        {
          "type": "text",
          "id": "essentials_title",
          "label": "Essentials Collection Title",
          "default": "Everyday Uniform"
        },
        {
          "type": "url",
          "id": "essentials_collection_url",
          "label": "Essentials Collection URL"
        }
      ]
    }
  ]
}
```

---

## PART 4: PATIENT DATA / CUSTOMER METAFIELD STRUCTURE

### Strategy: Customer Metafields + Liquid Conditionals

**Why This Approach:**
- Native Shopify feature (no external apps required)
- Editable from Shopify Admin → Customers
- Can be updated via CSV import
- Liquid can read/display them on the front end
- Scalable for future patient data expansion

### Metafield Schema Definition

**Namespace: `patient`**

| Key | Type | Description |
|-----|------|-------------|
| status | single_line_text_field | Current status (Active, Inactive, Founding Member, Pending) |
| protocol | single_line_text_field | Active protocol (Foundation, Growth, Collective) |
| collection_tier | single_line_text_field | Access tier (Founder, Member, Patron) |
| member_since | date | Date customer became a patient |
| wellness_score | number_integer | Wellness score 0-100 |
| journal_entries | number_integer | Number of journal entries |
| collection_collected | number_integer | Items collected |
| collection_total | number_integer | Total items available |
| purchase_goal | number_decimal | Customer's purchase goal ($) |
| enrollment_status | single_line_text_field | Enrolled, Pending Application, Declined |

### Admin Editing Workflow

**Option 1: Direct Admin Entry**
1. Shopify Admin → Customers
2. Select customer
3. Scroll to "Metafields" section
4. Enter patient data directly

**Option 2: CSV Bulk Import**
1. Export customer list from Shopify Admin
2. Add `patient.status`, `patient.protocol`, etc. columns
3. Populate with data
4. Reimport via Shopify Admin

### Liquid Integration Example

```liquid
{% if customer %}
  {% assign status = customer.metafields.patient.status | default: 'N/A' %}
  {% assign protocol = customer.metafields.patient.protocol | default: 'N/A' %}
  {% assign tier = customer.metafields.patient.collection_tier | default: 'N/A' %}
  {% assign member_since = customer.metafields.patient.member_since | date: '%B %Y' %}
  
  <!-- Logged-in patient state -->
  <div class="patient-dashboard">
    <p>Welcome, {{ customer.first_name }}. Status: {{ status }}</p>
  </div>
{% else %}
  <!-- Logged-out state -->
  <div class="patient-enrollment">
    <p>Not yet enrolled? <a href="/account/register">Become a Patient</a></p>
  </div>
{% endif %}
```

---

## PART 5: CSS COLOR & TYPOGRAPHY SYSTEM

### Color Variables
```css
:root {
  /* Primary Colors */
  --color-bg-primary: #0a0a0a;
  --color-bg-secondary: #1a0f1f;
  --color-bg-tertiary: #0d1a1a;
  
  /* Accent */
  --color-accent-fuchsia: #FF1493;
  --color-accent-fuchsia-dark: #E91E8C;
  --color-accent-fuchsia-light: #FF69B4;
  
  /* Text */
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #CCCCCC;
  --color-text-muted: #888888;
  
  /* UI Elements */
  --color-border-subtle: rgba(255, 255, 255, 0.15);
  --color-glass-bg: rgba(20, 20, 30, 0.65);
}
```

### Typography Scale
- **Font Family**: Inter, -apple-system, BlinkMacSystemFont, sans-serif
- **Headline (H1)**: 64px, 300 weight, -1px tracking, 1.1 line-height
- **Headline (H2)**: 48px, 300 weight, -1px tracking, 1.15 line-height
- **Body**: 16px, 300 weight, 0.3px tracking, 1.6-1.8 line-height
- **Label**: 10-12px, 600 weight, 1px tracking, uppercase

### Spacing Scale
- xs: 8px | sm: 16px | md: 24px | lg: 32px | xl: 48px | 2xl: 64px

---

## PART 6: MOBILE LAYOUT GUIDANCE

### Mobile Widget Stack Order
```
1. Hero Headline
2. Hero Supporting Text
3. Hero CTAs
4. New Drop Widget (full-width)
5. Patient Info Widget (full-width)
6. Patient Insights Widget (full-width)
7. Impact Tracker Widget (full-width)
8. Season Collection Card (stacked)
9. Essentials Card (stacked)
```

### Responsive Breakpoints
```css
/* Mobile: < 640px */
.hero-headline { font-size: 32px; }
.widget { position: static; width: 100%; margin-bottom: 24px; }
.collection-card { grid-template-columns: 1fr; height: auto; }

/* Tablet: 641px - 1024px */
.hero-headline { font-size: 48px; }
.widget { width: 280px; position: absolute; }

/* Desktop: 1025px+ */
.hero-headline { font-size: 64px; }
.collection-card { height: 500px; }
```

---

## PART 7: FINAL DEVELOPMENT BRIEF

### DEVELOPMENT BRIEF: ROWMAN CLINICAL LUXURY HOMEPAGE REDESIGN

**PROJECT:** ROWMAN Shopify Homepage Redesign  
**OBJECTIVE:** Build a premium clinical luxury streetwear homepage with floating data widgets, patient-centric engagement, and cinematic aesthetic.

**HERO SECTION:**
- Full viewport height (100vh)
- Dark gradient background (#0a0a0a → #1a0f1f) + subtle radial overlays
- Left headline: "WEAR PURPOSE. LIVE ROWMAN" (ROWMAN in #E91E8C)
- Supporting copy + 2 CTAs ("Shop Collection" + "Our Ethos")
- Four floating widgets positioned absolutely over hero

**FLOATING WIDGETS:**
1. Impact Tracker (lower-left): Lives impacted + line chart
2. New Drop (upper-right): Featured product
3. Patient Info (right): Status, Protocol, Tier, Member Since
4. Patient Insights (right): Wellness, Journal, Collection, Purchase metrics

**WIDGET STYLING:** Glass background (rgba + blur), subtle borders, fuchsia glow on hover

**COLLECTION CARDS:** Two full-width cards below hero with 50/50 grid (image + content)

**PATIENT DATA:** Customer metafields (namespace: "patient") with 10 fields, editable in Shopify Admin

**MOBILE:** Widgets stack vertically, cards stack single-column, header with hamburger menu

**DELIVERABLES:**
- Custom Liquid sections (hero, widgets, cards, header)
- CSS file with color system, typography, responsive breakpoints
- Theme settings schema
- Metafield setup documentation
- Fully responsive at 375px, 768px, 1024px, 1440px

**SUCCESS:** Hero displays full-screen ✓ Widgets float with glass effect ✓ Patient data personalized for logged-in users ✓ All CTAs have fuchsia hover states ✓ Mobile experience stacks cleanly ✓ Maintains luxury aesthetic (no SaaS feel)

---

## CONCLUSION

This ROWMAN homepage redesign creates a premium, immersive digital environment reflecting the brand's fusion of luxury streetwear, clinical holism, and conscious community engagement. The implementation leverages native Shopify metafields for patient data, ensuring full functionality without external dependencies.

Build this. Measure engagement. Iterate. 🌿✨

