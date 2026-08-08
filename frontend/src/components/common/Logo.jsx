import { ShieldCheck } from "lucide-react";
import brandConfig from "../../config/brandConfig";

function Logo() {
  const softwareName = brandConfig.software?.name || "IndustryConnect";
  const brandPrefix = softwareName.replace("Connect", "");

  return (
    <div className="sidebar-brand">
      <div className="sidebar-logo">
        <ShieldCheck size={22} />
      </div>

      <h2>
        <span className="brand-primary">{brandPrefix}</span>
        <span className="brand-accent">Connect</span>
      </h2>
    </div>
  );
}

export default Logo;