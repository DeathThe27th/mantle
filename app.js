// ── DATA ──────────────────────────────────────────────────────────────────────

const PROTOCOLS = [
  {
    name: "mETH Protocol",
    slug: "mantle-lsd",
    category: "Liquid Staking",
    oneliner: "Stake ETH, get mETH, earn native Mantle yield.",
    description: "Mantle's flagship liquid staking protocol. Deposit ETH and receive mETH as a yield-bearing receipt token. One of the largest TVL drivers on the Mantle network.",
    url: "https://meth.mantle.xyz",
    twitter: "mETHProtocol",
    tags: ["mETH", "yield", "staking"],
    audited: true,
    launch: "2023",
  },
  {
    name: "Merchant Moe",
    slug: "merchant-moe",
    category: "DEX",
    oneliner: "Mantle's native DEX built on the Liquidity Book AMM.",
    description: "Built on Trader Joe's Liquidity Book model — concentrated liquidity with a bin-based architecture that enables more efficient swaps and tighter spreads on Mantle pairs.",
    url: "https://merchantmoe.com",
    twitter: "MerchantMoe_xyz",
    tags: ["swap", "AMM", "liquidity book"],
    audited: true,
    launch: "2023",
  },
  {
    name: "AGNI Finance",
    slug: "agni-finance",
    category: "DEX",
    oneliner: "Concentrated liquidity DEX modeled on Uniswap V3.",
    description: "Lets LPs deploy capital in tight price ranges for higher capital efficiency on Mantle token pairs. A strong alternative to Merchant Moe for range-based liquidity strategies.",
    url: "https://agni.finance",
    twitter: "AgniFinance",
    tags: ["swap", "v3", "concentrated liquidity"],
    audited: true,
    launch: "2023",
  },
  {
    name: "INIT Capital",
    slug: "init-capital",
    category: "Lending",
    oneliner: "Liquidity hook money market for composable DeFi strategies.",
    description: "Novel lending protocol with hooks that let other protocols plug in as liquidity sources. Enables one-click leveraged strategies by composing lend, borrow, and LP positions.",
    url: "https://app.init.capital",
    twitter: "INITCapital",
    tags: ["borrow", "lend", "hooks"],
    audited: true,
    launch: "2024",
  },
  {
    name: "Lendle",
    slug: "lendle",
    category: "Lending",
    oneliner: "Aave V2-fork lending market with MNT token incentives.",
    description: "Battle-tested Aave V2 architecture deployed natively on Mantle. Users supply and borrow blue-chip assets while earning LEND token rewards on top of base yields.",
    url: "https://lendle.xyz",
    twitter: "LendleFinance",
    tags: ["borrow", "lend", "MNT rewards"],
    audited: true,
    launch: "2023",
  },
  {
    name: "Aave V3",
    slug: "aave-v3-mantle",
    category: "Lending",
    oneliner: "The blue-chip DeFi lending protocol, live on Mantle.",
    description: "Aave's most advanced deployment brings eMode, isolation mode, and supply caps to Mantle. mETH is supported as collateral, enabling capital-efficient borrowing against staked ETH.",
    url: "https://app.aave.com",
    twitter: "AaveAave",
    tags: ["borrow", "lend", "blue-chip"],
    audited: true,
    launch: "2024",
  },
  {
    name: "Stargate Finance",
    slug: "stargate-finance",
    category: "Bridge",
    oneliner: "LayerZero-powered bridge for moving assets to and from Mantle.",
    description: "Unified liquidity bridge built on LayerZero. Move USDC, USDT, and ETH between Ethereum, Mantle, and 15+ other chains with guaranteed finality and deep liquidity pools.",
    url: "https://stargate.finance",
    twitter: "StargateFinance",
    tags: ["bridge", "cross-chain", "LayerZero"],
    audited: true,
    launch: "2023",
  },
  {
    name: "Odos",
    slug: "odos",
    category: "Aggregator",
    oneliner: "Smart order routing — best swap rates across all Mantle DEXes.",
    description: "Proprietary pathfinding splits orders across multiple pools simultaneously to minimise slippage. Frequently outperforms single-DEX routing by a meaningful margin on large trades.",
    url: "https://app.odos.xyz",
    twitter: "odosprotocol",
    tags: ["aggregator", "swap", "routing"],
    audited: true,
    launch: "2023",
  },
  {
    name: "Pendle Finance",
    slug: "pendle",
    category: "Yield",
    oneliner: "Tokenise and trade future mETH yield for fixed or leveraged returns.",
    description: "Splits yield-bearing tokens like mETH into principal and yield components. Lock in fixed rates, or take a leveraged position on yield direction — all on Mantle.",
    url: "https://app.pendle.finance",
    twitter: "pendle_fi",
    tags: ["fixed rate", "yield trading", "mETH"],
    audited: true,
    launch: "2024",
  },
  {
    name: "Aurelius",
    slug: "aurelius",
    category: "Lending",
    oneliner: "Isolated lending pools for long-tail Mantle assets.",
    description: "Risk-isolated lending markets allow long-tail and volatile tokens to be used as collateral without exposing the broader protocol. Built for Mantle's newer ecosystem tokens.",
    url: "https://aurelius.finance",
    twitter: "AureliusFinance",
    tags: ["isolated markets", "borrow", "lend"],
    audited: false,
    launch: "2024",
  },
  {
    name: "KTX Finance",
    slug: "ktx-finance",
    category: "Perps",
    oneliner: "Perpetual DEX with up to 50x leverage on major assets.",
    description: "GLP-style perpetual exchange on Mantle. Traders access BTC, ETH and more with leverage while LPs earn a share of trading fees by acting as the counterparty.",
    url: "https://ktx.finance",
    twitter: "KTXfinance",
    tags: ["perps", "leverage", "GLP model"],
    audited: true,
    launch: "2023",
  },
  {
    name: "FusionX",
    slug: "fusionx-finance-v3",
    category: "DEX",
    oneliner: "Early Mantle DEX with V2 and V3 pools and MNT liquidity mining.",
    description: "One of the earliest DEXes on Mantle, offering both classic V2 stable pools and V3 concentrated liquidity. Ongoing MNT liquidity mining makes it attractive for yield-seeking LPs.",
    url: "https://fusionx.finance",
    twitter: "FusionXfinance",
    tags: ["swap", "V2", "V3", "MNT mining"],
    audited: true,
    launch: "2023",
  },
];

