const DEFAULT_CONTRACT_ADDRESS = "0x34Ea5Cf082724c17a66b3C88f3Bf79B339b19044";
const CONTRACT_ABI = [
  { "inputs": [], "stateMutability": "nonpayable", "type": "constructor" },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "ticketId", "type": "uint256" },
      { "indexed": true, "internalType": "address", "name": "seller", "type": "address" },
      { "indexed": false, "internalType": "uint256", "name": "resalePrice", "type": "uint256" }
    ],
    "name": "TicketListedForResale",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "ticketId", "type": "uint256" },
      { "indexed": true, "internalType": "address", "name": "buyer", "type": "address" },
      { "indexed": false, "internalType": "uint256", "name": "price", "type": "uint256" }
    ],
    "name": "TicketPurchased",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "ticketId", "type": "uint256" },
      { "indexed": true, "internalType": "address", "name": "from", "type": "address" },
      { "indexed": true, "internalType": "address", "name": "to", "type": "address" },
      { "indexed": false, "internalType": "uint256", "name": "price", "type": "uint256" }
    ],
    "name": "TicketResold",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "ticketId", "type": "uint256" },
      { "indexed": true, "internalType": "address", "name": "attendee", "type": "address" }
    ],
    "name": "TicketVerifiedAndUsed",
    "type": "event"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "_ticketId", "type": "uint256" }],
    "name": "buyResaleTicket",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  { "inputs": [], "name": "buyTicket", "outputs": [], "stateMutability": "payable", "type": "function" },
  {
    "inputs": [
      { "internalType": "string", "name": "_eventName", "type": "string" },
      { "internalType": "uint256", "name": "_daysFromNow", "type": "uint256" },
      { "internalType": "uint256", "name": "_ticketPriceWei", "type": "uint256" },
      { "internalType": "uint256", "name": "_maxResalePriceWei", "type": "uint256" },
      { "internalType": "uint256", "name": "_maxTickets", "type": "uint256" },
      { "internalType": "uint256", "name": "_maxPerWallet", "type": "uint256" },
      { "internalType": "uint256", "name": "_royaltyPercent", "type": "uint256" }
    ],
    "name": "configureEvent",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "eventDate",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "eventName",
    "outputs": [{ "internalType": "string", "name": "", "type": "string" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "_ticketId", "type": "uint256" },
      { "internalType": "uint256", "name": "_resalePriceWei", "type": "uint256" }
    ],
    "name": "listForResale",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "maxPerWallet",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "maxResalePrice",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "maxTickets",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "organizer",
    "outputs": [{ "internalType": "address", "name": "", "type": "address" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "organizerRoyaltyPercent",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "ticketPrice",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "name": "tickets",
    "outputs": [
      { "internalType": "uint256", "name": "id", "type": "uint256" },
      { "internalType": "address", "name": "owner", "type": "address" },
      { "internalType": "bool", "name": "isUsed", "type": "bool" },
      { "internalType": "bool", "name": "isForSale", "type": "bool" },
      { "internalType": "uint256", "name": "resalePrice", "type": "uint256" }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "address", "name": "", "type": "address" }],
    "name": "ticketsBoughtByWallet",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "ticketsSold",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "uint256", "name": "_ticketId", "type": "uint256" }],
    "name": "verifyAndUseTicket",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  { "inputs": [], "name": "withdrawPrimarySales", "outputs": [], "stateMutability": "nonpayable", "type": "function" }
];

const NETWORK_NAMES = {
  1: "Ethereum Mainnet",
  11155111: "Sepolia Testnet",
  17000: "Holesky Testnet",
  137: "Polygon",
  80002: "Polygon Amoy",
  42161: "Arbitrum One",
  10: "Optimism",
  8453: "Base",
  31337: "Hardhat Local",
  1337: "Localhost 8545"
};

const EXPLORERS = {
  1: "https://etherscan.io",
  11155111: "https://sepolia.etherscan.io",
  17000: "https://holesky.etherscan.io",
  137: "https://polygonscan.com",
  42161: "https://arbiscan.io",
  10: "https://optimistic.etherscan.io",
  8453: "https://basescan.org"
};

const STORAGE_KEYS = {
  THEME: "chainpass_theme"
};

const state = {
  mode: "live", // 'live' | 'demo'
  provider: null,
  signer: null,
  userAddress: null,
  chainId: null,
  networkName: "Disconnected",
  contract: null,
  contractAddress: DEFAULT_CONTRACT_ADDRESS,
  ethUsdPrice: null,
  eventData: null,
  tickets: [],
  activities: [],
  activeTab: "tickets",
  activityFilter: "all",
  countdownTimer: null,
  scannerStream: null,
  scannerRaf: null,
  currentPassPayload: "",
  demo: null
};

// DOM References
const el = {
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  themeIconSun: document.getElementById("themeIconSun"),
  themeIconMoon: document.getElementById("themeIconMoon"),
  networkBadge: document.getElementById("networkBadge"),
  networkNameText: document.getElementById("networkNameText"),
  roleBadge: document.getElementById("roleBadge"),
  demoToggleBtn: document.getElementById("demoToggleBtn"),
  connectBtn: document.getElementById("connectBtn"),
  demoBanner: document.getElementById("demoBanner"),
  demoWalletSelect: document.getElementById("demoWalletSelect"),
  exitDemoBtn: document.getElementById("exitDemoBtn"),
  refreshBtn: document.getElementById("refreshBtn"),
  onboardingHero: document.getElementById("onboardingHero"),
  heroConnectLoadBtn: document.getElementById("heroConnectLoadBtn"),
  heroDemoBtn: document.getElementById("heroDemoBtn"),
  eventOverview: document.getElementById("eventOverview"),
  workspaceSection: document.getElementById("workspaceSection"),
  organizerTabBtn: document.getElementById("organizerTabBtn"),
  eventCountdownPill: document.getElementById("eventCountdownPill"),
  copyContractBtn: document.getElementById("copyContractBtn"),
  shortContractDisplay: document.getElementById("shortContractDisplay"),
  eventNameDisplay: document.getElementById("eventNameDisplay"),
  eventDateDisplay: document.getElementById("eventDateDisplay"),
  organizerAddressDisplay: document.getElementById("organizerAddressDisplay"),
  capacityPercentText: document.getElementById("capacityPercentText"),
  capacityProgressBar: document.getElementById("capacityProgressBar"),
  capacityProgressFill: document.getElementById("capacityProgressFill"),
  ticketPriceDisplay: document.getElementById("ticketPriceDisplay"),
  ticketUsdDisplay: document.getElementById("ticketUsdDisplay"),
  resaleCapDisplay: document.getElementById("resaleCapDisplay"),
  remainingTicketsDisplay: document.getElementById("remainingTicketsDisplay"),
  myQuotaInlineDisplay: document.getElementById("myQuotaInlineDisplay"),
  buyPrimaryBtn: document.getElementById("buyPrimaryBtn"),
  buyHintText: document.getElementById("buyHintText"),
  ticketsSoldDisplay: document.getElementById("ticketsSoldDisplay"),
  myTicketCountDisplay: document.getElementById("myTicketCountDisplay"),
  royaltyDisplay: document.getElementById("royaltyDisplay"),
  contractBalanceDisplay: document.getElementById("contractBalanceDisplay"),
  tabTicketsCount: document.getElementById("tabTicketsCount"),
  tabActivityCount: document.getElementById("tabActivityCount"),
  myTicketsFilter: document.getElementById("myTicketsFilter"),
  marketSortSelect: document.getElementById("marketSortSelect"),
  myTicketsList: document.getElementById("myTicketsList"),
  resaleMarketList: document.getElementById("resaleMarketList"),
  activityFilters: document.getElementById("activityFilters"),
  activityFeedList: document.getElementById("activityFeedList"),
  verifyTicketIdInput: document.getElementById("verifyTicketIdInput"),
  scanQrCameraBtn: document.getElementById("scanQrCameraBtn"),
  verifyGateBtn: document.getElementById("verifyGateBtn"),
  gatePreviewBox: document.getElementById("gatePreviewBox"),
  qrScannerContainer: document.getElementById("qrScannerContainer"),
  qrVideo: document.getElementById("qrVideo"),
  stopScannerBtn: document.getElementById("stopScannerBtn"),
  withdrawBtn: document.getElementById("withdrawBtn"),
  registrySearchInput: document.getElementById("registrySearchInput"),
  registryStatusFilter: document.getElementById("registryStatusFilter"),
  ticketRegistryBody: document.getElementById("ticketRegistryBody"),
  configureEventForm: document.getElementById("configureEventForm"),
  configLockBadge: document.getElementById("configLockBadge"),
  configLockHint: document.getElementById("configLockHint"),
  saveConfigBtn: document.getElementById("saveConfigBtn"),
  passModal: document.getElementById("passModal"),
  closePassModalBtn: document.getElementById("closePassModalBtn"),
  passModalTitle: document.getElementById("passModalTitle"),
  passModalDate: document.getElementById("passModalDate"),
  passModalStatus: document.getElementById("passModalStatus"),
  passQrContainer: document.getElementById("passQrContainer"),
  passModalId: document.getElementById("passModalId"),
  passModalOwner: document.getElementById("passModalOwner"),
  passModalContract: document.getElementById("passModalContract"),
  passModalNetwork: document.getElementById("passModalNetwork"),
  copyPassPayloadBtn: document.getElementById("copyPassPayloadBtn"),
  printPassBtn: document.getElementById("printPassBtn"),
  toastContainer: document.getElementById("toastContainer")
};

