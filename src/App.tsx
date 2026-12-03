import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, GraduationCap, Quote } from 'lucide-react'
import Header, { Brand } from './components/Header'
import { navigation } from './navigation'
import Contact from './components/Contact'
import WorkplaceImage, { type WorkplacePhoto } from './components/WorkplaceImage'

const photos: Partial<Record<'professionals' | 'workxp' | 'businesses' | 'credibility', WorkplacePhoto>> = {}

const audiences = [
  { title: 'Starting out', text: 'Explore what business analysis work involves and begin building the skills to do it.' },
  { title: 'Building on training', text: 'Apply what you’ve learned to realistic work and get more comfortable making decisions.' },
  { title: 'Developing practical experience', text: 'Practise handling ambiguous requirements, asking better questions and explaining your reasoning.' },
  { title: 'Progressing in your career', text: 'Strengthen your workplace skills and get clearer about the contribution you can make in your next role.' },
]

const services = [
  { title: 'Business analysis', text: 'Explore business needs, clarify requirements and help stakeholders agree what should change.' },
  { title: 'Digital transformation', text: 'Define the outcomes you want from digital change and use them to guide priorities.' },
  { title: 'Process improvement', text: 'Understand how work gets done today and identify changes that address friction or delays.' },
  { title: 'Product, project and delivery support', text: 'Clarify scope, coordinate stakeholders and help teams move agreed priorities into delivery.' },
]

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero" aria-labelledby="home-title">
          <div className="wrap hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Tech Ascend Consulting</p>
              <h1 id="home-title">Develop your career.<br /> <em>Move your business forward.</em></h1>
              <p>We help professionals build practical workplace skills and help organisations make change happen through business analysis, transformation and delivery support.</p>
              <div className="actions">
                <a className="button button-primary" href="#professionals">For Professionals <ArrowRight aria-hidden="true" /></a>
                <a className="button button-outline" href="#businesses">For Businesses <ArrowRight aria-hidden="true" /></a>
              </div>
            </div>
            <WorkplaceImage className="hero-image" photo={{ file: 'workplace-hero.jpg', alt: 'Business analyst leading a working discussion with two colleagues' }} priority />
          </div>
        </section>

        <section className="section arms" aria-labelledby="arms-title">
          <div className="wrap">
            <h2 id="arms-title">How we can help</h2>
            <div className="two-up">
              <a className="arm-card" href="#professionals">
                <GraduationCap aria-hidden="true" />
                <div><h3>For Professionals</h3><p>Develop the skills and confidence to handle real workplace challenges, wherever you’re starting from.</p></div>
                <ArrowDown aria-hidden="true" className="arm-arrow" />
              </a>
              <a className="arm-card" href="#businesses">
                <BriefcaseBusiness aria-hidden="true" />
                <div><h3>For Businesses</h3><p>Get practical consulting support to understand problems, improve how teams work and deliver change.</p></div>
                <ArrowDown aria-hidden="true" className="arm-arrow" />
              </a>
            </div>
          </div>
        </section>

        <section id="professionals" className="section" aria-labelledby="professionals-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">For Professionals</p>
              <h2 id="professionals-title">Build capability at every career stage.</h2>
              <p className="intro">BA WorkXP is our flagship platform for developing practical business analysis experience. It supports people exploring the role, putting training into practice or taking the next step in their careers.</p>
              <a className="text-link" href="#ba-workxp">Explore BA WorkXP <ArrowRight aria-hidden="true" /></a>
              <WorkplaceImage className="section-image" photo={photos.professionals} />
            </div>
            <ul className="detail-list">
              {audiences.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </section>

        <section id="ba-workxp" className="section workxp" aria-labelledby="workxp-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Our flagship platform</p>
              <h2 id="workxp-title">BA WorkXP</h2>
              <p className="intro">Build confidence in business analysis by practising the kind of work analysts do every day.</p>
              <p>Work through realistic workplace situations and practise understanding a problem, engaging stakeholders and turning what you learn into a clear next step.</p>
              <a className="button button-primary" href="#professional-enquiries">Register interest <ArrowRight aria-hidden="true" /></a>
            </div>
            <div className="workxp-panel">
              <h3>What you’ll practise</h3>
              <ul>
                <li>Understanding a business problem</li>
                <li>Working through stakeholder conversations</li>
                <li>Making and explaining decisions</li>
              </ul>
              <WorkplaceImage className="section-image" photo={photos.workxp} />
            </div>
          </div>
        </section>

        <section id="businesses" className="section" aria-labelledby="businesses-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">For Businesses</p>
              <h2 id="businesses-title">Consulting support for business change.</h2>
              <p className="intro">We help organisations clarify what needs to change, agree priorities and work through the practical steps with their teams.</p>
              <a className="text-link" href="#business-enquiries">Make a business enquiry <ArrowUpRight aria-hidden="true" /></a>
              <WorkplaceImage className="section-image" photo={photos.businesses} />
            </div>
            <ul className="detail-list">
              {services.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="section approach" aria-labelledby="approach-title">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Our approach</p>
              <h2 id="approach-title">We start with the work people need to do.</h2>
            </div>
            <div className="section-copy">
              <p>In professional development, that means giving people opportunities to practise the conversations, decisions and trade-offs they’ll face at work.</p>
              <p>In consulting, it means understanding how teams work today and helping them make changes they can put into practice.</p>
            </div>
          </div>
        </section>

        <section id="reviews" className="section reviews" aria-labelledby="reviews-title">
          <div className="wrap split">
            <div><p className="eyebrow">Reviews</p><h2 id="reviews-title">Reviews and testimonials</h2></div>
            {/* Render approved Trustpilot reviews and video testimonials here when available. */}
            <div className="reviews-panel"><Quote aria-hidden="true" /><p>Verified reviews and testimonials will be published here as they become available.</p></div>
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="wrap split">
            <div><p className="eyebrow">Our Company</p><h2 id="about-title">About Tech Ascend Consulting</h2></div>
            <div className="section-copy">
              <p>Tech Ascend Consultancy Limited is a UK-based professional services company working across two areas: professional development and business consulting.</p>
              <p>We help individuals develop practical capability through BA WorkXP and support organisations in business analysis, transformation and delivery.</p>
              <WorkplaceImage className="section-image" photo={photos.credibility} />
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-inner">
            <Brand />
            <nav aria-label="Footer navigation">
              {navigation.slice(1).map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            </nav>
          </div>
          <p>© {new Date().getFullYear()} Tech Ascend Consultancy Limited</p>
        </div>
      </footer>
    </>
  )
}

export default App
