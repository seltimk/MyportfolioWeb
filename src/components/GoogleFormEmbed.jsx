export default function GoogleFormEmbed({ url }) {
  if (!url) {
    return (
      <div className="google-form-placeholder">
        <span>Google Form not connected</span>
        <p>Paste the Google Forms embed URL in <code>src/data/portfolio.js</code> and set contact mode to <code>google</code>.</p>
      </div>
    )
  }
  return (
    <div className="google-form-frame">
      <iframe
        src={url}
        title="Contact Seltim K. Bale"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  )
}