// Utilities
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shortAddr(addr) {
  if (!addr || addr.length < 10) return addr || "--";
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function formatWeiToEthString(weiBigInt) {
  if (typeof ethers !== "undefined" && ethers.formatEther) {
    return ethers.formatEther(weiBigInt);
  }
  const neg = weiBigInt < 0n;
  const abs = neg ? -weiBigInt : weiBigInt;
  const whole = abs / 1000000000000000000n;
  const frac = (abs % 1000000000000000000n).toString().padStart(18, "0").replace(/0+$/, "");
  return `${neg ? "-" : ""}${whole}${frac ? "." + frac : ""}`;
}

function parseEthToWei(ethStr) {
  if (typeof ethers !== "undefined" && ethers.parseEther) {
    return ethers.parseEther(ethStr);
  }
  const clean = String(ethStr).trim();
  if (!/^\d+(\.\d{1,18})?$/.test(clean)) throw new Error("Invalid ETH amount");
  const [whole, frac = ""] = clean.split(".");
  return BigInt(whole) * 1000000000000000000n + BigInt(frac.padEnd(18, "0"));
}

function formatEth(weiBigInt, decimals = 4) {
  try {
    const val = Number(formatWeiToEthString(weiBigInt));
    if (Number.isNaN(val)) return "0";
    return Number(val.toFixed(decimals)).toString();
  } catch {
    return "0";
  }
}

function formatUsd(weiBigInt) {
  if (!state.ethUsdPrice) return "";
  try {
    const eth = Number(formatWeiToEthString(weiBigInt));
    const usd = eth * state.ethUsdPrice;
    return `≈ $${usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  } catch {
    return "";
  }
}

function setStatus() {
  // Status messages are surfaced via non-blocking toast notifications.
}

function showToast(message, type = "info", durationMs = 4200) {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${escapeHtml(message)}</span>
    <button class="toast-close" type="button" aria-label="Dismiss">&times;</button>
  `;
  toast.querySelector(".toast-close").addEventListener("click", () => toast.remove());
  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, durationMs);
}

function parseError(err) {
  if (!err) return "Transaction failed.";
  if (err.reason) return err.reason;
  if (err.shortMessage) return err.shortMessage;
  if (err.info?.error?.message) return err.info.error.message;
  if (err.data?.message) return err.data.message;
  if (err.message) {
    const match = err.message.match(/reason="([^"]+)"/);
    if (match) return match[1];
    if (err.message.toLowerCase().includes("user rejected")) return "Transaction rejected in wallet.";
  }
  return "Transaction failed. Verify contract rules and wallet network.";
}

async function withLoading(btn, label, fn) {
  if (!btn) return fn();
  const prevHtml = btn.innerHTML;
  const wasDisabled = btn.disabled;
  btn.disabled = true;
  btn.textContent = label;
  try {
    return await fn();
  } finally {
    btn.innerHTML = prevHtml;
    btn.disabled = wasDisabled;
  }
}

// Theme Management
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const isLight = theme === "light";
  el.themeIconSun.classList.toggle("hidden", !isLight);
  el.themeIconMoon.classList.toggle("hidden", isLight);
}

// Soft ETH/USD Spot Fetch
async function fetchEthUsdRate() {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    const res = await fetch("https://api.coinbase.com/v2/prices/ETH-USD/spot", { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return;
    const json = await res.json();
    const price = parseFloat(json?.data?.amount);
    if (!Number.isNaN(price) && price > 0) {
      state.ethUsdPrice = price;
      if (state.eventData) renderEventOverview();
    }
  } catch {
    // Offline or blocked; USD estimate remains hidden gracefully.
  }
}

// QR Code Renderer (uses qrcode-generator if available, deterministic SVG fallback otherwise)
function renderQrSvg(payload) {
  if (typeof window.qrcode === "function") {
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(payload);
      qr.make();
      return qr.createSvgTag({ scalable: true, margin: 2 });
    } catch {
      // Fallback below
    }
  }

  // Deterministic visual matrix fallback when CDN is unavailable
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let rects = "";
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        dark = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        dark = (seed & 1) === 1;
      }
      if (dark) rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#0f172a"/>`;
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

// Demo Mode Engine
const DEMO_WALLETS = {
  organizer: "0xOrg1990000000000000000000000000000009a04",
  attendee1: "0xAtt1000000000000000000000000000000004f21",
  attendee2: "0xAtt2000000000000000000000000000000008c19"
};

function createInitialDemoState() {
  const nowSec = Math.floor(Date.now() / 1000);
  const priceWei = parseEthToWei("0.1");
  const maxResaleWei = parseEthToWei("0.12");
  const resaleListWei = parseEthToWei("0.11");

  return {
    organizer: DEMO_WALLETS.organizer,
    eventName: "CyberSec Summit 2026",
    eventDate: BigInt(nowSec + 30 * 86400),
    ticketPrice: priceWei,
    maxResalePrice: maxResaleWei,
    maxTickets: 50n,
    maxPerWallet: 2n,
    organizerRoyaltyPercent: 10n,
    ticketsSold: 3n,
    contractBalance: parseEthToWei("0.3"),
    boughtByWallet: {
      [DEMO_WALLETS.organizer.toLowerCase()]: 0n,
      [DEMO_WALLETS.attendee1.toLowerCase()]: 1n,
      [DEMO_WALLETS.attendee2.toLowerCase()]: 2n
    },
    tickets: [
      { id: 1, owner: DEMO_WALLETS.attendee1, isUsed: false, isForSale: false, resalePrice: 0n },
      { id: 2, owner: DEMO_WALLETS.attendee2, isUsed: false, isForSale: true, resalePrice: resaleListWei },
      { id: 3, owner: DEMO_WALLETS.attendee2, isUsed: true, isForSale: false, resalePrice: 0n }
    ],
    activities: [
      {
        type: "TicketVerifiedAndUsed",
        ticketId: 3,
        primaryAddr: DEMO_WALLETS.attendee2,
        secondaryAddr: null,
        amountWei: null,
        blockNumber: 7104218,
        txHash: "0xdemo_checkin_3"
      },
      {
        type: "TicketListedForResale",
        ticketId: 2,
        primaryAddr: DEMO_WALLETS.attendee2,
        secondaryAddr: null,
        amountWei: resaleListWei,
        blockNumber: 7104190,
        txHash: "0xdemo_list_2"
      },
      {
        type: "TicketPurchased",
        ticketId: 3,
        primaryAddr: DEMO_WALLETS.attendee2,
        secondaryAddr: null,
        amountWei: priceWei,
        blockNumber: 7104112,
        txHash: "0xdemo_mint_3"
      },
      {
        type: "TicketPurchased",
        ticketId: 2,
        primaryAddr: DEMO_WALLETS.attendee2,
        secondaryAddr: null,
        amountWei: priceWei,
        blockNumber: 7104104,
        txHash: "0xdemo_mint_2"
      },
      {
        type: "TicketPurchased",
        ticketId: 1,
        primaryAddr: DEMO_WALLETS.attendee1,
        secondaryAddr: null,
        amountWei: priceWei,
        blockNumber: 7104088,
        txHash: "0xdemo_mint_1"
      }
    ]
  };
}

