import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Disable the browser's default scroll restoration (fixes "Refresh" issue)
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // 2. Scroll to top immediately
    window.scrollTo(0, 0);
  }, [pathname]); // Triggers on route change (Navigation)

  return null;
};

export default ScrollToTop;