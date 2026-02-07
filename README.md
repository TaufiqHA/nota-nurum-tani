# 🌾 Nurum Tani - Sales Management System

A modern, user-friendly sales management system built for agricultural product retailers. Streamline your invoice creation, track sales, and manage your business efficiently with our intuitive dashboard.

![Status](https://img.shields.io/badge/status-active-success)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 📊 Dashboard
- Real-time sales overview
- Daily transaction summary
- Weekly sales trends
- Monthly revenue tracking

### 🧾 Invoice Management
- Quick invoice creation with pesticide/product details
- Automatic calculation (subtotal, tax, discount)
- Support for multiple units (Bottle, Sachet, Liter, Kg)
- Custom invoice numbering
- Draft & paid status tracking

### 📚 Invoice History
- Complete transaction records
- Search & filter capabilities
- Quick reprint functionality
- PDF download & export
- Duplicate invoice option

### 📋 Reports
- Daily, monthly & custom date range reports
- Product-wise performance analysis
- Multiple export formats (PDF, Excel)
- Professional report generation

### ⚙️ Settings
- Shop information management
- Logo & branding setup
- Customizable invoice format
- Tax & payment settings
- Paper size configuration
- Footer customization

### 🔐 Security
- Secure login authentication
- CSRF protection
- Data backup capabilities
- Soft delete for transaction safety

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - UI Framework
- **Vite 7.2.4** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Heroicons** - Icon library

### Development
- **ESLint** - Code quality
- **SWC/Babel** - Fast transpilation

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nurum-tani
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── pages/
│   ├── Dashboard.jsx          # Sales dashboard
│   ├── BuatNota.jsx           # Create invoice
│   ├── RiwayatNota.jsx        # Invoice history
│   ├── Laporan.jsx            # Reports
│   ├── Pengaturan.jsx         # Settings
│   └── Login.jsx              # Authentication
├── App.jsx                     # Main app component
├── App.css                     # Global styles
└── assets/                     # Images & static files
public/
├── vite.svg                    # Vite logo
└── ...
```

---

## 📖 How to Use

### Creating an Invoice
1. Navigate to **Buat Nota** from the sidebar
2. Fill in customer details (optional)
3. Add products with:
   - Product name & active ingredient
   - Unit type & quantity
   - Price per unit
4. Apply discounts or taxes if needed
5. Review and save
6. Print directly or download as PDF

### Viewing Sales History
- Go to **Riwayat Nota**
- Search by invoice number or date range
- Reprint, duplicate, or export invoices

### Generating Reports
- Visit **Laporan**
- Select report type (daily, monthly, or custom range)
- Filter by product if needed
- Export in PDF or Excel format

### Customizing Settings
- Access **Pengaturan**
- Update shop information
- Configure invoice format & numbering
- Set default tax rates
- Customize branding

---

## 🎯 Core Modules

| Module | Purpose |
|--------|---------|
| **Dashboard** | Sales metrics & overview |
| **Buat Nota** | Invoice creation (main feature) |
| **Riwayat Nota** | Transaction history & records |
| **Laporan** | Sales analysis & reporting |
| **Pengaturan** | System configuration |

---

## 🔄 Workflow

```
Dashboard 
    ↓
Buat Nota (Create Invoice)
    ↓
Input Products & Details
    ↓
Auto-calculate Total
    ↓
Save & Print/Export
    ↓
Track in Riwayat Nota
```

---

## 📊 Database Schema

### invoices
- Invoice number, date, customer name
- Subtotal, discount, tax, total amount
- Payment method & status
- Notes & timestamps

### invoice_items
- Individual line items per invoice
- Product details & active ingredients
- Unit, quantity, and pricing

### settings
- Shop configuration
- Invoice format & branding
- Tax and paper settings

---

## 🚀 Future Enhancements

This system is built with scalability in mind. Potential upgrades include:

- Multi-user support with role management
- Inventory/stock management
- Barcode scanning integration
- Dark mode for easy night operations
- Offline PWA capabilities
- Advanced Excel exports
- Auto-backup features
- Keyboard shortcuts for cashiers
- Mobile app integration

---

## 📝 Scripts

```bash
npm run dev        # Start development server with HMR
npm run build      # Build for production
npm run preview    # Preview production build locally
npm run lint       # Run ESLint checks
```

---

## 📞 Support

For issues, questions, or feature requests, please contact the development team or create an issue in the repository.

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 👨‍💻 Development

This project uses modern React practices with Vite for optimal performance. The sidebar navigation ensures an intuitive user experience for rapid invoice processing and sales tracking.

**Built with ❤️ for agricultural product retailers**
