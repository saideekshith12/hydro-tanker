import { gsap } from "gsap";
import {   useRef , useLayoutEffect} from "react";
import { FaIndustry, FaHome , FaShoppingBag } from "react-icons/fa";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaShippingFast } from "react-icons/fa";
import { FaFile } from "react-icons/fa";
import { FaCalendar  } from "react-icons/fa";
import { FaMoneyBill } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const dropRef = useRef(null);
  const hydraRef = useRef(null);
  const bookRef = useRef(null);
  const tankerRef = useRef(null);
  const mainRef = useRef(null);
  const iconRef = useRef(null);

 useLayoutEffect(() => {
  gsap.to(dropRef.current, { duration: 1, delay: 1, x: 100 });
  gsap.to(hydraRef.current, { duration: 1, delay: 1, x: 100 });
  gsap.to(bookRef.current, { delay: 1, duration: 1, opacity: 1 });
  gsap.to(tankerRef.current, { delay: 1, duration: 1, opacity: 1 });
  gsap.to(iconRef.current, {
    opacity: 1,
    duration: 0.5,
    
    scrollTrigger: {
      trigger: iconRef.current,
      start: "top 90%",
      end: "bottom 20%",

    },
  });
  gsap.to(".how_it_works", {
    opacity: 1,
    duration: 1,
    delay:0.5,
    scrollTrigger: {
      trigger: ".how_it_works",
      start: "top 80%",
      end: "bottom 20%",
      
    },
  });
  gsap.to(".service",{
    duration:1,
    x:600,
    opacity:1,
    scrollTrigger:{
      trigger:".service",
      start:"top 90%",
      end:"bottom 20%",
    }
  })
  gsap.to(".works",{
    delay:0.5,
    duration:1,
    x:600,
    opacity:1,
    scrollTrigger:{
      trigger:".works",
      start:"top 110%",
      end:"bottom 20%",
    }
  })
  gsap.to(".carrier",{
    delay:0.5,
    duration:1,
    x:100,
    opacity:1,
    scrollTrigger:{
      trigger:".carrier",
      start:"top 90%",
      end:"bottom 20%",
    },

  })
}, []);


  return (
    <div>
       <div className="hero">
      <img ref={dropRef}
        className="drop"
        src="/—Pngtree—a 3d water drop icon_21261848.png"
        alt="Water Drop"
      />
      <h1 ref={hydraRef} className="hydra">
        HydroTanker <br />
        <span className="hyderbad">Hyderabad</span>
      </h1>
      <button ref={bookRef} className="book">Book now</button>
    </div>
    <div  className="Main">
      <div>
        <h1 ref={ mainRef}>Reliable Water <br />Supply Tanker <br /> Service in <br />Hyderabad</h1>
       <p>We are committed to providing clean <br />and safe water to homes.</p>
       <button  className="booktanker">BOOK A TANKER</button>
      </div>
      <div>
        <img ref={tankerRef} className="tanker" src=" /tanker-removebg-preview.png" alt="" />
      </div>
    </div>
    <h1 className="service">Our Services</h1>
    <div ref={iconRef} className="services">
      <div className="each" >
        <FaHome className="home"/><br />
        <h4>Residental Water Supply
        </h4>
        <p>We deliver water directly <br /> <span className="to">to your home</span></p>
      </div>
      <div className="each">
        <FaShoppingBag className="homess"/><br />
        <h4>Commercial Water Supply</h4>
        <p>Water supply solutions for <br /><span className="business">businesses</span></p>
      </div>
        <div className="each">
        <FaIndustry className="homes"/><br />
        <h4 className="water">Industry Water Supply</h4>
        <p>Customized water supply for <br /> <span className="industrial">industrial use</span></p>
      </div>        
    </div>
    <div>
      <h1 className="works">How it Works</h1>
    </div>
   
    <div  className="how_it_works">
      <div  className="eachess">
      <FaFile  className="forumbee"/> <br />
      <h4 className="forum">Request</h4>
      <p>Place an order <br /> for water delivery</p>
     </div>
     <div>
      <h1 className="greaterthan"> {">"} </h1>
     </div>
           <div  className="eachess">
      <FaCalendar  className="calender"/> <br />
      <h4 className="schedule">Schedule</h4>
      <p>Choose a convenient <br /> delivery time</p>
     </div>
     <div>
      <h1> {">"} </h1>
     </div>
           <div className="eachs">
      <FaShippingFast  className="shipping"/> <br />
      <h4 className="delivery">Deliver</h4>
      <p>We deliver water to <br /> your location </p>
     </div>
     <div>
      <h1> {">"} </h1>
     </div>
           <div className="eachs">
      <FaMoneyBill  className="forumbee"/> <br />
      <h4 className="pay">Pay</h4>
      <p>Make payment <br /> securely online</p>
     </div>
    </div>
    <div>
      <div  className="carrier">
        <div className="Us">
        <h1 className="about_us">About Us</h1>
        <p className="hydrotanker">HydroTanker Hyderabad is a leading provider of <br /> 
        water supply solutions in Hyderabad.With a <br />
        commitment to quality and reliability, we ensure <br />
        that our clients have access to clean and safe <br />
        water at all times. </p>
      </div>
      <div className="placeholder">
        <h1>Book Your Water Tanker</h1>
        <input type="text" placeholder="Location"/>
        <button className="books">BookNow</button>
      </div>         
      </div>
      <div>
      </div>      
      </div>     
    </div> 
 
  );
}
