'use client';
import {useLayoutEffect} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {LazyMotion,domAnimation,m,useReducedMotion,MotionConfig,useScroll} from 'framer-motion';

// GSAP owns entrance/scroll transforms. Framer owns gestures on separate nodes.
export function MotionScene({children}){return <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user"><Choreography/>{children}</MotionConfig></LazyMotion>}
function Choreography(){const reduce=useReducedMotion();const {scrollYProgress}=useScroll();
useLayoutEffect(()=>{gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();let active=true;
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 const intro=gsap.timeline({defaults:{ease:'power3.out'}});
 if(window.scrollY<100){intro.from('.herocopy h1',{y:24,opacity:.45,duration:.7}).from('.hero .underline',{'--draw':0,duration:.65},.18).from('.side p',{y:14,opacity:.5,duration:.6},.1).from('.bubbles img',{y:13,scale:.85,opacity:.45,stagger:.035,duration:.4},.18).from('.herobuttons',{y:12,opacity:.5,duration:.45},.22)}
 gsap.fromTo('.banner img',{scale:1.015},{scale:1.055,ease:'none',scrollTrigger:{trigger:'.banner',start:'top 75%',end:'bottom top',scrub:true}});
 for(const el of gsap.utils.toArray('.secthead h2,.pricing h2,.split h2,.serviceTitle h2,.about h2,.faq h2,.closing h2')){
   gsap.from(el,{y:32,opacity:.35,duration:.7,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 95%',once:true},clearProps:'transform,opacity'});
 }
 for(const group of gsap.utils.toArray('.three'))gsap.from(group.children,{y:23,stagger:.07,duration:.6,ease:'power2.out',scrollTrigger:{trigger:group,start:'top 94%',once:true},clearProps:'transform'});
 for(const img of gsap.utils.toArray('.split img'))gsap.from(img,{clipPath:'inset(0% 0% 16% 0% round 16px)',duration:.85,ease:'power3.out',scrollTrigger:{trigger:img,start:'top 93%',once:true},clearProps:'clipPath'});
 gsap.from('.giantType',{yPercent:28,opacity:.55,ease:'power3.out',duration:.95,scrollTrigger:{trigger:'.giantFooter',start:'top 96%',once:true},clearProps:'transform,opacity'});
 });document.fonts.ready.then(()=>{if(active)ScrollTrigger.refresh()});return()=>{active=false;mm.revert()}
},[]);return reduce?null:<m.div aria-hidden="true" className="pageProgress" style={{scaleX:scrollYProgress}}/>}
export function Action({children,...props}){const reduce=useReducedMotion();return <m.a {...props} whileHover={reduce?undefined:{y:-2}} whileTap={reduce?undefined:{scale:.96}} transition={{type:'spring',stiffness:430,damping:24}}>{children}</m.a>}
export function ProjectLink({children,...props}){const reduce=useReducedMotion();return <m.a {...props} initial="rest" whileHover="hover" whileFocus="hover" whileTap={reduce?undefined:{scale:.985}}><m.span aria-hidden="true" className="projectArrow" variants={{rest:{opacity:0,scale:reduce?1:.8,y:reduce?0:6},hover:{opacity:1,scale:1,y:0}}} transition={{duration:reduce?0:.18}}>↗</m.span>{children}</m.a>}
