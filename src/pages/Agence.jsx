import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";
import Footer from "../components/common/Footer";

const Agence = () => {

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)
  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg'
  ]

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function(){
    gsap.to(imageDivRef.current, {
      scrollTrigger:{
        trigger: imageDivRef.current,
        start: "top -10%",
        end: "top -190%",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        pinType: 'transform',
        anticipatePin: 1,
        invalidateOnRefresh: true,
        // markers: true,
        onUpdate:(elem)=>{
          let imageIndex;
          if(elem.progress < 1){
            imageIndex = Math.floor(elem.progress * imageArray.length)
          }else{
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      } 
    })

    if(window.innerWidth > 1024){
      
    }
  })
  
  return (
    <div>
      <div className="section1 relative py-1">
      <div ref={imageDivRef} className="lg:absolute h-[27vw] lg:h-[19.6vw] w-[19.6vw] lg:w-[15vw] top-26 lg:top-42 left-[26vw] lg:left-[30vw] rounded-2xl overflow-hidden">
        <img ref={imageRef} className="h-full w-full object-cover" src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt="" />
      </div>
      <div className="relative font-[font2] ">
      <div className="lg:mt-[55vh] mt-44">
        <h1 className="lg:text-[20vw] text-[18vw] text-center leading-[15vw] lg:leading-[17.4vw] uppercase">
          Soixan7e <br />
          Douze
        </h1>
      </div>
      <div className="lg:pl-[40%] p-2 mt-28 lg:mt-2">
        <p className="lg:text-[3.7vw]  text-[5.6vw] font-[font2] lg:leading-[4vw] text-left leading-5">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
      </div>
      </div>
      </div>
      <div className="section2 h-screen">

      </div>
      <Footer />
    </div>
  );
};

export default Agence;
