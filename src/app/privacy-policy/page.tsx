import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | BPL Official",
  description:
    "Privacy Policy for BPL Official and the Bhalawani Premier League.",
};

const LAST_UPDATED = "08 October 2026";

const contents = [
  ["01", "Overview", "#overview"],
  ["02", "Information We Collect", "#information"],
  ["03", "How We Use Information", "#usage"],
  ["04", "Public Tournament Information", "#public-information"],
  ["05", "Player Photos & Media", "#media"],
  ["06", "Payments", "#payments"],
  ["07", "Third-Party Services", "#third-party"],
  ["08", "Information Sharing", "#sharing"],
  ["09", "Data Security", "#security"],
  ["10", "Data Retention", "#retention"],
  ["11", "Data Deletion", "#deletion"],
  ["12", "Children's Privacy", "#children"],
  ["13", "App Permissions", "#permissions"],
  ["14", "Cookies", "#cookies"],
  ["15", "External Links", "#external-links"],
  ["16", "Policy Changes", "#changes"],
  ["17", "Privacy Support", "#contact"],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="privacy-policy-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="privacy-policy-hero">

        <div className="privacy-policy-hero__background">
          <span />
          <span />
          <span />
        </div>

        <div className="container">

          <Link
            href="/"
            className="privacy-policy-back"
          >
            <span>←</span>
            Back to BPL Official
          </Link>

          <div className="privacy-policy-hero__content">

            <div className="privacy-policy-label">
              <span className="privacy-policy-label__line" />
              Legal Center
              <span className="privacy-policy-label__line" />
            </div>

            <h1>
              Privacy
              <span> Policy</span>
            </h1>

            <p>
              How BPL Official handles information across its
              website, mobile application, and tournament services.
            </p>

            <div className="privacy-policy-meta">

              <div className="privacy-policy-meta__item">
                <span>Last Updated</span>
                <strong>{LAST_UPDATED}</strong>
              </div>

              <div className="privacy-policy-meta__divider" />

              <div className="privacy-policy-meta__item">
                <span>Platform</span>
                <strong>BPL Official</strong>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          DOCUMENT
      ===================================================== */}

      <section className="privacy-policy-document">

        <div className="container">

          <div className="privacy-policy-layout">

            {/* =================================================
                SIDEBAR
            ================================================= */}

            <aside className="privacy-policy-sidebar">

              <div className="privacy-policy-sidebar__inner">

                <div className="privacy-policy-sidebar__heading">
                  On This Page
                </div>

                <nav>
                  {contents.map(([number, title, href]) => (
                    <a
                      href={href}
                      key={href}
                    >
                      <span>{number}</span>
                      {title}
                    </a>
                  ))}
                </nav>

              </div>

            </aside>


            {/* =================================================
                MAIN DOCUMENT
            ================================================= */}

            <article className="privacy-policy-content">

              {/* =================================================
                  OVERVIEW
              ================================================= */}

              <section
                id="overview"
                className="privacy-policy-introduction"
              >

                <div className="privacy-policy-introduction__badge">
                  <span>✓</span>
                  Privacy Commitment
                </div>

                <h2>
                  Privacy, handled responsibly.
                </h2>

                <p>
                  BPL Official is the digital platform for the
                  Bhalawani Premier League. It provides tournament
                  information, teams, players, matches, scores,
                  points tables, auction information, galleries,
                  player registration, and related services.
                </p>

                <p>
                  We aim to collect and process only the information
                  reasonably required to operate these services,
                  manage tournament activities, and provide a
                  reliable experience to users and participants.
                </p>

              </section>


              {/* =================================================
                  01 INFORMATION
              ================================================= */}

              <PolicySection
                id="information"
                number="01"
                title="Information We Collect"
              >

                <p>
                  Depending on how you interact with BPL Official,
                  we may collect or receive different categories
                  of information.
                </p>

                <div className="privacy-policy-grid">

                  <InfoCard
                    number="01"
                    title="Player Information"
                    description="Information submitted during player registration, including name, role, team-related information, contact details, and other tournament registration details."
                  />

                  <InfoCard
                    number="02"
                    title="Tournament Data"
                    description="Team information, player statistics, match records, auction information, points tables, registrations, and related tournament data."
                  />

                  <InfoCard
                    number="03"
                    title="Photos & Media"
                    description="Player photographs and other tournament-related media submitted for registration, team management, coverage, or gallery purposes."
                  />

                  <InfoCard
                    number="04"
                    title="Technical Information"
                    description="Limited technical information may be processed when necessary to operate, secure, maintain, and improve the website or application."
                  />

                </div>

              </PolicySection>


              {/* =================================================
                  02 USAGE
              ================================================= */}

              <PolicySection
                id="usage"
                number="02"
                title="How We Use Information"
              >

                <p>
                  Information handled through BPL Official may be
                  used for purposes such as:
                </p>

                <CheckList
                  items={[
                    "Processing and managing player registrations.",
                    "Managing tournament teams, players, and matches.",
                    "Displaying tournament information and statistics.",
                    "Providing live scores, match information, and points tables.",
                    "Managing auction and tournament activities.",
                    "Processing applicable registration or tournament payments.",
                    "Publishing approved player and tournament information.",
                    "Maintaining and improving the BPL Official platform.",
                    "Protecting the platform against misuse and unauthorized activity.",
                  ]}
                />

              </PolicySection>


              {/* =================================================
                  03 PUBLIC INFORMATION
              ================================================= */}

              <PolicySection
                id="public-information"
                number="03"
                title="Public Tournament Information"
              >

                <p>
                  BPL Official is a public tournament platform.
                  Certain information submitted for participation
                  may therefore be displayed publicly as part of
                  the tournament experience.
                </p>

                <div className="privacy-policy-highlight">

                  <div className="privacy-policy-highlight__icon">
                    !
                  </div>

                  <div>
                    <strong>Public tournament records</strong>

                    <p>
                      Player names, roles, teams, statistics,
                      match records, tournament results, and
                      approved photographs may be displayed
                      publicly on BPL Official.
                    </p>
                  </div>

                </div>

              </PolicySection>


              {/* =================================================
                  04 MEDIA
              ================================================= */}

              <PolicySection
                id="media"
                number="04"
                title="Player Photos & Media"
              >

                <p>
                  Photographs and other media may be submitted as
                  part of player registration, team management,
                  tournament coverage, or gallery features.
                </p>

                <p>
                  Approved media may appear on the BPL Official
                  website, application, social media, promotional
                  material, or other tournament-related channels.
                </p>

                <p>
                  By submitting media for tournament purposes,
                  you confirm that you have the necessary permission
                  or rights to provide that media for use by
                  BPL Official.
                </p>

              </PolicySection>


              {/* =================================================
                  05 PAYMENTS
              ================================================= */}

              <PolicySection
                id="payments"
                number="05"
                title="Payments"
              >

                <p>
                  Certain BPL Official services or tournament
                  activities may involve payments.
                </p>

                <p>
                  Where payment processing is provided through a
                  third-party payment provider, payment information
                  may be processed directly by that provider according
                  to its own privacy policy and applicable terms.
                </p>

                <p>
                  BPL Official does not intend to store complete
                  payment card credentials such as full card numbers,
                  CVV numbers, or banking passwords on its own systems.
                </p>

              </PolicySection>


              {/* =================================================
                  06 THIRD PARTY
              ================================================= */}

              <PolicySection
                id="third-party"
                number="06"
                title="Third-Party Services"
              >

                <p>
                  BPL Official may use trusted third-party
                  infrastructure and service providers to operate
                  different parts of the platform.
                </p>

                <div className="privacy-policy-services">

                  <ServiceCard
                    title="MongoDB"
                    description="Database infrastructure used to store application and tournament data."
                  />

                  <ServiceCard
                    title="Cloudinary"
                    description="Media infrastructure that may be used to store and deliver photographs and other media."
                  />

                  <ServiceCard
                    title="UPI QR"
                    description="Payment processing services may be used for applicable tournament or registration payments."
                  />

                  <ServiceCard
                    title="Vercel"
                    description="Hosting and deployment infrastructure used to serve the BPL Official website."
                  />

                </div>

                <p className="privacy-policy-note">
                  These services may process information according
                  to their own privacy policies and applicable terms.
                </p>

              </PolicySection>


              {/* =================================================
                  07 SHARING
              ================================================= */}

              <PolicySection
                id="sharing"
                number="07"
                title="How Information May Be Shared"
              >

                <p>
                  We do not sell your personal information as a product.
                </p>

                <p>
                  Information may be shared or made available when
                  reasonably necessary to:
                </p>

                <CheckList
                  items={[
                    "Operate and maintain BPL Official.",
                    "Provide hosting, database, media, or payment services.",
                    "Manage tournament operations.",
                    "Provide publicly intended tournament information.",
                    "Prevent fraud, abuse, or security threats.",
                    "Comply with applicable legal obligations.",
                  ]}
                />

              </PolicySection>


              {/* =================================================
                  08 SECURITY
              ================================================= */}

              <PolicySection
                id="security"
                number="08"
                title="Data Security"
              >

                <p>
                  We take reasonable technical and organizational
                  measures to protect information handled through
                  BPL Official against unauthorized access,
                  alteration, disclosure, or destruction.
                </p>

                <p>
                  However, no website, application, server, or
                  electronic transmission can be guaranteed to be
                  completely secure. Therefore, we cannot guarantee
                  absolute security of information.
                </p>

              </PolicySection>


              {/* =================================================
                  09 RETENTION
              ================================================= */}

              <PolicySection
                id="retention"
                number="09"
                title="Data Retention"
              >

                <p>
                  We may retain information for as long as
                  reasonably necessary to provide tournament
                  services, maintain records, comply with legal
                  requirements, resolve disputes, and maintain
                  legitimate business or tournament records.
                </p>

                <p>
                  Public tournament records such as player statistics,
                  match results, team information, and historical
                  tournament data may be retained as part of the
                  tournament archive.
                </p>

              </PolicySection>


              {/* =================================================
                  10 DELETION
              ================================================= */}

              <PolicySection
                id="deletion"
                number="10"
                title="Your Data & Deletion Requests"
              >

                <p>
                  If you would like to request deletion or correction
                  of personal information that you have submitted,
                  please contact the BPL Official team using the
                  official contact details available through the
                  BPL Official website or application.
                </p>

                <p>
                  Some information may need to be retained where it
                  is necessary for legal compliance, security,
                  dispute resolution, or legitimate tournament
                  record-keeping.
                </p>

              </PolicySection>


              {/* =================================================
                  11 CHILDREN
              ================================================= */}

              <PolicySection
                id="children"
                number="11"
                title="Children's Privacy"
              >

                <p>
                  BPL Official is not intended to knowingly collect
                  personal information from children without
                  appropriate authorization.
                </p>

                <p>
                  If a parent or legal guardian believes that
                  personal information of a child has been submitted
                  without appropriate permission, they should
                  contact the BPL Official team so the matter can
                  be reviewed.
                </p>

              </PolicySection>


              {/* =================================================
                  12 PERMISSIONS
              ================================================= */}

              <PolicySection
                id="permissions"
                number="12"
                title="App Permissions"
              >

                <p>
                  Depending on the features you use, the BPL Official
                  application may request access to certain device
                  capabilities.
                </p>

                <div className="privacy-policy-permissions">

                  <PermissionCard
                    title="Photos / Media"
                    description="May be required when selecting or submitting player or tournament photographs."
                  />

                  <PermissionCard
                    title="Internet Access"
                    description="Required to communicate with BPL Official servers and load tournament information."
                  />

                </div>

                <p className="privacy-policy-note">
                  You can manage application permissions through
                  your device settings. Certain features may not
                  function correctly if the required permission is
                  denied.
                </p>

              </PolicySection>


              {/* =================================================
                  13 COOKIES
              ================================================= */}

              <PolicySection
                id="cookies"
                number="13"
                title="Cookies & Similar Technologies"
              >

                <p>
                  The BPL Official website may use cookies or
                  similar technologies where necessary to provide
                  functionality, maintain preferences, improve
                  performance, or support security.
                </p>

                <p>
                  You can manage cookie settings through your
                  browser where applicable. Disabling certain
                  cookies may affect some website functionality.
                </p>

              </PolicySection>


              {/* =================================================
                  14 EXTERNAL LINKS
              ================================================= */}

              <PolicySection
                id="external-links"
                number="14"
                title="External Links"
              >

                <p>
                  BPL Official may contain links to external
                  websites, services, social media platforms,
                  payment providers, or other third-party resources.
                </p>

                <p>
                  We are not responsible for the privacy practices,
                  content, or security of external websites. We
                  recommend reviewing the privacy policies of
                  third-party services before providing them with
                  personal information.
                </p>

              </PolicySection>


              {/* =================================================
                  15 CHANGES
              ================================================= */}

              <PolicySection
                id="changes"
                number="15"
                title="Changes to This Privacy Policy"
              >

                <p>
                  We may update this Privacy Policy from time to
                  time to reflect changes to our services,
                  technology, legal requirements, or tournament
                  operations.
                </p>

                <p>
                  When changes are made, the updated version will
                  be published on this page along with the revised
                  “Last Updated” date.
                </p>

              </PolicySection>


              {/* =================================================
                  16 CONTACT
              ================================================= */}

              <PolicySection
                id="contact"
                number="17"
                title="Privacy Support"
              >

                <p>
                  If you have questions, concerns, correction
                  requests, or data deletion requests relating to
                  this Privacy Policy, please use the official
                  contact details available through the BPL Official
                  website or application.
                </p>

                <div className="privacy-policy-contact">

                  <div className="privacy-policy-contact__icon">
                    ✦
                  </div>

                  <div>

                    <span>Privacy & Support</span>

                    <strong>BPL Official</strong>

                    <p>
                      Bhalawani Premier League
                      <br />
                      Please use the official contact channel
                      provided by BPL Official.
                    </p>

                  </div>

                </div>

              </PolicySection>


              {/* =================================================
                  FINAL
              ================================================= */}

              <div className="privacy-policy-final">

                <div className="privacy-policy-final__icon">
                  ✓
                </div>

                <div>
                  <strong>
                    Thank you for trusting BPL Official.
                  </strong>

                  <p>
                    By using BPL Official, you acknowledge that
                    you have read and understood this Privacy Policy.
                  </p>
                </div>

              </div>


              <div className="privacy-policy-footer-link">

                <Link href="/">
                  <span>←</span>
                  Return to BPL Official
                </Link>

              </div>

            </article>

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   POLICY SECTION
========================================================= */

function PolicySection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="privacy-policy-section"
    >

      <div className="privacy-policy-section__number">
        {number}
      </div>

      <h2>{title}</h2>

      {children}

    </section>
  );
}


/* =========================================================
   INFORMATION CARD
========================================================= */

function InfoCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="privacy-policy-card">

      <span className="privacy-policy-card__number">
        {number}
      </span>

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}


/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="privacy-policy-service">

      <div className="privacy-policy-service__indicator" />

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

    </div>
  );
}


/* =========================================================
   PERMISSION CARD
========================================================= */

function PermissionCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="privacy-policy-permission">

      <div className="privacy-policy-permission__icon">
        ✓
      </div>

      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

    </div>
  );
}


/* =========================================================
   CHECK LIST
========================================================= */

function CheckList({
  items,
}: {
  items: string[];
}) {
  return (
    <ul className="privacy-policy-list">

      {items.map((item) => (
        <li key={item}>
          <span>✓</span>
          {item}
        </li>
      ))}

    </ul>
  );
}