export function Section({ title, right, children }: { title: React.ReactNode; right?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="section">
      <div className="section-h">
        <div className="font-semibold">{title}</div>
        {right}
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

export function Button({ variant="ghost", className="", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "ghost"|"dark"|"danger" }) {
  const map = { ghost: "btn-ghost", dark: "btn-dark", danger: "btn-danger" } as const;
  return <button {...props} className={`${map[variant]} ${className}`} />;
}

export function Input({ align, className="", ...props }: React.InputHTMLAttributes<HTMLInputElement> & { align?: "right"|"left" }) {
  const base = align === "right" ? "input-num" : "input";
  return <input {...props} className={`${base} ${className}`} />;
}