function enterDemoMode(roleKey = "attendee1") {
  state.mode = "demo";
  if (!state.demo) state.demo = createInitialDemoState();
  state.userAddress = DEMO_WALLETS[roleKey] || DEMO_WALLETS.attendee1;
  state.chainId = 11155111;
  state.networkName = "Demo Sandbox";
  state.contractAddress = DEFAULT_CONTRACT_ADDRESS;

  el.demoBanner.classList.remove("hidden");
  el.demoWalletSelect.value = roleKey;
  el.demoToggleBtn.textContent = "Demo Active";
  el.networkBadge.classList.remove("hidden");
  el.networkNameText.textContent = "Demo Sandbox";
  el.connectBtn.innerHTML = `<span>${shortAddr(state.userAddress)}</span>`;
  el.connectBtn.classList.remove("btn-primary");
  el.connectBtn.classList.add("btn-secondary");

  setStatus("Interactive Demo Sandbox active. Test minting, capped resale, QR passes, and gate check-in.", "success");
  showToast("Entered Interactive Demo Mode", "success");
  refreshDashboard();
}

function exitDemoMode() {
  state.mode = "live";
  el.demoBanner.classList.add("hidden");
  el.demoToggleBtn.textContent = "Try Demo";
  if (!state.signer) {
    state.userAddress = null;
    state.eventData = null;
    state.tickets = [];
    state.activities = [];
    el.networkBadge.classList.add("hidden");
    el.roleBadge.classList.add("hidden");
    el.eventOverview.classList.add("hidden");
    el.workspaceSection.classList.add("hidden");
    el.onboardingHero.classList.remove("hidden");
    el.connectBtn.innerHTML = `<span>Connect Wallet</span>`;
    el.connectBtn.classList.add("btn-primary");
    el.connectBtn.classList.remove("btn-secondary");
    setStatus('Connect MetaMask and load your deployed contract, or click "Try Demo" to preview.');
  } else {
    el.networkNameText.textContent = state.networkName;
    if (state.contract) refreshDashboard();
  }
}

// Live Wallet & Contract Operations
async function connectWallet(silent = false) {
  if (state.mode === "demo") exitDemoMode();

  if (typeof ethers === "undefined") {
    if (!silent) showToast("Ethers.js failed to load. Check internet connection or try Demo Mode.", "error");
    return false;
  }

  if (!window.ethereum) {
    if (!silent) showToast("MetaMask not detected. Install MetaMask or try Demo Mode.", "error");
    return false;
  }

  try {
    state.provider = new ethers.BrowserProvider(window.ethereum);
    if (silent) {
      const accounts = await state.provider.send("eth_accounts", []);
      if (!accounts || accounts.length === 0) return false;
    } else {
      await state.provider.send("eth_requestAccounts", []);
    }
    state.signer = await state.provider.getSigner();
    state.userAddress = await state.signer.getAddress();

    const [network, balanceWei] = await Promise.all([
      state.provider.getNetwork(),
      state.provider.getBalance(state.userAddress)
    ]);

    state.chainId = Number(network.chainId);
    state.networkName = NETWORK_NAMES[state.chainId] || `Chain #${state.chainId}`;

    el.networkBadge.classList.remove("hidden");
    el.networkNameText.textContent = state.networkName;
    el.connectBtn.innerHTML = `<span>${shortAddr(state.userAddress)} (${formatEth(balanceWei, 3)} ETH)</span>`;
    el.connectBtn.classList.remove("btn-primary");
    el.connectBtn.classList.add("btn-secondary");

    if (!silent) showToast(`Wallet connected on ${state.networkName}`, "success");
    await loadContract(silent);
    return true;
  } catch (err) {
    if (!silent) showToast(parseError(err), "error");
    return false;
  }
}

async function loadContract(silent = false) {
  if (state.mode === "demo") {
    refreshDashboard();
    return;
  }

  if (!state.signer) {
    const connected = await connectWallet(silent);
    if (!connected) return;
  }

  const addr = DEFAULT_CONTRACT_ADDRESS;
  try {
    state.contractAddress = addr;
    state.contract = new ethers.Contract(addr, CONTRACT_ABI, state.signer);
    await refreshDashboard();
  } catch (err) {
    console.error(err);
    if (!silent) showToast("Could not load event contract. Confirm MetaMask is on the deployed network.", "error");
  }
}

async function fetchLiveActivities(contract) {
  try {
    const [pEvents, lEvents, rEvents, vEvents] = await Promise.all([
      contract.queryFilter(contract.filters.TicketPurchased()),
      contract.queryFilter(contract.filters.TicketListedForResale()),
      contract.queryFilter(contract.filters.TicketResold()),
      contract.queryFilter(contract.filters.TicketVerifiedAndUsed())
    ]);

    const normalized = [];
    for (const ev of pEvents) {
      normalized.push({
        type: "TicketPurchased",
        ticketId: Number(ev.args.ticketId),
        primaryAddr: ev.args.buyer,
        secondaryAddr: null,
        amountWei: ev.args.price,
        blockNumber: ev.blockNumber,
        logIndex: ev.index ?? 0,
        txHash: ev.transactionHash
      });
    }
    for (const ev of lEvents) {
      normalized.push({
        type: "TicketListedForResale",
        ticketId: Number(ev.args.ticketId),
        primaryAddr: ev.args.seller,
        secondaryAddr: null,
        amountWei: ev.args.resalePrice,
        blockNumber: ev.blockNumber,
        logIndex: ev.index ?? 0,
        txHash: ev.transactionHash
      });
    }
    for (const ev of rEvents) {
      normalized.push({
        type: "TicketResold",
        ticketId: Number(ev.args.ticketId),
        primaryAddr: ev.args.from,
        secondaryAddr: ev.args.to,
        amountWei: ev.args.price,
        blockNumber: ev.blockNumber,
        logIndex: ev.index ?? 0,
        txHash: ev.transactionHash
      });
    }
    for (const ev of vEvents) {
      normalized.push({
        type: "TicketVerifiedAndUsed",
        ticketId: Number(ev.args.ticketId),
        primaryAddr: ev.args.attendee,
        secondaryAddr: null,
        amountWei: null,
        blockNumber: ev.blockNumber,
        logIndex: ev.index ?? 0,
        txHash: ev.transactionHash
      });
    }

    normalized.sort((a, b) => b.blockNumber - a.blockNumber || b.logIndex - a.logIndex);
    return normalized;
  } catch {
    return [];
  }
}

