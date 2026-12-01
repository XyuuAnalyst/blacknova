export const categories = [
  { id: 'fundamentals', name: 'Blockchain Fundamentals', desc: 'Understand the building blocks of decentralized networks.', icon: '◈', count: '08 lessons' },
  { id: 'crypto', name: 'Cryptocurrency', desc: 'Explore digital assets, wallets, keys, and networks.', icon: '₿', count: '06 lessons' },
  { id: 'web3', name: 'Web3 Technology', desc: 'Discover the next generation of the internet.', icon: '⌘', count: '07 lessons' },
  { id: 'defi', name: 'Decentralized Finance', desc: 'Learn how open financial protocols operate.', icon: '↗', count: '05 lessons' },
  { id: 'nft', name: 'NFT & Digital Assets', desc: 'Understand tokenization and digital ownership.', icon: '▧', count: '04 lessons' },
  { id: 'contracts', name: 'Smart Contracts', desc: 'Explore programmable agreements on blockchain.', icon: '⌘', count: '06 lessons' },
];

export const articles = [
  { id: 'blockchain-basics', category: 'Fundamentals', level: 'Beginner', time: '6 min read', title: 'What Is Blockchain? A Clear Guide to the Fundamentals', excerpt: 'Explore the shared digital ledger that makes decentralized systems possible, from blocks and nodes to consensus.', date: 'Nov 12, 2026', featured: true, color: 'art-one', body: [
    ['A shared record, not a single database', 'A blockchain is a type of digital ledger maintained by a network of computers. Instead of relying on one central organization to store and validate every record, participating computers follow shared rules to maintain a consistent history.'],
    ['How blocks connect', 'Transactions are grouped into blocks. Each block refers to the previous block through a cryptographic hash, creating a linked sequence. If historical information is changed, the links no longer match and the network can detect the inconsistency.'],
    ['Why consensus matters', 'Network participants use a consensus mechanism to agree on which valid transactions become part of the ledger. Different networks use different designs, each with trade-offs involving security, speed, cost, and energy use.'],
    ['Where blockchain is useful', 'Blockchain can support digital assets, transparent record keeping, supply-chain tracking, and applications that need shared state across organizations. It is not automatically the best solution for every database problem.']
  ]},
  { id: 'web3-explained', category: 'Web3', level: 'Beginner', time: '8 min read', title: 'Understanding Web3: The Next Evolution of the Internet', excerpt: 'A practical introduction to wallets, decentralized applications, ownership, and the open web.', date: 'Nov 10, 2026', color: 'art-two', body: [
    ['From read-only to participatory', 'Web3 is a broad term for internet services built around open protocols, blockchain networks, and user-controlled digital assets. It is often discussed as a shift toward greater user participation and portability.'],
    ['Wallets and identity', 'A crypto wallet can help users manage keys and interact with decentralized applications. A wallet address can act as a public identifier, but it should not be treated as a complete replacement for every form of identity.'],
    ['Decentralized applications', 'Decentralized applications, often called dApps, use smart contracts or decentralized infrastructure for some of their functions. Their interfaces may still rely on conventional web hosting and services.'],
    ['A developing ecosystem', 'Web3 is still evolving. Usability, security, regulation, scalability, and the quality of decentralization vary widely between projects. Learning to evaluate these trade-offs is essential.']
  ]},
  { id: 'smart-contracts', category: 'Development', level: 'Intermediate', time: '7 min read', title: 'Smart Contracts: Code That Runs on a Blockchain', excerpt: 'Learn what smart contracts do, how they execute, and why testing and security matter.', date: 'Nov 08, 2026', color: 'art-three', body: [
    ['Programs on a blockchain', 'A smart contract is a program deployed to a blockchain. It defines rules and actions that the network can execute when a transaction calls it and its conditions are satisfied.'],
    ['Predictable execution', 'Smart contracts are designed to execute according to their code and the blockchain environment. Once deployed, changing them may be difficult or require carefully designed upgrade mechanisms.'],
    ['Use cases and limitations', 'They can support token transfers, decentralized exchanges, games, and automated agreements. They cannot independently verify every real-world fact; external data often requires oracle systems.'],
    ['Security comes first', 'Bugs can have serious consequences. Developers use code review, testing, audits, and cautious access controls to reduce risk. Never assume a contract is safe simply because it is deployed on a popular network.']
  ]},
  { id: 'crypto-wallets', category: 'Security', level: 'Beginner', time: '5 min read', title: 'Crypto Wallets, Public Keys, and Private Keys', excerpt: 'Understand the basic tools behind blockchain accounts and the importance of key security.', date: 'Nov 05, 2026', color: 'art-four', body: [
    ['What a wallet actually stores', 'A crypto wallet generally manages cryptographic keys rather than holding coins like a physical wallet. Those keys allow a user to authorize transactions associated with an address.'],
    ['Public and private keys', 'A public address can be shared to receive assets. A private key or recovery phrase must remain secret because it can provide control over the associated assets.'],
    ['Security habits', 'Use trusted wallet software, protect recovery information offline, verify addresses before sending, and be cautious of unsolicited links or requests. No legitimate support agent needs your recovery phrase.']
  ]},
  { id: 'defi-intro', category: 'DeFi', level: 'Intermediate', time: '9 min read', title: 'What Is DeFi? Exploring Open Financial Protocols', excerpt: 'An introduction to decentralized finance, liquidity, lending protocols, and smart-contract risk.', date: 'Nov 02, 2026', color: 'art-five', body: [
    ['Open financial building blocks', 'Decentralized finance, or DeFi, refers to financial services built using blockchain networks and smart contracts. Some protocols allow users to exchange assets, lend, borrow, or provide liquidity without a traditional intermediary.'],
    ['Composability', 'DeFi protocols can interact with one another, allowing developers to combine existing components. This flexibility can also create connected risks when one component fails.'],
    ['Risks to understand', 'Risks include software vulnerabilities, volatile assets, liquidity constraints, oracle failures, governance issues, and regulatory uncertainty. Learning the mechanics does not remove these risks.']
  ]},
  { id: 'layer-two', category: 'Technology', level: 'Intermediate', time: '6 min read', title: 'Layer 1 and Layer 2: How Blockchain Scaling Works', excerpt: 'Learn why blockchain networks use scaling layers and the trade-offs behind different designs.', date: 'Oct 29, 2026', color: 'art-six', body: [
    ['The base layer', 'Layer 1 refers to the base blockchain network that maintains its own consensus and security model. It is responsible for the core state of the network.'],
    ['Scaling with another layer', 'Layer 2 systems are designed to process activity outside the base layer while using it for some security or settlement functions. Designs differ in how they publish data and handle disputes.'],
    ['There are trade-offs', 'Scaling approaches balance throughput, cost, security assumptions, and user experience. Users should understand the specific design rather than assuming every Layer 2 works the same way.']
  ]},
];

