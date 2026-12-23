import {motion} from 'motion/react'
import type {ReactNode} from 'react'
export const Section = ({id,title,children}:{id:string;title:string;children:ReactNode}) => (
  <motion.section id={id} className="mx-auto max-w-6xl px-5 py-20" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.05}}>
    <h2 className="mb-10 text-3xl font-bold md:text-4xl">{title}</h2>{children}
  </motion.section>)
type Item={title:string;sub:string;meta:string;info:string}
export const Timeline = ({items}:{items:Item[]}) => (
  <div className="relative ml-2 space-y-7 border-l-2 border-cyan/20 pl-8">

    {items.map((i,index)=>(
      <motion.div
        key={i.title}
        initial={{opacity:0,x:25}}
        whileInView={{opacity:1,x:0}}
        viewport={{once:true}}
        transition={{duration:0.5,delay:index*0.1}}
        className="relative"
      >

        <span className="absolute -left-[41px] top-6 size-5 rounded-full border-4 border-bg bg-cyan shadow-[0_0_15px_#38BDF8]"/>

        <details className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-cyan/40 hover:bg-blue/10">

          <summary className="cursor-pointer list-none">

            <div className="flex flex-wrap items-start justify-between gap-3">

              <div>
                <h3 className="text-lg font-bold text-ink transition-colors group-hover:text-cyan">
                  {i.title}
                </h3>

                <p className="mt-2 text-sm text-mute">
                  {i.sub}
                </p>
              </div>

              <span className="rounded-full border border-cyan/30 bg-blue/10 px-3 py-1 text-xs text-cyan">
                View details +
              </span>

            </div>

          </summary>

          <div className="mt-5 border-t border-white/10 pt-4">

            <p className="text-sm font-medium text-cyan">
              {i.meta}
            </p>

            <p className="mt-3 leading-relaxed text-mute">
              {i.info}
            </p>

          </div>

        </details>

      </motion.div>
    ))}

  </div>
)

export const Photo = ({src}:{src:string}) => src
  ? <img src={src} alt="Manik" width={400} height={500} className="aspect-[4/5] w-full object-cover"/>
  : <div className="grid aspect-[4/5] w-full place-items-center bg-deep p-6 text-center text-mute">[Your photograph]<br/>public/photo.jpg</div>
