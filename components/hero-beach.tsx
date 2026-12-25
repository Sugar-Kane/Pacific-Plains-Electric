import Image from "next/image";
export default function HeroBeach({ spanish = false }: { spanish?: boolean }) {
  return <><Image className="hero-beach" src="/images/huntington-beach.webp" alt="" fill sizes="100vw" preload quality={80} />
    <div className="hero-beach-shade" aria-hidden="true" />
    <p className="hero-photo-credit">{spanish ? "Huntington Beach · Foto: " : "Huntington Beach · Photo: "}<a href="https://commons.wikimedia.org/wiki/File:HB_Pier_by_Don_Ramey_Logan.jpg">Don Ramey Logan</a>{" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>
  </>;
}
