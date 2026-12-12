// Product images
import badalGrey from "./badal-grey.jpg";
import sunnyGrey from "./sunny-grey.jpg";
import ziaratWhite from "./ziarat-white.jpg";
import blackGalaxy from "./black-galaxy.jpg";
import greenOnyx from "./green-onyx.jpg";
import honeyOnyx from "./honey-onyx.jpg";
import calacattaGold from "./calacatta-gold.jpg";
import carraraWhite from "./carrara-white.jpg";
import statuario from "./statuario.jpg";
import classicTravertine from "./classic-travertine.jpg";
import silverTravertine from "./silver-travertine.jpg";
import tropicalGreen from "./tropical-green.jpg";
import blackAndGold from "./black-and-gold.png.asset.json";
import blackAndWhite from "./black-and-white.png.asset.json";
import taveraTravera from "./tavera-travera.jpg.asset.json";
import verona from "./verona.jpg.asset.json";
import botticinoCream from "./botticino-cream-texture.jpg.asset.json";
import botticinoFancy from "./botticino-fancy-texture.jpg.asset.json";

// Category images
import italianMarbleCat from "./italian-marble-cat.jpg";
import pakistaniMarbleCat from "./pakistani-marble-cat.jpg";
import graniteCat from "./granite-cat.jpg";
import onyxCat from "./onyx-cat.jpg";
import travertineCat from "./travertine-cat.jpg";

// Map product names to images
export const productImageMap: Record<string, string> = {
  "Black & Gold": blackAndGold.url,
  "Black & White": blackAndWhite.url,
  "Tavera / Travera": taveraTravera.url,
  "Verona": verona.url,
  "Badal Grey": badalGrey,
  "Sunny Grey": sunnyGrey,
  "Ziarat White": ziaratWhite,
  "Black Galaxy Granite": blackGalaxy,
  "Green Onyx": greenOnyx,
  "Honey Onyx": honeyOnyx,
  "Calacatta Gold": calacattaGold,
  "Carrara White": carraraWhite,
  "Statuario": statuario,
  "Cream (Botticino Cream)": botticinoCream.url,
  "Botticino Fancy": botticinoFancy.url,
  "Classic Travertine": classicTravertine,
  "Silver Travertine": silverTravertine,
  "Tropical Green Granite": tropicalGreen,
};

// Map category names to images
export const categoryImageMap: Record<string, string> = {
  "Italian Marble": italianMarbleCat,
  "Pakistani Marble": pakistaniMarbleCat,
  "Granite": graniteCat,
  "Onyx": onyxCat,
  "Travertine": travertineCat,
};
