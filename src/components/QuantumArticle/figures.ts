/* eslint-disable */
// @ts-nocheck
// Diagram engine for the "Your address is your key" article.
// Isometric scenes (isoSVG) and interactive figures (CUS) are mounted into
// every [data-fig] / [data-figs] element inside the article root.

export function mountFigures(root: HTMLElement): () => void {

const $=(s,r=document)=>r.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=(id,u,v,t,s,k,st,bd)=>({id,u,v,t,s,k,st,bd});
const E=(a,b,f,c,p,o)=>Object.assign({a,b,f:f||'f',c:c||'i'},p?{p}:{},o||{});
const CHAIN=()=>[N('W',0,0,'12 words','seed phrase','n'),N('H',2,0,'SHA-512','64-byte hash','h'),N('A',4,0,'a','private key','k'),N('C',6,0,'a · B','Ed25519 point','c'),N('D',8,0,'7xKX…q9Fd','32-byte address','p')];
const LEG={i:['var(--ink)','data'],r:['var(--qa-red)','attack'],t:['var(--qa-teal)','safe / post-quantum']};

const CH=[
{id:'l1',n:'Chapter 1 of 4',t:'The key in the open',sub:'How a Solana address is made, and why nobody can run it backwards today.',min:'5 min',ml:['Private key','Public key','Exposed','Best attack'],steps:[
{r:'Address',tag:'concept',t:'Your address is a public key',
b:['A wallet starts as 12 or 24 words. They are stretched into a 32-byte seed (PBKDF2, then SLIP-10 on path <code>m/44\'/501\'/0\'/0\'</code>).','The seed goes through SHA-512. Half the output, with a few bits clamped, is your private scalar <code>a</code>. Multiply the curve\'s base point by it: <code>A = a · B</code>. Those 32 bytes, written in base58, are your address. Nothing else happens.'],
key:'Two kinds of step: hashes (green) and one curve multiply (red). Keep them apart. The whole story turns on the difference.',
ch:[['+','Address = raw Ed25519 public key'],['+','Private key = 252-bit scalar a']],m:['32 B','32 B','yes','2^128'],
iso:{n:CHAIN().map(x=>x.id==='W'?Object.assign(x,{bd:'secret'}):x.id==='D'?Object.assign(x,{bd:'public'}):x),e:[E('W','H','f','i','PBKDF2'),E('H','A','f','i','keep 32 B'),E('A','C','f','i','× point B'),E('C','D','f','i','base58')]}},
{r:'Exposure',tag:'concept',t:'Nothing hides it',
b:['Bitcoin and Ethereum put a hash in front of the key. The address is <code>HASH160(pubkey)</code>, or the last 20 bytes of <code>keccak256(pubkey)</code>. The key itself only appears when you spend.','Solana has no hash in front. Every funded wallet has published its public key since the day it was created.'],
key:'Anyone who can turn a public key into a private key has unlimited time on every Solana wallet. The Bitcoin advice to never reuse addresses does nothing here.',
ch:[['!','Every account is a long-exposure target'],['+','No race to win: front-running attacks are irrelevant']],m:['32 B','32 B','always','2^128'],cus:'chains'},
{r:'One-way',tag:'math',t:'Why going back is hard',
b:['A toy version on a 23-hour clock: public = <code>5^a mod 23</code>. Forward is a handful of multiplications. Backward, finding <code>a</code>, is the discrete log problem.','The wrap-around throws away how many times you went round. With no shortcut, the attacker guesses. Move the slider, then run the attacker.'],
key:'Security here means too many guesses, not impossible. The clock just has to be big enough.',
ch:[['+','Forward: about log₂(a) multiplications'],['−','Backward: try candidates one by one']],m:['1–22','5^a mod 23','yes','≤ 22 guesses'],cus:'clock'},
{r:'Curves',tag:'math',t:'Curves instead of clocks',
b:['An elliptic curve is the set of points on <code>y² = x³ + ax + b</code>. Two points add to a third: draw a line through them, take the third hit, reflect it. Adding a point to itself uses the tangent.','<code>a · B</code> is B added to itself a times. Double-and-add gets there in about 255 doublings plus up to 255 additions. Ed25519 does this on Curve25519, over integers mod <code>2^255 − 19</code>, where the smooth curve becomes scattered points.'],
key:'Recovering a from a · B is the elliptic-curve discrete log problem, ECDLP. Same idea as the clock, much more security per byte.',
ch:[['+','32-byte key ≈ a 3,072-bit RSA key in strength']],m:['32 B','32 B','yes','2^128'],cus:'curve'},
{r:'Cost',tag:'data',t:'How long guessing takes',
b:['The best classical attack on a good curve, Pollard\'s rho, needs about the square root of the group size. For a 256-bit curve that\'s about 2^128 operations.','At a trillion operations a second, that\'s about 10^19 years. The universe is about 1.4 × 10^10 years old.'],
key:'Classically, Ed25519 is fine. The real question is whether some machine can skip the guessing.',
ch:[['+','No known classical shortcut for well-chosen curves']],m:['32 B','32 B','yes','2^128'],cus:'sizes'}]},

{id:'l2',n:'Chapter 2 of 4',t:'What could reverse it',sub:'What a quantum computer actually does, the attack it runs, and how far away it is.',min:'7 min',ml:['Logical qubits','Physical qubits','Runtime','Status'],steps:[
{r:'Qubits',tag:'concept',t:'Amplitudes, not parallel guesses',
b:['A qubit is <code>α|0⟩ + β|1⟩</code>. Measuring gives one outcome: 0 with probability α², 1 with probability β². n qubits carry 2^n amplitudes, and you still read out a single result.','Amplitudes can be negative, so two paths to the same outcome can cancel. Try the three middle steps.'],
key:'A quantum computer doesn\'t try every key at once. It arranges for wrong answers to cancel, and that only works when the problem has structure.',
ch:[['+','Interference: amplitudes add or cancel'],['−','Measuring halfway destroys it']],m:['—','—','—','concept'],cus:'qubit'},
{r:'Period',tag:'math',t:'The structure: a hidden period',
b:['Keep computing <code>5^k mod 23</code> and the sequence repeats every 22 steps. That repeat length is the period, r.','Clock math and curves are full of periods like this. At real key sizes, a classical computer can\'t find them faster than guessing.'],
key:'Find the period and the secret falls out with ordinary arithmetic. That is all Shor\'s algorithm does.',
ch:[['+','5^1 = 5^23 = 5, so r = 22']],m:['—','—','—','concept'],cus:'period'},
{r:'Shor',tag:'attack',t:'Shor\'s algorithm, on 15',
b:['Factor N = 15 with a = 7. Powers of 7 mod 15: 7, 4, 13, 1. Period r = 4. Then 7² = 49 ≡ 4, and gcd(4 − 1, 15) = 3, gcd(4 + 1, 15) = 5.','The quantum part is only the period search: put every x in superposition, compute <code>a^x mod N</code> into a second register, then a Quantum Fourier Transform turns the periodic comb into peaks at multiples of 2^n / r.'],
key:'Nearly all the qubits and gates go into the modular arithmetic. That\'s why cost is quoted as logical qubits and Toffoli gates.',
ch:[['+','Comb spaced 4 → peaks at 0, 4, 8, 12'],['+','Continued fractions recover r']],m:['8','—','—','toy'],cus:'shor'},
{r:'On curves',tag:'attack',t:'The curve version',
b:['Define <code>f(x, y) = x·B + y·A</code>. Since A = a·B, that equals <code>(x + y·a)·B</code>, constant along lines where x + y·a is fixed. A 2D period that encodes a.','Evaluate f in superposition (thousands of reversible point additions), apply a 2D QFT, measure, solve a linear equation modulo the group order.'],
key:'256-bit curves are now a cheaper quantum target than RSA-2048: about 1,200 logical qubits against about 1,400.',
ch:[['!','Output: your private scalar a'],['!','Same cost for Ed25519, secp256k1, P-256, BLS12-381']],m:['≤ 1,200','< 500,000','minutes','estimate'],
iso:{n:[N('A',0,0,'A = a · B','your address','p'),N('F',2.6,0,'f(x, y)','x·B + y·A','v'),N('Q',5.2,0,'2D QFT','interference','v'),N('O',7.8,0,'a','private key','k','bad','recovered')],e:[E('A','F','f','r','superposition'),E('F','Q','f','r','period lines'),E('Q','O','f','r','solve mod n')]}},
{r:'Noise',tag:'concept',t:'Why it doesn\'t exist yet',
b:['Physical qubits fail about once per thousand operations. Breaking a 256-bit curve takes 70 to 90 million Toffoli gates with essentially no errors.','Error correction spreads one logical qubit across many physical ones that keep checking each other. A distance-d surface code uses about 2d² of them. Google\'s Willow (2024) showed errors falling as d went 3 → 5 → 7. Newer qLDPC codes need far fewer.'],
key:'Ignore headline physical-qubit counts. What matters is logical qubits and how many error-free gates they can run in a row.',
ch:[['+','Willow: error correction scales'],['+','qLDPC: why 2026 estimates fell']],m:['1','49','—','d = 5'],cus:'ecc'},
{r:'Gap',tag:'data',t:'Needed versus built',
b:['Google (March 2026): ≤ 1,200 logical and < 500,000 physical qubits, minutes per key. IonQ (September 2026): 19,397 trapped-ion qubits, about 26 days per key.','Best built: Quantinuum\'s Helios, 48 error-corrected logical qubits from 98 physical. The largest machines have about 1,000 physical qubits.'],
key:'About 25× short on logical qubits, but the curve estimate fell about 20× in one year. Surveyed experts give 28–49% odds within ten years. Anza gives 3–5% within five.',
ch:[['−','Nobody can do this today'],['!','Estimates fall faster than hardware rises']],m:['48 built','~1,000 built','—','not yet'],cus:'gap'},
{r:'AI',tag:'news',t:'The second story: AI',
b:['On December 2 the NSA told organizations to move now, citing a weakness that frontier AI companies found in crypto in use today. It didn\'t say which.','Its inventory guidance flags curves other than P-384 and P-521, plus EdDSA and pairing-based crypto. Cryptographer Filippo Valsorda reads that as 256-bit curves, Ed25519 included, being weaker than believed. Interpretation, not confirmation.'],
key:'A classical shortcut needs no new hardware. That\'s why Chrome and Solana both moved within a day of each other.',
ch:[['!','Ed25519 and BLS12-381 fall inside the flagged set'],['?','Algorithm undisclosed']],m:['—','—','—','undisclosed'],cus:'week'},
{r:'Rhythm',tag:'attack',t:'Shor, as a rhythm',b:[],key:'',ch:[],m:[],cus:'rhythm'}]},

{id:'l3',n:'Chapter 3 of 4',t:'Solana\'s plan',sub:'Solana can\'t hide keys, so it has to prove ownership another way.',min:'8 min',ml:['Signature','Tx limit','Ed25519','Status'],steps:[
{r:'Attack',tag:'attack',t:'What the attacker gets',
b:['Shor runs the red step backwards: from your address A, it recovers a.','With a, an attacker signs anything as you. Validators check <code>S·B = R + H(R‖A‖M)·A</code>, and a forged signature passes, because it really was made with your key.'],
key:'They don\'t need your seed phrase to drain the wallet. a is enough.',
ch:[['!','a recovered from the address'],['!','Every transaction signed with it is valid']],m:['64 B','1,232 B','broken','scenario'],
iso:{n:CHAIN().map(x=>x.id==='A'?Object.assign(x,{st:'bad',bd:'known'}):x.id==='D'?Object.assign(x,{bd:'public'}):x),e:[E('W','H','n'),E('H','A','n'),E('A','C','r','r','signs as you'),E('C','D','r','r','Shor')]}},
{r:'Hash wall',tag:'concept',t:'The hash wall',
b:['One more step back is SHA-512, from seed to a. A hash has no period for Shor to find. The best quantum attack on it is Grover\'s search, which only takes a square root: a 32-byte seed goes from 2^256 guesses to 2^128.','So after a curve break, one thing is still provably yours: knowing the seed behind your address.'],
key:'This is how Solana proves ownership without hiding keys. Everything that follows is built on it.',
ch:[['+','Seed stays secret'],['+','Knowing the seed = owning the account']],m:['64 B','1,232 B','broken','scenario'],
iso:{n:CHAIN().map(x=>x.id==='A'?Object.assign(x,{st:'bad',bd:'known'}):x.id==='W'?Object.assign(x,{st:'ok',bd:'only you'}):x),e:[E('W','H','n'),E('A','H','stop','r','Grover: 2^128 tries'),E('A','C','r','r'),E('C','D','r','r','Shor')]}},
{r:'Register',tag:'fix',t:'Step 1: register backup keys',
b:['Target: March 31, 2027. Your wallet derives three post-quantum key pairs from the same seed: Falcon-512, ML-DSA-44 and SLH-DSA-128s. One 32-byte Merkle root commits to all three. It goes into a native PQ Key Registry, signed with your Ed25519 key.','Refundable deposit of about 0.0014 SOL. Same seed phrase, same address.'],
key:'It has to happen before a break. After one, Ed25519 signatures can be forged, so a late registration proves nothing.',
ch:[['+','Three schemes: if one breaks, switch'],['+','Two lattice-based, one hash-based']],m:['64 B','4,096 B','works','Q1 2027'],
iso:{n:[N('W',0,0,'seed','same 12 words','n'),N('F',2.6,-1.25,'Falcon-512','666 B sig','h'),N('M',2.6,0,'ML-DSA-44','2,420 B sig','h'),N('S',2.6,1.25,'SLH-DSA','7,856 B sig','h'),N('R',5.2,0,'Merkle root','32 bytes','v'),N('G',7.8,0,'PQ registry','native program','v','ok'),N('D',7.8,-1.6,'7xKX…','your address','p')],e:[E('W','F','f','t'),E('W','M','f','t'),E('W','S','f','t'),E('F','R','f','t'),E('M','R','f','t'),E('S','R','f','t'),E('R','G','f','t','~0.0014 SOL'),E('D','G','f','i','Ed25519 signs',{dm:1})]}},
{r:'Break',tag:'attack',t:'Step 2: the switch',
b:['If Ed25519 falls, validators stop accepting Ed25519 signatures at all. In the worst case Anza describes, that comes after a coordinated halt.','The attacker holds a real key the network no longer accepts. The registry can only be changed with registered post-quantum keys.'],
key:'Your address keeps working as an account ID. Nobody signs for it with Ed25519 again, including you.',
ch:[['−','Ed25519 disabled network-wide'],['+','Forged transactions rejected']],m:['—','4,096 B','off','if needed'],
iso:{n:[N('D',0,-1,'7xKX…q9Fd','your account','p','bad','Ed25519 off'),N('X',0,1.3,'attacker','holds a','c'),N('V',4.6,0.2,'validators','PQ sigs only','v','ok','new rule'),N('G',4.6,-1.7,'registry','PQ keys only','v')],e:[E('X','V','stop','r','Ed25519 sig: rejected'),E('D','G','n','i','backup keys on file',{dash:1,dm:1})]}},
{r:'Recover',tag:'fix',t:'Step 3: sign the new way',
b:['Registered: sign with your Falcon key. Validators check it against your Merkle root. Programs only see that the account signed, so most need no changes.','Not registered: prove you know the seed with Ed25519-PoKoS, a zero-knowledge proof of the SHA-512 and curve steps. Anza\'s prototype makes one of about 400 kB in about 55 ms. Then register.'],
key:'PoKoS only covers keys that came from a seed. Imported raw keys and MPC custody need a separate path that Solana hasn\'t published yet.',
ch:[['+','Same address, funds never move'],['?','Non-seed migration: not yet published']],m:['666 B','4,096 B','off','recovered'],
iso:{n:[N('Y',0,-1.1,'registered','PQ key','h'),N('X',0,1.1,'not registered','knows seed','n'),N('P',2.7,1.1,'PoKoS','seed → address','v'),N('V',5.4,0,'validators','verify','v','ok','accepted'),N('O',8,0,'7xKX…q9Fd','same address','p')],e:[E('Y','V','f','t','PQ signature'),E('X','P','f','t','~400 kB proof, ~55 ms'),E('P','V','f','t'),E('V','O','f','t','funds stay')]}},
{r:'Size',tag:'data',t:'The bill: bigger transactions',
b:['Signature and key sizes: Ed25519 64 and 32 bytes. Falcon-512 666 and 897. ML-DSA-44 2,420 and 1,312. SLH-DSA-128s 7,856 and 32.','Transaction v1 (SIMD-0385) raised the limit from 1,232 to 4,096 bytes on September 15, 2026. Verifying Falcon in a program costs about 175k compute units. A Keccak syscall planned for Q1 2027 should roughly halve that.'],
key:'The real cost is bandwidth and ledger storage, not CPU. Every validator receives and stores every signature.',
ch:[['+','v1 transactions are live'],['−','SLH-DSA doesn\'t fit yet']],m:['666 B','4,096 B','—','live'],cus:'packet'},
{r:'Votes',tag:'fix',t:'The hard part: consensus',
b:['Alpenglow (live since October 2026) signs votes with BLS12-381, which aggregates: a certificate for 80% of stake is one 192-byte signature plus a bitmap. BLS is a curve too.','No post-quantum scheme aggregates to a constant size. Quantumglow (target end of 2027) changes the protocol: hash-based Ax votes that fit in one packet, certificates each validator computes locally, and one signed block commitment instead of a signature on every shred.'],
key:'A prototype with every signature replaced ran about 18,400 TPS, on 8 validators doing transfers. Hash votes don\'t combine, so traffic grows with validator count. Eight validators can\'t show that.',
ch:[['+','Assumes only hash collision resistance'],['?','Behavior with ~1,000 validators']],m:['666 B','4,096 B','off','end 2027'],
iso:{n:[N('V',0,-0.9,'votes','≥60% of stake','n'),N('A',2.6,-0.9,'validator','saw the votes','v'),N('B',5.2,-0.9,'validator','missed them','v'),N('N',7.8,-0.9,'approvals','≥60% of stake','p','ok','notarized'),N('W',0,1.5,'votes','≥80% of stake','n'),N('F',4.6,1.5,'block','fast path','p','ok','final')],e:[E('V','A','f','t','seen'),E('A','B','f','t','≥20% approve'),E('B','N','f','t','own approval'),E('W','F','f','t','unchanged')]}}]},

{id:'l4',n:'Chapter 4 of 4',t:'Chrome\'s version',sub:'The same problem, behind every padlock on the web.',min:'7 min',ml:['Encryption','Authentication','Auth bytes','Deadline'],steps:[
{r:'Two jobs',tag:'concept',t:'The padlock does two jobs',
b:['Key exchange agrees on a secret so nobody else can read the traffic. Certificates prove the server really is yourbank.com.','They use different crypto and face different deadlines.'],
key:'Encryption has to be post-quantum before the attacker exists. Authentication only has to be unforgeable at the moment you connect.',
ch:[['+','Encryption: X25519 + ML-KEM'],['!','Authentication: ECDSA and RSA signatures']],m:['hybrid PQ','classical','~490 B','—'],
iso:{n:[N('Y',0,0,'you','Chrome','n'),N('S',7.6,0,'server','yourbank.com','p')],e:[E('Y','S','b','t','1 · encrypt: X25519MLKEM768',{off:-70}),E('Y','S','f','i','2 · prove identity: cert chain',{off:70})]}},
{r:'Harvest',tag:'attack',t:'Harvest now, decrypt later',
b:['Anyone can record encrypted traffic today and wait for a quantum computer. So Chrome has used X25519MLKEM768 by default since late 2024: run both exchanges, hash the two secrets together. An attacker has to break both.','73% of human traffic to Cloudflare is already post-quantum encrypted.'],
key:'This half of the migration is largely done on the big platforms.',
ch:[['+','Recorded traffic stays unreadable'],['+','ML-KEM-768 ciphertext: 1,088 B']],m:['hybrid PQ','classical','~490 B','—'],
iso:{n:[N('Y',0,-0.8,'you','Chrome','n'),N('S',7.6,-0.8,'server','yourbank.com','p'),N('R',3.8,1.2,'recorder','copies traffic','c'),N('T',7.6,1.4,'storage','until 2035','n','ok','unreadable')],e:[E('Y','S','f','t','X25519 + ML-KEM'),E('Y','R','f','r'),E('R','T','f','r','ciphertext')]}},
{r:'Chain',tag:'concept',t:'How certificates work',
b:['Chrome trusts a short list of root CAs. Roots sign intermediates, intermediates sign site certificates. Chrome checks every signature.','A handshake carries about 5 signatures and 2 public keys, counting transparency-log timestamps.'],
key:'One intermediate CA key vouches for millions of sites and stays in use for years.',
ch:[['+','Many intermediates sign with ECDSA P-256']],m:['hybrid PQ','classical','~490 B','—'],
iso:{n:[N('R',0,0,'Root CA','in Chrome','p','ok','trusted'),N('I',2.6,0,'Intermediate','P-256 key','p','','years-long key'),N('L',5.2,0,'yourbank.com','site cert','n'),N('C',7.8,0,'Chrome','checks chain','n','ok','padlock')],e:[E('R','I','f','i','signs'),E('I','L','f','i','signs'),E('L','C','f','i','5 sigs + 2 keys')]}},
{r:'Forge',tag:'attack',t:'One broken key, a fake padlock',
b:['Recover an intermediate\'s private key and you can sign a certificate for any site it covers. Chrome sees a valid chain and shows the padlock.','For crypto users that means a fake dApp front end over HTTPS, asking you to sign a transaction.'],
key:'Trust now, forge later: long-lived signing keys are the real target.',
ch:[['!','Forged cert passes every check'],['!','Attacker can read and change the session']],m:['hybrid PQ','forgeable','~490 B','—'],
iso:{n:[N('R',0,-0.8,'Root CA','trust store','p'),N('I',2.6,-0.8,'Intermediate','P-256 key','p','bad','key leaked'),N('L',5.2,-0.8,'yourbank.com','real cert','n'),N('X',2.6,1.3,'attacker','has CA key','c'),N('F',5.2,1.3,'yourbank.com','forged cert','c'),N('C',7.8,0.25,'Chrome','checks chain','n','bad','padlock anyway')],e:[E('R','I','f','i'),E('I','L','f','i'),E('I','X','f','r','Shor or AI'),E('X','F','f','r','signs'),E('F','C','f','r'),E('L','C','n','i')]}},
{r:'Distrust',tag:'fix',t:'December 3: drop P-256 CAs',
b:['From March 15, 2027, Chrome stops trusting certificate authorities with ECDSA P-256 keys. That\'s about 330 intermediates and 3 roots from 8 CA owners, behind roughly 25% of the certificates it trusts.','Sites reissue from RSA or P-384 chains. Those are still quantum-vulnerable. They just sit outside whatever the December finding covers.'],
key:'Triage. It buys time against a possible classical break without waiting for a new standard.',
ch:[['−','P-256 CA keys distrusted'],['+','Reissue from RSA or P-384']],m:['hybrid PQ','RSA / P-384','~490 B','Mar 15, 2027'],
iso:{n:[N('R',0,0,'Root CA','trust store','p'),N('I',2.6,1.3,'P-256 CA','distrusted','p','bad','from 3/15/27'),N('J',2.6,-1.3,'RSA / P-384','still trusted','p','ok'),N('L',5.2,0,'yourbank.com','reissued','n'),N('C',7.8,0,'Chrome','checks chain','n','ok','padlock')],e:[E('R','I','n','i',null,{dash:1}),E('R','J','f','t'),E('J','L','f','t','new chain'),E('L','C','f','t')]}},
{r:'Size',tag:'data',t:'Why not just use PQ signatures?',
b:['Swap those 5 signatures and 2 keys for ML-DSA-44 and authentication grows from about 490 bytes to about 14.7 KB.','A new TCP connection sends about 14.6 KB before it has to wait for an acknowledgment. Cross that line and every new site costs an extra round trip.'],
key:'Same wall Solana hit: signatures 10 to 40 times bigger than the protocol was built for.',
ch:[['−','About 30× more auth data per handshake']],m:['hybrid PQ','—','~14.7 KB','—'],cus:'handshake'},
{r:'Trees',tag:'fix',t:'Merkle Tree Certificates',
b:['The CA appends certificates to a Merkle tree and signs only the tree head. Chrome learns recent heads in advance.','A site sends its certificate plus the sibling hashes on its path: about log₂(N) hashes, no signatures. Click a certificate.'],
key:'The same move as Quantumglow: sign once, lean on hashes, ship short proofs instead of signatures.',
ch:[['+','~30 hashes for a billion certs, under 1 KB'],['+','One PQ signature per tree head']],m:['hybrid PQ','PQ via MTC','~2.3 KB','Q3 2027'],cus:'tree'},
{r:'Dates',tag:'data',t:'The calendar',
b:['Cloudflare, now a public CA, plans free Merkle certificates by the end of Q1 2027 and fully post-quantum connections, vendors included, by the end of 2027. Chrome plans a quantum-resistant root store that accepts only these, in Q3 2027.','NIST deprecates RSA and elliptic-curve public-key crypto after 2030 and disallows it after 2035.'],
key:'The web\'s dates and Solana\'s land in the same 2027 window.',
ch:[['+','Mar 15, 2027: P-256 CAs out'],['+','2035: classical public-key crypto disallowed']],m:['hybrid PQ','PQ via MTC','~2.3 KB','2027'],cus:'timeline'}]}];

const TAGC={concept:'var(--qa-vio)',math:'var(--qa-amb)',attack:'var(--qa-red)',fix:'var(--qa-teal)',data:'var(--qa-mut)',news:'var(--qa-red)'};
const KC={n:'n',k:'k',p:'p',h:'h',c:'c',v:'v'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

function project(nodes,W,H,mob){const P=nodes.map(n=>mob?{u:n.v*1.6,v:n.u/1.6}:{u:n.u,v:n.v});const us=P.map(p=>p.u),vs=P.map(p=>p.v);const u0=Math.min(...us),u1=Math.max(...us),v0=Math.min(...vs),v1=Math.max(...vs);
const k=Math.min((W-30)/(u1-u0+1.9),(H-100)/(v1-v0+2.3),130);const cx=W/2,cy=H/2+k*.18;return{k,pt:P.map(p=>({x:cx+(p.u-(u0+u1)/2)*k,y:cy+(p.v-(v0+v1)/2)*k}))};}

function isoSVG(L,spec,W,H){if(W<60||H<60)return '';const mob=W<600;const{k,pt}=project(spec.n,W,H,mob);const s=k*.66,hb=k*.4;const pos={};spec.n.forEach((n,i)=>pos[n.id]=pt[i]);
const pid='g'+L.id;let o='<svg xmlns="http://www.w3.org/2000/svg" role="img"><g class="fade">';
const pcol={i:'var(--ink)',r:'var(--qa-red)',t:'var(--qa-teal)'};let pills='',pk='';
spec.n.forEach(n=>{const p=pos[n.id],r=s*1.38;const c=n.st==='bad'?'var(--qa-red)':n.st==='ok'?'var(--qa-teal)':'var(--h3)';o+='<path d="M'+p.x+' '+(p.y-r/2)+'L'+(p.x+r)+' '+p.y+'L'+p.x+' '+(p.y+r/2)+'L'+(p.x-r)+' '+p.y+'Z" fill="none" stroke="'+c+'" stroke-width="'+(n.st?2:1.2)+'" opacity="'+(n.st?1:.55)+'"/>';});
spec.e.forEach((e,ei)=>{const a=pos[e.a],b=pos[e.b];let d,dr,mid;if(e.off){const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len,c={x:(a.x+b.x)/2+nx*e.off*(k/66),y:(a.y+b.y)/2+ny*e.off*(k/66)};d='M'+a.x+' '+a.y+'Q'+c.x+' '+c.y+' '+b.x+' '+b.y;dr='M'+b.x+' '+b.y+'Q'+c.x+' '+c.y+' '+a.x+' '+a.y;mid={x:.25*a.x+.5*c.x+.25*b.x,y:.25*a.y+.5*c.y+.25*b.y,on:1};}else{d='M'+a.x+' '+a.y+'L'+b.x+' '+b.y;dr='M'+b.x+' '+b.y+'L'+a.x+' '+a.y;mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};}
const col=pcol[e.c];o+='<path d="'+d+'" fill="none" stroke="'+(e.f==='n'?'var(--qa-line)':col)+'" stroke-width="'+(e.f==='n'?2:2.2)+'" opacity="'+(e.f==='n'?1:.55)+'"'+(e.dash||e.f==='n'?' stroke-dasharray="6 6"':'')+'/>';
const dot=(path,beg,extra)=>RM?'':'<circle r="'+Math.max(4,k*.07)+'" fill="'+col+'" visibility="hidden"><set attributeName="visibility" to="visible" begin="'+beg+'s"/><animateMotion dur="2.4s" repeatCount="indefinite" begin="'+beg+'s" path="'+path+'"'+(extra||'')+'/></circle>';
if(e.f==='f')pk+=dot(d,0)+dot(d,1.2);else if(e.f==='r')pk+=dot(dr,0)+dot(dr,1.2);else if(e.f==='b')pk+=dot(d,0)+dot(dr,1.2);
else if(e.f==='stop'){const sp={x:a.x+(b.x-a.x)*.6,y:a.y+(b.y-a.y)*.6};const sd='M'+a.x+' '+a.y+'L'+sp.x+' '+sp.y;if(!RM){pk+='<circle r="'+Math.max(4,k*.07)+'" fill="'+col+'"><animateMotion dur="1.8s" repeatCount="indefinite" path="'+sd+'"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.85;1" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="'+sp.x+'" cy="'+sp.y+'" fill="none" stroke="'+col+'" stroke-width="2.5"><animate attributeName="r" values="3;3;20" keyTimes="0;.85;1" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" keyTimes="0;.85;1" dur="1.8s" repeatCount="indefinite"/></circle>';}
pk+='<path d="M'+(sp.x-7)+' '+(sp.y-7)+'L'+(sp.x+7)+' '+(sp.y+7)+'M'+(sp.x+7)+' '+(sp.y-7)+'L'+(sp.x-7)+' '+(sp.y+7)+'" stroke="'+col+'" stroke-width="3" stroke-linecap="round"/>';mid=sp;}
if(e.p&&!(mob&&e.dm)){const fs=12,w=e.p.length*7.3+18,h=24;let px,py;if(mid.on&&mob){px=mid.x-w/2;py=mid.y-h/2+(e.off<0?-22:22);}else if(mid.on||(e.f==='stop'&&!mob)){px=mid.x-w/2;py=mid.y-h/2+(e.f==='stop'?24:0);}else if(mob||Math.abs(b.y-a.y)>Math.abs(b.x-a.x)){px=mid.x+14;py=mid.y-h/2;}else if(Math.abs(b.y-a.y)>12){px=mid.x-w/2;py=mid.y-h/2;}else{px=mid.x-w/2;py=mid.y+s*.62+10;}px=Math.max(6,Math.min(W-w-6,px));
pills+='<g><rect x="'+px+'" y="'+py+'" width="'+w+'" height="'+h+'" rx="12" fill="var(--qa-card)" stroke="'+(e.c==='i'?'var(--qa-line)':col)+'"/><text x="'+(px+w/2)+'" y="'+(py+16)+'" text-anchor="middle" font-family="var(--font-sans)" font-size="'+fs+'" fill="var(--ink)">'+esc(e.p)+'</text></g>';}});
o+=pk;
[...spec.n].sort((a,b)=>pos[a.id].y-pos[b.id].y).forEach(n=>{const p=pos[n.id],yT=p.y-hb,c=KC[n.k];
o+='<path d="M'+(p.x-s)+' '+yT+'L'+p.x+' '+(yT+s/2)+'L'+p.x+' '+(p.y+s/2)+'L'+(p.x-s)+' '+p.y+'Z" fill="var(--'+c+'2)"/><path d="M'+p.x+' '+(yT+s/2)+'L'+(p.x+s)+' '+yT+'L'+(p.x+s)+' '+p.y+'L'+p.x+' '+(p.y+s/2)+'Z" fill="var(--'+c+'3)"/><path d="M'+p.x+' '+(yT-s/2)+'L'+(p.x+s)+' '+yT+'L'+p.x+' '+(yT+s/2)+'L'+(p.x-s)+' '+yT+'Z" fill="var(--'+c+'1)" stroke="var(--'+c+'3)" stroke-width="1"/>';
let fs=Math.min(15,s*.34,1.6*s/(n.t.length*.6));fs=Math.max(9,fs);let fs2=Math.min(fs-1.5,1.85*s/(n.s.length*.56));fs2=Math.max(8.5,fs2);
o+='<text x="'+p.x+'" y="'+(yT-1)+'" text-anchor="middle" font-family="var(--font-sans)" font-weight="700" font-size="'+fs.toFixed(1)+'" fill="var(--cubeT)">'+esc(n.t)+'</text><text x="'+p.x+'" y="'+(yT+fs2+3)+'" text-anchor="middle" font-family="var(--font-sans)" font-size="'+fs2.toFixed(1)+'" fill="var(--cubeT)" opacity=".75">'+esc(n.s)+'</text>';
if(n.bd){const w=n.bd.length*7.2+18;let bx=p.x-w/2,by=yT-s/2-30;if(mob&&p.x+s+8+w<=W-4){bx=p.x+s+8;by=yT-11;}const bc=n.st==='bad'?'var(--qa-red)':n.st==='ok'?'var(--qa-teal)':'var(--ink)';o+='<rect x="'+bx+'" y="'+by+'" width="'+w+'" height="22" rx="11" fill="'+bc+'"/><text x="'+(bx+w/2)+'" y="'+(by+15)+'" text-anchor="middle" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--bg)">'+esc(n.bd)+'</text>';}});
return o+pills+'</g></svg>';}

/* custom stages */
const CUS={};
CUS.chains=el=>{el.innerHTML='<div class="cus fade"><div class="chn"><div><b>Bitcoin</b><div class="flow"><span class="pill">public key</span>→<span class="pill h">HASH160</span>→<span class="pill">address</span></div><div class="vd">Key hidden until you spend.</div></div><div><b>Ethereum</b><div class="flow"><span class="pill">public key</span>→<span class="pill h">keccak256</span>→<span class="pill">address</span></div><div class="vd">Key hidden until your first transaction.</div></div><div style="outline:2px solid var(--qa-red)"><b>Solana</b><div class="flow"><span class="pill k open">public key</span>=<span class="pill k">address</span></div><div class="vd">Key public from the moment the wallet exists.</div></div></div></div>';};
CUS.clock=(el,L)=>{const P=23,pw=[];let v=1;for(let k=1;k<=22;k++){v=v*5%P;pw[k]=v;}
el.innerHTML='<div class="cus fade"><div class="row"><span class="mut">secret a</span><input type="range" min="1" max="22" step="1" value="13" aria-label="Secret a"><b class="bigv" style="font-size:20px;min-width:3em">13</b></div><div class="row" style="align-items:baseline"><span class="mut">public = 5^a mod 23 →</span><span class="bigv">21</span></div><div class="cells">'+pw.map((x,k)=>k?'<div class="cell"><i>a='+k+'</i><b>'+x+'</b></div>':'').join('')+'</div><div class="row" style="margin-top:12px"><button class="atk">Run the attacker</button><span class="mut out" style="flex:1">The attacker sees only the public value.</span></div></div>';
const sl=$('input',el),cs=[...el.querySelectorAll('.cell')],big=el.querySelectorAll('.bigv'),out=$('.out',el);let t=null;
const clr=()=>{if(t){clearInterval(t);t=null;}cs.forEach(c=>c.classList.remove('scan','hit'));};
const up=()=>{clr();const a=+sl.value;big[0].textContent=a;big[1].textContent=pw[a];cs.forEach((c,i)=>c.classList.toggle('me',i+1===a));out.textContent='The attacker sees only the public value.';};
sl.addEventListener('input',up);$('.atk',el).addEventListener('click',()=>{clr();const tg=pw[+sl.value];let k=0;t=setInterval(()=>{if(L.paused)return;if(k)cs[k-1].classList.remove('scan');k++;if(pw[k]===tg){cs[k-1].classList.add('hit');out.textContent='Found a = '+k+' after '+k+' guesses. Easy, because the clock has 23 hours.';clearInterval(t);t=null;}else{cs[k-1].classList.add('scan');out.textContent='a = '+k+' gives '+pw[k]+', not '+tg;}},RM?15:170);});up();return clr;};
CUS.period=(el,L)=>{const pw=[];let v=1;for(let k=1;k<=33;k++){v=v*5%23;pw[k]=v;}
el.innerHTML='<div class="cus fade"><div class="mut" style="margin-bottom:8px">5^k mod 23 for k = 1 … 33</div><div class="cells">'+pw.map((x,k)=>k?'<div class="cell"><i>k='+k+'</i><b>'+x+'</b></div>':'').join('')+'</div><p class="mut out" style="margin-top:12px;min-height:2.6em"></p></div>';
const cs=[...el.querySelectorAll('.cell')],out=$('.out',el);let k=0;const step=()=>{if(L.paused)return;cs.forEach(c=>c.classList.remove('scan','rep'));k=k%33+1;cs[k-1].classList.add('scan');if(k>22){cs[k-23].classList.add('rep');cs[k-1].classList.add('rep');out.textContent='k = '+k+' gives '+pw[k]+', same as k = '+(k-22)+'. The pattern repeats every 22 steps: r = 22.';}else out.textContent='k = '+k+': '+pw[k];};
if(RM){cs.forEach((c,i)=>{if(i>=22){c.classList.add('rep');cs[i-22].classList.add('rep');}});out.textContent='Green cells repeat: k and k + 22 give the same value. r = 22.';return;}const t=setInterval(step,520);return()=>clearInterval(t);};
CUS.curve=(el,L)=>{el.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div class="tools" style="top:auto;bottom:10px;left:10px;right:auto"><button class="m1 on">smooth</button><button class="m2">mod 97</button></div><div class="mut cap" style="position:absolute;left:14px;top:12px;max-width:60%;font-family:inherit"></div>';
const cv=$('canvas',el),cx=cv.getContext('2d'),cap=$('.cap',el);const f=x=>x*x*x-2*x+4;const XN=-3,XX=4,YN=-7,YX=7;let mode='s',raf=0,st=null;const PR=[[-1.5,1,0],[0.2,2.2,0],[-1,1.6,1],[0.5,0.5,0]];
const cs=getComputedStyle(el);const C=n=>cs.getPropertyValue(n).trim()||'#888';
function size(){const d=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);return[W,H];}
function draw(t){const[W,H]=size();cx.clearRect(0,0,W,H);const tmp=document.createElement('span');el.appendChild(tmp);const col=v=>{tmp.style.color=v;return getComputedStyle(tmp).color;};const ink=col('var(--ink)'),mut=col('var(--qa-mut)'),teal=col('var(--qa-teal)'),red=col('var(--qa-red)'),bg=col('var(--qa-card)');tmp.remove();
if(mode==='f'){const p=97,pts=[];for(let x=0;x<p;x++){const r=((x*x%p)*x+(p-2)*x+4)%p;for(let y=0;y<p;y++)if(y*y%p===r)pts.push([x,y]);}cx.fillStyle=teal;pts.forEach(q=>{cx.beginPath();cx.arc(24+q[0]/96*(W-48),H-50-q[1]/96*(H-80),3.2,0,7);cx.fill();});cap.textContent='y² = x³ − 2x + 4 mod 97: '+pts.length+' points, no shape left';return;}
const sx=x=>(x-XN)/(XX-XN)*W,sy=y=>H-(y-YN)/(YX-YN)*H;cx.strokeStyle=mut;cx.globalAlpha=.3;cx.beginPath();cx.moveTo(0,sy(0));cx.lineTo(W,sy(0));cx.moveTo(sx(0),0);cx.lineTo(sx(0),H);cx.stroke();cx.globalAlpha=1;
cx.strokeStyle=teal;cx.lineWidth=2.5;[1,-1].forEach(sg=>{cx.beginPath();for(let i=0;i<=300;i++){const x=-2+(XX+2)*i/300,y=sg*Math.sqrt(Math.max(0,f(x)));i?cx.lineTo(sx(x),sy(y)):cx.moveTo(sx(x),sy(y));}cx.stroke();});
const k=Math.floor(t)%PR.length,u=t-Math.floor(t),[a,b,ng]=PR[k];const P={x:a,y:Math.sqrt(f(a))},Q={x:b,y:(ng?-1:1)*Math.sqrt(f(b))},dbl=a===b;const m=dbl?(3*a*a-2)/(2*P.y):(Q.y-P.y)/(Q.x-P.x);const x3=m*m-P.x-Q.x,y3=P.y+m*(x3-P.x);
const lab=(x,y,s,c)=>{cx.font='700 14px '+getComputedStyle(el).fontFamily;cx.lineWidth=4;cx.strokeStyle=bg;cx.strokeText(s,x+10,y-10);cx.fillStyle=c;cx.fillText(s,x+10,y-10);};const dot=(x,y,c)=>{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,6.5,0,7);cx.fill();};
if(u>.15){const pr=Math.min(1,(u-.15)/.3),xe=XN+(XX-XN)*pr;cx.strokeStyle=mut;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(sx(XN),sy(P.y+m*(XN-P.x)));cx.lineTo(sx(xe),sy(P.y+m*(xe-P.x)));cx.stroke();}
if(u>.45){cx.strokeStyle=ink;cx.lineWidth=2;cx.beginPath();cx.arc(sx(x3),sy(y3),6,0,7);cx.stroke();}
if(u>.6){const pr=Math.min(1,(u-.6)/.2);cx.setLineDash([5,5]);cx.strokeStyle=red;cx.beginPath();cx.moveTo(sx(x3),sy(y3));cx.lineTo(sx(x3),sy(y3-2*y3*pr));cx.stroke();cx.setLineDash([]);}
dot(sx(P.x),sy(P.y),ink);lab(sx(P.x),sy(P.y),dbl?'P':'P',ink);if(!dbl){dot(sx(Q.x),sy(Q.y),ink);lab(sx(Q.x),sy(Q.y),'Q',ink);}if(u>.8){dot(sx(x3),sy(-y3),red);lab(sx(x3),sy(-y3),dbl?'2P':'P + Q',red);}
cap.textContent=u<.15?'two points':u<.45?(dbl?'P + P: tangent line':'line through them'):u<.6?'third intersection':u<.8?'reflect over the x-axis':(dbl?'= 2P':'= P + Q');}
const loop=ts=>{if(st===null)st=ts;if(!L.paused&&mode==='s')draw((ts-st)/4200);raf=requestAnimationFrame(loop);};if(RM)draw(.95);else raf=requestAnimationFrame(loop);
$('.m1',el).addEventListener('click',()=>{mode='s';$('.m1',el).classList.add('on');$('.m2',el).classList.remove('on');if(RM)draw(.95);});$('.m2',el).addEventListener('click',()=>{mode='f';$('.m2',el).classList.add('on');$('.m1',el).classList.remove('on');draw(0);});
const ro=new ResizeObserver(()=>{if(RM||mode==='f')draw(.95);});ro.observe(el);return()=>{cancelAnimationFrame(raf);ro.disconnect();};};
CUS.sizes=el=>{const S=[['toy clock',Math.log2(22),'You can check every option by hand.'],['64-bit',32,'A laptop finishes almost at once.'],['128-bit',64,'Months on a big cluster. Not enough.'],['256-bit curve',128,'Solana. Longer than the universe has existed, many times over.']];
const fT=s=>{if(s<1)return'< 1 second';if(s<31557600)return Math.round(s/86400)+' days';const y=s/31557600;return y<1e6?Math.round(y).toLocaleString()+' years':y.toExponential(1).replace('e+',' × 10^')+' years';};const fN=l=>l<20?Math.round(2**l).toLocaleString():'2^'+Math.round(l);
el.innerHTML='<div class="cus fade"><div class="row">'+S.map((s,i)=>'<button data-i="'+i+'">'+s[0]+'</button>').join('')+'</div><div class="minis"><div><small>operations needed</small><b class="o1"></b></div><div><small>at 10^12 per second</small><b class="o2"></b></div></div><p class="mut o3" style="margin-top:10px"></p></div>';
const pick=i=>{el.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',i===j));$('.o1',el).textContent=fN(S[i][1]);$('.o2',el).textContent=i?fT(2**S[i][1]/1e12):'instant';$('.o3',el).textContent=S[i][2];};$('.row',el).addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i);});pick(3);};
CUS.qubit=el=>{const R=Math.SQRT1_2;const Q={none:['nothing',[R,R],[1,0],'The two paths into 0 each carry +0.5 and add up to 1. The paths into 1 carry +0.5 and −0.5 and cancel. You get 0 every time, where a coin flipped twice would still be random.'],z:['flip a sign',[R,-R],[0,1],'Flipping one sign moves the cancelling to the other side. Now you get 1 every time. Shor\'s algorithm steers answers the same way, at scale.'],peek:['peek',null,null,'Measuring halfway forces 0 or 1, so there are no longer two paths to cancel. It\'s a coin flip again. Interference only works if nobody looks.']};let cur='none';
el.innerHTML='<div class="cus fade"><div class="mut">|0⟩ → H → ? → H → measure</div><div class="row">'+Object.keys(Q).map(k=>'<button data-k="'+k+'">'+Q[k][0]+'</button>').join('')+'</div><div class="qb3"><div class="qp"><small>after H</small><div class="qb b1"></div></div><div class="qp"><small class="t2">middle</small><div class="qb b2"></div></div><div class="qp"><small>after 2nd H</small><div class="qb b3"></div></div></div><p class="ex" style="font-size:15px;margin-top:12px;min-height:4.5em"></p></div>';
const bars=(c,a)=>{$(c,el).innerHTML=[0,1].map(i=>{const v=a?a[i]:.5,h=Math.abs(v)*54,bg=!a?'var(--qa-line)':v>=0?'var(--qa-teal)':'var(--qa-red)',pos=!a||v>=0?'top:'+(60-h)+'px':'top:60px';return'<div class="qc"><div style="height:'+h+'px;'+pos+';background:'+bg+'"></div><span>|'+i+'⟩ '+(a?(v>=0?'+':'−')+Math.abs(v).toFixed(2):'50%')+'</span></div>';}).join('');};
const r=()=>{el.querySelectorAll('.row button').forEach(b=>b.classList.toggle('on',b.dataset.k===cur));const q=Q[cur];bars('.b1',[R,R]);bars('.b2',q[1]);bars('.b3',q[2]);$('.t2',el).textContent=cur==='peek'?'collapsed':'middle';$('.ex',el).textContent=q[3];};$('.row',el).addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=b.dataset.k;r();}});r();};
CUS.shor=(el,L)=>{const seq=['7¹ = 7','7² ≡ 4','7³ ≡ 13','7⁴ ≡ 1','r = 4','7² ≡ 4','gcd(3, 15) = 3','gcd(5, 15) = 5'];
el.innerHTML='<div class="cus fade"><div class="mut" style="margin-bottom:6px">classical bookkeeping, N = 15, a = 7</div><div class="seq">'+seq.map((s,i)=>'<span class="'+(i===4?'hot':i>5?'win':'')+'" style="animation-delay:'+(i*.35)+'s">'+s+'</span>').join('')+'</div><div class="mut">quantum register after measuring f(x) = 4 (x = 0…15)</div><div class="comb c1">'+Array.from({length:16},()=>'<div style="height:2px"></div>').join('')+'</div><div class="combl">'+Array.from({length:16},(_,i)=>'<span>'+i+'</span>').join('')+'</div><div class="mut" style="margin-top:10px">after the QFT</div><div class="comb c2">'+Array.from({length:16},()=>'<div style="height:2px;background:var(--qa-teal)"></div>').join('')+'</div><div class="combl">'+Array.from({length:16},(_,i)=>'<span>'+i+'</span>').join('')+'</div><p class="mut" style="margin-top:8px">Comb spaced 4 → peaks spaced 16 / 4 = 4. Read the spacing, get r.</p></div>';
const a=[...el.querySelectorAll('.c1 div')],b=[...el.querySelectorAll('.c2 div')];const go=()=>{a.forEach((d,i)=>d.style.height=(i%4===2?60:2)+'px');b.forEach((d,i)=>d.style.height=(i%4===0?64:2)+'px');};const t=setTimeout(go,RM?0:700);return()=>clearTimeout(t);};
CUS.ecc=(el,L)=>{const n=7;el.innerHTML='<div class="cus fade" style="align-items:center"><svg class="eg" viewBox="0 0 280 280" style="width:min(280px,70%);height:auto">'+Array.from({length:n*n},(_,i)=>'<circle cx="'+(20+(i%n)*40)+'" cy="'+(20+Math.floor(i/n)*40)+'" r="11" fill="var(--h1)" stroke="var(--h3)"/>').join('')+'</svg><p style="font:500 14px var(--font-sans);text-align:center;margin:10px 0 2px">49 physical qubits → 1 logical qubit</p><p class="mut out" style="text-align:center">surface code, distance 5 · errors caught: 0</p></div>';
const cs=[...el.querySelectorAll('circle')],out=$('.out',el);let caught=0;if(RM)return;const t=setInterval(()=>{if(L.paused)return;const c=cs[Math.floor(Math.random()*cs.length)];c.setAttribute('fill','var(--c1)');c.setAttribute('stroke','var(--qa-red)');setTimeout(()=>{c.setAttribute('fill','var(--h1)');c.setAttribute('stroke','var(--h3)');caught++;out.textContent='surface code, distance 5 · errors caught: '+caught;},550);},650);return()=>clearInterval(t);};
CUS.gap=el=>{const G=[['physical, Google design',500000,'var(--qa-red)'],['physical, IonQ design',19397,'var(--qa-red)'],['physical, largest chips today',1000,'var(--qa-teal)'],['logical, needed',1200,'var(--qa-red)'],['logical, best built',48,'var(--qa-teal)']];const lm=Math.log10(600000);
el.innerHTML='<div class="cus fade"><div class="mut" style="margin-bottom:6px">qubits to break a 256-bit curve, log scale</div>'+G.map(g=>'<div class="hb"><span>'+g[0]+'</span><div class="tr"><div class="br" style="width:0;background:'+g[2]+'" data-w="'+(Math.log10(g[1])/lm*100).toFixed(1)+'"></div></div><b>'+g[1].toLocaleString()+'</b></div>').join('')+'<p class="mut" style="margin-top:10px">Red: needed. Green: built. Log scale, so each bar length is a power of ten.</p></div>';requestAnimationFrame(()=>el.querySelectorAll('.br').forEach(b=>b.style.width=b.dataset.w+'%'));};
CUS.week=el=>{const W=[['Nov 30','Anthropic publishes four papers on a new quantum algorithm for some lattice problems. Reviewers find no practical threat to ML-KEM or ML-DSA.'],['Dec 1','Cloudflare: no impact on deployed systems, and 73% of its human traffic is already post-quantum.'],['Dec 2','NSA tells operators of national security systems to move now, citing undisclosed AI-found weaknesses. Eight companies, including Google, Microsoft and Anthropic, back the guidance.'],['Dec 3','Chrome plans to distrust P-256 CA keys from March 15, 2027. Cloudflare moves its post-quantum target from 2029 to the end of 2027. Solana publishes dates.']];
el.innerHTML='<div class="cus fade"><ul class="tl">'+W.map((w,i)=>'<li style="animation-delay:'+(i*.2)+'s"><b>'+w[0]+'</b><span>'+w[1]+'</span></li>').join('')+'</ul></div>';};
CUS.packet=el=>{const SC=[['Ed25519',64,32],['Falcon-512',666,897],['ML-DSA-44',2420,1312],['SLH-DSA-128s',7856,32]];const MSG=250,MX=8400;let si=1;
el.innerHTML='<div class="cus fade"><div class="row">'+SC.map((s,i)=>'<button data-i="'+i+'">'+s[0]+'</button>').join('')+'</div><label class="row" style="font-size:14px;cursor:pointer"><input type="checkbox" checked style="width:18px;height:18px;accent-color:var(--qa-teal)"> public key travels in the transaction</label><div style="position:relative"><div class="pk"></div><div class="lim l1"></div><div class="lim l2"></div><div class="liml m1">old limit 1,232 B</div><div class="liml m2">v1 limit 4,096 B</div></div><div class="lgd"><span><i style="background:var(--qa-red)"></i>signature</span><span><i style="background:var(--qa-amb)"></i>public key</span><span><i style="background:var(--qa-teal)"></i>transfer, ~250 B</span></div><div class="minis"><div><small>transaction</small><b class="ts"></b></div><div><small>sigs alone at 18,400 tx/s*</small><b class="bw"></b></div></div><p class="fit" style="font-size:15px;margin:10px 0 2px"></p><p class="mut">*my rough arithmetic, not a measurement</p></div>';
const cb=$('input',el);const r=()=>{el.querySelectorAll('.row button').forEach((b,j)=>b.classList.toggle('on',j===si));const[,sg,pk]=SC[si],inc=cb.checked&&si>0,tot=sg+(inc?pk:0)+MSG,w=x=>(x/MX*100)+'%';
$('.pk',el).innerHTML='<div style="left:0;width:'+w(sg)+';background:var(--qa-red)"></div><div style="left:'+w(sg)+';width:'+w(inc?pk:0)+';background:var(--qa-amb)"></div><div style="left:'+w(sg+(inc?pk:0))+';width:'+w(MSG)+';background:var(--qa-teal)"></div>';
$('.l1',el).style.left=w(1232);$('.m1',el).style.left=w(1232);$('.l2',el).style.left=w(4096);$('.m2',el).style.left=w(4096);$('.ts',el).textContent=tot.toLocaleString()+' B';const mb=sg*18400/1e6;$('.bw',el).textContent=(mb<10?mb.toFixed(1):Math.round(mb))+' MB/s';
$('.fit',el).innerHTML=tot<=1232?'Fits the old 1,232-byte packet.':tot<=4096?'Needs v1. Fits under 4,096 B'+(tot>3800?', barely.':'.'):'<b style="color:var(--qa-red)">Doesn\'t fit any limit yet.</b>';};
$('.row',el).addEventListener('click',e=>{const b=e.target.closest('button');if(b){si=+b.dataset.i;r();}});cb.addEventListener('change',r);r();};
CUS.handshake=el=>{const H=[['today, curve sigs',490,'var(--qa-teal)'],['PQ, same design',14724,'var(--qa-red)'],['Merkle Tree Certs*',4700,'var(--qa-teal)']],MX=16500,wl=(14600/MX*100).toFixed(1);
el.innerHTML='<div class="cus fade"><div class="mut" style="margin-bottom:6px">authentication bytes per TLS handshake</div>'+H.map(h=>'<div class="hb"><span>'+h[0]+'</span><div class="tr"><div class="br" style="width:0;background:'+h[2]+'" data-w="'+(h[1]/MX*100).toFixed(1)+'"></div><div style="position:absolute;top:-6px;bottom:-6px;left:'+wl+'%;width:2px;background:var(--qa-red)"></div></div><b>'+(h[1]<1000?h[1]+' B':(h[1]/1000).toFixed(1)+' KB')+'</b></div>').join('')+'<p class="mut" style="margin-top:12px">Red line: ~14.6 KB, what a new connection can send before waiting for a reply. *My rough estimate: one ML-DSA-44 signature and key, plus a proof under 1 KB.</p><p style="font:13px var(--font-sans);margin-top:6px">5 × 2,420 B (ML-DSA-44 sig) + 2 × 1,312 B (key) ≈ 14.7 KB</p></div>';requestAnimationFrame(()=>el.querySelectorAll('.br').forEach(b=>b.style.width=b.dataset.w+'%'));};
CUS.tree=el=>{const LV=['bank','shop','mail','dex','news','blog','wiki','chat'];let leaf=3;el.innerHTML='<div class="tw" style="position:absolute;inset:0 0 70px 0"></div><p class="cap" style="position:absolute;left:16px;right:16px;bottom:8px;font-size:14px;margin:0"></p>';const box=$('.tw',el),cap=$('.cap',el);
function d(){const W=box.clientWidth,H=box.clientHeight,ys=[H-44,H-44-(H-90)/3,H-44-2*(H-90)/3,34],nodes=[];[8,4,2,1].forEach((n,l)=>{for(let i=0;i<n;i++)nodes.push({l,i,x:(i+.5)*W/n,y:ys[l]});});const at=(l,i)=>nodes.find(n=>n.l===l&&n.i===i);const path=[],proof=[];let ix=leaf;for(let l=0;l<4;l++){path.push(at(l,ix));if(l<3)proof.push(at(l,ix^1));ix>>=1;}
let s='<svg style="position:absolute;inset:0;width:100%;height:100%">';nodes.forEach(n=>{if(n.l<3){const p=at(n.l+1,n.i>>1),hot=path.includes(n)&&path.includes(p);s+='<line x1="'+n.x+'" y1="'+n.y+'" x2="'+p.x+'" y2="'+p.y+'" stroke="'+(hot?'var(--qa-teal)':'var(--qa-line)')+'" stroke-width="'+(hot?3:1.5)+'"/>';}});
const sm=W<460;nodes.forEach(n=>{const onP=path.includes(n),onF=proof.includes(n),r=n.l===3?20:n.l===0?(sm?14:18):12,fill=n.l===3?'var(--v2)':onP?'var(--qa-teal)':onF?'var(--k2)':'var(--n2)';s+='<g'+(n.l===0?' data-leaf="'+n.i+'" tabindex="0" role="button" aria-label="'+LV[n.i]+'" style="cursor:pointer"':'')+'><circle cx="'+n.x+'" cy="'+n.y+'" r="'+r+'" fill="'+fill+'"/>';if(n.l===0)s+='<text x="'+n.x+'" y="'+(n.y+r+15)+'" text-anchor="middle" font-family="var(--font-sans)" font-size="12" fill="var(--ink)">'+LV[n.i]+'</text>';if(n.l===3)s+='<text x="'+(n.x+28)+'" y="'+(n.y+5)+'" font-family="var(--font-sans)" font-size="12" fill="var(--ink)">signed head (1 PQ sig)</text>';s+='</g>';});box.innerHTML=s+'</svg>';
cap.innerHTML='Proof for <b>'+LV[leaf]+'</b>: its cert + <b style="color:var(--qa-amb)">3 amber hashes</b>. Chrome rebuilds the <b style="color:var(--qa-teal)">green path</b> to a head it already trusts.';}
box.addEventListener('click',e=>{const g=e.target.closest('[data-leaf]');if(g){leaf=+g.dataset.leaf;d();}});box.addEventListener('keydown',e=>{const g=e.target.closest('[data-leaf]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();leaf=+g.dataset.leaf;d();}});const ro=new ResizeObserver(d);ro.observe(box);return()=>ro.disconnect();};
CUS.timeline=el=>{const T=[['Nov 2024','Chrome defaults to hybrid post-quantum key exchange'],['Dec 3, 2026','P-256 CA distrust announced'],['now',''],['Q1 2027','Cloudflare issues free Merkle Tree Certificates'],['Mar 15, 2027','Chrome stops trusting P-256 CA keys'],['Q3 2027','Chrome MTC-only quantum-resistant root store'],['end 2027','Cloudflare fully post-quantum, vendors included'],['2030','NIST deprecates RSA and curve public-key crypto'],['2035','NIST disallows it']];
el.innerHTML='<div class="cus fade"><ul class="tl">'+T.map((t,i)=>t[0]==='now'?'<li style="grid-template-columns:1fr;border:0;animation-delay:'+(i*.12)+'s"><span class="now">you are here: December 2026</span></li>':'<li style="animation-delay:'+(i*.12)+'s"><b>'+t[0]+'</b><span>'+t[1]+'</span></li>').join('')+'</ul></div>';};

CUS.rhythm=(el,L)=>{const N=32,F=[];let v=1;for(let x=0;x<N;x++){F.push(v);v=v*7%15;}const XS=[0,4,8,12,16,20,24,28];
const ST=[['1 · The pattern',6500],['2 · Interference',11500],['3 · Measure',7000]];
const CAP=['Shor\'s algorithm turns the problem into finding the period of a repeating function. Here, 7<sup>x</sup> mod 15 repeats every 4 steps. In a real attack the function has around 2<sup>256</sup> inputs and the period is just as large, so checking values one by one is hopeless.',
'The quantum computer evaluates every input at once and keeps the ones that give the same output. The quantum Fourier transform then tests every frequency together. For each frequency, every kept input adds an arrow, rotated by an amount that depends on the frequency. For wrong frequencies the arrows loop around and <b style="color:var(--qa-red)">cancel</b>. For the right ones they <b style="color:var(--qa-teal)">line up</b>.',
'Measuring returns one frequency, almost always one of the peaks. Its position gives the period: 24 / 32 = 3/4, so the period is 4. With the period, ordinary math finishes the job. Here it factors 15 into 3 × 5. On an elliptic curve, it gives the private key.'];
el.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div class="ftog">'+ST.map((s,i)=>'<button type="button" data-i="'+i+'">'+s[0]+'</button>').join('')+'</div><p class="cap" style="position:absolute;left:18px;right:18px;bottom:12px;margin:0;font-size:14px;line-height:1.55;color:var(--qa-mut)"></p>';
const cv=$('canvas',el),cx=cv.getContext('2d'),tog=$('.ftog',el),cap=$('.cap',el);let stage=0,t=0,last=null,auto=true,raf=0,ck=null,C={};
const cols=()=>{const k=document.documentElement.dataset.theme||'';if(k===ck)return;ck=k;const s=document.createElement('span');el.appendChild(s);const g=v=>{s.style.color=v;return getComputedStyle(s).color;};
C={ink:g('var(--ink)'),mut:g('var(--qa-mut)'),line:g('var(--qa-line)'),teal:g('var(--qa-teal)'),red:g('var(--qa-red)'),txt:g('var(--cubeT)'),1:g('var(--h1)'),7:g('var(--k1)'),4:g('var(--v1)'),13:g('var(--p1)')};s.remove();};
const set=(i,user)=>{stage=i;t=0;if(user)auto=false;tog.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i));cap.innerHTML=CAP[i];if(RM)draw();};
tog.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(+b.dataset.i,true);});
const amp=k=>{let re=0,im=0;XS.forEach(x=>{const a=2*Math.PI*k*x/N;re+=Math.cos(a);im+=Math.sin(a);});return Math.hypot(re,im)/XS.length;};
const cl=x=>Math.max(0,Math.min(1,x));const ff=()=>getComputedStyle(el).fontFamily;
const txt=(s,x,y,o)=>{o=o||{};cx.font=(o.w||400)+' '+(o.s||13)+'px '+ff();cx.fillStyle=o.c||C.mut;cx.textAlign=o.a||'center';cx.textBaseline='middle';cx.fillText(s,x,y);};
const rr=(x,y,w,h,r)=>{cx.beginPath();cx.roundRect(x,y,w,h,r);};
const arrow=(x1,y1,x2,y2,c,w)=>{cx.strokeStyle=c;cx.fillStyle=c;cx.lineWidth=w||2;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();const a=Math.atan2(y2-y1,x2-x1),h=Math.min(8,Math.hypot(x2-x1,y2-y1)*.45);cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45));cx.lineTo(x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45));cx.closePath();cx.fill();};
function bars(bx,by,bw,bh,upto,curve){cx.strokeStyle=C.line;cx.lineWidth=1;cx.beginPath();cx.moveTo(bx,by+bh);cx.lineTo(bx+bw,by+bh);cx.stroke();const cw=bw/N;
if(curve){cx.strokeStyle=C.mut;cx.globalAlpha=.45;cx.lineWidth=1.5;cx.beginPath();for(let i=0;i<=200;i++){const k=Math.min(upto,N)*i/200;const X=bx+(k+.5)*cw,Y=by+bh-amp(k)*bh;i?cx.lineTo(X,Y):cx.moveTo(X,Y);}cx.stroke();cx.globalAlpha=1;}
for(let k=0;k<N;k++){if(k>upto)break;const a=amp(k),h=Math.max(2,a*bh);cx.fillStyle=a>.5?C.teal:C.line;rr(bx+k*cw+cw*.15,by+bh-h,cw*.7,h,2);cx.fill();}
[0,8,16,24].forEach(k=>txt(String(k),bx+(k+.5)*cw,by+bh+13,{s:11}));}
function draw(){cols();const d=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);
const top=tog.offsetHeight+26,bot=H-cap.offsetHeight-26,ah=bot-top,mob=W<600,T=RM?99:t;
if(stage===0){const tw=Math.min(38,(W-40)/16),gap=26,gh=2*tw+gap,x0=(W-16*tw)/2,y0=top+(ah-gh)/2+10;txt('7ˣ mod 15,  for x = 0 … 31',W/2,y0-34,{s:13});
const n=Math.min(N,Math.floor(T/.1)+1),on=T>3.6,pl=.55+.45*Math.sin(T*4);
for(let i=0;i<n;i++){const r=Math.floor(i/16),c=i%16,x=x0+c*tw,y=y0+r*(tw+gap);rr(x+2,y+2,tw-4,tw-4,6);cx.fillStyle=C[F[i]];cx.fill();if(on&&F[i]===1){cx.strokeStyle=C.teal;cx.globalAlpha=pl;cx.lineWidth=2.5;cx.stroke();cx.globalAlpha=1;}txt(String(F[i]),x+tw/2,y+tw/2,{s:Math.max(10,tw*.36),w:700,c:C.txt});txt(String(i),x+tw/2,y+tw+8,{s:9});}
if(on)for(let r=0;r<2;r++)for(let g=0;g<4;g++){const xa=x0+g*4*tw+4,xb=x0+(g*4+4)*tw-4,y=y0+r*(tw+gap)-7;cx.strokeStyle=C.teal;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(xa,y+4);cx.lineTo(xa,y);cx.lineTo(xb,y);cx.lineTo(xb,y+4);cx.stroke();}
if(on)txt('the same four values, every 4 steps: period r = 4',W/2,y0+gh+30,{s:14,w:500,c:C.teal});}
else if(stage===1){const sw=Math.min(W-40,520),cw=sw/N,sx=(W-sw)/2,sy=top;const fade=cl((T-1.4)/1);
for(let x=0;x<N;x++){const lit=x%4===0;cx.globalAlpha=lit?1:1-fade*.8;rr(sx+x*cw+1,sy,cw-2,cw,3);cx.fillStyle=lit&&fade>0?C.teal:C[F[x]];cx.fill();}cx.globalAlpha=1;
txt(fade<.5?'every input at once':'keep the inputs where 7ˣ mod 15 = 1',W/2,sy+cw+14,{s:12});
const kk=RM?11.4:Math.min(N-.001,cl((T-2.6)/7.6)*N),ry=sy+cw+36,rh=bot-ry;let s,bx0,by0,bw,bh;
if(!mob){s=Math.min(rh,W*.4);bx0=20;by0=ry;bw=W-s-70;bh=s-48;}else{s=Math.min(W-40,rh*.5);bx0=(W-s)/2;by0=ry;bw=W-40;bh=rh-s-70;}
rr(bx0,by0,s,s,12);cx.strokeStyle=C.line;cx.lineWidth=1;cx.stroke();const a=amp(kk),good=a>.7,col=good?C.teal:a<.3?C.red:C.ink;
txt('testing frequency k = '+kk.toFixed(1),bx0+s/2,by0+16,{s:12,w:500,c:C.ink});
const Lr=s*.095,pts=[[0,0]];XS.forEach(x=>{const an=2*Math.PI*kk*x/N,q=pts[pts.length-1];pts.push([q[0]+Lr*Math.cos(an),q[1]-Lr*Math.sin(an)]);});const xs_=pts.map(q=>q[0]),ys_=pts.map(q=>q[1]),ox=bx0+s/2-(Math.min(...xs_)+Math.max(...xs_))/2,oy=by0+s/2-(Math.min(...ys_)+Math.max(...ys_))/2;for(let j=1;j<pts.length;j++)arrow(pts[j-1][0]+ox,pts[j-1][1]+oy,pts[j][0]+ox,pts[j][1]+oy,col,2.2);const p0=[pts[0][0]+ox,pts[0][1]+oy];let px=pts[pts.length-1][0]+ox,py=pts[pts.length-1][1]+oy;
cx.setLineDash([4,4]);cx.strokeStyle=col;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(px,py);cx.stroke();cx.setLineDash([]);
txt(good?'arrows line up: strong peak':a<.3?'arrows cancel: almost nothing':'partly cancel',bx0+s/2,by0+s-14,{s:12,w:500,c:col});
const gx=mob?20:bx0+s+40,gy=mob?by0+s+34:by0+24;txt('strength of each frequency',gx,gy-12,{s:12,a:'left'});bars(gx,gy,bw,bh,kk,true);
const mx=gx+(kk+.5)*bw/N;cx.strokeStyle=col;cx.lineWidth=2;cx.beginPath();cx.moveTo(mx,gy);cx.lineTo(mx,gy+bh);cx.stroke();}
else{const bx=30,bw=W-60,by=top+20,bh=Math.max(80,ah-120);txt('strength of each frequency after interference',bx,by-10,{s:12,a:'left'});bars(bx,by,bw,bh,N,false);
const P=3.4,idx=Math.floor(T/P)%2,k=[24,8][idx],u=RM?1:(T%P)/P,cw=bw/N,x=bx+(k+.5)*cw,yEnd=by+bh*(1-amp(k))-10,y=by+4+(yEnd-by-4)*cl(u/.3)**2;
cx.fillStyle=C.red;cx.beginPath();cx.arc(x,y,8,0,7);cx.fill();
if(u>.3){const al=cl((u-.3)/.15);cx.globalAlpha=al;txt('measured '+k+'  →  '+k+' / 32 = '+(k===8?'1/4':'3/4')+'  →  period r = 4',W/2,by+bh+40,{s:mob?13:16,w:600,c:C.ink});cx.globalAlpha=1;}}}
const loop=ts=>{if(last===null)last=ts;const dt=(ts-last)/1000;last=ts;if(!L.paused){t+=dt;if(auto&&t*1000>ST[stage][1])set((stage+1)%3);draw();}raf=requestAnimationFrame(loop);};
set(0);const ro=new ResizeObserver(()=>{if(RM)draw();});ro.observe(el);if(RM)draw();else raf=requestAnimationFrame(loop);return()=>{cancelAnimationFrame(raf);ro.disconnect();};};

