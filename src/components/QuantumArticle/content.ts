// Article body. Each [data-fig] / [data-figs] stage is filled in by figures.ts
// (the number is chapter.step in its CH table).
export const ARTICLE_HTML = `<h1>Your address is your key</h1>
<p class="dek">How Solana and Chrome are preparing for elliptic-curve signatures to break.</p>

<p>On December 2, the NSA told operators of US national security systems to switch to post-quantum cryptography immediately. The next day, Chrome announced it would stop trusting certificate authorities that use P-256 keys, and Solana published dates for its own post-quantum migration.</p>
<p>This post walks through Solana's plan and the reasoning behind it, then looks at how Chrome is handling the same problem.</p>

<h2>How a Solana address is made</h2>
<p>A Solana wallet starts from a 12- or 24-word seed phrase. The wallet hashes the words into a 32-byte seed, runs that through SHA-512, and uses half of the output as your private key, a large number called <code>a</code>.</p>
<p>The public key is <code>a</code> times a fixed point <code>B</code> on the Ed25519 curve: <code>A = a · B</code>. Your address is those 32 bytes written in base58.</p>
<figure><div class="fbox"><div class="stage" data-fig="0.0"></div></div><figcaption>The green step is a hash. The red step is elliptic-curve multiplication. Attacks on these two kinds of step work very differently.</figcaption></figure>
<p>On Bitcoin and Ethereum, an address is usually a hash of the public key, so the public key isn't visible until the account signs its first transaction. Bitcoin has exceptions. Its earliest outputs, including most of the coins attributed to Satoshi, use pay-to-public-key (P2PK), which puts the key on-chain directly, and newer Taproot addresses expose it too. That's why old Bitcoin is the usual example in quantum scare stories. On Solana it isn't an exception: every address is the public key itself. Every Solana account's public key is visible from the moment the account exists, even if it has never sent anything. If someone finds a way to compute a private key from a public key, every Solana account is exposed, and the attacker can take as long as they need.</p>

<h2>Why it's secure today</h2>
<p>Computing <code>A</code> from <code>a</code> takes a few hundred curve operations. Going the other way, finding <code>a</code> from <code>A</code>, is called the elliptic-curve discrete logarithm problem, and no efficient classical algorithm for it is known. The best publicly known attack needs around 2<sup>128</sup> operations. At a trillion operations per second, that's about 10<sup>19</sup> years. The NSA advisory covered below hints that someone may have found something better, but no such attack has been published.</p>

<h2>What a quantum computer changes</h2>
<p>A quantum computer doesn't speed things up by trying every key in parallel. A qubit's state is described by amplitudes, which can be positive or negative, so different paths through a computation can cancel each other out. A quantum algorithm is designed so that paths leading to wrong answers cancel and paths leading to the right answer add up. This only works for problems with a particular kind of structure.</p>
<p>Shor's algorithm uses periodicity: if a function repeats with an unknown period, it can find that period efficiently. For the discrete log problem, you build a function from <code>B</code> and the public key <code>A</code> whose period depends on <code>a</code>. Once you know the period, getting <code>a</code> is simple algebra. The animation shows the idea on a small example.</p>
<figure><div class="fbox"><div class="stage" data-fig="1.7"></div></div><figcaption>A small example with 32 inputs. The tabs advance on their own; click one to stay on it.</figcaption></figure>
<p>The same algorithm also breaks RSA. Current estimates say a 256-bit elliptic curve needs fewer qubits to break than RSA-2048, and Ed25519, Bitcoin's secp256k1 and the web's P-256 all cost about the same.</p>
<p>Nobody has a machine that can do this yet. Physical qubits make frequent errors, so many of them have to be combined into each error-corrected "logical" qubit. Breaking a 256-bit curve needs about a thousand logical qubits, and the best machines today have a few dozen. Estimates of what's needed have been falling quickly, though. Experts surveyed by the Global Risk Institute put the chance of such a machine within ten years at between roughly one in four and one in two.</p>

<h2>The AI angle</h2>
<p>The NSA's advisory said AI companies had privately reported weaknesses in "some cryptographic systems in use today", without saying which. Its checklist flags EdDSA, the family Ed25519 belongs to. If the weakness is a classical attack, it wouldn't need a quantum computer at all, so Solana has to plan for that case too.</p>

<p class="part">Solana's plan</p>
<h2>What a broken curve gives an attacker</h2>
<p>Breaking the curve means running the red step backwards and computing <code>a</code> from your address. With <code>a</code>, an attacker can sign any transaction as you, and validators have no way to tell it apart from your own signature.</p>
<p>The attacker can't go one step further back to your seed phrase. That step is a hash, and hashes don't have the periodic structure Shor's algorithm needs. The best quantum attack on a hash is Grover's algorithm, which searches N possibilities in about √N steps. For a 24-word phrase that's 2<sup>128</sup> steps, which is still infeasible. For a 12-word phrase it's 2<sup>64</sup>, but each step means running the wallet's whole key derivation on the quantum computer, and the steps have to happen one after another, so this isn't considered practical either.</p>
<figure><div class="fbox"><div class="ftog"><button data-s="0" class="on">Curve broken</button><button data-s="1">The seed still holds</button></div><div class="stage" data-figs="2.0,2.1"></div></div></figure>
<p>So even after a break, your seed phrase stays secret, and knowing it is the one thing that still proves the account is yours. Solana's plan is built around this.</p>

<h2>The plan in three steps</h2>
<ol>
<li>Before a break, each user links post-quantum keys to their address and signs the link with their current Ed25519 key.</li>
<li>If Ed25519 breaks, the network stops accepting Ed25519 signatures.</li>
<li>After that, users sign with their post-quantum keys. Users who never linked any keys can prove they know their seed phrase instead.</li>
</ol>

<h2>Step 1: register backup keys</h2>
<p>Your wallet derives post-quantum key pairs from the seed phrase you already have, so there's nothing new to back up. It creates keys for more than one scheme: Falcon and ML-DSA, which are based on lattice problems, and SLH-DSA, which is based only on hash functions. If one scheme turns out to be weak, you can use another.</p>
<p>Post-quantum public keys are large, so the wallet doesn't put them all on-chain. It builds a Merkle tree from them and registers only the root, a single 32-byte hash. When you later use one of the keys, you include that key and a short Merkle proof showing it's part of the tree.</p>
<p>The root is stored in a new native program, the PQ Key Registry, with a small refundable deposit. You sign the registration with your current Ed25519 key, and that signature is what proves the keys belong to the owner of the address. That's why registration has to happen before Ed25519 is broken. After a break, an attacker could sign a registration for your address too.</p>
<figure><div class="fbox"><div class="stage" data-fig="2.2"></div></div><figcaption>One seed phrase produces several post-quantum keys. Only a 32-byte Merkle root goes on-chain, and the address stays the same.</figcaption></figure>

<h2>Step 2: turn off Ed25519</h2>
<p>If Ed25519 is broken, validators stop accepting Ed25519 signatures. In the worst case, this happens after a coordinated halt of the network. An attacker who recovered your private key can't use it, because nothing accepts it anymore. Your address keeps working as an account ID, and its registry entry can only be changed with the post-quantum keys already registered.</p>
<p>A classical attack like the one the NSA advisory hints at could make this step necessary much sooner than a quantum computer would.</p>
<figure><div class="fbox"><div class="stage" data-fig="2.3"></div></div></figure>

<h2>Step 3: sign with post-quantum keys</h2>
<p>If you registered, your wallet signs transactions with one of your post-quantum keys and includes the key and its Merkle proof. Validators check the proof against your registered root, then check the signature. Programs only see that the account signed, so most don't need to change. Programs that verify signatures themselves, such as bridges, do need updating.</p>
<p>If you didn't register, you can still recover the account with Ed25519-PoKoS (proof of knowledge of seed). It's a zero-knowledge proof that you know a seed which, after the hashing and curve steps, produces your address. It doesn't reveal the seed, and an attacker who only has <code>a</code> can't make one. Anza's prototype generates a proof of about 400 kB in about 55 ms. After that, you register post-quantum keys as in step 1.</p>
<figure><div class="fbox"><div class="stage" data-fig="2.4"></div></div><figcaption>PoKoS only works for keys derived from a seed phrase. Solana hasn't yet published a path for keys that were imported without one.</figcaption></figure>

<h2>Bigger signatures</h2>
<p>Post-quantum signatures are much larger than Ed25519's 64 bytes. A Falcon-512 signature is 666 bytes, ML-DSA-44 is 2,420 and SLH-DSA-128s is 7,856.</p>
<p>Once the public key is included, none of them fit within Solana's old 1,232-byte transaction limit. The new v1 transaction format raises the limit to 4,096 bytes, which is enough for Falcon and ML-DSA but not SLH-DSA. The ongoing cost is bandwidth and storage, because every validator receives and stores every signature.</p>

<h2>Validator votes</h2>
<p>Validators sign too, and Alpenglow, Solana's current consensus protocol, uses two curve-based schemes for it: Ed25519 and BLS. Both break the same way.</p>
<p>In Alpenglow, validators send each other votes on each block. Votes from 60% of stake notarize a block, and a second round of votes from 60% finalizes it. If 80% of stake votes in the first round, the block is final right away. BLS signatures on the same message can be combined into one, so all those votes fit in a certificate that's a single 192-byte signature plus a list of who signed. That certificate is what keeps every validator in sync.</p>
<p>No post-quantum scheme combines like that, and a certificate full of separate post-quantum signatures no longer fits in one network message. Quantumglow, Anza's proposed replacement, gets around this by splitting the certificate's two jobs.</p>
<p>The first job is proving the votes exist. A validator that has seen the votes already knows that, so the fast path doesn't change: 80% of votes still finalizes a block immediately.</p>
<p>The second job is making sure everyone else knows too. A validator that saw enough votes sends an approval, a single signed message that's the same size however many validators there are. A validator that missed the votes waits for approvals from 20% of stake. That's more than the share of stake assumed to be malicious, so at least one honest validator must have seen the votes, and it sends its own approval. Approvals from 60% of stake take the place of Alpenglow's notarization certificate.</p>
<figure><div class="fbox"><div class="stage" data-fig="2.6"></div></div><figcaption>Top: the approval path that replaces the notarization certificate. Bottom: the fast path, unchanged.</figcaption></figure>
<p>The cost is an extra network step, and it only shows up on the slower fallback path. In the normal case, blocks finalize as fast as in Alpenglow. The votes themselves are signed with Ax, a hash-based scheme. The leader also signs each block once instead of signing every piece of it, because even the smallest post-quantum signature, Falcon's 666 bytes, would take up a large part of every shred.</p>
<p>Anza's prototype cluster, with every signature post-quantum, ran about 18,400 transactions per second. It had 8 validators processing simple transfers, so it doesn't yet show how a network of about a thousand would perform.</p>

<p class="part">Chrome's version of the problem</p>
<h2>Encryption is already post-quantum</h2>
<p>An HTTPS connection does two things. A key exchange sets up encryption, and a certificate proves the server is the site you meant to reach.</p>
<p>Encryption had to change first, because someone can record encrypted traffic today and decrypt it once they have a quantum computer. Since late 2024, Chrome has used a hybrid key exchange by default, combining classical X25519 with post-quantum ML-KEM. As of December 1, 73% of human traffic to Cloudflare used it.</p>
<p>Certificates are different. A forged signature is only useful at the moment of the attack, so signatures only need to be replaced before a break happens.</p>

<h2>One broken key, a fake padlock</h2>
<p>Chrome trusts a short list of root certificate authorities. Roots sign intermediate certificates, and intermediates sign the certificates of individual sites. One intermediate key can be behind millions of sites. Anyone who recovers that key can issue a valid certificate for any site, including a fake copy of a dApp where you sign transactions.</p>
<figure><div class="fbox"><div class="ftog"><button data-s="0" class="on">Normal chain</button><button data-s="1">CA key broken</button></div><div class="stage" data-figs="3.2,3.3"></div></div></figure>
<p>On December 3, Chrome said it intends to stop trusting certificate authority keys that use P-256, starting March 15, 2027. In November, P-256 CA keys signed at least 27.5% of new TLS certificates. Their replacements, such as P-384 or RSA, would also fall to a quantum computer, but they're outside the categories the NSA advisory flagged.</p>

<h2>Merkle Tree Certificates</h2>
<p>Replacing every signature in a certificate chain with a post-quantum one would make the authentication data in a TLS handshake about 30 times larger, which can add an extra network round trip to every new connection. Merkle Tree Certificates avoid most of that. The certificate authority puts many certificates into a Merkle tree and signs only the root. Browsers receive the signed roots ahead of time, and a site sends its certificate plus the few hashes that connect it to a root. It's the same approach as Quantumglow: one signature covers many items, and hashes prove each item is included.</p>
<figure><div class="fbox"><div class="stage" data-fig="3.6"></div></div></figure>
<p>Cloudflare plans to issue these certificates for free starting in early 2027, and Chrome plans to finalize its rules for accepting them in the third quarter of 2027.</p>

<h2>Open questions</h2>
<p>Some important things are still unknown: what the AI-discovered weakness is and whether it affects Ed25519, how many wallets will register backup keys in time, and how quickly exchanges and custodians, which hold keys for many users, will migrate. For now, nothing changes for Solana users, except that keeping your seed phrase safe matters more than it did before.</p>

<h2>Sources</h2>
<ol class="src">
<li><a href="https://www.anza.xyz/blog/solanas-post-quantum-path-in-the-ai-era">Anza: Solana's post-quantum path in the AI era</a></li>
<li><a href="https://solana.com/news/solana-is-going-post-quantum">Solana Foundation: Solana is going post-quantum</a></li>
<li><a href="https://www.anza.xyz/blog/quantumglow-will-solana%E2%80%99s-performance-survive-quantum-computing">Anza: Quantumglow</a></li>
<li><a href="https://solana.com/upgrades/alpenglow">Solana upgrades: Alpenglow</a> and <a href="https://solana.com/upgrades/larger-transaction-sizes">larger transactions</a></li>
<li><a href="https://words.filippo.io/nsa-advisory/">Filippo Valsorda on the NSA advisory</a></li>
<li><a href="https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html">The Hacker News: NSA advisory</a></li>
<li><a href="https://thecybersecguru.com/news/chrome-p256-ca-distrust-march-2027/">Chrome's P-256 CA distrust</a></li>
<li><a href="https://blog.cloudflare.com/pq-ca-with-mtcs/">Cloudflare: a post-quantum CA with Merkle Tree Certificates</a></li>
<li><a href="https://quantumtimeline.org/predictions/global-risk-institute-crqc-within-15-years/">Global Risk Institute survey</a></li>
</ol>`;
