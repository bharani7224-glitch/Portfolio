import React, { useState } from 'react';
import { FileText, ScanLine, CheckCircle2, RefreshCw, Printer, Code } from 'lucide-react';
import { SAMPLE_INVOICES } from '../../data/portfolioData';

interface TabletScreenProps {
  isFocused: boolean;
}

export const TabletScreen: React.FC<TabletScreenProps> = ({ isFocused }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [showXml, setShowXml] = useState(false);
  const [voucherSynced, setVoucherSynced] = useState(false);

  const invoice = SAMPLE_INVOICES[selectedIdx];

  const handleRunOcr = () => {
    setIsScanning(true);
    setVoucherSynced(false);
    setTimeout(() => {
      setIsScanning(false);
    }, 750);
  };

  const handleSyncTally = () => {
    setVoucherSynced(true);
    setTimeout(() => setVoucherSynced(false), 2600);
  };

  return (
    <div
      className={`w-full h-full rounded-lg overflow-hidden bg-[#020617] text-slate-100 border flex flex-col select-none ${
        isFocused ? 'border-emerald-500/60' : 'border-slate-800'
      }`}
    >
      {/* Header Bar */}
      <div className="h-9 bg-[#0f172a] border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ScanLine size={12} />
          </div>
          <div className="text-[11px] font-bold text-white leading-none">
            TallyBridge <span className="text-emerald-400 font-mono">OCR</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {SAMPLE_INVOICES.map((inv, idx) => (
            <button
              key={inv.id}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setVoucherSynced(false);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer transition-colors ${
                selectedIdx === idx
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              Sample #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto desk-scroll p-3 grid grid-cols-12 gap-2.5">
        {/* Left: Document Preview & Actions */}
        <div className="col-span-5 bg-[#0f172a] border border-slate-800 rounded-md p-2.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1 text-[10px] font-mono text-slate-300 mb-1.5">
              <FileText size={11} className="text-emerald-400 shrink-0" />
              <span className="truncate">{invoice.fileName}</span>
            </div>

            <div className="rounded bg-[#020617] border border-slate-800 p-2 space-y-1 text-[9.5px] font-mono relative overflow-hidden">
              {isScanning && (
                <div className="absolute inset-0 bg-emerald-500/15 backdrop-blur-[1px] flex items-center justify-center text-emerald-300 font-semibold">
                  PARSING...
                </div>
              )}
              <div className="text-slate-400">VENDOR:</div>
              <div className="text-white font-semibold truncate">{invoice.vendor}</div>
              <div className="text-slate-400">GSTIN: {invoice.gstin}</div>
              <div className="text-slate-400">INV #: {invoice.invoiceNo}</div>
              <div className="pt-1 border-t border-slate-800 flex items-center justify-between text-emerald-400">
                <span>CONFIDENCE</span>
                <span>{invoice.confidence}%</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 mt-2">
            <button
              type="button"
              onClick={handleRunOcr}
              className="w-full py-1 rounded bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-medium flex items-center justify-center gap-1 cursor-pointer"
            >
              <RefreshCw size={11} className={isScanning ? 'animate-spin' : ''} />
              <span>Re-run OCR</span>
            </button>
            <button
              type="button"
              onClick={handleSyncTally}
              className="w-full py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Printer size={11} />
              <span>{voucherSynced ? 'Synced to Tally!' : 'Push Voucher'}</span>
            </button>
          </div>
        </div>

        {/* Right: Extracted Voucher */}
        <div className="col-span-7 bg-[#0f172a] border border-slate-800 rounded-md p-2.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-mono text-emerald-400 uppercase">
                {showXml ? 'TallyPrime XML' : 'Voucher Preview'}
              </span>
              <button
                type="button"
                onClick={() => setShowXml(!showXml)}
                className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-mono text-slate-300 hover:text-emerald-400 inline-flex items-center gap-1 cursor-pointer"
              >
                <Code size={10} />
                <span>{showXml ? 'Table' : 'XML'}</span>
              </button>
            </div>

            {showXml ? (
              <pre className="p-2 rounded bg-[#020617] border border-slate-800 text-[9px] font-mono text-emerald-300 overflow-x-auto leading-snug">
{`<VOUCHER VCHTYPE="Purchase">
  <DATE>${invoice.date.replace(/-/g, '')}</DATE>
  <PARTY>${invoice.vendor}</PARTY>
  <VOUCHERNO>${invoice.invoiceNo}</VOUCHERNO>
  <AMOUNT>-${invoice.total.toFixed(2)}</AMOUNT>
</VOUCHER>`}
              </pre>
            ) : (
              <div className="space-y-1.5">
                <div className="rounded border border-slate-800 overflow-hidden">
                  <table className="w-full text-[9.5px]">
                    <thead className="bg-[#020617] text-slate-400 font-mono">
                      <tr>
                        <th className="text-left p-1">Item</th>
                        <th className="text-right p-1">Qty</th>
                        <th className="text-right p-1">Amt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {invoice.lineItems.map((item, i) => (
                        <tr key={i}>
                          <td className="p-1 text-slate-200 truncate max-w-[140px]">{item.desc}</td>
                          <td className="p-1 text-right font-mono text-slate-400">{item.qty}</td>
                          <td className="p-1 text-right font-mono text-white">
                            ₹{item.amount.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded bg-[#020617] p-1.5 space-y-0.5 text-[9.5px] font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>CGST + SGST (18%)</span>
                    <span>₹{(invoice.cgst + invoice.sgst).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-bold pt-0.5 border-t border-slate-800">
                    <span>TOTAL</span>
                    <span>₹{invoice.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 text-[9.5px] font-mono text-emerald-400 mt-1.5">
            <CheckCircle2 size={11} />
            <span>{voucherSynced ? 'Printed & synced to TallyPrime.' : 'Ready for TallyPrime XML sync.'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
