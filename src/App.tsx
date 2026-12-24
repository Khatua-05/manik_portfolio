import {useEffect,useState,type FormEvent} from 'react'
import {MotionConfig,motion} from 'motion/react'
import {Menu,X,Download,ArrowUp,ArrowDown,Mail,Phone,MapPin,Linkedin,Github,Instagram,Facebook,Link} from 'lucide-react'
import {me,education,experience,training,skills,certificates,projects,achievements} from './content'
import {Section,Timeline,Photo} from './ui'

const nav=['Home','About','Education','Experience','Skills','Certifications','Projects','Achievements','Contact']
const Resume=({label='Download resume',main=false})=>{
  const cls=`btn ${main?'primary':''}`
  return me.resume?<a className={cls} href={me.resume} download><Download size={16}/>{label}</a>
    :<button className={cls} onClick={()=>alert('Resume not added yet. See README.')}><Download size={16}/>{label}</button>
}
export default function App(){
  const [open,setOpen]=useState(false),[active,setActive]=useState('home'),[top,setTop]=useState(false),[status,setStatus]=useState('')
  const tagline = 'Aspiring QA Engineer | Software Testing Enthusiast'

const [typedText, setTypedText] = useState('')

useEffect(() => {
  let index = 0

  const timer = window.setInterval(() => {
    index++
    setTypedText(tagline.slice(0, index))

    if (index >= tagline.length) {
      window.clearInterval(timer)
    }
  }, 65)

  return () => window.clearInterval(timer)
}, [])
  useEffect(()=>{
    const onScroll=()=>{
      let current='home'
      for(const n of [...nav.slice(0,-1),'Resume','Contact']){const el=document.getElementById(n.toLowerCase());if(el&&el.getBoundingClientRect().top<160)current=el.id}
      if(innerHeight+scrollY>=document.body.scrollHeight-4)current='contact'
      setActive(current);setTop(scrollY>600)
    }
    addEventListener('scroll',onScroll,{passive:true});return()=>removeEventListener('scroll',onScroll)
  },[])
  const send=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();const form=e.currentTarget
    if(!me.formEndpoint)return setStatus('Not sent: this form is not connected yet.')
    setStatus('Sending…')
    try{const r=await fetch(me.formEndpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
      if(!r.ok)throw new Error();form.reset();setStatus('Message sent.')}
    catch{setStatus('Message not sent. Please try again or email me.')}
  }
  const icons={Email:Mail,Phone,Location:MapPin,LinkedIn:Linkedin,GitHub:Github,Other:Link}

  return <MotionConfig reducedMotion="user">
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-bg/80 shadow-[0_4px_30px_-15px_#3B82F6] backdrop-blur-xl">      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <a href="#home" className="group font-display text-2xl font-extrabold tracking-wider">
          MANIK<span className="text-cyan transition-colors group-hover:text-blue">.</span>
        </a>
        <button className="rounded-lg border border-white/10 p-2 text-cyan transition-colors hover:bg-blue/10 xl:hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        <div className={`${open?'flex':'hidden'} absolute inset-x-0 top-full max-h-[80vh] flex-col gap-4 overflow-auto bg-deep p-5 text-sm xl:static xl:flex xl:flex-row xl:items-center xl:bg-transparent xl:p-0`}>
          {nav.map(n=>(
  <a
    key={n}
    href={`#${n.toLowerCase()}`}
    onClick={()=>setOpen(false)}
    aria-current={active===n.toLowerCase()}
    className={`relative py-2 transition-all duration-300 hover:text-cyan ${
      active===n.toLowerCase()
        ? 'font-semibold text-cyan after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-cyan'
        : 'text-mute'
    }`}
  >
    {n}
  </a>
))}
          <Resume label="Resume"/>
        </div>
      </div>
    </nav>
    <motion.main initial={{opacity:0}} animate={{opacity:1}}>
      <header id="home" className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-5 pt-24 pb-10 md:grid-cols-[1.3fr_1fr]">
        <div className="relative">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-[0.3em] text-cyan">
            <span className="h-px w-8 bg-cyan"></span>
            HELLO, I'M</p>
          <h1 className="text-7xl font-bold tracking-tight md:text-9xl">MANIK <span className="text-cyan">.</span></h1>
<h2 className="mt-5 whitespace-nowrap text-[clamp(10px,2.5vw,22px)] font-bold tracking-wide text-cyan">
  {typedText}
  <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-cyan align-middle" />
</h2>          <p className="mt-6 max-w-xl text-base leading-8 text-mute md:text-lg">
            I am Passionate about Software Quality,
            identifing defects.
            designing effective test case, and helping 
            create reliable
            and user-friendly applications.
          </p>
          <div className="mt-6 flex flex-wrap gap-2"> 
          {['Manual Testing','Functional Testing','Test Case Design','Bug Reporting'].map(item=>(
            <span key={item} className="rounded-full 
            border border-cyan/30 bg-blue/10px-4 py-2 
            text-xs text-cyan">
              {item}
            </span>
          ))}
          </div>
          <div className="mt-8 fex-wrap gap-4">
          <a className="btn primary" href="#about">Explore my journey</a>
          <Resume label="Download my resume"/>
          </div>
          <a href="#about" aria-label="Scroll down" className="mt-10 inline-block text-mute">
            <ArrowDown className="motion-safe:animate-bounce"/>
            </a>
          </div>
        
        {/* framed like an element selected in a test inspector */}
        <div className="relative mx-auto w-full max-w-sm rounded-3xl border border-cyan/30 bg-white/[0.04] p-3 shadow-[0_0_80px_-20px_#3B82F6] backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:shadow-[0_0_100px_-15px_#3B82F6]">

        <div className="overflow-hidden rounded-2xl border border-white/10">
          <Photo src={me.photo}/>
        </div>

        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan/30 bg-deep px-5 py-2 text-xs font-semibold tracking-widest text-cyan shadow-lg">
          QUALITY • TESTING • LEARNING
        </div>

      </div>

      </header>
      <Section id="about" title="About me">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]"><div className="overflow-hidden rounded-2xl"><Photo src={me.photo}/></div>
          <div><p className="mb-6 text-lg text-mute">{me.intro}</p><dl className="grid gap-4 sm:grid-cols-2">{Object.entries(me.about).map(([k,v])=><div key={k} className="border-t border-white/10 pt-3"><dt className="text-sm text-cyan">{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
      </Section>
      <Section id="education" title="Education journey"><Timeline items={education}/></Section>
      <Section id="experience" title="Professional experience"><Timeline items={experience}/><h3 className="mt-12 mb-5 text-xl">Training and internships</h3><Timeline items={training}/></Section>
      
      <Section id="skills" title="Skills and technologies">

          <p className="mb-8 max-w-2xl leading-relaxed text-mute">
            My technical skills and testing knowledge help me understand
            applications, identify issues and improve software quality.
          </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

           {Object.entries(skills).map(([k,v], index) => (
             <motion.div
                key={k}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan/50 hover:bg-blue/10 hover:shadow-[0_10px_40px_-15px_#3B82F6]"
                >

                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-ink">{k}</h3>
                    <span className="text-2xl text-cyan transition-transform duration-300 group-hover:rotate-12">
                     ✦
                    </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {v.map(s => (
                    <span
                      key={s}
                      className="rounded-lg border border-white/10 bg-bg/70 px-3 py-2 text-sm text-mute transition-colors hover:border-cyan/40 hover:text-cyan"
                      >
                      {s}
                   </span>
                      ))}
                  </div>

          </motion.div>
         ))}

        </div>
      </Section>
      <Section id="certifications" title="Training and Certifications">

  <p className="mb-8 max-w-2xl leading-relaxed text-mute">
    My training and certifications reflect my commitment to
    continuous learning and developing my software testing skills.
  </p>

  <div className="grid gap-6 md:grid-cols-2">

    {certificates.map((c,index) => (
      <motion.article
        key={c.name}
        initial={{opacity:0,y:25}}
        whileInView={{opacity:1,y:0}}
        viewport={{once:true}}
        transition={{duration:0.5,delay:index*0.1}}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-2 hover:border-cyan/40 hover:shadow-[0_12px_40px_-18px_#3B82F6]"
      >

        <div className="flex items-center gap-4 border-b border-white/10 p-5">

          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue/15 text-2xl text-cyan">
            ✦
          </div>

          <div>
            <h3 className="font-bold text-ink">{c.name}</h3>
            <p className="mt-1 text-sm text-mute">{c.date}</p>
          </div>

        </div>

        <div className="p-5">

          <p className="mb-4 text-sm text-mute">
            Certificate ID: {c.id || 'Not provided'}
          </p>

          {!c.file ? (
            <div className="grid h-48 place-items-center rounded-xl border border-dashed border-white/20 bg-bg text-center text-sm text-mute">
              Certificate document not uploaded yet
            </div>
          ) : c.file.endsWith('.pdf') ? (
            <iframe
              title={c.name}
              src={c.file}
              className="h-56 w-full rounded-xl bg-white"
            />
          ) : (
            <img
              src={c.file}
              alt={c.name}
              loading="lazy"
              className="h-56 w-full rounded-xl object-contain bg-bg"
            />
          )}

          {c.file && (
            <a
              className="btn primary mt-5 w-full justify-center"
              href={c.file}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={16}/>
              View Certificate
            </a>
          )}

        </div>

      </motion.article>
    ))}

  </div>
</Section>
      <Section id="projects" title="Projects">

  <p className="mb-8 max-w-2xl leading-relaxed text-mute">
    Practical testing exercises where I apply manual testing
    techniques, write test cases, identify defects and understand
    real-world application workflows.
  </p>

  <div className="grid gap-6 md:grid-cols-2">

    {projects.map((p, index) => (
      <motion.article
        key={p.name}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-2 hover:border-cyan/40 hover:shadow-[0_15px_45px_-20px_#3B82F6]"
      >

        <div className="relative overflow-hidden">
          {p.image ? (
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-48 place-items-center bg-gradient-to-br from-blue/20 to-cyan/5 text-5xl text-cyan">
              <span>⌘</span>
            </div>
          )}

          <span className="absolute left-4 top-4 rounded-full border border-cyan/30 bg-deep/90 px-3 py-1 text-xs text-cyan">
            {p.category}
          </span>
        </div>

        <div className="p-6">

          <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-cyan">
            {p.name}
          </h3>

          <p className="mb-5 leading-relaxed text-mute">
            {p.desc}
          </p>

          <details className="group/details border-t border-white/10 pt-4">
            <summary className="cursor-pointer list-none font-medium text-cyan">
              Explore testing details
              <span className="float-right">+</span>
            </summary>

            <div className="mt-4 space-y-3 text-sm text-mute">
              <p><strong className="text-ink">Technologies:</strong> {p.tech}</p>
              <p><strong className="text-ink">Testing approach:</strong> {p.approach}</p>
              <p><strong className="text-ink">Responsibilities:</strong> {p.role}</p>
            </div>
          </details>

        </div>
      </motion.article>
    ))}

  </div>
</Section>
      <Section id="achievements" title="Achievements and Milestones">

  <p className="mb-8 max-w-2xl leading-relaxed text-mute">
    Every learning experience and practical challenge helps me
    grow as a software testing professional.
  </p>

  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

    {Object.entries(achievements).map(([k,v],index)=>(
      <motion.div
        key={k}
        initial={{opacity:0,y:25}}
        whileInView={{opacity:1,y:0}}
        viewport={{once:true}}
        transition={{duration:0.5,delay:index*0.1}}
        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan/50 hover:shadow-[0_12px_40px_-18px_#3B82F6]"
      >

        <div className="mb-5 grid size-12 place-items-center rounded-xl bg-blue/15 text-2xl text-cyan transition-transform duration-300 group-hover:scale-110">
          ✧
        </div>

        <h3 className="mb-3 text-lg font-bold text-ink group-hover:text-cyan">
          {k}
        </h3>

        <p className="text-sm leading-relaxed text-mute">
          {v}
        </p>

        <div className="absolute -bottom-10 -right-10 size-28 rounded-full bg-blue/10 blur-2xl transition-all duration-500 group-hover:bg-cyan/20"/>
      </motion.div>
    ))}

  </div>
</Section>
      <Section id="resume" title="My Resume">
  <div className="relative overflow-hidden rounded-3xl border border-blue/30 bg-gradient-to-br from-deep via-bg to-blue/10 p-7 shadow-2xl md:p-12">

    <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-blue/20 blur-3xl" />

    <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:text-left">

      <div className="grid size-28 shrink-0 place-items-center rounded-3xl border border-cyan/30 bg-blue/10 text-cyan shadow-[0_0_35px_#3B82F633]">
        <Download size={48} />
      </div>

      <div className="flex-1">
        <span className="mb-3 inline-block rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1 text-xs font-semibold tracking-widest text-cyan">
          CAREER PROFILE
        </span>

        <h3 className="text-2xl font-bold text-ink md:text-3xl">
          Let's Explore My Resume
        </h3>

        <p className="mt-4 max-w-2xl leading-relaxed text-mute">
          Discover my educational background, software testing skills,
          practical testing experience and career journey.
          Download my resume to learn more about my profile.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">

          <a
            href={`${import.meta.env.BASE_URL}${me.resume}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary"
          >
            <Download size={18} />
            View Resume
          </a>

          <a
            href={`${import.meta.env.BASE_URL}${me.resume}`}
            download
            className="btn"
          >
            <Download size={18} />
            Download PDF
          </a>

        </div>
      </div>
    </div>

    <div className="relative mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">

      <div className="text-center">
        <p className="text-sm font-semibold text-cyan">Education</p>
        <p className="mt-1 text-sm text-mute">BCA Graduate</p>
      </div>

      <div className="text-center">
        <p className="text-sm font-semibold text-cyan">Specialization</p>
        <p className="mt-1 text-sm text-mute">Software Testing</p>
      </div>

      <div className="text-center">
        <p className="text-sm font-semibold text-cyan">Career Goal</p>
        <p className="mt-1 text-sm text-mute">QA Engineer</p>
      </div>

    </div>
  </div>
</Section>
     <Section id="contact" title="Let's Connect">

  <p className="mb-10 max-w-2xl leading-relaxed text-mute">
    Have an opportunity, project or question? I'd be happy to
    connect and discuss how I can contribute to your team.
  </p>

  <div className="grid gap-8 md:grid-cols-2">

    <div className="space-y-5">

      <h3 className="mb-5 text-xl font-bold">
        Contact Information
      </h3>

      {Object.entries({...me.contact,...me.links}).map(([k,v]) => {
        const I = icons[k as keyof typeof icons]
        const link = k in me.links

        return (
          <div
            key={k}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan/40 hover:bg-blue/10"
          >

            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue/15 text-cyan">
              <I size={20}/>
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-mute">
                {k}
              </p>

              {link && v ? (
                <a
                  href={v}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all font-medium text-ink hover:text-cyan"
                >
                  {k === 'LinkedIn' ? 'Visit LinkedIn Profile' :
                   k === 'GitHub' ? 'Visit GitHub Profile' : k}
                </a>
              ) : (
                <p className="break-all font-medium text-ink">
                  {link ? `[Add ${k} link]` : v}
                </p>
              )}
            </div>

          </div>
        )
      })}

    </div>

    <form
      onSubmit={send}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_10px_50px_-25px_#3B82F6]"
    >

      <h3 className="mb-2 text-xl font-bold">
        Send Me a Message
      </h3>

      <p className="mb-6 text-sm text-mute">
        I'll be happy to hear from you.
      </p>

      <div className="space-y-4">

        {['name','email','subject'].map(f => (
          <input
            key={f}
            name={f}
            type={f === 'email' ? 'email' : 'text'}
            required
            aria-label={f}
            placeholder={f[0].toUpperCase()+f.slice(1)}
            className="field"
          />
        ))}

        <textarea
          name="message"
          required
          rows={5}
          aria-label="message"
          placeholder="Write your message..."
          className="field resize-none"
        />

        <button
          type="submit"
          className="btn primary w-full justify-center transition-all duration-300 hover:shadow-[0_0_25px_-5px_#3B82F6]"
        >
          <Mail size={17}/>
          Send Message
        </button>

        <p role="status" className="text-center text-sm text-cyan">
          {status}
        </p>

      </div>
    </form>

  </div>
</Section>
    </motion.main>
<footer className="relative overflow-hidden border-t border-white/10 bg-white/[0.02] px-5 py-12">

  <div className="mt-8 border-t border-white/10 pt-6">
  <h3 className="mb-5 text-center text-lg font-semibold text-ink">
    Connect With Me
  </h3>

  <div className="flex flex-wrap justify-center gap-5">
    {[
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/manik-khatua-99254536b/',
        icon: Linkedin,
      },
      {
        name: 'GitHub',
        url: 'https://github.com/Khatua-05',
        icon: Github,
      },
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/mpmanik92?dmpr=MWc2MHZlYTgwdmF0bQ==',
        icon: Instagram,
      },
      {
        name: 'Facebook',
        url: 'https://www.facebook.com/share/1MUSmnTQjh/',
        icon: Facebook,
      },
    ].map((social) => {
      const Icon = social.icon

      return (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          className="group flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-mute transition-all duration-300 hover:-translate-y-1 hover:border-cyan hover:bg-blue/20 hover:text-cyan"
        >
          <Icon size={20} />
        </a>
      )
    })}
  </div>
</div>
</footer>
{top&&(
  <motion.button
    initial={{opacity:0,scale:0.7}}
    animate={{opacity:1,scale:1}}
    exit={{opacity:0,scale:0.7}}
    aria-label="Back to top"
    onClick={()=>scrollTo({top:0,behavior:'smooth'})}
    className="btn primary fixed bottom-6 right-6 z-40 !rounded-full !p-4 shadow-[0_0_25px_-5px_#3B82F6]"
  >
    <ArrowUp size={20}/>
  </motion.button>
)}  </MotionConfig>
}