async function refreshDashboard() {
  if (state.mode === "demo") {
    const d = state.demo;
    state.eventData = {
      organizer: d.organizer,
      eventName: d.eventName,
      eventDate: d.eventDate,
      ticketPrice: d.ticketPrice,
      maxResalePrice: d.maxResalePrice,
      maxTickets: d.maxTickets,
      maxPerWallet: d.maxPerWallet,
      royaltyPercent: d.organizerRoyaltyPercent,
      ticketsSold: d.ticketsSold,
      myBoughtCount: d.boughtByWallet[state.userAddress.toLowerCase()] || 0n,
      contractBalance: d.contractBalance
    };
    state.tickets = d.tickets.map((t) => ({ ...t }));
    state.activities = [...d.activities];
  } else {
    if (!state.contract) return;
    const contractAddr = await state.contract.getAddress();
    const [
      organizer,
      eventName,
      eventDate,
      ticketPrice,
      maxResalePrice,
      maxTickets,
      maxPerWallet,
      royaltyPercent,
      ticketsSold,
      myBoughtCount,
      contractBalance
    ] = await Promise.all([
      state.contract.organizer(),
      state.contract.eventName(),
      state.contract.eventDate(),
      state.contract.ticketPrice(),
      state.contract.maxResalePrice(),
      state.contract.maxTickets(),
      state.contract.maxPerWallet(),
      state.contract.organizerRoyaltyPercent(),
      state.contract.ticketsSold(),
      state.contract.ticketsBoughtByWallet(state.userAddress),
      state.provider.getBalance(contractAddr)
    ]);

    state.eventData = {
      organizer,
      eventName,
      eventDate,
      ticketPrice,
      maxResalePrice,
      maxTickets,
      maxPerWallet,
      royaltyPercent,
      ticketsSold,
      myBoughtCount,
      contractBalance
    };

    const total = Number(ticketsSold);
    const ticketIds = Array.from({ length: total }, (_, idx) => idx + 1);
    const [fetchedTickets, activities] = await Promise.all([
      Promise.all(ticketIds.map((id) => state.contract.tickets(id))),
      fetchLiveActivities(state.contract)
    ]);

    state.tickets = fetchedTickets.map((t) => ({
      id: Number(t.id),
      owner: t.owner,
      isUsed: t.isUsed,
      isForSale: t.isForSale,
      resalePrice: t.resalePrice
    }));
    state.activities = activities;
  }

  renderAll();
}

// Rendering
function renderAll() {
  if (!state.eventData) return;

  el.onboardingHero.classList.add("hidden");
  el.eventOverview.classList.remove("hidden");
  el.workspaceSection.classList.remove("hidden");
  el.refreshBtn.classList.remove("hidden");

  renderRoleState();
  renderEventOverview();
  renderTicketsAndMarket();
  renderActivityFeed();
  renderOrganizerConsole();
}

function renderRoleState() {
  const isOrganizer = state.eventData.organizer.toLowerCase() === state.userAddress.toLowerCase();
  el.roleBadge.classList.remove("hidden");
  el.roleBadge.textContent = isOrganizer ? "Event Organizer" : "Attendee";
  el.roleBadge.className = isOrganizer ? "pill pill-role organizer" : "pill pill-role";
  el.organizerTabBtn.classList.toggle("hidden", !isOrganizer);

  if (!isOrganizer && state.activeTab === "organizer") {
    switchTab("tickets");
  }
}

function updateCountdown() {
  if (!state.eventData) return;
  const nowSec = Math.floor(Date.now() / 1000);
  const diff = Number(state.eventData.eventDate) - nowSec;

  if (diff <= 0) {
    el.eventCountdownPill.textContent = "Event Started";
    el.eventCountdownPill.className = "pill pill-amber";
    return;
  }

  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const mins = Math.floor((diff % 3600) / 60);
  el.eventCountdownPill.textContent = `Starts in ${days}d ${hours}h ${mins}m`;
  el.eventCountdownPill.className = "pill pill-brand";
}

function renderEventOverview() {
  const ev = state.eventData;
  const sold = Number(ev.ticketsSold);
  const max = Number(ev.maxTickets);
  const pct = max > 0 ? Math.min(100, Math.round((sold / max) * 100)) : 0;
  const remaining = Math.max(0, max - sold);

  el.shortContractDisplay.textContent = shortAddr(state.contractAddress);
  el.eventNameDisplay.textContent = ev.eventName;

  const dateObj = new Date(Number(ev.eventDate) * 1000);
  el.eventDateDisplay.textContent = dateObj.toLocaleString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
  el.organizerAddressDisplay.textContent = shortAddr(ev.organizer);

  el.capacityPercentText.textContent = `${pct}% sold (${sold}/${max})`;
  el.capacityProgressBar.setAttribute("aria-valuenow", String(pct));
  el.capacityProgressFill.style.width = `${pct}%`;

  el.ticketPriceDisplay.textContent = `${formatEth(ev.ticketPrice)} ETH`;
  el.ticketUsdDisplay.textContent = formatUsd(ev.ticketPrice);
  el.resaleCapDisplay.textContent = `${formatEth(ev.maxResalePrice)} ETH`;

  el.remainingTicketsDisplay.textContent = `${remaining} left`;
  el.myQuotaInlineDisplay.textContent = `${ev.myBoughtCount} / ${ev.maxPerWallet}`;

  el.ticketsSoldDisplay.textContent = `${sold} / ${max}`;
  el.myTicketCountDisplay.textContent = `${ev.myBoughtCount} / ${ev.maxPerWallet}`;
  el.royaltyDisplay.textContent = `${ev.royaltyPercent}%`;
  el.contractBalanceDisplay.textContent = `${formatEth(ev.contractBalance)} ETH`;

  // Primary Buy Button Eligibility
  const nowSec = Math.floor(Date.now() / 1000);
  const started = nowSec >= Number(ev.eventDate);
  const soldOut = ev.ticketsSold >= ev.maxTickets;
  const limitReached = ev.myBoughtCount >= ev.maxPerWallet;

  el.buyPrimaryBtn.disabled = started || soldOut || limitReached;
  if (started) {
    el.buyHintText.textContent = "Primary sales closed because event start time has passed.";
  } else if (soldOut) {
    el.buyHintText.textContent = "Primary allocation sold out. Check the Verified Secondary Market below.";
  } else if (limitReached) {
    el.buyHintText.textContent = "Anti-bot wallet purchase limit reached for your connected address.";
  } else {
    el.buyHintText.textContent = `Includes verifiable QR pass & ${formatEth(ev.maxResalePrice)} ETH resale cap protection.`;
  }

  updateCountdown();
  if (state.countdownTimer) clearInterval(state.countdownTimer);
  state.countdownTimer = setInterval(updateCountdown, 30000);
}