/* article figures */
const obs=[];const stops=[];const ac=new AbortController();
const io=new IntersectionObserver(es=>es.forEach(e=>{const L=e.target._L;if(!L)return;L.paused=!e.isIntersecting;if(e.intersectionRatio>=.35&&!L.seen){L.seen=true;L.show();}const sv=e.target.querySelector(':scope>svg');if(sv){try{L.paused?sv.pauseAnimations():sv.unpauseAnimations();}catch(_){}}}),{threshold:[0,.35]});obs.push(io);
root.querySelectorAll('[data-fig],[data-figs]').forEach((el,i)=>{const L={id:'f'+i,paused:false,stop:null,iso:null};el._L=L;stops.push(L);
const box=el.parentElement;const list=(el.dataset.figs||el.dataset.fig).split(',').map(x=>x.split('.').map(Number));let cur=0;
const show=()=>{if(L.stop){L.stop();L.stop=null;}const[c,s]=list[cur];const st=CH[c].steps[s];if(st.iso){L.iso=st.iso;el.innerHTML=isoSVG(L,st.iso,el.clientWidth,el.clientHeight);}else{L.iso=null;el.innerHTML='';L.stop=CUS[st.cus](el,L)||null;}const lg=box.querySelector(':scope>.legend');if(lg)lg.style.display=st.iso?'flex':'none';};L.show=show;
const ro=new ResizeObserver(()=>{if(L.iso)el.innerHTML=isoSVG(L,L.iso,el.clientWidth,el.clientHeight);});ro.observe(el);obs.push(ro);
const tog=el.parentElement.querySelector('.ftog');if(tog){tog.querySelectorAll('button').forEach((x,j)=>x.classList.toggle('on',j===0));tog.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=+b.dataset.s;tog.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));show();},{signal:ac.signal});}
if(!box.querySelector(':scope>.tools')){const tl=document.createElement('div');tl.className='tools';tl.innerHTML='<button type="button">Replay</button>';box.appendChild(tl);const lg=document.createElement('div');lg.className='legend';lg.innerHTML=Object.values(LEG).map(v=>'<span><i style="background:'+v[0]+'"></i>'+v[1]+'</span>').join('');box.appendChild(lg);}
box.querySelector(':scope>.tools button').addEventListener('click',()=>show(),{signal:ac.signal});
show();io.observe(el);});
return()=>{ac.abort();obs.forEach(o=>o.disconnect());stops.forEach(L=>{if(L.stop)L.stop();});};
}
