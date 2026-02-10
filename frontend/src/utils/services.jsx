import {
  Bot,
  CodeXml,
  HandCoins,
  Handshake,
  Languages,
  MonitorPlay,
  Music,
  TabletSmartphone,
  VectorSquare,
} from "lucide-react";

export const services = [
  { title: "Programming & Tech", link: "programming", icon: <CodeXml /> },
  {
    title: "Graphics & Design",
    icon: <VectorSquare />,
  },
  {
    title: "Digital Marketing",
    link: "marketing",
    icon: <TabletSmartphone />,
  },
  { title: "Writing & Translation", link: "writingtranslation", icon: <Languages /> },
  { title: "Video & Animation", link: "videoanimation", icon: <MonitorPlay /> },
  { title: "AI Services", link: "aiservices", icon: <Bot /> },
  { title: "Music & Audio", link: "musicaudio", icon: <Music /> },
  { title: "Business", link: "business", icon: <Handshake /> },
  { title: "Consulting", link: "consulting", icon: <HandCoins /> },
];
