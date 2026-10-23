import { studios, trainingPhone, type StudioId } from "@/data/site";

export function waLink(to: StudioId | "training", message: string) {
  const phone = to === "training" ? trainingPhone : studios[to].phone;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const bookMessage = (what: string, studio: StudioId) =>
  `Hi Vitruvian Bali! I'd like to book ${what} at the ${studios[studio].name}.`;
