import {motion} from 'motion/react'
import type {ReactNode} from 'react'
export const Section = ({id,title,children}:{id:string;title:string;children:ReactNode}) => (
  <motion.section id={id} className="mx-auto max-w-6xl px-5 py-20" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.05}}>
    <h2 className="mb-10 text-3xl font-bold md:text-4xl">{title}</h2>{children}
  </motion.section>)
type Item={title:string;sub:string;meta:string;info:string}
export const Timeline = ({items}:{items:Item[]}) => (
  <div className="space-y-4 border-l border-blue/40 pl-6">{items.map(i=>(
    <details key={i.title} className="card relative">
      <summary className="cursor-pointer"><span className="absolute -left-[31px] top-7 size-3 rounded-full bg-cyan"/><b className="font-display">{i.title}</b><span className="mt-1 block text-sm text-mute">{i.sub}</span></summary>
      <p className="mt-3 text-sm text-cyan">{i.meta}</p><p className="mt-2 text-mute">{i.info}</p>
    </details>))}</div>)
export const Photo = ({src}:{src:string}) => src
  ? <img src={src} alt="Manik" width={400} height={500} className="aspect-[4/5] w-full object-cover"/>
  : <div className="grid aspect-[4/5] w-full place-items-center bg-deep p-6 text-center text-mute">[Your photograph]<br/>public/photo.jpg</div>
