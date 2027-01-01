import { Cards } from "@/components/home/cards";
import { Details } from "@/components/home/details";
import { Hero } from "@/components/home/hero";
import { Occasions } from "@/components/home/occasions";
import { Parties } from "@/components/home/parties";
import { Picks } from "@/components/home/picks";
import { StemRow } from "@/components/home/stem-row";
import { Workshop } from "@/components/home/workshop";

export default function Home() {
  return (
    <>
      <Hero />
      <Picks />
      <Details />
      <StemRow />
      <Occasions />
      <Workshop />
      <Cards />
      <Parties />
    </>
  );
}