function renderTicketsAndMarket() {
  const me = state.userAddress.toLowerCase();
  const filterVal = el.myTicketsFilter.value;
  const sortVal = el.marketSortSelect.value;
  const maxResaleEth = formatEth(state.eventData.maxResalePrice);
  const faceEth = formatEth(state.eventData.ticketPrice);

  let myTickets = state.tickets.filter((t) => t.owner.toLowerCase() === me);
  const myTotalCount = myTickets.length;

  if (filterVal === "valid") myTickets = myTickets.filter((t) => !t.isUsed && !t.isForSale);
  if (filterVal === "listed") myTickets = myTickets.filter((t) => !t.isUsed && t.isForSale);
  if (filterVal === "used") myTickets = myTickets.filter((t) => t.isUsed);

  if (myTickets.length === 0) {
    el.myTicketsList.innerHTML = `<p class="empty-state">${
      myTotalCount === 0
        ? "No tickets owned by your connected wallet yet. Mint a primary ticket or buy on resale."
        : "No tickets match the selected status filter."
    }</p>`;
  } else {
    el.myTicketsList.innerHTML = myTickets
      .map((t) => {
        const statusPill = t.isUsed
          ? `<span class="pill pill-danger">Checked In (Used)</span>`
          : t.isForSale
          ? `<span class="pill pill-amber">Listed: ${formatEth(t.resalePrice)} ETH</span>`
          : `<span class="pill pill-emerald">Valid Pass</span>`;

        const resaleControls = !t.isUsed
          ? `<div class="resale-box">
               <div class="quick-cap-row">
                 <span>${t.isForSale ? "Update listing price" : "List for resale"} (Cap: ${maxResaleEth} ETH)</span>
                 <div class="quick-cap-btns">
                   <button class="chip-btn" type="button" data-fill-price="${faceEth}" data-target="resaleInput-${t.id}">Face (${faceEth})</button>
                   <button class="chip-btn" type="button" data-fill-price="${maxResaleEth}" data-target="resaleInput-${t.id}">Max (${maxResaleEth})</button>
                 </div>
               </div>
               <div class="resale-controls">
                 <input type="number" step="0.0001" min="0.0001" max="${maxResaleEth}" id="resaleInput-${t.id}" placeholder="Price in ETH" value="${t.isForSale ? formatEth(t.resalePrice) : ""}" />
                 <button class="btn btn-primary btn-sm" type="button" data-action="list-resale" data-id="${t.id}">
                   ${t.isForSale ? "Update Price" : "List Resale"}
                 </button>
               </div>
             </div>`
          : `<small class="muted">Scanned at venue entry. Permanently marked as used on-chain.</small>`;

        return `
          <article class="ticket-item">
            <div class="ticket-top">
              <div class="ticket-id-group">
                <span class="ticket-id mono">Pass #${t.id}</span>
                ${statusPill}
              </div>
              <button class="btn btn-secondary btn-sm" type="button" data-action="show-pass" data-id="${t.id}">
                QR Pass
              </button>
            </div>
            ${resaleControls}
          </article>
        `;
      })
      .join("");
  }

  // Secondary Marketplace
  const marketTickets = state.tickets.filter((t) => t.isForSale && !t.isUsed);
  marketTickets.sort((a, b) => {
    if (sortVal === "price-asc") return a.resalePrice < b.resalePrice ? -1 : a.resalePrice > b.resalePrice ? 1 : 0;
    if (sortVal === "price-desc") return a.resalePrice > b.resalePrice ? -1 : a.resalePrice < b.resalePrice ? 1 : 0;
    return a.id - b.id;
  });

  el.tabTicketsCount.textContent = String(myTotalCount + marketTickets.length);

  if (marketTickets.length === 0) {
    el.resaleMarketList.innerHTML = `<p class="empty-state">No tickets are currently listed for secondary resale.</p>`;
  } else {
    const royaltyPct = state.eventData.royaltyPercent;
    el.resaleMarketList.innerHTML = marketTickets
      .map((t) => {
        const isMine = t.owner.toLowerCase() === me;
        const royaltyWei = (t.resalePrice * royaltyPct) / 100n;
        const sellerWei = t.resalePrice - royaltyWei;
        const priceEth = formatEth(t.resalePrice);
        const usd = formatUsd(t.resalePrice);

        return `
          <article class="ticket-item">
            <div class="ticket-top">
              <div class="ticket-id-group">
                <span class="ticket-id mono">Pass #${t.id}</span>
                <span class="pill pill-amber">${priceEth} ETH ${usd ? `(${usd})` : ""}</span>
              </div>
              <span class="pill pill-neutral mono">Seller: ${shortAddr(t.owner)}</span>
            </div>
            <div class="breakdown-box">
              <div class="breakdown-line">
                <span>Seller Payout (${100n - royaltyPct}%)</span>
                <span class="mono">${formatEth(sellerWei)} ETH</span>
              </div>
              <div class="breakdown-line">
                <span>Organizer Royalty (${royaltyPct}%)</span>
                <span class="mono">${formatEth(royaltyWei)} ETH</span>
              </div>
            </div>
            <button
              class="btn btn-emerald btn-block"
              type="button"
              data-action="buy-resale"
              data-id="${t.id}"
              data-price="${t.resalePrice.toString()}"
              ${isMine ? "disabled" : ""}
            >
              ${isMine ? "Your Active Listing" : `Buy Verified Pass (${priceEth} ETH)`}
            </button>
          </article>
        `;
      })
      .join("");
  }
}

