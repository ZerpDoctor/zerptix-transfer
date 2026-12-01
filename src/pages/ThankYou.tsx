import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/zx";

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="zx page flex-1">
        <div className="narrow">
          <div className="page-head">
            <div className="pill confirmed"><span className="pulse-dot"></span>Booking Confirmed</div>
            <h1>You're Booked.</h1>
            <p>Check your email and text for your confirmation and calendar invite.</p>
          </div>
          <section className="card next">
            <h2>Here's What Happens Next</h2>
            <ol>
              <li><span>1</span><div><h3>Zoom link sent via text and email</h3><p>You've been sent the zoom link for the meeting via text and email. Please ensure you're 5 minutes early so we can dive straight in. We'll talk through where your inbound leads are falling through and whether this is a fit for your business.</p></div></li>
              <li><span>2</span><div><h3>Come with a rough sense of your numbers</h3><p>Approximate monthly call/lead volume and how you're currently handling inbound is helpful - exact numbers aren't necessary.</p></div></li>
              <li><span>3</span><div><h3>Expect it to take about 45 minutes</h3><p>Enough time to actually understand your situation and give you a clear answer either way.</p></div></li>
            </ol>
          </section>
          <section className="card desk">
            <h2><Icon name="monitor" />Be At Your Desk</h2>
            <p>To get the most out of our call, plan to be at your desk and off the job site - we'll be running through numbers specific to your business and walking through exactly how the system would work for your market and business. The call will run about 45 minutes, so ensure you block that time.</p>
          </section>
          <section className="cover">
            <h2>What We're Going to Cover</h2>
            <p>We work specifically with restoration companies who are losing jobs to missed calls, after-hours gaps, or storm surges they can't keep up with. This call is about understanding your specific setup.</p>
            <p className="small">Need to reschedule? Use the link in your confirmation email/text.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ThankYou;
