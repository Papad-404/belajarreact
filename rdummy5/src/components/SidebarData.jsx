import { Home, Globe, ShieldAlert, FileText } from "lucide-react"

export const SidebarData = [
  {
    title: "Dashboard",
    icon: <Home />,
    link: "/dashb",
  },
  {
    title: "Network Browser",
    icon: <Globe />,
    link: "/netbrow",
  },
  {
    title: "Network Audit",
    icon: <ShieldAlert size={20} />,
    subNav: [              // <-- Kuncinya ada di sini (Array sub-menu)
      {
        title: "Findings",
        link: "/netau/findings", 
      },
      {
        title: "Golden Parameters",
        link: "/netau/golden",
      },
      {
        title: "International Roaming",
        link: "/netau/iroam",
      },
    ],
  },
  {
    title: "Config Repository",
    icon: <FileText />,
    link: "/conrep",
  },
];