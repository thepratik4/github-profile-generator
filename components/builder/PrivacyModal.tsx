'use client';

import React from 'react';
import { X, ShieldCheck, Trash2, Download, Lock, CheckCircle2 } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearData: () => void;
}

export function PrivacyModal({ isOpen, onClose, onClearData }: PrivacyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden text-zinc-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Privacy & Data Security</h3>
              <p className="text-xs text-zinc-400">Your privacy is fundamental to GitProfile</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs text-zinc-300 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2">
            <h4 className="font-semibold text-white flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-blue-400" />
              In-Memory Resume Processing
            </h4>
            <p className="text-zinc-400 text-[11px]">
              Uploaded resumes are processed in-memory solely to generate your profile structure and are never permanently retained on external servers unless you explicitly choose to export.
            </p>
          </div>

          <div className="space-y-2 text-[11px] text-zinc-400">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Client-first persistence:</strong> All edits autosave in your local browser storage.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>No hidden tracking:</strong> We do not track or sell developer profiles.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Full Data Portability:</strong> 1-click JSON configuration export & import.</span>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-800/80 flex flex-col gap-2">
            <button
              id="btn-privacy-clear-all"
              type="button"
              onClick={() => {
                if (confirm('Are you sure you want to clear all local profile data and reset to default?')) {
                  onClearData();
                  onClose();
                }
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-red-950/40 hover:bg-red-900/50 text-red-300 border border-red-800/50 font-medium text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Local Profile Data & Reset</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-3 border-t border-zinc-800 bg-zinc-900/60">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
