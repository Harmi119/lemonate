import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { navLinks } from "../constants";

const Navbar = () => {
    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: '.navbar', 
                start: 'top top' 
            }
        });

        navTween.fromTo('.navbar', 
            { backgroundColor: 'transparent', backdropFilter: 'blur(0px)' }, 
            {
                backgroundColor: 'rgba(0, 0, 0, 0.5)', 
                backdropFilter: 'blur(10px)',
                duration: 1,
                ease: 'power1.inOut'
            }
        );
    }, []); 

    return (
        <header className="navbar fixed top-0 left-0 z-50 flex w-full items-center justify-between px-8 py-6">
            <div className="flex items-center gap-4">
                <img src="src/Source/images/logo.png"  className="h-10 w-10" />
                <h5 className="name">
                    Sip 'n' Mint
                </h5>
            </div>
            
            
        </header>
    );
};

export default Navbar;