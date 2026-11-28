import { UtensilsCrossed } from 'lucide-react';

export default function EmptyState({ title = 'No recipes found', description = '', action = null }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="w-20 h-20 rounded-full bg-siram-light flex items-center justify-center">
        <UtensilsCrossed size={36} className="text-primary/50" />
      </div>
      <div>
        <h3 className="text-xl font-display font-bold text-siram-text">{title}</h3>
        {description && <p className="text-siram-muted mt-1 max-w-sm">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
