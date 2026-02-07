import { useState, useEffect } from "react";
import "./BuatNota.css";
import {
  PlusIcon,
  DocumentCheckIcon,
  XMarkIcon,
  BookmarkIcon,
  PrinterIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { invoiceApi, invoiceItemApi } from "../api/invoiceApi";

function BuatNota() {
  const [items, setItems] = useState([
    {
      id: Date.now(),
      description: "",
      unit: "Botol",
      quantity: 1,
      rate: 0,
      amount: 0,
    },
  ]);

  const [invoiceData, setInvoiceData] = useState({
    from: "",
    to: "",
    shipTo: "",
    invoiceNumber: "",
    date: new Date().toISOString().split("T")[0],
    paymentTerms: "",
    poNumber: "",
    notes: "",
    terms: "",
    bankInfo: "BRI : MUNAWIR NURUM",
    rekening: "",
    taxPercent: 0,
    discount: 0,
    shipping: 0,
    amountPaid: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Generate invoice number from localStorage counter
  useEffect(() => {
    const generateInvoiceNumber = () => {
      const currentYear = new Date().getFullYear().toString();
      const storageKey = `invoiceCounter_${currentYear}`;

      // Get last counter from localStorage
      let lastCounter = localStorage.getItem(storageKey);
      if (!lastCounter) {
        lastCounter = 0;
      } else {
        lastCounter = parseInt(lastCounter);
      }

      // Generate next number
      const nextCounter = lastCounter + 1;
      const invoiceNumber = `NT-${currentYear}-${String(nextCounter).padStart(5, "0")}`;

      return { invoiceNumber, nextCounter };
    };

    const { invoiceNumber } = generateInvoiceNumber();
    setInvoiceData((prev) => ({ ...prev, invoiceNumber }));
  }, []);

  const handleInvoiceChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData((prev) => ({
      ...prev,
      [name]:
        name === "taxPercent" ||
        name === "discount" ||
        name === "shipping" ||
        name === "amountPaid"
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleItemChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          if (field === "quantity" || field === "rate") {
            updatedItem.amount =
              (parseFloat(updatedItem.quantity) || 0) *
              (parseFloat(updatedItem.rate) || 0);
          }
          return updatedItem;
        }
        return item;
      }),
    );
  };

  const addItemRow = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        description: "",
        unit: "Botol",
        quantity: 1,
        rate: 0,
        amount: 0,
      },
    ]);
  };

  const removeItemRow = (id) => {
    if (items.length > 1) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
    const taxAmount = (subtotal * invoiceData.taxPercent) / 100;
    const total =
      subtotal + taxAmount - invoiceData.discount + invoiceData.shipping;
    const balanceDue = total - invoiceData.amountPaid;
    return { subtotal, taxAmount, total, balanceDue };
  };

  const { subtotal, taxAmount, total, balanceDue } = calculateTotals();

  const handleCreateNewNota = () => {
    // Increment counter saat membuat nota baru
    const currentYear = new Date().getFullYear().toString();
    const storageKey = `invoiceCounter_${currentYear}`;
    const currentCounter = parseInt(localStorage.getItem(storageKey) || "0");
    const nextCounter = currentCounter + 1;
    localStorage.setItem(storageKey, nextCounter.toString());

    // Generate nomor invoice baru
    const newInvoiceNumber = `NT-${currentYear}-${String(nextCounter).padStart(5, "0")}`;

    // Reset form
    setInvoiceData({
      from: "",
      to: "",
      shipTo: "",
      invoiceNumber: newInvoiceNumber,
      date: new Date().toISOString().split("T")[0],
      paymentTerms: "",
      poNumber: "",
      notes: "",
      terms: "",
      bankInfo: "BRI : MUNAWIR NURUM",
      rekening: "",
      taxPercent: 0,
      discount: 0,
      shipping: 0,
      amountPaid: 0,
    });

    // Reset items
    setItems([
      {
        id: Date.now(),
        description: "",
        unit: "Botol",
        quantity: 1,
        rate: 0,
        amount: 0,
      },
    ]);

    setError(null);
    setSuccessMessage(null);
  };

  const printInvoice = () => {
    const printWindow = window.open("", "_blank");
    const invoiceContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Nota ${invoiceData.invoiceNumber}</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Arial', sans-serif;
            color: #000;
            line-height: 1.2;
            padding: 30px;
            background: white;
          }

          .print-container {
            max-width: 850px;
            margin: 0 auto;
            background: white;
          }

          /* Header Section */
          .header-section {
            display: grid;
            grid-template-columns: auto 1fr;
            gap: 30px;
            margin-bottom: 20px;
            align-items: flex-start;
          }

          .logo-section {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .logo-image {
            max-width: 70px;
            height: auto;
          }

          .title-section {
            text-align: right;
          }

          .main-title {
            font-size: 28px;
            font-weight: bold;
            letter-spacing: 1px;
            margin-bottom: 3px;
          }

          .nota-number {
            font-size: 12px;
            text-align: right;
            color: #666;
            margin-bottom: 10px;
          }

          .nota-number-value {
            font-weight: bold;
          }

          .date-row {
            font-size: 12px;
            margin-top: 8px;
            text-align: right;
          }

          .date-label {
            color: #999;
            margin-right: 10px;
          }

          /* Company Info */
          .company-info {
            margin-bottom: 12px;
          }

          .company-name {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 8px;
          }

          .customer-info {
            margin-bottom: 3px;
          }

          .info-label {
            color: #999;
            font-size: 11px;
            margin-bottom: 1px;
          }

          .info-value {
            font-weight: bold;
            font-size: 12px;
            color: #000;
          }

          /* Items Table */
          .items-section {
            margin: 15px 0;
          }

          .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            table-layout: fixed;
            border: 1px solid #ccc;
          }

          .items-table thead tr {
            background-color: #f5f5f5;
            color: #000;
          }

          .items-table thead th {
            padding: 8px 8px;
            text-align: left;
            font-weight: bold;
            font-size: 12px;
            color: #000;
            border-right: 1px solid #ccc;
            border-bottom: 2px solid #999;
          }

          .items-table thead th:last-child {
            border-right: none;
          }

          .items-table thead th:nth-child(1) {
            width: 40%;
            text-align: left;
          }

          .items-table thead th:nth-child(2) {
            width: 20%;
            text-align: center;
          }

          .items-table thead th:nth-child(3) {
            width: 20%;
            text-align: center;
          }

          .items-table thead th:nth-child(4) {
            width: 20%;
            text-align: right;
          }

          .items-table tbody tr {
            border-bottom: 1px solid #ccc;
          }

          .items-table tbody td {
            padding: 7px 8px;
            font-size: 12px;
            background-color: white;
            border-right: 1px solid #ccc;
          }

          .items-table tbody td:last-child {
            border-right: none;
          }

          .items-table tbody tr:last-child td {
            border-bottom: 1px solid #ccc;
          }

          .amount-right {
            text-align: right;
          }

          /* Totals Section */
          .totals-section {
            display: flex;
            justify-content: flex-end;
            margin: 12px 0;
            margin-right: 0;
          }

          .totals-box {
            width: 350px;
          }

          .total-row {
            display: flex;
            justify-content: space-between;
            padding: 5px 0;
            font-size: 12px;
            color: #888;
          }

          .total-row.subtotal {
            color: #888;
            margin-bottom: 4px;
          }

          .total-row.tax {
            color: #888;
            margin-bottom: 8px;
          }

          .total-row.total {
            border-top: 1px solid #333;
            border-bottom: 1px solid #333;
            padding: 6px 0;
            font-weight: bold;
            font-size: 13px;
            color: #000;
            margin: 0;
          }

          .total-row.pajak-note {
            color: #666;
            margin-bottom: 15px;
          }

          /* Footer Section */
          .footer-section {
            margin-top: 15px;
            padding-top: 10px;
            border-top: none;
          }

          .footer-label {
            font-size: 11px;
            color: #666;
            margin-bottom: 4px;
          }

          .footer-content {
            font-size: 12px;
            line-height: 1.4;
            font-weight: 500;
          }

          .bank-info {
            margin-top: 2px;
          }

          .bank-info:first-child {
            font-weight: bold;
            margin-top: 0;
          }

          @page {
            size: A4;
            margin: 20mm;
          }

          @media print {
            body {
              padding: 0;
              margin: 0;
            }
            .print-container {
              page-break-after: avoid;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-container">
          <!-- Header with Logo and Title -->
          <div class="header-section">
            <div class="logo-section">
              <img src="/logo_nurum_tani.png" alt="Logo" class="logo-image" />
            </div>
            <div class="title-section">
              <div class="main-title">NOTA</div>
              <div class="nota-number">
                # <span class="nota-number-value">${invoiceData.invoiceNumber}</span>
              </div>
              <div class="date-row">
                <span class="date-label">Tanggal:</span>
                <span>${new Date(invoiceData.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
              </div>
            </div>
          </div>

          <!-- Company and Customer Info -->
          <div class="company-info">
            <div class="company-name">NURUM TANI</div>
            <div class="customer-info">
              <div class="info-label">Pembayaran kepada:</div>
              <div class="info-value">${invoiceData.to || "-"}</div>
            </div>
          </div>

          <!-- Items Table -->
          <div class="items-section">
            <table class="items-table">
              <thead>
                <tr>
                  <th style="text-align: left;">Barang</th>
                  <th style="text-align: center;">Kuantitas</th>
                  <th style="text-align: center;">Harga</th>
                  <th style="text-align: right;">Jumlah</th>
                </tr>
              </thead>
              <tbody>
                ${items
                  .map(
                    (item) => `
                  <tr>
                    <td style="text-align: left;"><strong>${item.description || "-"}</strong></td>
                    <td style="text-align: center;">${item.quantity}</td>
                    <td style="text-align: center;">Rp ${parseFloat(item.rate).toLocaleString("id-ID")}</td>
                    <td style="text-align: right;">Rp ${Math.round(item.amount).toLocaleString("id-ID")}</td>
                  </tr>
                `,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <!-- Totals -->
          <div class="totals-section">
            <div class="totals-box">
              <div class="total-row subtotal">
                <span>Subtotal:</span>
                <span>Rp ${Math.round(subtotal).toLocaleString("id-ID")}</span>
              </div>
              <div class="total-row tax">
                <span>Pajak (0%):</span>
                <span>Rp 0.00</span>
              </div>
              <div class="total-row total">
                <span>Total:</span>
                <span>Rp ${Math.round(total).toLocaleString("id-ID")}</span>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="footer-section">
            <div class="footer-label">Catatan:</div>
            <div class="footer-content">
              <div class="bank-info">${invoiceData.bankInfo || "BRI : MUNAWIR NURUM"}</div>
              ${invoiceData.rekening ? `<div class="bank-info">${invoiceData.rekening}</div>` : ""}
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(invoiceContent);
    printWindow.document.close();
    printWindow.focus();

    // Auto print when loaded
    printWindow.onload = function () {
      printWindow.print();
      printWindow.close();
    };
  };

  return (
    <div className="buat-nota">
      <div className="invoice-document shadow-lg">
        {/* Header Section */}
        <div className="invoice-header-grid">
          <div className="logo-container-nota">
            <img
              src="/logo_nurum_tani.png"
              alt="Nurum Tani Logo"
              className="logo-image-nota"
            />
          </div>

          <div className="invoice-title-section">
            <h1 className="document-title">NOTA</h1>
            <div className="invoice-number-wrapper">
              <span className="hash-symbol">#</span>
              <span className="invoice-number-display">
                {invoiceData.invoiceNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Sender & Receiver Info */}
        <div className="info-grid">
          <div className="info-left">
            <div className="info-group">
              <input
                type="text"
                name="from"
                value={invoiceData.from}
                onChange={handleInvoiceChange}
                placeholder="Ini dari siapa?"
                className="info-input from-input"
              />
            </div>

            <div className="info-row-flex">
              <div className="info-group">
                <label className="info-label">Pembayaran kepada</label>
                <input
                  type="text"
                  name="to"
                  value={invoiceData.to}
                  onChange={handleInvoiceChange}
                  placeholder="Kepada siapa ini?"
                  className="info-input"
                />
              </div>
              <div className="info-group">
                <label className="info-label">Dikirim ke</label>
                <input
                  type="text"
                  name="shipTo"
                  value={invoiceData.shipTo}
                  onChange={handleInvoiceChange}
                  placeholder="(opsional)"
                  className="info-input"
                />
              </div>
            </div>
          </div>

          <div className="info-right">
            <div className="meta-group">
              <label className="meta-label">Tanggal</label>
              <input
                type="date"
                name="date"
                value={invoiceData.date}
                onChange={handleInvoiceChange}
                className="meta-input"
              />
            </div>
            <div className="meta-group">
              <label className="meta-label">Syarat pembayaran</label>
              <input
                type="text"
                name="paymentTerms"
                value={invoiceData.paymentTerms}
                onChange={handleInvoiceChange}
                className="meta-input"
              />
            </div>
            <div className="meta-group">
              <label className="meta-label">nomor PO</label>
              <input
                type="text"
                name="poNumber"
                value={invoiceData.poNumber}
                onChange={handleInvoiceChange}
                className="meta-input"
              />
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="items-table-container">
          <table className="items-table-new">
            <thead>
              <tr>
                <th className="th-barang">Barang</th>
                <th className="th-satuan">Satuan</th>
                <th className="th-kuantitas">Kuantitas</th>
                <th className="th-kecepatan">Harga</th>
                <th className="th-jumlah">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="td-barang-wrapper">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          handleItemChange(
                            item.id,
                            "description",
                            e.target.value,
                          )
                        }
                        placeholder="Deskripsi barang/jasa..."
                        className="item-input description-input"
                      />
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) =>
                        handleItemChange(item.id, "unit", e.target.value)
                      }
                      placeholder="Botol"
                      className="item-input center-text"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(item.id, "quantity", e.target.value)
                      }
                      className="item-input center-text"
                    />
                  </td>
                  <td>
                    <div className="rate-input-wrapper">
                      <span className="currency-label">Rp</span>
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) =>
                          handleItemChange(item.id, "rate", e.target.value)
                        }
                        className="item-input rate-input"
                      />
                    </div>
                  </td>
                  <td className="amount-cell">
                    <span className="amount-text">
                      IDR{" "}
                      {item.amount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                    <button
                      onClick={() => removeItemRow(item.id)}
                      className="btn-remove-row"
                    >
                      <XMarkIcon className="icon-small" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={addItemRow} className="btn-add-item">
            <PlusIcon className="icon-plus" />
            <span>Item baris</span>
          </button>
        </div>

        {/* Footer Section */}
        <div className="footer-grid">
          <div className="footer-left">
            <div className="footer-group">
              <label className="footer-label">Catatan</label>
              <input
                type="text"
                name="bankInfo"
                value={invoiceData.bankInfo}
                onChange={handleInvoiceChange}
                placeholder="Contoh: BRI : MUNAWIR NURUM"
                className="footer-textarea footer-textarea-note"
              />
              <input
                type="text"
                name="rekening"
                value={invoiceData.rekening}
                onChange={handleInvoiceChange}
                placeholder="Nomor rekening"
                className="footer-textarea footer-textarea-note footer-textarea-rekening"
              />
            </div>
            {/* <div className="footer-group">
              <label className="footer-label">Ketentuan</label>
              <textarea
                name="terms"
                value={invoiceData.terms}
                onChange={handleInvoiceChange}
                placeholder="Syarat dan ketentuan - biaya keterlambatan, metode pembayaran, jadwal pengiriman"
                className="footer-textarea"
              ></textarea>
            </div> */}
          </div>

          <div className="footer-right">
            <div className="total-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>
                  IDR{" "}
                  {subtotal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>

              <div className="summary-row align-center">
                <span>Pajak</span>
                <div className="tax-input-group">
                  <input
                    type="number"
                    name="taxPercent"
                    value={invoiceData.taxPercent}
                    onChange={handleInvoiceChange}
                    className="tax-percent-input"
                  />
                  <span className="percent-sign">%</span>
                  <button className="btn-refresh">
                    <ArrowPathIcon className="icon-refresh" />
                  </button>
                </div>
              </div>

              <div className="summary-links">
                <button className="link-btn">+ Diskon</button>
                <button className="link-btn">+ Pengiriman</button>
              </div>

              <div className="summary-row total-row-final">
                <span>Total</span>
                <span>
                  IDR{" "}
                  {total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="summary-row align-center">
                <span>Jumlah yang dibayarkan</span>
                <div className="paid-input-wrapper">
                  <span className="rp-label">Rp</span>
                  <input
                    type="number"
                    name="amountPaid"
                    value={invoiceData.amountPaid}
                    onChange={handleInvoiceChange}
                    className="paid-input"
                  />
                </div>
              </div>

              <div className="summary-row balance-due-row">
                <span>Sisa Tagihan</span>
                <span>
                  IDR{" "}
                  {balanceDue.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar (Not in image, but needed for functionality) */}
        <div className="invoice-actions-bar no-print">
          {error && <p className="text-danger">{error}</p>}
          {successMessage && <p className="text-success">{successMessage}</p>}
          <div className="action-buttons-flex">
            <button
              onClick={handleCreateNewNota}
              className="btn-action-primary"
            >
              <BookmarkIcon className="icon-btn" />
              <span>Buat Nota Baru</span>
            </button>
            <button onClick={printInvoice} className="btn-action-secondary">
              <PrinterIcon className="icon-btn" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuatNota;
