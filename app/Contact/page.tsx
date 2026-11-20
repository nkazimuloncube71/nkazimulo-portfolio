
import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { ContactSection, PageIntro } from "../_components";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <PageIntro
          eyebrow="GET IN TOUCH"
          title="Good things start with a conversation."
          description="Have a question, an idea, or an opportunity to share? I'd be glad to hear from you."
        />

        <ContactSection number="06" />
      </main>

      <Footer />
    </>
  );
}
