import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const Contact = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <Navbar />
      <main className="zx page flex-grow">
        <div className="narrow">
          <div className="page-head">
            <h1>Contact Zerptix</h1>
            <p>Have questions? We're here to help. Fill out the form below and our team will get back to you.</p>
          </div>
          <div className="card form-card">
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/OpDNSExmmoAkXbvFkwKg"
              id="inline-OpDNSExmmoAkXbvFkwKg"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Zerptix Web Contact Form"
              data-height="750"
              data-layout-iframe-id="inline-OpDNSExmmoAkXbvFkwKg"
              data-form-id="OpDNSExmmoAkXbvFkwKg"
              title="Zerptix Web Contact Form"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