const CATEGORIES = ["All", "DEX", "Lending", "Liquid Staking", "Bridge", "Aggregator", "Yield", "Perps"];

const CAT_COLORS = {
  "DEX":            "#4da6ff",
  "Lending":        "#ff8c4d",
  "Liquid Staking": "#4dff91",
  "Bridge":         "#b57aff",
  "Aggregator":     "#ffd24d",
  "Yield":          "#ff6eb4",
  "Perps":          "#ff5f5f",
};

// ── HELPERS ──────────────────────────────────────────────────────────────────

function fmt(v) {
  if (!v || v === 0) return "—";
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
  if (v >= 1e3) return `$${(v / 1e3).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ── STATE ─────────────────────────────────────────────────────────────────────

const state = {
  tvl: {},
  chainTvl: null,
  chainChange: null,
  loading: true,
  search: "",
  category: "All",
  sort: "default",
};

// ── TVL FETCH ─────────────────────────────────────────────────────────────────

async function fetchTVL() {
  // Individual protocol TVLs
  await Promise.all(
    PROTOCOLS.map(async (p) => {
      try {
        const r = await fetch(`https://api.llama.fi/tvl/${p.slug}`);
        if (r.ok) {
          const v = await r.json();
          state.tvl[p.slug] = typeof v === "number" ? v : 0;
        }
      } catch { state.tvl[p.slug] = 0; }
    })
  );

  // Chain-level TVL
  try {
    const r = await fetch("https://api.llama.fi/v2/chains");
    if (r.ok) {
      const chains = await r.json();
      const m = chains.find((c) => c.name?.toLowerCase() === "mantle");
      if (m) {
        state.chainTvl = m.tvl;
        state.chainChange = m.change_1d ?? null;
      }
    }
  } catch {}

  state.loading = false;
  updateAll();
  showLive();
}

