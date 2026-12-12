import { CLOUDINARY_ASSETS } from "@/constants/cloudinaryAssets";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        {/* ===================================================
           FOOTER CONTENT
        =================================================== */}
        <div className="footer-content">

          {/* =================================================
             BRAND
          ================================================= */}
          <div className="footer-brand">

            <div className="footer-brand-logo">
              <Image
              src={CLOUDINARY_ASSETS.BPL_LOGOS.LOGO_1}
                alt="BPL Official Logo"
                width={70}
                height={70}
              />
            </div>

            <h3>BPL Official</h3>

            <p>
              Official website of Bhalawani Premier League.
            </p>

          </div>

          {/* =================================================
             QUICK LINKS
          ================================================= */}
          <div className="footer-links">

            <h4>Quick Links</h4>

            <ul>
              <li>
                <Link href="/teams">
                  Teams
                </Link>
              </li>

              <li>
                <Link href="/matches">
                  Matches
                </Link>
              </li>

              <li>
                <Link href="/auction">
                  Auction
                </Link>
              </li>

              <li>
                <Link href="/gallery">
                  Gallery
                </Link>
              </li>
            </ul>

          </div>

          {/* =================================================
             LEGAL
          ================================================= */}
          <div className="footer-links">

            <h4>Legal</h4>

            <ul>
              <li>
                <Link href="/privacy-policy">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/registerPlayer">
                  Player Registration
                </Link>
              </li>
            </ul>

          </div>

        </div>

        {/* ===================================================
           DEVELOPER CREDIT
        =================================================== */}
        <div className="footer-dev">
          Developed by{" "}

          <Link
            href="https://amolpawar.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-dev-link"
          >
            Amol Pawar
          </Link>
        </div>

        {/* ===================================================
           COPYRIGHT
        =================================================== */}
        <div className="footer-bottom">
          © 2026 BPL Official. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}