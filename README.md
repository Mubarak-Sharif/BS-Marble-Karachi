<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:121212,100:C9A227&height=210&section=header&text=BS%20Marble%20Karachi&fontSize=46&fontColor=ffffff&fontAlignY=38&desc=Premium%20Marble%20at%20Affordable%20Prices&descSize=18&descAlignY=62&animation=fadeIn" alt="BS Marble Karachi" />

A real marble marketplace for Pakistan: browse 61 marbles, check rates per sqft, estimate your area, and order through the website or WhatsApp.

<a href="https://bsmarble.netlify.app/"><img src="https://img.shields.io/badge/Live%20Website-bsmarble.netlify.app-C9A227?style=for-the-badge" alt="Live Website" /></a>
<a href="https://homebase-finder-pro.lovable.app"><img src="https://img.shields.io/badge/Lovable-Preview-6B3FA0?style=for-the-badge" alt="Lovable Preview" /></a>
<a href="https://homebase-finder-pro-production.up.railway.app/"><img src="https://img.shields.io/badge/Railway-Deployment-0B0D0E?style=for-the-badge&logo=railway&logoColor=white" alt="Railway Deployment" /></a>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)
![Lovable](https://img.shields.io/badge/Built%20with-Lovable-6B3FA0?style=flat-square)

<br>

[About](#about) &nbsp;|&nbsp; [Highlights](#highlights) &nbsp;|&nbsp; [Premium Collection](#premium-marble-collection) &nbsp;|&nbsp; [Rates](#featured-marble-rates) &nbsp;|&nbsp; [How It Works](#how-it-works) &nbsp;|&nbsp; [Run Locally](#run-locally) &nbsp;|&nbsp; [Author](#author)

</div>

<br>

![BS Marble Karachi homepage](https://screenshot2.lovable.dev/lovp_7yg4htgpqy942sp3qx0jzrrv1p/dcc9388a59cf70c778bf81d944dd6c02_1797270707675.png)

---

## About

BS Marble Karachi is a live marble marketplace built for a real marble business. Customers can browse marble, granite, onyx and travertine varieties with real product pictures, compare rates per square foot, estimate how much marble they need, and place an order through the website or WhatsApp.

Supply is available across Pakistan, including Karachi, Lahore, Rawalpindi, Islamabad, Faisalabad, Gujranwala, KPK and Kashmir. Delivery charges and time are confirmed on WhatsApp based on city and quantity.

<div align="center">

| 61 | 10 | 35 | 26 |
|:-:|:-:|:-:|:-:|
| **Products** | **Categories** | **Premium marbles** | **Priced products** |

</div>

---

## Highlights

| Area | What you get |
|:-----|:-------------|
| **Catalogue** | 61 products with real marble pictures across 10 categories: Pakistani Marble, Premium Marble, Granite, Onyx, Travertine, Ziarat Marble, Royal Marble, Tavera Marble, Verona Marble and Fancy Marble |
| **Pricing** | 35 premium marbles with rate enquiry on WhatsApp, and 26 priced products with rates shown per sqft |
| **Discovery** | Search and filters by category, color, usage and price, plus a Featured Marble section with 6 selected products |
| **Tools** | Marble area calculator for estimating required square feet and material cost |
| **Shopping** | Cart, sign up, login and checkout. EasyPaisa and Meezan Bank payment details shown securely at checkout |
| **WhatsApp** | Order on WhatsApp from product pages with product details already written in the message, and a floating WhatsApp contact button |
| **Admin** | Admin panel for products, categories, orders, users and store settings |
| **Access** | Role based access for Admin, Manager, Member and Customer |
| **Design** | Responsive design for mobile, tablet and desktop |

---

## Premium Marble Collection

The Premium Marble category includes 35 varieties such as Panda White, Nova Kalkatta, Panorama Gold, Butterfly Green, Lecic Blue, Desert Brown, Antik Black, Karara White, Crystal Grey, Blue Pearl, Emerald Pearl, Black Galaxy Premium, Margalla Grey, Chandni White, Thar Brown and Sulaiman Brown.

Premium marble rates depend on quality, size and availability, so these products show *Rate ke liye rabta karein* and customers can ask for the current rate directly on WhatsApp.

---

## Featured Marble Rates

| Marble | Rate per sqft |
|:-------|--------------:|
| Cream (Botticino Cream) | Rs 160 |
| Botticino Fancy | Rs 170 |
| Verona | Rs 200 |
| Black & White | Rs 210 |
| Black & Gold | Rs 270 |
| Ziarat White | Rs 850 |

> [!NOTE]
> Rates can change with quality, size and market conditions. Please confirm the final rate on WhatsApp before ordering.

---

## How It Works

```mermaid
flowchart LR
    C["Customer"] --> W["BS Marble Website<br/>Netlify and Lovable"]
    W --> S[("Supabase<br/>Auth, PostgreSQL, Realtime")]
    W --> A["WhatsApp<br/>Rate enquiry and orders"]
    AD["Admin"] --> W
```

---

## Tech Stack

| Layer | Technology |
|:------|:-----------|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| **Backend and Database** | Supabase Auth, PostgreSQL, Realtime |
| **Built and maintained with** | Lovable and GitHub |
| **Deployment** | Netlify, Lovable, Railway |
| **Version Control** | GitHub |

### Database

The Supabase PostgreSQL database uses 10 main tables: `products`, `categories`, `orders`, `order_items`, `cart`, `profiles`, `user_roles`, `reviews`, `notifications` and `app_settings`.

Row Level Security protects customer profiles, orders and admin data. Payment account details are shown only during checkout, never in the public footer.

---

## Run Locally

```bash
git clone https://github.com/Mubarak-Sharif/BS-Marble-Karachi.git
cd BS-Marble-Karachi
npm install
npm run dev
```

Create a `.env` file with your own Supabase project values.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PROJECT_ID=your_supabase_project_id
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

> [!CAUTION]
> Never commit your `.env` file.

---

## Live Links

| | |
|:--|:--|
| **Website** | [bsmarble.netlify.app](https://bsmarble.netlify.app/) |
| **Lovable preview** | [homebase-finder-pro.lovable.app](https://homebase-finder-pro.lovable.app) |
| **Railway deployment** | [homebase-finder-pro-production.up.railway.app](https://homebase-finder-pro-production.up.railway.app/) |

---

## Author

<div align="center">

**Mubarak Sharif**

Data Analyst | Power BI, SQL, Excel, Python

[LinkedIn](https://www.linkedin.com/in/mubarak-sharif) &nbsp;|&nbsp; [GitHub](https://github.com/Mubarak-Sharif) &nbsp;|&nbsp; [Portfolio](https://mubarak-sharif.github.io/)

</div>
