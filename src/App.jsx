import React, { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { motion } from "motion/react";
import NavBar from "./Components/NavBar/NavBar";
import SplashScreen from "./Components/SplashScreen/SplashScreen";
import Footer from "./Components/Footer/Footer";
import { useScrollContext } from "./context/ScrollContext";
import { IntroContext } from "./context/IntroContext";
import CursorMultifollow from "./Components/ui/motion-cursor-multifollow";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [revealHome, setRevealHome] = useState(false);
  const { footerRef } = useScrollContext();

  const handleRevealStart = useCallback(() => setRevealHome(true), []);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  // Prevent background scrolling while the splash sequence is active
  useEffect(() => {
    if (showSplash) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showSplash]);

  return (
    <>
      {showSplash && (
        <SplashScreen
          onRevealStart={handleRevealStart}
          onFinish={handleSplashFinish}
        />
      )}

      <motion.div
        initial={false}
        animate={
          showSplash
            ? revealHome
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.98 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        style={!showSplash ? { transform: "none" } : undefined}
      >
        <CursorMultifollow>
          <NavBar />
          <main>
            <IntroContext.Provider value={!showSplash || revealHome}>
              <Outlet />
            </IntroContext.Provider>
          </main>
          <div ref={footerRef} id="footer">
            <Footer />
          </div>
          <Analytics />
        </CursorMultifollow>
      </motion.div>
    </>
  );
}

export default App;
