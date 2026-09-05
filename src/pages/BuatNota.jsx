import { useState } from "react";
import "./BuatNota.css";
import {
  PlusIcon,
  DocumentCheckIcon,
  XMarkIcon,
  BookmarkIcon,
  PrinterIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import printJS from "print-js";

const getInitialInvoiceNumber = () => {
  const currentYear = new Date().getFullYear().toString();
  const storageKey = `invoiceCounter_${currentYear}`;
  let lastCounter = parseInt(localStorage.getItem(storageKey) || "0", 10);
  const nextCounter = lastCounter + 1;
  return `NT-${currentYear}-${String(nextCounter).padStart(5, "0")}`;
};

function BuatNota() {
  const [items, setItems] = useState([
    {
      id: 1,
      description: "",
      unit: "Botol",
      quantity: 1,
      rate: "",
      amount: 0,
    },
  ]);

  const [invoiceData, setInvoiceData] = useState(() => ({
    from: "Nurum Tani",
    to: "",
    shipTo: "",
    invoiceNumber: typeof window !== "undefined" ? getInitialInvoiceNumber() : "",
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
    amountPaid: "",
  }));

  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const formatNumberWithSeparator = (value) => {
    // Remove non-digit characters
    const numericValue = value.toString().replace(/\D/g, "");
    // Add dots as thousand separator
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handleInvoiceChange = (e) => {
    const { name, value } = e.target;
    let finalValue = value;
    if (name === "amountPaid") {
      finalValue = formatNumberWithSeparator(value);
    } else if (
      name === "taxPercent" ||
      name === "discount" ||
      name === "shipping"
    ) {
      finalValue = parseFloat(value) || 0;
    }
    setInvoiceData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));
  };

  const handleItemChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          let finalValue = value;

          // Format rate/price input with thousand separators
          if (field === "rate") {
            finalValue = formatNumberWithSeparator(value);
          }

          const updatedItem = { ...item, [field]: finalValue };
          if (field === "quantity" || field === "rate") {
            // Convert formatted value back to number for calculation
            const rateNumeric = parseFloat(updatedItem.rate.toString().replace(/\./g, "")) || 0;
            updatedItem.amount =
              (parseFloat(updatedItem.quantity) || 0) * rateNumeric;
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
        rate: "",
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
    const taxPercent = parseFloat(invoiceData.taxPercent) || 0;
    const taxAmount = (subtotal * taxPercent) / 100;
    const discount = parseFloat(invoiceData.discount) || 0;
    const shipping = parseFloat(invoiceData.shipping) || 0;
    const total = subtotal + taxAmount - discount + shipping;
    const paid =
      parseFloat((invoiceData.amountPaid || "").toString().replace(/\./g, "")) || 0;
    const balanceDue = Math.max(0, total - paid);
    return { subtotal, taxAmount, total, amountPaid: paid, balanceDue };
  };

  const { subtotal, taxAmount, total, amountPaid, balanceDue } = calculateTotals();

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
      from: "Nurum Tani",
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
      amountPaid: "",
    });

    // Reset items
    setItems([
      {
        id: Date.now(),
        description: "",
        unit: "Botol",
        quantity: 1,
        rate: "",
        amount: 0,
      },
    ]);

    setError(null);
    setSuccessMessage(null);
  };

  const printInvoice = () => {
    // Create a temporary div element to hold the invoice content
    const printContent = document.createElement("div");
    printContent.style.display = "none";

    // Create the invoice HTML content
    const invoiceHTML = `
      <div class="print-container" style="
        max-width: 850px;
        margin: 0 auto;
        font-family: Arial, sans-serif;
        color: #000;
        line-height: 1.2;
        padding: 30px;
        background: white;
      ">
        <!-- Header with Logo and Title -->
        <div style="
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 30px;
          margin-bottom: 20px;
          align-items: flex-start;
        ">
          <div style="
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <img src="/logo_nurum_tani.png" alt="Logo" style="
              max-width: 70px;
              height: auto;
            " />
          </div>
          <div style="
            text-align: right;
          ">
            <div style="
              font-size: 28px;
              font-weight: bold;
              letter-spacing: 1px;
              margin-bottom: 3px;
            ">NOTA</div>
            <div style="
              font-size: 12px;
              text-align: right;
              color: #666;
              margin-bottom: 10px;
            ">
              # <span style="
                font-weight: bold;
              ">${invoiceData.invoiceNumber}</span>
            </div>
            <div style="
              font-size: 12px;
              margin-top: 8px;
              text-align: right;
            ">
              <span style="
                color: #999;
                margin-right: 10px;
              ">Tanggal:</span>
              <span>${new Date(invoiceData.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
            </div>
          </div>
        </div>

        <!-- Company and Customer Info -->
        <div style="
          margin-bottom: 12px;
        ">
          <div style="
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 8px;
          ">NURUM TANI</div>
          <div style="
            margin-bottom: 3px;
          ">
            <div style="
              color: #999;
              font-size: 11px;
              margin-bottom: 1px;
            ">Pembayaran kepada:</div>
            <div style="
              font-weight: bold;
              font-size: 12px;
              color: #000;
            ">${invoiceData.to || "-"}</div>
          </div>
        </div>

        <!-- Items Table -->
        <div style="
          margin: 15px 0;
        ">
          <table style="
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
            table-layout: fixed;
            border: 1px solid #ccc;
          ">
            <thead>
              <tr style="
                background-color: #f5f5f5;
                color: #000;
              ">
                <th style="
                  padding: 8px 8px;
                  text-align: left;
                  font-weight: bold;
                  font-size: 12px;
                  color: #000;
                  border-right: 1px solid #ccc;
                  border-bottom: 2px solid #999;
                  width: 45%;
                ">Barang</th>
                <th style="
                  padding: 8px 8px;
                  text-align: center;
                  font-weight: bold;
                  font-size: 12px;
                  color: #000;
                  border-right: 1px solid #ccc;
                  border-bottom: 2px solid #999;
                  width: 10%;
                ">Kuantitas</th>
                <th style="
                  padding: 8px 8px;
                  text-align: right;
                  font-weight: bold;
                  font-size: 12px;
                  color: #000;
                  border-right: 1px solid #ccc;
                  border-bottom: 2px solid #999;
                  width: 22%;
                ">Harga</th>
                <th style="
                  padding: 8px 8px;
                  text-align: right;
                  font-weight: bold;
                  font-size: 12px;
                  color: #000;
                  border-bottom: 2px solid #999;
                  width: 23%;
                ">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (item) => `
                <tr style="
                  border-bottom: 1px solid #ccc;
                ">
                  <td style="
                    padding: 7px 8px;
                    font-size: 12px;
                    background-color: white;
                    border-right: 1px solid #ccc;
                    text-align: left;
                  "><strong>${item.description || "-"}</strong></td>
                  <td style="
                    padding: 7px 8px;
                    font-size: 12px;
                    background-color: white;
                    border-right: 1px solid #ccc;
                    text-align: center;
                    white-space: nowrap;
                  ">${item.quantity}</td>
                  <td style="
                    padding: 7px 8px;
                    font-size: 12px;
                    background-color: white;
                    border-right: 1px solid #ccc;
                    text-align: right;
                    white-space: nowrap;
                  ">Rp ${parseFloat(item.rate.toString().replace(/\./g, "") || 0).toLocaleString("id-ID")}</td>
                  <td style="
                    padding: 7px 8px;
                    font-size: 12px;
                    background-color: white;
                    text-align: right;
                    white-space: nowrap;
                  ">Rp ${Math.round(item.amount).toLocaleString("id-ID")}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <!-- Totals -->
        <div style="
          display: flex;
          justify-content: flex-end;
          margin: 12px 0;
          margin-right: 0;
        ">
          <div style="
            width: 350px;
          ">
            <div style="
              display: flex;
              justify-content: space-between;
              padding: 4px 0;
              font-size: 12px;
              color: #555;
            ">
              <span>Subtotal:</span>
              <span>Rp ${Math.round(subtotal).toLocaleString("id-ID")}</span>
            </div>
            ${invoiceData.taxPercent > 0 ? `
            <div style="
              display: flex;
              justify-content: space-between;
              padding: 4px 0;
              font-size: 12px;
              color: #555;
            ">
              <span>Pajak (${invoiceData.taxPercent}%):</span>
              <span>Rp ${Math.round(taxAmount).toLocaleString("id-ID")}</span>
            </div>` : ""}
            ${invoiceData.discount > 0 ? `
            <div style="
              display: flex;
              justify-content: space-between;
              padding: 4px 0;
              font-size: 12px;
              color: #555;
            ">
              <span>Diskon:</span>
              <span>- Rp ${Math.round(invoiceData.discount).toLocaleString("id-ID")}</span>
            </div>` : ""}
            ${invoiceData.shipping > 0 ? `
            <div style="
              display: flex;
              justify-content: space-between;
              padding: 4px 0;
              font-size: 12px;
              color: #555;
            ">
              <span>Pengiriman:</span>
              <span>Rp ${Math.round(invoiceData.shipping).toLocaleString("id-ID")}</span>
            </div>` : ""}
            <div style="
              display: flex;
              justify-content: space-between;
              border-top: 1px solid #ddd;
              padding: 5px 0;
              font-size: 12px;
              font-weight: 600;
              color: #333;
              margin-top: 4px;
            ">
              <span>Total Tagihan:</span>
              <span>Rp ${Math.round(total).toLocaleString("id-ID")}</span>
            </div>
            ${amountPaid > 0 ? `
            <div style="
              display: flex;
              justify-content: space-between;
              padding: 4px 0;
              font-size: 12px;
              color: #2e7d32;
              font-weight: 600;
            ">
              <span>Sudah Dibayar:</span>
              <span>Rp ${Math.round(amountPaid).toLocaleString("id-ID")}</span>
            </div>
            ` : ""}
            <div style="
              display: flex;
              justify-content: space-between;
              border-top: 2px solid #333;
              border-bottom: 2px solid #333;
              padding: 6px 0;
              font-weight: bold;
              font-size: 14px;
              color: #000;
              margin-top: 4px;
            ">
              <span>${amountPaid > 0 ? "Sisa Tagihan / Total:" : "Total:"}</span>
              <span>Rp ${Math.round(balanceDue).toLocaleString("id-ID")}</span>
            </div>
            ${amountPaid >= total && total > 0 ? `
            <div style="
              text-align: right;
              color: #2e7d32;
              font-size: 12px;
              font-weight: bold;
              margin-top: 4px;
              letter-spacing: 1px;
            ">
              [ LUNAS ]
            </div>` : ""}
          </div>
        </div>

        <!-- Footer -->
        <div style="
          margin-top: 15px;
          padding-top: 10px;
          border-top: none;
        ">
          <div style="
            font-size: 11px;
            color: #666;
            margin-bottom: 4px;
          ">Catatan:</div>
          <div style="
            font-size: 12px;
            line-height: 1.4;
            font-weight: 500;
          ">
            <div style="
              margin-top: 2px;
              font-weight: bold;
            ">${invoiceData.bankInfo || "BRI : MUNAWIR NURUM"}</div>
            <div style="margin-top: 2px;">166501008450509</div>
          </div>
        </div>
      </div>
    `;

    printContent.innerHTML = invoiceHTML;
    document.body.appendChild(printContent);

    // Use Print.js to print the content with the invoice number as the document title
    printJS({
      printable: invoiceHTML,
      type: "raw-html",
      documentTitle: `Nota ${invoiceData.invoiceNumber}`,
      style: `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: Arial, sans-serif;
          color: #000;
          line-height: 1.2;
          padding: 0;
          background: white;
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
      `,
      scanStyles: false,
    });

    // Clean up: remove the temporary div after printing
    setTimeout(() => {
      document.body.removeChild(printContent);
    }, 1000);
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
                disabled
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
                <th className="th-kuantitas">Kuantitas</th>
                <th className="th-kecepatan">Harga</th>
                <th className="th-jumlah">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td data-label="Barang">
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
                  <td data-label="Kuantitas">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(item.id, "quantity", e.target.value)
                      }
                      className="item-input center-text"
                    />
                  </td>
                  <td data-label="Harga">
                    <div className="rate-input-wrapper">
                      <span className="currency-label">Rp</span>
                      <input
                        type="text"
                        value={item.rate}
                        onChange={(e) =>
                          handleItemChange(item.id, "rate", e.target.value)
                        }
                        onFocus={(e) => e.target.select()}
                        placeholder="Masukkan harga"
                        className="item-input rate-input"
                      />
                    </div>
                  </td>
                  <td data-label="Jumlah" className="amount-cell">
                    <span className="amount-text">
                      IDR {Math.round(item.amount).toLocaleString("id-ID")}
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
              <div className="rekening-display">166501008450509</div>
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
                  IDR {Math.round(subtotal).toLocaleString("id-ID")}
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
                  IDR {Math.round(total).toLocaleString("id-ID")}
                </span>
              </div>

              <div className="summary-row align-center">
                <span>Jumlah yang dibayarkan</span>
                <div className="paid-input-wrapper">
                  <span className="rp-label">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    name="amountPaid"
                    value={invoiceData.amountPaid}
                    onChange={handleInvoiceChange}
                    onFocus={(e) => e.target.select()}
                    placeholder="0"
                    className="paid-input"
                  />
                </div>
              </div>

              <div className="summary-row balance-due-row">
                <span>Sisa Tagihan</span>
                <span>
                  IDR {Math.round(balanceDue).toLocaleString("id-ID")}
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
