import { Sheet } from '@/components/ui/Sheet';

/** Opened from the avatar on Today */
export function SettingsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} title="Settings">
      <p className="text-tx-2">Settings are coming soon.</p>
    </Sheet>
  );
}