function renderActivityFeed() {
  el.tabActivityCount.textContent = String(state.activities.length);
  const filtered =
    state.activityFilter === "all"
      ? state.activities
      : state.activities.filter((a) => a.type === state.activityFilter);

  if (filtered.length === 0) {
    el.activityFeedList.innerHTML = `<p class="empty-state">No matching on-chain events found.</p>`;
    return;
  }

  const metaMap = {
    TicketPurchased: { label: "Primary Mint", pill: "pill-emerald" },
    TicketListedForResale: { label: "Resale Listed", pill: "pill-amber" },
    TicketResold: { label: "Secondary Transfer", pill: "pill-brand" },
    TicketVerifiedAndUsed: { label: "Gate Check-In", pill: "pill-danger" }
  };

  const explorerBase = EXPLORERS[state.chainId];

  el.activityFeedList.innerHTML = filtered
    .map((item) => {
      const m = metaMap[item.type] || { label: item.type, pill: "pill-neutral" };
      let desc = "";
      if (item.type === "TicketPurchased") {
        desc = `Minted by <span class="mono">${shortAddr(item.primaryAddr)}</span> for ${formatEth(item.amountWei)} ETH`;
      } else if (item.type === "TicketListedForResale") {
        desc = `Listed by <span class="mono">${shortAddr(item.primaryAddr)}</span> at ${formatEth(item.amountWei)} ETH`;
      } else if (item.type === "TicketResold") {
        desc = `Transferred <span class="mono">${shortAddr(item.primaryAddr)}</span> &rarr; <span class="mono">${shortAddr(item.secondaryAddr)}</span> for ${formatEth(item.amountWei)} ETH`;
      } else if (item.type === "TicketVerifiedAndUsed") {
        desc = `Attendee <span class="mono">${shortAddr(item.primaryAddr)}</span> verified at venue gate`;
      }

      const txLink =
        explorerBase && item.txHash && !item.txHash.startsWith("0xdemo")
          ? `<a href="${explorerBase}/tx/${encodeURIComponent(item.txHash)}" target="_blank" rel="noopener noreferrer" class="link-btn mono">${shortAddr(item.txHash)}</a>`
          : `<span class="mono">${shortAddr(item.txHash || "")}</span>`;

      return `
        <div class="activity-item">
          <div class="activity-left">
            <span class="pill ${m.pill}">${m.label}</span>
            <div class="activity-meta">
              <span class="activity-title mono">Pass #${item.ticketId}</span>
              <span class="activity-sub">${desc}</span>
            </div>
          </div>
          <div class="activity-right">
            <div>Block #${item.blockNumber}</div>
            <div>${txLink}</div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderOrganizerConsole() {
  const ev = state.eventData;
  const isOrganizer = ev.organizer.toLowerCase() === state.userAddress.toLowerCase();
  if (!isOrganizer) return;

  // Withdraw button state
  el.withdrawBtn.disabled = ev.contractBalance <= 0n;
  el.withdrawBtn.textContent =
    ev.contractBalance > 0n
      ? `Withdraw Treasury (${formatEth(ev.contractBalance)} ETH)`
      : "Treasury Empty (0 ETH)";

  // Ticket Registry Table
  const query = el.registrySearchInput.value.trim().toLowerCase();
  const statusFilter = el.registryStatusFilter.value;

  const rows = state.tickets.filter((t) => {
    const matchesSearch = !query || String(t.id).includes(query) || t.owner.toLowerCase().includes(query);
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "valid" && !t.isUsed && !t.isForSale) ||
      (statusFilter === "listed" && !t.isUsed && t.isForSale) ||
      (statusFilter === "used" && t.isUsed);
    return matchesSearch && matchesStatus;
  });

  if (rows.length === 0) {
    el.ticketRegistryBody.innerHTML = `<tr><td colspan="5" class="empty-cell">No matching minted tickets found.</td></tr>`;
  } else {
    el.ticketRegistryBody.innerHTML = rows
      .map((t) => {
        const badge = t.isUsed
          ? `<span class="pill pill-danger">Checked In</span>`
          : t.isForSale
          ? `<span class="pill pill-amber">Listed</span>`
          : `<span class="pill pill-emerald">Valid</span>`;

        const actionBtn = !t.isUsed
          ? `<button class="btn btn-primary btn-sm" type="button" data-action="gate-checkin" data-id="${t.id}">Check-In</button>`
          : `<span class="muted">Used</span>`;

        return `
          <tr>
            <td class="mono"><strong>#${t.id}</strong></td>
            <td class="mono">${shortAddr(t.owner)}</td>
            <td>${badge}</td>
            <td class="mono">${t.isForSale ? `${formatEth(t.resalePrice)} ETH` : "—"}</td>
            <td>${actionBtn}</td>
          </tr>
        `;
      })
      .join("");
  }

  // Event Config Form
  const locked = ev.ticketsSold > 0n;
  el.configLockBadge.textContent = locked ? "Locked (Sales Active)" : "Editable";
  el.configLockBadge.className = locked ? "pill pill-amber" : "pill pill-emerald";
  el.configLockHint.classList.toggle("hidden", !locked);
  el.saveConfigBtn.disabled = locked;

  const formInputs = el.configureEventForm.querySelectorAll("input");
  formInputs.forEach((inp) => {
    inp.disabled = locked;
  });

  const daysLeft = Math.max(1, Math.ceil((Number(ev.eventDate) - Math.floor(Date.now() / 1000)) / 86400));
  document.getElementById("cfgEventName").value = ev.eventName;
  document.getElementById("cfgDaysFromNow").value = String(daysLeft);
  document.getElementById("cfgTicketPrice").value = formatEth(ev.ticketPrice);
  document.getElementById("cfgMaxResale").value = formatEth(ev.maxResalePrice);
  document.getElementById("cfgMaxTickets").value = ev.maxTickets.toString();
  document.getElementById("cfgMaxPerWallet").value = ev.maxPerWallet.toString();
  document.getElementById("cfgRoyalty").value = ev.royaltyPercent.toString();
}

// Digital Pass Modal
function openPassModal(ticketId) {
  const ticket = state.tickets.find((t) => t.id === ticketId);
  if (!ticket || !state.eventData) return;

  const payloadObj = {
    app: "ChainPass",
    contract: state.contractAddress,
    ticketId: ticket.id,
    owner: ticket.owner,
    chainId: state.chainId || 0
  };
  state.currentPassPayload = JSON.stringify(payloadObj);

  el.passModalTitle.textContent = state.eventData.eventName;
  el.passModalDate.textContent = new Date(Number(state.eventData.eventDate) * 1000).toLocaleString();
  el.passModalId.textContent = `#${ticket.id}`;
  el.passModalOwner.textContent = shortAddr(ticket.owner);
  el.passModalContract.textContent = shortAddr(state.contractAddress);
  el.passModalNetwork.textContent = state.networkName;

  if (ticket.isUsed) {
    el.passModalStatus.textContent = "CHECKED IN";
    el.passModalStatus.className = "pill pill-danger";
  } else if (ticket.isForSale) {
    el.passModalStatus.textContent = "LISTED FOR RESALE";
    el.passModalStatus.className = "pill pill-amber";
  } else {
    el.passModalStatus.textContent = "VALID PASS";
    el.passModalStatus.className = "pill pill-emerald";
  }

  el.passQrContainer.innerHTML = renderQrSvg(state.currentPassPayload);
  el.passModal.classList.remove("hidden");
}

function closePassModal() {
  el.passModal.classList.add("hidden");
}

// Gate Ticket Lookup & QR Scanner
function extractTicketIdFromInput(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && parsed.ticketId) {
      if (parsed.contract && parsed.contract.toLowerCase() !== state.contractAddress.toLowerCase()) {
        return { error: "QR code belongs to a different smart contract address." };
      }
      return Number(parsed.ticketId);
    }
  } catch {
    return null;
  }
  return null;
}

function updateGatePreview() {
  const raw = el.verifyTicketIdInput.value;
  const parsed = extractTicketIdFromInput(raw);
  if (!raw.trim()) {
    el.gatePreviewBox.classList.add("hidden");
    return;
  }
  if (parsed && typeof parsed === "object" && parsed.error) {
    el.gatePreviewBox.classList.remove("hidden");
    el.gatePreviewBox.innerHTML = `<span class="pill pill-danger">${escapeHtml(parsed.error)}</span>`;
    return;
  }
  const ticket = typeof parsed === "number" ? state.tickets.find((t) => t.id === parsed) : null;
  el.gatePreviewBox.classList.remove("hidden");
  if (!ticket) {
    el.gatePreviewBox.innerHTML = `<span class="muted">No minted ticket found for this ID yet.</span>`;
    return;
  }
  const statusPill = ticket.isUsed
    ? `<span class="pill pill-danger">Already Checked In</span>`
    : ticket.isForSale
    ? `<span class="pill pill-amber">Listed for Resale (Valid)</span>`
    : `<span class="pill pill-emerald">Valid Entry Pass</span>`;

  el.gatePreviewBox.innerHTML = `
    <div>
      <strong class="mono">Pass #${ticket.id}</strong> &bull; Holder: <span class="mono">${shortAddr(ticket.owner)}</span>
    </div>
    ${statusPill}
  `;
}

async function startQrScanner() {
  if (!("BarcodeDetector" in window) || !navigator.mediaDevices?.getUserMedia) {
    showToast("Camera QR scanning is unavailable in this browser. Paste QR JSON payload or enter Ticket ID.", "error");
    return;
  }
  try {
    const detector = new BarcodeDetector({ formats: ["qr_code"] });
    state.scannerStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    el.qrVideo.srcObject = state.scannerStream;
    await el.qrVideo.play();
    el.qrScannerContainer.classList.remove("hidden");

    const scanLoop = async () => {
      if (!state.scannerStream) return;
      try {
        const codes = await detector.detect(el.qrVideo);
        if (codes.length > 0) {
          el.verifyTicketIdInput.value = codes[0].rawValue;
          updateGatePreview();
          stopQrScanner();
          showToast("QR code scanned! Review pass status and click Verify & Check-In.", "success");
          return;
        }
      } catch {
        // Ignore single-frame detection errors
      }
      state.scannerRaf = requestAnimationFrame(scanLoop);
    };
    state.scannerRaf = requestAnimationFrame(scanLoop);
  } catch (err) {
    showToast("Could not access camera: " + (err.message || "Permission denied"), "error");
  }
}

function stopQrScanner() {
  if (state.scannerRaf) cancelAnimationFrame(state.scannerRaf);
  state.scannerRaf = null;
  if (state.scannerStream) {
    state.scannerStream.getTracks().forEach((t) => t.stop());
    state.scannerStream = null;
  }
  el.qrVideo.srcObject = null;
  el.qrScannerContainer.classList.add("hidden");
}

