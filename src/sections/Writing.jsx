export default function Writing({ data }) {
  if (!data.writingEnabled) return null
  return (
    <section className="section">
      <div className="shell">
        <p className="eyebrow"><span />NOTES & WRITING</p>
        <h2>Notes & writing</h2>
        {data.writing.length ? data.writing.map((item) => <article key={item.title}>{item.title}</article>) : <p className="empty-state">Coming soon.</p>}
      </div>
    </section>
  )
}
