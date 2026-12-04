export default function SectionHeading({ id, children, action }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 id={id} className="eyebrow">
        {children}
      </h2>
      {action}
    </div>
  );
}
