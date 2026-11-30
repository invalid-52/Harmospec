import React from 'react'

export default function Footer({ activeColor }) {
  return (
    <footer className="brandFooter" role="contentinfo">
      {/* Spectrum Trace Line */}
      <div
        className="footerSpectrumTrace"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${activeColor} 50%, transparent 100%)`
        }}
        aria-hidden="true"
      />

      <div className="brandFooterInner">
        <div className="footerColBrand">
          <div className="footerWordmark">
            <span className="brandHarmo">HARMO</span>
            <span className="brandSpec">SPEC</span>
          </div>
          <p className="footerDescription">
            A visual color harmony instrument and digital laboratory for exploring chromatic relationships.
          </p>
        </div>

        <div className="footerColSignature">
          <div className="studioSignature">
            <span className="signatureLead">Crafted by</span>
            <span className="signatureStudio">RHLIVERSE</span>
          </div>
          <span className="copyrightNote">
            © 2026 RHLIVERSE • Precision Color Intelligence
          </span>
        </div>
      </div>
    </footer>
  )
}
