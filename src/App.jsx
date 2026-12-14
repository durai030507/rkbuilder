import { useEffect, useState } from "react";
import Home from "./Home";
import OwnerPortal from "./OwnerPortal";

export default function App() {
  const [isOwner, setIsOwner] = useState(window.location.hash === "#owner");

  useEffect(() => {
    const onHashChange = () => setIsOwner(window.location.hash === "#owner");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return isOwner ? <OwnerPortal /> : <Home />;
}