export const insights = [
  { tag: 'ECOSYSTEM', title: 'The Infrastructure Layer: What Makes a Blockchain Network Useful?', desc: 'A closer look at consensus, execution, data availability, and the components that support decentralized applications.', time: '8 min read', color: 'art-two' },
  { tag: 'SECURITY', title: 'Building Safer Habits in a Wallet-First Internet', desc: 'Why key management, verification, and user education remain essential to Web3 adoption.', time: '5 min read', color: 'art-four' },
  { tag: 'DEVELOPMENT', title: 'Smart Contract Composability: Power and Responsibility', desc: 'How reusable on-chain components create new possibilities and interconnected risks.', time: '7 min read', color: 'art-three' },
];

export const news = [
  { tag: 'DEMO UPDATE', title: 'A look at the evolving conversation around blockchain interoperability', desc: 'An example editorial card showing how BLOCKNOVA will present sourced industry updates.', date: 'Nov 14, 2026', source: 'BLOCKNOVA Editorial Demo' },
  { tag: 'ECOSYSTEM', title: 'Why developer experience matters for the next wave of Web3 apps', desc: 'A sample news summary about tools, documentation, and the people building decentralized applications.', date: 'Nov 11, 2026', source: 'BLOCKNOVA Editorial Demo' },
  { tag: 'EDUCATION', title: 'Digital literacy remains central to safer blockchain adoption', desc: 'A sample editorial item highlighting the role of clear education and practical security habits.', date: 'Nov 07, 2026', source: 'BLOCKNOVA Editorial Demo' },
];
