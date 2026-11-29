export default function EmptyState({ title = 'No recipes found', description = '', action = null }) {
  return (
    <div className="py-16 px-4 text-left">
      <p className="font-semibold text-brown mb-1">{title}</p>
      {description && <p className="text-brown-500 text-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
