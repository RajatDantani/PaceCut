import type { Metadata } from "next";
import { PageShell } from "@/components/Shell";
export const metadata: Metadata = { title: "Contact", description: "Contact the ContentGauge team with feedback, bug reports or partnership questions.", alternates: { canonical: "/contact" } };
// Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel to show your real address.
const EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export default function Page() {
  return (
    <PageShell title="Contact" intro="Feedback, bug reports and ideas are welcome.">
      <div className="prose-pc">
        {EMAIL ? <p>Email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p> : <p>Contact details are coming soon. Meanwhile, ContentGauge works fully without an account.</p>}
        <p>Please do not send private scripts. We never need them to fix a bug.</p>
      </div>
    </PageShell>
  );
}
