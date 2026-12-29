import type { MetadataRoute } from "next";
export default function manifest():MetadataRoute.Manifest{return{name:"Syberspace Solutions",short_name:"Syberspace",description:"IT consulting and technology solutions",start_url:"/",display:"standalone",background_color:"#F7F8FA",theme_color:"#101D35",icons:[{src:"/icon.svg",sizes:"any",type:"image/svg+xml"}]};}
