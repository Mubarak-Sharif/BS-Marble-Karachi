# BS Marble GitHub Upload Steps

Jani, ye package tayyar hai. GitHub push tum khud karoge, taake 12 Dec ka commit tumhara apna dikhe. Main ne GitHub par push nahi kiya, aur Netlify abhi update hone ka dawa nahi hai.

## Pehle ye samajh lo

Lovable ke naye commits GitHub repo `homebase-finder-pro` me pehle se sync ho chuke lagte hain, is liye Home, App aur ProductDetail dobara upload karne ki zaroorat nahi par sakti. Asli masla pictures ka hai.

Lovable wali 6 pictures `.asset.json` pointer files se chalti hain. Un ke URL Lovable ke apne path par hain, jaise `/__l5e/assets-v1/...`. Ye Lovable site par chalte hain, lekin Netlify par ye path nahi hota, is liye Netlify par pictures toot sakti hain ya purani dikh sakti hain.

Is package me is ka fix tayyar hai: asli image files bhi hain, aur `src/assets/marbles/index.ts` ab un local image files ko use karta hai, `.asset.json` ko nahi.

## Lazmi upload karne wali files

Repo: `Mubarak-Sharif/homebase-finder-pro`

Ye files inhi folders me upload karo:

1. `README.md` repo ke root me
2. `src/assets/marbles/index.ts`
3. `src/assets/marbles/black-and-gold.png`
4. `src/assets/marbles/black-and-white.png`
5. `src/assets/marbles/tavera-travera.jpg`
6. `src/assets/marbles/verona.jpg`
7. `src/assets/marbles/botticino-cream-texture.jpg`
8. `src/assets/marbles/botticino-fancy-texture.jpg`

## Sirf tab upload karo jab GitHub par purani file dikhe

Package me ye exact Lovable copies bhi rakhi hain, check karne ke liye:

- `src/pages/Home.tsx`
- `src/App.tsx`
- `src/pages/ProductDetail.tsx`
- `src/lib/product-presentation.ts`
- `package.json`

Agar GitHub par ye pehle se nayi wali hain, to in ko dobara upload mat karo. Bina wajah same file upload karna theek nahi lagta.

`.asset.json` wali 6 files aur `index.lovable-asset-json.ts.txt` sirf reference ke liye hain. In ko GitHub par upload karne ki zaroorat nahi hai.

## Upload ka tareeqa

1. GitHub par repo `homebase-finder-pro` kholo.
2. Pehle root me `README.md` upload karo: Add file, phir Upload files, phir is package wali `README.md` choose karo.
3. Phir `src/assets/marbles` folder me jao.
4. Add file, phir Upload files, phir upar wali `index.ts` aur 6 image files ek saath choose karo.
5. Neeche commit message ye likho:

`Redesign BS Marble with Pakistani marble, WhatsApp order and marble pictures`

6. Commit changes par click karo.
7. Agar GitHub pooche ke purani file replace karni hai, to haan, replace kar do. `index.ts` aur `README.md` replace hona hi chahiye.

## Bohat zaroori warning

`.env` file kabhi upload nahi karni. Is package me `.env` hai hi nahi, aur tum bhi apni taraf se mat dalna.

## Push ke baad check

GitHub push ke baad Netlify khud deploy karega, kyun ke Netlify GitHub main se chalta hai. 2 se 5 minute ruk kar ye kholo:

https://bsmarble.netlify.app/

Wahan ye check karo:

- Homepage par hero me Ziarat White marble dikhe
- Featured me sirf 6 products hon
- Black and Gold, Black and White, Tavera aur Verona par sirf marble texture dikhe, makaan wali photo na ho
- Cream aur Botticino Fancy par cream texture dikhe
- Kisi product ko khol kar Order on WhatsApp button dabao, WhatsApp message me product ka naam aur price pehle se likha ho

Agar Netlify par purani site dikhe, to pehle 5 minute ruk kar hard refresh karo. Phir bhi na ho to mujhe batao, hum Netlify deploy log check karenge.
