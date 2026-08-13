import { ShieldCheck } from "lucide-react";
import brandConfig from "../../config/brandConfig";

function Logo() {
  const softwareName = brandConfig.software?.name || "PlantAura";

  return (
    <div className="sidebar-brand">
      <div className="sidebar-logo">
        <ShieldCheck size={22} />
      </div>

      <h2>
        <span className="brand-primary">{softwareName}</span>
      </h2>
    </div>
  );
}

export default Logo;