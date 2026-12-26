// Everything that changes lives here: the contract, links, channels, tees, and the fallback numbers.
const CA='7XdCaKpqLmKE2K7yr9xaeWB1H2CVZ1oGwxB6hmd9pump', POOL='Dw4kAH8LhdmgfW1cgyvnWSwSDqkt37jeY7pW4oFkbGTu', SOL='So11111111111111111111111111111111111111112';
const L={
 jup:`https://jup.ag/swap?sell=${SOL}&buy=${CA}`, ray:`https://raydium.io/swap/?inputMint=sol&outputMint=${CA}`, pump:`https://pump.fun/coin/${CA}`,
 dex:`https://dexscreener.com/solana/${POOL}`, scan:`https://solscan.io/token/${CA}`, phantom:'https://phantom.app',
 memes:'https://memedepot.com/d/smoking-wizard', shop:'https://shop.mimofr.com', comm:'https://x.com/i/communities/2031864427176476866'};
const OFFICIAL=[['@swizardcore on x','https://x.com/swizardcore'],['@swcomz on x','https://x.com/swcomz'],['@mimofrl on x','https://x.com/mimofrl'],['x community',L.comm],['telegram','https://t.me/thesmokingwizards'],['tiktok','https://www.tiktok.com/@mimofrl'],['mimofr.com','https://mimofr.com'],['the shop',L.shop]];
// number, clip, headline, where the wizard sits (left to right, in %), song
const CH=[
 [2,'camp','campfire under a pink galaxy, phone off',29,'slow'],
 [3,'hero','storm over the highway, wizard unbothered',4,'witch'],
 [8,'subway','night boat is late, he is fine with it',29,'witch'],
 [9,'limbo','rush hour above the clouds, horses only',55,'slow'],
 [10,'crew','giant blue bird seen over earth',4,'witch'],
 [11,'wave','surf report: purple and glowing',76,'expl'],
 [12,'cast','the council met, the dog voted yes',72,'witch'],
 [13,'car','traffic is clear if you can fly',4,'expl'],
 [14,'desk','late shift, still on chapter one',55,'witch'],
 [16,'saucer','visitor interrupts a smoke break',22,'witch'],
 [18,'phones','now playing: only he can hear it',58,'expl'],
 [19,'closet','laundry day, everything is glowing',50,'expl'],
 [20,'visor','cloudy ahead, visor down',68,'slow'],
 [21,'gold3','saucer over the clouds, wizards calm',48,'witch']];
const SONGS={witch:'s/witch_hunt.mp3',expl:'s/explosive.mp3',slow:'s/beholder-slowed.mp3'};
const P='https://shop.mimofr.com/products/';
const TEES=[['wizard','$wizard','wizard-smoking-wizard-tee'],['purple','smoking wizard, purple','smoking-wizard-purple-smoking-wizard-tee'],['red','smoking wizard, og red','smoking-wizard-og-red-smoking-wizard-tee'],['higher','higher','higher-smoking-wizard-tee'],['okay','okay','okay-smoking-wizard-tee'],['stier','s-tier laundry','s-tier-laundry-smoking-wizard-tee']];
// Dexscreener, read Dec 25 2026 12:01 PM ET. Only used when the live feed can't be reached.
const SNAP={price:.0002983,ch:-6.54,cap:298210,liq:60400,vol:20000,at:'dec 25, 12:01 pm et'};