// ── RENDER ────────────────────────────────────────────────────────────────────

function getFiltered() {
  let list = PROTOCOLS.filter((p) => {
    const catMatch = state.category === "All" || p.category === state.category;
    const q = state.search.toLowerCase().trim();
    const searchMatch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.oneliner.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q);
    return catMatch && searchMatch;
  });

  if (state.sort === "tvl-desc") list = [...list].sort((a, b) => (state.tvl[b.slug] || 0) - (state.tvl[a.slug] || 0));
  if (state.sort === "tvl-asc")  list = [...list].sort((a, b) => (state.tvl[a.slug] || 0) - (state.tvl[b.slug] || 0));

  return list;
}

function updateAll() {
  renderStats();
  renderCatBar();
  renderGrid();
  renderResultsMeta();
}

function renderStats() {
  const filtered = getFiltered();
  const filteredTvl = filtered.reduce((s, p) => s + (state.tvl[p.slug] || 0), 0);
  const auditedCount = PROTOCOLS.filter((p) => p.audited).length;

  // Chain TVL
  const chainEl = document.getElementById("stat-chain-tvl");
  if (chainEl) chainEl.textContent = state.loading ? "···" : fmt(state.chainTvl);

  const changeEl = document.getElementById("stat-chain-change");
  if (changeEl && state.chainChange != null) {
    const sign = state.chainChange >= 0 ? "+" : "";
    changeEl.textContent = `${sign}${state.chainChange.toFixed(1)}% 24h`;
    changeEl.style.color = state.chainChange >= 0 ? "rgba(77,255,145,0.7)" : "rgba(255,95,95,0.7)";
  }

  // Protocols count
  const countEl = document.getElementById("stat-count");
  if (countEl) countEl.textContent = PROTOCOLS.length;

  const auditedEl = document.getElementById("stat-audited");
  if (auditedEl) auditedEl.textContent = `${auditedCount} audited`;

  // Filtered TVL
  const filtEl = document.getElementById("stat-filtered-tvl");
  if (filtEl) filtEl.textContent = state.loading ? "···" : fmt(filteredTvl);

  const filtCountEl = document.getElementById("stat-filtered-count");
  if (filtCountEl) filtCountEl.textContent = `${filtered.length} showing`;
}

function renderCatBar() {
  const bar = document.getElementById("cat-bar");
  if (!bar) return;
  bar.innerHTML = "";

  Object.entries(CAT_COLORS).forEach(([name, color]) => {
    const count = PROTOCOLS.filter((p) => p.category === name).length;
    const catTvl = PROTOCOLS.filter((p) => p.category === name).reduce((s, p) => s + (state.tvl[p.slug] || 0), 0);
    const active = state.category === name;

    const el = document.createElement("div");
    el.className = "cat-item" + (active ? " active" : "");
    el.style.setProperty("--item-color", color);

    el.innerHTML = `
      <div class="cat-count">${count}</div>
      <div class="cat-name">${name}</div>
      ${!state.loading && catTvl > 0 ? `<div class="cat-tvl">${fmt(catTvl)}</div>` : ""}
    `;

    el.addEventListener("click", () => {
      state.category = active ? "All" : name;
      renderCatBar();
      renderPills();
      renderGrid();
      renderResultsMeta();
      renderStats();
    });

    bar.appendChild(el);
  });
}

