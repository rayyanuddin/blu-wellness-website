export default function Brand({ light = false, compact = false }) {
  const logoPath = process.env.NEXT_PUBLIC_BRAND_LOGO || '/images/blue-wellness-logo.png';
  return <a className={`brand${light ? ' brand-light' : ''}${compact ? ' brand-compact' : ''}`} href="#top" aria-label="Blue Wellness home">
    {logoPath ? <img className="brand-logo" src={logoPath} alt="Blue Wellness" /> : <><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span className="brand-name">BLUE <b>WELLNESS</b></span></>}
  </a>;
}
