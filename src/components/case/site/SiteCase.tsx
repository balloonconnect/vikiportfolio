"use client";
import type { Project } from "@/data/projects";
import { Sec, P, Cards, Shot, MoreWork } from "../blocks";

const D = "/case/bcp-website";
const G = "#1f8f4e", R = "#c2410c";

const List = ({ items, color }: { items: string[]; color: string }) => (
  <ul className="space-y-3 text-[16px] leading-[24px]">{items.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full" style={{ background: color }} />{x}</li>)}</ul>
);
const Tag = ({ c, children }: { c: string; children: React.ReactNode }) => <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: c }}>{children}</p>;
const Kicker = ({ children }: { children: React.ReactNode }) => <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">{children}</p>;

const Browser = ({ src, alt, url }: { src: string; alt: string; url: string }) => (
  <div className="overflow-hidden rounded-[10px] border border-secondary bg-surface shadow-[0_24px_60px_-28px_rgba(0,0,0,0.5)]">
    <div className="flex items-center gap-2 border-b border-secondary px-4 py-2.5"><i className="h-[10px] w-[10px] rounded-full bg-[#ff5f57]" /><i className="h-[10px] w-[10px] rounded-full bg-[#febc2e]" /><i className="h-[10px] w-[10px] rounded-full bg-[#28c840]" /><span className="ml-3 truncate rounded-full bg-tile px-3 py-0.5 text-[12px] text-muted">{url}</span></div>
    <img src={src} alt={alt} width={1440} height={900} loading="lazy" className="block h-auto w-full" />
  </div>
);
const Phone = ({ src, alt, label }: { src: string; alt: string; label: string }) => (
  <figure><div className="overflow-hidden rounded-[26px] border-[5px] border-[#1b1b1b] bg-[#1b1b1b] shadow-[0_24px_50px_-26px_rgba(0,0,0,0.6)]"><img src={src} alt={alt} width={780} height={1688} loading="lazy" className="block h-auto w-full rounded-[20px]" /></div><figcaption className="mt-3 text-center text-[14px] text-muted">{label}</figcaption></figure>
);
const Row = ({ kicker, title, text, bullets, shot, flip }: { kicker: string; title: string; text: string; bullets: string[]; shot: React.ReactNode; flip?: boolean }) => (
  <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
    <div className={flip ? "lg:order-2" : ""}>{shot}</div>
    <div className={flip ? "lg:order-1" : ""}><Kicker>{kicker}</Kicker><h3 className="text-[26px] leading-[1.25] tracking-[-0.01em]">{title}</h3><p className="mt-3 text-[17px] leading-[27px] text-muted">{text}</p><div className="mt-5"><List color={G} items={bullets} /></div></div>
  </div>
);
const Stat = ({ n, l }: { n: string; l: string }) => <div className="rounded-[10px] border border-secondary bg-surface p-6"><p className="text-[40px] leading-none tracking-[-0.02em]">{n}</p><p className="mt-3 text-[15px] text-muted">{l}</p></div>;
const Node = ({ t, d, c }: { t: string; d: string; c?: string }) => <div className="rounded-[10px] border border-secondary bg-surface p-5" style={c ? { borderColor: c } : undefined}><p className="text-[17px] font-medium">{t}</p><p className="mt-1.5 text-[14px] leading-[21px] text-muted">{d}</p></div>;
const Arrow = ({ v }: { v?: boolean }) => <div aria-hidden className={`flex items-center justify-center text-[22px] text-muted ${v ? "py-1 lg:hidden" : "max-lg:hidden"}`}>{v ? "↓" : "→"}</div>;

const SPLIT = [["Booking advance", 10, "Rs. 3,000", "Date reserved", "#f4b183"], ["Photo delivery", 50, "Rs. 15,000", "Photos unlock", "#e2763f"], ["Video and album layout", 30, "Rs. 9,000", "Video and layout", "#c2410c"], ["Album and frame", 10, "Rs. 3,000", "Print handover, extras added", "#7c2d12"]] as const;