// Write Actions (Live + Demo)
async function handleBuyPrimary() {
  const ev = state.eventData;
  if (!ev) return;

  await withLoading(el.buyPrimaryBtn, "Processing...", async () => {
    if (state.mode === "demo") {
      const d = state.demo;
      const buyer = state.userAddress;
      const key = buyer.toLowerCase();
      if (d.ticketsSold >= d.maxTickets) return showToast("All tickets sold out", "error");
      if ((d.boughtByWallet[key] || 0n) >= d.maxPerWallet) return showToast("Wallet ticket limit reached", "error");

      d.ticketsSold += 1n;
      const newId = Number(d.ticketsSold);
      d.tickets.push({ id: newId, owner: buyer, isUsed: false, isForSale: false, resalePrice: 0n });
      d.boughtByWallet[key] = (d.boughtByWallet[key] || 0n) + 1n;
      d.contractBalance += d.ticketPrice;
      d.activities.unshift({
        type: "TicketPurchased",
        ticketId: newId,
        primaryAddr: buyer,
        secondaryAddr: null,
        amountWei: d.ticketPrice,
        blockNumber: (d.activities[0]?.blockNumber || 7104220) + 1,
        txHash: `0xdemo_mint_${newId}`
      });
      setStatus(`Demo Pass #${newId} minted and added to your wallet!`, "success");
      showToast(`Minted Pass #${newId}`, "success");
      refreshDashboard();
      return;
    }

    try {
      setStatus("Confirm primary ticket purchase in MetaMask...");
      const tx = await state.contract.buyTicket({ value: ev.ticketPrice });
      setStatus("Transaction submitted. Waiting for block confirmation...");
      await tx.wait();
      setStatus("Ticket minted and confirmed on-chain!", "success");
      showToast("Primary ticket minted!", "success");
      await refreshDashboard();
    } catch (err) {
      const msg = parseError(err);
      setStatus(msg, "error");
      showToast(msg, "error");
    }
  });
}

async function handleListResale(ticketId, triggerBtn) {
  const input = document.getElementById(`resaleInput-${ticketId}`);
  const priceEth = input?.value.trim();
  if (!priceEth || Number(priceEth) <= 0) {
    showToast("Enter a valid resale price in ETH.", "error");
    return;
  }

  let priceWei;
  try {
    priceWei = parseEthToWei(priceEth);
  } catch {
    showToast("Invalid ETH amount format.", "error");
    return;
  }

  if (priceWei > state.eventData.maxResalePrice) {
    const msg = `Price exceeds anti-scalping cap of ${formatEth(state.eventData.maxResalePrice)} ETH.`;
    setStatus(msg, "error");
    showToast(msg, "error");
    return;
  }

  await withLoading(triggerBtn, "Listing...", async () => {
    if (state.mode === "demo") {
      const t = state.demo.tickets.find((x) => x.id === ticketId);
      if (!t || t.owner.toLowerCase() !== state.userAddress.toLowerCase()) return showToast("Not ticket owner", "error");
      if (t.isUsed) return showToast("Used tickets cannot be resold", "error");
      t.isForSale = true;
      t.resalePrice = priceWei;
      state.demo.activities.unshift({
        type: "TicketListedForResale",
        ticketId,
        primaryAddr: state.userAddress,
        secondaryAddr: null,
        amountWei: priceWei,
        blockNumber: (state.demo.activities[0]?.blockNumber || 7104220) + 1,
        txHash: `0xdemo_list_${ticketId}_${Date.now().toString().slice(-4)}`
      });
      setStatus(`Demo Pass #${ticketId} listed for ${priceEth} ETH.`, "success");
      showToast(`Listed Pass #${ticketId} on secondary market`, "success");
      refreshDashboard();
      return;
    }

    try {
      setStatus(`Listing Pass #${ticketId} for ${priceEth} ETH...`);
      const tx = await state.contract.listForResale(ticketId, priceWei);
      await tx.wait();
      setStatus(`Pass #${ticketId} listed on the verified secondary market!`, "success");
      showToast(`Pass #${ticketId} listed for resale`, "success");
      await refreshDashboard();
    } catch (err) {
      const msg = parseError(err);
      setStatus(msg, "error");
      showToast(msg, "error");
    }
  });
}

async function handleBuyResale(ticketId, priceWeiStr, triggerBtn) {
  const priceWei = BigInt(priceWeiStr);
  await withLoading(triggerBtn, "Purchasing...", async () => {
    if (state.mode === "demo") {
      const t = state.demo.tickets.find((x) => x.id === ticketId);
      if (!t || !t.isForSale || t.isUsed) return showToast("Ticket unavailable", "error");
      if (t.owner.toLowerCase() === state.userAddress.toLowerCase()) return showToast("Cannot buy own ticket", "error");
      const prevOwner = t.owner;
      t.owner = state.userAddress;
      t.isForSale = false;
      t.resalePrice = 0n;
      state.demo.activities.unshift({
        type: "TicketResold",
        ticketId,
        primaryAddr: prevOwner,
        secondaryAddr: state.userAddress,
        amountWei: priceWei,
        blockNumber: (state.demo.activities[0]?.blockNumber || 7104220) + 1,
        txHash: `0xdemo_resold_${ticketId}_${Date.now().toString().slice(-4)}`
      });
      setStatus(`Resale Pass #${ticketId} transferred! Royalty automatically routed to organizer.`, "success");
      showToast(`Purchased Resale Pass #${ticketId}`, "success");
      refreshDashboard();
      return;
    }

    try {
      setStatus(`Confirming Resale Pass #${ticketId} purchase in MetaMask...`);
      const tx = await state.contract.buyResaleTicket(ticketId, { value: priceWei });
      await tx.wait();
      setStatus(`Pass #${ticketId} transferred to your wallet!`, "success");
      showToast(`Purchased Resale Pass #${ticketId}`, "success");
      await refreshDashboard();
    } catch (err) {
      const msg = parseError(err);
      setStatus(msg, "error");
      showToast(msg, "error");
    }
  });
}

async function handleVerifyCheckIn(ticketIdOverride = null, triggerBtn = el.verifyGateBtn) {
  let ticketId = ticketIdOverride;
  if (!ticketId) {
    const parsed = extractTicketIdFromInput(el.verifyTicketIdInput.value);
    if (!parsed || (typeof parsed === "object" && parsed.error)) {
      const msg = parsed?.error || "Enter a valid Ticket ID or scan a valid ChainPass QR code.";
      setStatus(msg, "error");
      showToast(msg, "error");
      return;
    }
    ticketId = parsed;
  }

  await withLoading(triggerBtn, "Verifying...", async () => {
    if (state.mode === "demo") {
      const t = state.demo.tickets.find((x) => x.id === ticketId);
      if (!t) return showToast(`Invalid Ticket ID #${ticketId}`, "error");
      if (t.isUsed) return showToast(`Pass #${ticketId} already checked in!`, "error");
      t.isUsed = true;
      t.isForSale = false;
      state.demo.activities.unshift({
        type: "TicketVerifiedAndUsed",
        ticketId,
        primaryAddr: t.owner,
        secondaryAddr: null,
        amountWei: null,
        blockNumber: (state.demo.activities[0]?.blockNumber || 7104220) + 1,
        txHash: `0xdemo_checkin_${ticketId}`
      });
      el.verifyTicketIdInput.value = "";
      el.gatePreviewBox.classList.add("hidden");
      setStatus(`Pass #${ticketId} verified and marked as USED at venue gate.`, "success");
      showToast(`Checked in Pass #${ticketId}`, "success");
      refreshDashboard();
      return;
    }

    try {
      setStatus(`Verifying Pass #${ticketId} on-chain...`);
      const tx = await state.contract.verifyAndUseTicket(ticketId);
      await tx.wait();
      el.verifyTicketIdInput.value = "";
      el.gatePreviewBox.classList.add("hidden");
      setStatus(`Pass #${ticketId} verified and marked as USED!`, "success");
      showToast(`Checked in Pass #${ticketId}`, "success");
      await refreshDashboard();
    } catch (err) {
      const msg = parseError(err);
      setStatus(msg, "error");
      showToast(msg, "error");
    }
  });
}

