import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, confirmLabel = 'Delete', isLoading = false }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brown/50"
        onClick={onCancel}
      />
      {/* Dialog */}
      <div className="relative bg-soft-white rounded-md border border-cream-300 shadow-warm-md max-w-md w-full p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle size={20} className="text-chili-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="text-base font-bold text-brown">{title}</h2>
            <p className="text-brown-700 text-sm mt-1 leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="flex gap-3 mt-6 justify-end">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="btn-ghost"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="btn-danger min-w-[90px]"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-soft-white border-t-transparent rounded-full animate-spin" />
                Deleting…
              </span>
            ) : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
