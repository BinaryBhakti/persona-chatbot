"use client";

interface Props {
  error: string;
  onDismiss?: () => void;
  onRetry?: () => void;
}

export default function ErrorMessage({ error, onDismiss, onRetry }: Props) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[13px] text-ink shadow-[0_1px_0_rgba(0,0,0,0.03)]">
      <span className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-anshuman" />
      <span className="flex-1 leading-relaxed">{error}</span>
      <div className="flex shrink-0 gap-1">
        {onRetry && (
          <button
            onClick={onRetry}
            className="rounded-full bg-ink px-3 py-1 text-[11.5px] font-medium text-white hover:opacity-90"
          >
            Retry
          </button>
        )}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="rounded-full px-3 py-1 text-[11.5px] text-ink-soft hover:bg-line-soft"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}