async function handleWithdrawTreasury() {
  await withLoading(el.withdrawBtn, "Withdrawing...", async () => {
    if (state.mode === "demo") {
      const amt = formatEth(state.demo.contractBalance);
      state.demo.contractBalance = 0n;
      setStatus(`Withdrew ${amt} ETH primary sales to Organizer wallet (Demo).`, "success");
      showToast(`Withdrew ${amt} ETH to Organizer`, "success");
      refreshDashboard();
      return;
    }

    try {
      setStatus("Withdrawing primary sales balance to Organizer wallet...");
      const tx = await state.contract.withdrawPrimarySales();
      await tx.wait();
      setStatus("Primary sales funds withdrawn successfully!", "success");
      showToast("Treasury funds withdrawn!", "success");
      await refreshDashboard();
    } catch (err) {
      const msg = parseError(err);
      setStatus(msg, "error");
      showToast(msg, "error");
    }
  });
}

async function handleConfigureEvent(e) {
  e.preventDefault();
  const name = document.getElementById("cfgEventName").value.trim();
  const days = Number(document.getElementById("cfgDaysFromNow").value);
  const priceEth = document.getElementById("cfgTicketPrice").value.trim();
  const maxResaleEth = document.getElementById("cfgMaxResale").value.trim();
  const maxTickets = Number(document.getElementById("cfgMaxTickets").value);
  const maxPerWallet = Number(document.getElementById("cfgMaxPerWallet").value);
  const royalty = Number(document.getElementById("cfgRoyalty").value);

  if (!name || days < 1 || maxTickets < 1 || maxPerWallet < 1 || royalty < 0 || royalty > 50) {
    showToast("Please check all configuration fields.", "error");
    return;
  }

  let priceWei;
  let maxResaleWei;
  try {
    priceWei = parseEthToWei(priceEth);
    maxResaleWei = parseEthToWei(maxResaleEth);
  } catch {
    showToast("Invalid ETH values.", "error");
    return;
  }

  if (maxResaleWei < priceWei) {
    showToast("Anti-scalping cap must be greater than or equal to primary price.", "error");
    return;
  }

  await withLoading(el.saveConfigBtn, "Updating Contract...", async () => {
    if (state.mode === "demo") {
      if (state.demo.ticketsSold > 0n) {
        return showToast("Cannot reconfigure after sales have started.", "error");
      }
      state.demo.eventName = name;
      state.demo.eventDate = BigInt(Math.floor(Date.now() / 1000) + days * 86400);
      state.demo.ticketPrice = priceWei;
      state.demo.maxResalePrice = maxResaleWei;
      state.demo.maxTickets = BigInt(maxTickets);
      state.demo.maxPerWallet = BigInt(maxPerWallet);
      state.demo.organizerRoyaltyPercent = BigInt(royalty);
      showToast("Demo event configuration updated!", "success");
      refreshDashboard();
      return;
    }

    try {
      setStatus("Updating on-chain event configuration...");
      const tx = await state.contract.configureEvent(
        name,
        days,
        priceWei,
        maxResaleWei,
        maxTickets,
        maxPerWallet,
        royalty
      );
      await tx.wait();
      setStatus("Event configuration updated on-chain!", "success");
      showToast("Event configuration saved!", "success");
      await refreshDashboard();
    } catch (err) {
      const msg = parseError(err);
      setStatus(msg, "error");
      showToast(msg, "error");
    }
  });
}

// Tabs
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const active = panel.id === `tab-${tabName}`;
    panel.classList.toggle("hidden", !active);
    panel.classList.toggle("active", active);
  });
}

// Event Listeners & Initialization
function bindEvents() {
  el.themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  el.connectBtn.addEventListener("click", () => connectWallet(false));
  el.refreshBtn.addEventListener("click", () => {
    if (state.mode === "demo" || state.contract) {
      refreshDashboard();
      showToast("On-chain data refreshed", "info", 2200);
    }
  });

  el.demoToggleBtn.addEventListener("click", () => enterDemoMode("attendee1"));
  el.heroDemoBtn.addEventListener("click", () => enterDemoMode("attendee1"));
  el.exitDemoBtn.addEventListener("click", exitDemoMode);
  el.demoWalletSelect.addEventListener("change", (e) => enterDemoMode(e.target.value));
  el.heroConnectLoadBtn.addEventListener("click", () => connectWallet(false));

  el.copyContractBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(state.contractAddress);
      showToast("Contract address copied", "success", 2000);
    } catch {
      showToast("Copy failed", "error");
    }
  });

  el.buyPrimaryBtn.addEventListener("click", handleBuyPrimary);

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Filters & sorting
  el.myTicketsFilter.addEventListener("change", renderTicketsAndMarket);
  el.marketSortSelect.addEventListener("change", renderTicketsAndMarket);
  el.registrySearchInput.addEventListener("input", renderOrganizerConsole);
  el.registryStatusFilter.addEventListener("change", renderOrganizerConsole);

  el.activityFilters.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.activityFilter = chip.dataset.filter;
    el.activityFilters.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
    renderActivityFeed();
  });

  // Delegated Ticket & Market Actions
  document.addEventListener("click", (e) => {
    const fillBtn = e.target.closest("[data-fill-price]");
    if (fillBtn) {
      const target = document.getElementById(fillBtn.dataset.target);
      if (target) target.value = fillBtn.dataset.fillPrice;
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;
    const id = Number(actionBtn.dataset.id);

    if (action === "show-pass") openPassModal(id);
    if (action === "list-resale") handleListResale(id, actionBtn);
    if (action === "buy-resale") handleBuyResale(id, actionBtn.dataset.price, actionBtn);
    if (action === "gate-checkin") handleVerifyCheckIn(id, actionBtn);
  });

  // Organizer Gate & Config
  el.verifyTicketIdInput.addEventListener("input", updateGatePreview);
  el.verifyGateBtn.addEventListener("click", () => handleVerifyCheckIn());
  el.scanQrCameraBtn.addEventListener("click", startQrScanner);
  el.stopScannerBtn.addEventListener("click", stopQrScanner);
  el.withdrawBtn.addEventListener("click", handleWithdrawTreasury);
  el.configureEventForm.addEventListener("submit", handleConfigureEvent);

  // Pass Modal
  el.closePassModalBtn.addEventListener("click", closePassModal);
  el.passModal.addEventListener("click", (e) => {
    if (e.target === el.passModal) closePassModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.passModal.classList.contains("hidden")) closePassModal();
  });
  el.copyPassPayloadBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(state.currentPassPayload);
      showToast("Gate verification payload copied", "success", 2200);
    } catch {
      showToast("Copy failed", "error");
    }
  });
  el.printPassBtn.addEventListener("click", () => window.print());

  // Wallet listeners
  if (window.ethereum) {
    window.ethereum.on("accountsChanged", () => {
      if (state.mode === "live") connectWallet();
    });
    window.ethereum.on("chainChanged", () => {
      if (state.mode === "live") connectWallet();
    });
  }
}

function init() {
  initTheme();
  bindEvents();
  fetchEthUsdRate();
  connectWallet(true);
}

init();
