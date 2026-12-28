export function Steps({ steps }: { steps: { title: string; text: React.ReactNode }[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="display h2 steps-number" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="display h3">{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
