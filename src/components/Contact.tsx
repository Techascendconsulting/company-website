import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react'

const mailbox = 'info@techascend.co.uk'

const enquiries = [
  {
    id: 'professional-enquiries',
    icon: GraduationCap,
    title: 'Professional enquiries',
    text: 'Ask about BA WorkXP, your starting point or how to build on your previous training and experience.',
    subject: 'BA WorkXP professional enquiry',
    action: 'Email about BA WorkXP',
  },
  {
    id: 'business-enquiries',
    icon: BriefcaseBusiness,
    title: 'Business enquiries',
    text: 'Tell us about the change you’re planning, the challenge you’re facing or the support your team needs.',
    subject: 'Tech Ascend consulting enquiry',
    action: 'Email our consulting team',
  },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Let’s talk about what you need.</h2>
        <div className="two-up contact-grid">
          {enquiries.map(({ id, icon: Icon, title, text, subject, action }) => (
            <article id={id} key={id} className="contact-card">
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="button button-primary" href={`mailto:${mailbox}?subject=${encodeURIComponent(subject)}`}>
                {action}<ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="contact-note">The email links open your email app. You can also write to <a href={`mailto:${mailbox}`}>{mailbox}</a>.</p>
      </div>
    </section>
  )
}
