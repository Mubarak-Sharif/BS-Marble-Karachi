<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:121212,100:C9A227&height=210&section=header&text=BS%20Marble%20Karachi&fontSize=46&fontColor=ffffff&fontAlignY=38&desc=Premium%20Marble%20at%20Affordable%20Prices&descSize=18&descAlignY=62&animation=fadeIn" alt="BS Marble Karachi" />

**A real-time marble marketplace: browse categories, explore featured marbles, and order instantly, including on WhatsApp.**

<a href="https://bsmarble.netlify.app/"><img src="https://img.shields.io/badge/Live%20Demo-bsmarble.netlify.app-C9A227?style=for-the-badge" alt="Live Demo" /></a>
<a href="https://homebase-finder-pro.lovable.app"><img src="https://img.shields.io/badge/Lovable-Preview-6B3FA0?style=for-the-badge" alt="Lovable" /></a>
<a href="https://homebase-finder-pro-production.up.railway.app/"><img src="https://img.shields.io/badge/Railway-Deployment-0B0D0E?style=for-the-badge&logo=railway&logoColor=white" alt="Railway" /></a>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

</div>

---

![BS Marble Karachi - Home](screenshots/home.png)

## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🛍️ For Customers</h3>
      <ul>
        <li>Browse 5 categories: Italian Marble, Pakistani Marble, Granite, Onyx, and Travertine</li>
        <li>Search and filter by category, color, usage, and newest</li>
        <li>Price per sqft and stock status (In Stock / Limited) on every product</li>
        <li><b>Order on WhatsApp</b> button on every product page, with the product name and price already written in the message</li>
        <li>Homepage Featured section with 6 selected marbles</li>
        <li>Cart, sign up / login, and standard or bulk orders</li>
        <li>Calculator page and a floating WhatsApp contact button</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🛠️ Admin Panel</h3>
      <ul>
        <li>Dashboard with total orders, pending, delivered, total sales, and charts</li>
        <li>Manage products, categories, orders, and users with role control</li>
        <li>Store settings: organization name, WhatsApp number, service area, and delivery info</li>
      </ul>
      <h3>⚙️ Platform</h3>
      <ul>
        <li>Role-based access control (Admin, Manager, Member, Customer)</li>
        <li>Real-time data sync with Supabase Realtime</li>
        <li>Responsive on mobile, tablet, and desktop</li>
      </ul>
    </td>
  </tr>
</table>

## 💰 Pakistani Marble Range

Starting prices per sqft:

| Marble | Starting price |
|---|---|
| Tavera / Travera | Rs 85 |
| Cream (Botticino Cream) | Rs 160 |
| Botticino Fancy | Rs 170 |
| Verona | Rs 200 |
| Black & White | Rs 210 |
| Black & Gold | Rs 270 |
| Ziarat White | Rs 320 |

> Final rates can vary by quality and size, so please confirm on WhatsApp before ordering.

## 🏗️ How It Works

```mermaid
flowchart LR
    U["Customer / Admin"] --> F["React + TypeScript app<br/>Netlify and Railway"]
    F --> S[("Supabase<br/>Auth, PostgreSQL, Realtime")]
    F --> W["WhatsApp order message"]
```

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend & Database | Supabase (Auth, PostgreSQL, Realtime) |
| Built with | Lovable |
| Deployment | Netlify (frontend), Railway |
| Version Control | GitHub |

## 🗄️ Database

10 tables in Supabase PostgreSQL: `products`, `categories`, `orders`, `order_items`, `cart`, `profiles`, `user_roles`, `reviews`, `notifications`, and `app_settings`.

## 🚀 Run Locally

```bash
git clone https://github.com/Mubarak-Sharif/homebase-finder-pro.git
cd homebase-finder-pro
npm install
npm run dev
```

Create a `.env` file with your own Supabase project values (never commit this file):

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

## 👤 Author

**Mubarak Sharif**  
Data Analyst | Power BI • SQL • Excel • Python  
🔗 [LinkedIn](https://www.linkedin.com/in/mubarak-sharif) • 💻 [GitHub](https://github.com/Mubarak-Sharif)