function renderPills() {
  const container = document.getElementById("pills");
  if (!container) return;
  container.innerHTML = "";

  CATEGORIES.forEach((c) => {
    const count = c === "All" ? PROTOCOLS.length : PROTOCOLS.filter((p) => p.category === c).length;
    const active = state.category === c;
    const color = CAT_COLORS[c];

    const btn = document.createElement("button");
    btn.className = "pill" + (active ? " active" : "");

    if (active && color) {
      btn.style.background = hexToRgba(color, 0.1);
      btn.style.borderColor = hexToRgba(color, 0.35);
      btn.style.color = color;
    }

    btn.innerHTML = `${c}${c !== "All" ? `<span class="pill-count">${count}</span>` : ""}`;

    btn.addEventListener("click", () => {
      state.category = c;
      renderPills();
      renderCatBar();
      renderGrid();
      renderResultsMeta();
      renderStats();
    });

    container.appendChild(btn);
  });
}

function renderGrid() {
  const grid = document.getElementById("grid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = getFiltered();

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-title">No results</div>
        <div class="empty-state-sub">Try a different search or category filter.</div>
      </div>
    `;
    return;
  }

  filtered.forEach((p, i) => {
    const tvlVal = state.tvl[p.slug];
    const color = CAT_COLORS[p.category] || "#4dff91";
    const tvlLoaded = !state.loading;

    const card = document.createElement("div");
    card.className = "card";
    card.style.setProperty("--card-accent", color);
    card.style.animationDelay = `${i * 0.04}s`;

    card.innerHTML = `
      <div class="card-accent-bar" style="background: linear-gradient(90deg, ${color}90, ${color}20);"></div>
      <div class="card-body">

        <div class="card-header">
          <div class="card-header-left">
            <div class="card-name-row">
              <span class="card-name">${p.name}</span>
              ${p.audited ? `<span class="audited-badge">Audited</span>` : ""}
            </div>
            <span class="cat-badge" style="
              color: ${color};
              background: ${hexToRgba(color, 0.1)};
              border-color: ${hexToRgba(color, 0.3)};
            ">${p.category}</span>
          </div>

          <div class="tvl-box">
            <div class="tvl-label">TVL</div>
            <div class="tvl-value ${tvlLoaded ? "loaded" : ""}" data-slug="${p.slug}">
              ${tvlLoaded ? fmt(tvlVal) : "···"}
            </div>
          </div>
        </div>

        <p class="card-oneliner">${p.oneliner}</p>
        <p class="card-desc">${p.description}</p>

        <div class="card-tags">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          <span class="card-launch">Est. ${p.launch}</span>
        </div>

        <div class="card-footer">
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="card-link-primary">
            Launch App &nearr;
          </a>
          <a href="https://twitter.com/${p.twitter}" target="_blank" rel="noopener noreferrer" class="card-link-secondary">
            @${p.twitter}
          </a>
        </div>

      </div>
    `;

    grid.appendChild(card);
  });
}

function renderResultsMeta() {
  const filtered = getFiltered();
  const el = document.getElementById("results-count");
  if (!el) return;

  const filteredTvl = filtered.reduce((s, p) => s + (state.tvl[p.slug] || 0), 0);
  const tvlPart = !state.loading && filteredTvl > 0 ? ` &mdash; ${fmt(filteredTvl)} combined TVL` : "";

  el.innerHTML = `Showing <strong class="accent">${filtered.length}</strong> of ${PROTOCOLS.length} protocols${tvlPart}`;
}

function showLive() {
  const spinner = document.getElementById("loading-indicator");
  const live = document.getElementById("live-status");
  if (spinner) spinner.classList.add("hidden");
  if (live) live.classList.remove("hidden");
}

// ── INIT ──────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  // Initial render (before TVL loads)
  renderPills();
  renderCatBar();
  renderGrid();
  renderResultsMeta();

  // Search
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGrid();
      renderResultsMeta();
      renderStats();
    });
  }

  // Sort
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderGrid();
    });
  }

  // Fetch live TVL
  fetchTVL();
});