export function SiteCase({ p }: { p: Project }) {
  return (<>
    <div className="mb-[72px] max-lg:mb-12"><Shot src={`${D}/cover.png`} alt="BCP: website, customer order page and payment screen" w={1440} h={892} /></div>

    <Sec id="overview" title="One customer, three tools, one tired photographer">
      <P>A photography studio does not only take photos. It answers enquiries, writes quotations, takes advances, tracks shoots, edits, designs albums, collects the balance and delivers files. For Balloon Connect Photography that work was spread across three platforms. This case study shows how the business runs, where it hurt, and why I moved it into one low-cost platform with a built-in CRM.</P>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Stat n="3 → 1" l="platforms merged into one site" /><Stat n="10/50/30/10" l="default payment plan per order" /><Stat n="26" l="backend actions in one Apps Script" /><Stat n="2" l="languages: English and Tamil" /></div>
      <p className="mt-6 max-w-[720px] text-[14px] text-muted">Written from the build and from running the screens in Chrome with a sample order (Priya Raman, a baby shoot). A design review, not user research. No costs or time savings are measured.</p>
    </Sec>

    <Sec id="before" title="Before: three platforms. After: one.">
      <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.15fr]">
        <Node t="Website and gallery" d="Shows the work. Takes enquiries and leads, and unlocks event photos." /><Arrow /><Arrow v />
        <Node t="CRM and tracker" d="Customers, quotations, bookings, payments, albums, expenses. WhatsApp messages typed by hand." /><Arrow /><Arrow v />
        <Node t="Payment and delivery portal" d="UPI proof from the customer, owner approval, then a photo link." /><Arrow /><Arrow v />
        <Node c={R} t="One BCP platform" d="Portfolio, assistant, customer login, payments, documents, delivery and studio admin on one Sheet." />
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-2"><div><Tag c={R}>Where it hurt</Tag><List color={R} items={["The customer's name, number and package were typed again in each tool", "A payment was approved in one place and the photos released in another, so they could disagree", "Customers asked on WhatsApp what they owed and what came next, and the owner went hunting", "Quotations, reminders and delivery messages were copied by hand", "Three logins, three places to fix a price, three things to keep alive"]} /></div>
        <div><Tag c={G}>What changed</Tag><List color={G} items={["A customer is entered once and followed from enquiry to delivery", "Payment, stage and delivery link live in one order and cannot drift apart", "Customers answer their own questions on the order page", "Documents and WhatsApp messages are generated from the order", "One Google Sheet, one script, one deployment"]} /></div></div>
    </Sec>

    <Sec id="process" title="The customer process in one place">
      <P>Each step has a single owner in the system, and the customer can see where they are.</P>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">{[["1", "Enquire", "Website, 5% offer or assistant, ending in a WhatsApp message"], ["2", "Quote", "Assistant plans a package and makes a quotation"], ["3", "Book", "Order created, reference issued, 10% advance"], ["4", "Shoot and edit", "Stages from Booked to Album design"], ["5", "Review", "Album approval and comments on the page"], ["6", "Deliver", "Links unlock as each payment clears"]].map(([n, t, d]) => <li key={n} className="relative rounded-[10px] border border-secondary bg-surface p-4"><span className="text-[13px] text-muted">{n}</span><p className="mt-1 text-[17px] font-medium">{t}</p><p className="mt-1.5 text-[14px] leading-[21px] text-muted">{d}</p></li>)}</ol>
      <div className="mt-16 grid gap-20">
        <Row kicker="1 · Enquire" title="The work comes first, and every path ends in WhatsApp" text="A draggable wall of client work, with phone, WhatsApp and the studio name on the first screen. No sign-up wall and no banner carousel." bullets={["Contact, the 5% offer and the assistant all open WhatsApp with the message already written", "English and Tamil across the whole interface", "Watch out: four floating layers (popup, offer tab, chat button, cookie banner) compete on a first visit"]} shot={<Browser src={`${D}/screens/home.jpg`} alt="BCP home page with the artwall" url="bcpwebsite-two.vercel.app" />} />
        <Row flip kicker="2 · Quote" title="An assistant that plans a package and does not guess" text="It answers from published details only, hands over to WhatsApp when it does not know, and turns a plain description of an event into an estimate and a quotation." bullets={["Quick-reply chips for common questions", "Plan from free text, e.g. baby shoot and album, with a budget", "Watch out: it asks for name and mobile before the first answer"]} shot={<Browser src={`${D}/screens/chat-plan.jpg`} alt="Assistant planning a baby shoot package" url="Assistant · package plan" />} />
        <Row kicker="3 · Track" title="Where is my order, in one page" text="Customers sign in with a booking reference or their mobile number and see status, package, extras, documents and nine project stages from Booked to Delivered." bullets={["Studio message and current stage up front", "Album review and approval without a chat thread", "Watch out: a mobile number alone is a light credential, and nine stages is a lot to read"]} shot={<Browser src={`${D}/screens/order.jpg`} alt="Customer order page with stages" url="bcpwebsite-two.vercel.app/account" />} />
      </div>
      <div className="mt-20"><Kicker>On a phone, where most customers arrive from WhatsApp</Kicker><div className="grid grid-cols-2 gap-5 md:grid-cols-4"><Phone src={`${D}/screens/m-home.jpg`} alt="Home on a phone" label="Home" /><Phone src={`${D}/screens/m-gallery.jpg`} alt="Gallery on a phone" label="Gallery" /><Phone src={`${D}/screens/m-order.jpg`} alt="Order tracking on a phone" label="Order" /><Phone src={`${D}/screens/m-pay.jpg`} alt="Payment on a phone" label="Pay" /></div></div>
    </Sec>

    <Sec id="payments" title="Payments: the percentage plan">
      <P>Photographers rarely lose money on price. They lose time and goodwill collecting it. Every order follows a four-stage plan, and each stage is tied to what the customer receives next. Shown here on the sample order of Rs. 30,000.</P>
      <div className="mt-10"><div className="flex h-[56px] overflow-hidden rounded-[10px]" role="img" aria-label="Payment split 10, 50, 30 and 10 percent">{SPLIT.map(([n, pct, , , c]) => <div key={n} style={{ width: `${pct}%`, background: c }} className="flex items-center justify-center text-[15px] font-semibold text-white">{pct}%</div>)}</div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">{SPLIT.map(([n, pct, amt, un, c]) => <div key={n} className="rounded-[10px] border border-secondary bg-surface p-4"><div className="flex items-center gap-2"><i className="h-[10px] w-[10px] rounded-full" style={{ background: c }} /><p className="text-[16px] font-medium">{n}</p></div><p className="mt-2 text-[22px] tracking-[-0.01em]">{amt}</p><p className="mt-1 text-[14px] leading-[21px] text-muted">{pct}% · {un}</p></div>)}</div></div>
      <div className="mt-16"><Row kicker="Pay" title="Exact amount by UPI, proof right below" text="The QR carries the amount for the next stage. The customer saves or shares the QR, then sends the last UTR digits and a screenshot. A payment counts only after the owner approves it." bullets={["Custom split per order, four percentages that must total 100", "Extra items go into the final stage; discounts are a percentage or a fixed amount", "Photos and album stay locked until the chosen stage is paid, and the page says which one", "Cash is entered by the admin so the ledger and customer page agree"]} shot={<Browser src={`${D}/screens/pay.jpg`} alt="UPI QR and proof form" url="bcpwebsite-two.vercel.app/account · pay" />} /></div>
    </Sec>

    <Sec id="documents" title="Quotation and invoice">
      <P>Documents are generated from the order itself, so the paper always matches the customer page. They are built in the browser as A4 PDFs, with no document service to pay for. These are real files made from the sample order.</P>
      <div className="mt-10 grid items-start gap-6 md:grid-cols-2"><figure><div className="overflow-hidden rounded-[6px] border border-secondary bg-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.5)]"><img src={`${D}/screens/quotation.jpg`} alt="Generated quotation PDF" width={910} height={1287} loading="lazy" className="block h-auto w-full" /></div><figcaption className="mt-3 text-[14px] text-muted">Quotation: package, extras, payment schedule and a QR for the booking advance.</figcaption></figure>
        <figure><div className="overflow-hidden rounded-[6px] border border-secondary bg-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.5)]"><img src={`${D}/screens/invoice.jpg`} alt="Generated invoice PDF" width={910} height={1287} loading="lazy" className="block h-auto w-full" /></div><figcaption className="mt-3 text-[14px] text-muted">Invoice: adds paid, balance due, payments received and a QR for the balance.</figcaption></figure></div>
      <div className="mt-10 grid gap-8 md:grid-cols-2"><div><Tag c={G}>What they carry</Tag><List color={G} items={["Letterhead with logo, studio details, service area and MSME number", "Numbers from the booking reference: QTN-ref and INV-ref", "Package inclusions, extras with quantity and rate, discount and totals", "Payment schedule with each stage's status, then payments received", "One-tap WhatsApp message for the document, a reminder or a delivery link"]} /></div>
        <div><Tag c={R}>Fix next</Tag><List color={R} items={["The MSME line in the letterhead crosses the orange divider", "In the footer the document number overprints the MSME text", "No GST handling, and amounts print as Rs. because the built-in PDF fonts lack the rupee sign", "Numbering follows the booking reference, not a running invoice series"]} /></div></div>
    </Sec>

    <Sec id="backend" title="The backend: one Apps Script">
      <P>All of it runs on one Google Apps Script web app bound to a Google Sheet, about 1,900 lines. The website is static and talks to a single endpoint that routes 26 actions: 3 for customers, 1 for album review, 1 public catalog read and 21 for the admin.</P>
      <div className="mt-10 grid items-center gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1.3fr]"><Node t="Static site" d="Next.js export on Vercel. English and Tamil. Builds quotation and invoice PDFs in the browser." /><Arrow /><Arrow v /><Node c={R} t="Apps Script web app" d="One endpoint, 26 actions. Checks sessions, admin identity and locks writes." /><Arrow /><Arrow v />
        <div className="grid gap-3"><Node t="Google Sheet" d="Orders (one row each), Catalog and Expenses" /><Node t="Google Drive" d="Private folder for payment proofs and deleted-order backups" /><Node t="Email" d="Resend, or the studio Gmail as a fallback" /></div></div>
      <div className="mt-8"><Cards cols={2} items={[["Customer access", "Lookup by booking reference or mobile returns a signed, expiring session token. Repeated wrong lookups lock that reference for 15 minutes."], ["Admin access", "Admin calls carry a Google ID token that the script verifies against an allowed-email list. The photo link is returned only once the unlock stage is paid."]]} /></div>
      <div className="mt-8 grid gap-8 md:grid-cols-2"><div><Tag c={G}>Why it works here</Tag><List color={G} items={["No server to rent or patch", "The owner can open the Sheet and see every order", "Write actions take a lock so two edits cannot collide", "Cost is effectively zero at this volume"]} /></div>
        <div><Tag c={R}>Watch out</Tag><List color={R} items={["Apps Script has daily quotas and slow cold starts, so it suits a small studio", "The endpoint is public, so safety depends on the checks inside the script", "A spreadsheet is a weak database for reports as orders grow", "Everything lives in one large file, which makes changes riskier"]} /></div></div>
    </Sec>

    <Sec id="features" title="Features at a glance">
      <div className="grid gap-4 md:grid-cols-3">{[["For customers", ["Artwall portfolio and galleries", "Assistant with package planning and quotation", "5% first-visit offer through WhatsApp", "Login by reference or mobile", "Stages, package, extras and documents", "UPI QR, save and share QR, proof upload", "Album approval and comments", "English and Tamil"]], ["For the studio", ["Google sign-in for the owner", "Shoots tab with team allocation", "Orders with stages, extras and discounts", "Payment approval, cash entry and deletion", "Delivery links released by payment stage", "Income and expenses tracker", "Editable packages and item prices", "One-tap WhatsApp messages"]], ["Behind the scenes", ["Google Sheet data store", "Signed session tokens and lookup throttling", "Private Drive storage for proofs", "Owner and customer email alerts", "Consent-gated analytics", "Automated test suite in the repo", "Static export on Vercel", "Content editable without code"]]].map(([t, items]) => <div key={t as string} className="rounded-[10px] border border-secondary bg-surface p-6"><p className="mb-4 text-[19px] font-medium">{t as string}</p><ul className="space-y-2.5 text-[15px] text-muted">{(items as string[]).map((x) => <li key={x} className="flex gap-2.5"><span aria-hidden style={{ color: R }}>✓</span>{x}</li>)}</ul></div>)}</div>
    </Sec>

    <Sec id="one-platform" title="Why one platform, and why it is cheap">
      <P>The studio does not need an enterprise CRM. It needs customer details, quotations, invoices, payments, delivery and a few reports in one place, cheap to run. So the stack is deliberately small: a static site plus a Google Sheet, with no per-seat monthly software bill.</P>
      <div className="mt-8 grid gap-8 md:grid-cols-2"><div className="rounded-[10px] border border-secondary bg-surface p-6"><Tag c={G}>What it gives the photographer</Tag><List color={G} items={["Enter a customer once", "Fewer repeated questions, because customers check their own order", "No awkward balance talks, because delivery locks follow the payment rule", "WhatsApp stays the channel, so nobody learns a new app", "Prices, packages and content change without a developer"]} /></div>
        <div className="rounded-[10px] border border-secondary bg-surface p-6"><Tag c={R}>What it costs in return</Tag><List color={R} items={["Every payment still needs a manual check, even on a shoot day", "Stages and links are entered by hand, so the customer page is only as current as the admin", "One admin account and a spreadsheet backend are fragile as volume grows", "Customer login by reference or mobile is a light credential for payment details", "Invoices are plain, with no GST yet"]} /></div></div>
    </Sec>

    <Sec id="next" title="What I would do next"><Cards cols={3} items={[["Safer sign-in", "A one-time code over WhatsApp before showing payment and delivery details."], ["Less manual checking", "Match UTR automatically where possible, and tell customers how long approval takes."], ["Fix the PDFs", "Move the MSME line, fix the footer overlap, and add a running invoice number."]]} /></Sec>
    <Sec id="more-work" title="More of my work"><MoreWork current={p.slug} /></Sec>
  </>);
}
