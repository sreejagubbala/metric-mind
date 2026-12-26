/* MetricMind — hosted demo behaviour.
 * Answers, charts and findings are computed in the browser from
 * window.METRICMIND_DATA (website/data.js), built from the real dataset.
 */
(function () {
  "use strict";

  const D = window.METRICMIND_DATA;
  if (!D) return;
  const S = D.summary;

  /* ---------- theme colours ---------- */
  const C = {
    ink: "#101828",
    green: "#0E7A5F",
    terracotta: "#D97757",
    gold: "#E3A008",
    blue: "#3B6EA5",
    sage: "#8A9A5B",
    violet: "#7A6FA8",
    slate: "#64748B",
    greenTint: "rgba(14, 122, 95, 0.08)",
    terraTint: "rgba(217, 119, 87, 0.10)",
  };
  const PALETTE = [C.green, C.blue, C.terracotta, C.gold, C.sage, C.violet, "#B45309", C.slate, "#0F766E", "#9A3412", "#475569", "#CA8A04"];

  /* ---------- formatting ---------- */
  const fmtMoney = (v) =>
    (v < 0 ? "-" : "") +
    "$" +
    Math.abs(Number(v)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = (v) => Number(v).toLocaleString("en-US");
  const fmtPct = (v) => Number(v).toFixed(2) + "%";
  const share = (part, whole) => ((part / whole) * 100).toFixed(1) + "%";
  const top = (arr, key) => [...arr].sort((a, b) => b[key] - a[key]);

  function fmtCompact(v) {
    const n = Number(v);
    const abs = Math.abs(n);
    const sign = n < 0 ? "-" : "";
    if (abs >= 1000000) return sign + "$" + (abs / 1000000).toFixed(2) + "M";
    if (abs >= 1000) return sign + "$" + Math.round(abs / 1000) + "K";
    return sign + "$" + Math.round(abs);
  }
  function formatValue(v, type) {
    if (type === "int") return fmtInt(v);
    if (type === "percent") return Number(v).toFixed(1) + "%";
    return fmtMoney(v);
  }
  function formatTick(v, type) {
    if (type === "percent") return Number(v).toFixed(0) + "%";
    if (type === "int") return fmtInt(v);
    return fmtCompact(v);
  }
  function truncate(text, max) {
    const t = String(text);
    return t.length > max ? t.slice(0, max - 1).trimEnd() + "…" : t;
  }

  /* ---------- KPI cards ---------- */
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("kpiSales", fmtMoney(S.total_sales));
  setText("kpiProfit", fmtMoney(S.total_profit));
  setText("kpiMargin", fmtPct(S.profit_margin));
  setText("kpiOrders", fmtInt(S.total_orders));
  setText("kpiQuantity", fmtInt(S.total_quantity));
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- top bar state ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- chart helpers ---------- */
  function makeChart(canvas, spec) {
    if (!window.Chart) {
      const note = document.createElement("p");
      note.textContent = "The chart library did not load. The numbers are in the text.";
      canvas.parentNode.appendChild(note);
      return null;
    }
    if (window.Chart) {
      window.Chart.defaults.font.family = "'Inter', system-ui, 'Segoe UI', sans-serif";
      window.Chart.defaults.font.size = 11;
      window.Chart.defaults.color = "#667085";
    }
    const circular = spec.type === "doughnut" || spec.type === "pie";
    const valueType = spec.valueType || "money";
    const datasets = spec.datasets.map((ds) => {
      const base = {
        label: ds.label,
        data: ds.data,
        backgroundColor: ds.backgroundColor || ds.color || PALETTE,
        borderColor: ds.borderColor || "transparent",
        borderWidth: ds.borderWidth != null ? ds.borderWidth : spec.type === "line" ? 3 : 0,
        borderRadius: ds.borderRadius != null ? ds.borderRadius : spec.type === "bar" ? 4 : 0,
        tension: ds.tension != null ? ds.tension : 0.35,
        fill: ds.fill || false,
        pointRadius: ds.pointRadius != null ? ds.pointRadius : spec.type === "line" ? 0 : 3,
        pointHoverRadius: 5,
        pointBackgroundColor: ds.pointBackgroundColor || ds.borderColor || ds.color,
      };
      if (spec.type === "line") {
        base.pointBackgroundColor = ds.pointBackgroundColor || ds.borderColor || ds.color;
        base.pointBorderWidth = 0;
      }
      return base;
    });

    const showLegend = spec.legend === true || circular || datasets.length > 1;
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: spec.horizontal ? "y" : "x",
      interaction: circular ? { intersect: true, mode: "nearest" } : { intersect: false, mode: "index" },
      plugins: {
        legend: {
          display: showLegend,
          position: "bottom",
          labels: { color: "#3B4657", usePointStyle: true, boxWidth: 9, boxHeight: 9, padding: 16, font: { size: 12 } },
        },
        tooltip: {
          backgroundColor: C.ink,
          borderColor: C.ink,
          borderWidth: 1,
          titleColor: "#FFFFFF",
          bodyColor: "#E4E7EC",
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              if (spec.type === "scatter") {
                return "Sales " + fmtMoney(ctx.parsed.x) + " · Profit " + fmtMoney(ctx.parsed.y);
              }
              const label = ctx.dataset.label ? ctx.dataset.label + ": " : circular ? ctx.label + ": " : "";
              let out;
              if (circular) {
                out = label + formatValue(ctx.parsed, valueType);
                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                out += " (" + ((ctx.parsed / total) * 100).toFixed(1) + "%)";
              } else {
                const value = ctx.parsed[spec.horizontal ? "x" : "y"];
                out = label + formatValue(value, valueType);
              }
              return out;
            },
          },
        },
      },
    };

    if (circular) {
      options.cutout = "62%";
    } else {
      const valueAxisTicks = {
        color: "#667085",
        font: { size: 11 },
        callback: (v) => formatTick(v, valueType),
      };
      const labelAxisTicks = (values, truncateAt) => ({
        color: "#667085",
        font: { size: 11 },
        maxRotation: spec.type === "line" ? 0 : 40,
        autoSkip: spec.type === "line",
        maxTicksLimit: 12,
        callback: function (value) {
          const text = values ? values[value] != null ? values[value] : value : this.getLabelForValue(value);
          return truncateAt ? truncate(text, truncateAt) : text;
        },
      });

      const x = {
        grid: { display: false },
        border: { display: false },
        ticks: spec.horizontal ? valueAxisTicks : labelAxisTicks(spec.labels, spec.truncateLabels),
      };
      const y = {
        beginAtZero: true,
        grid: { color: "rgba(16, 24, 40, 0.07)" },
        border: { display: false },
        ticks: spec.horizontal ? labelAxisTicks(spec.labels, spec.truncateLabels) : valueAxisTicks,
      };
      if (spec.type === "scatter") {
        x.grid = { color: "rgba(16, 24, 40, 0.07)" };
        x.title = { display: true, text: "Sales ($)", color: "#667085", font: { size: 11 } };
        y.title = { display: true, text: "Profit ($)", color: "#667085", font: { size: 11 } };
      }
      if (spec.horizontal) {
        y.grid = { display: false };
        x.beginAtZero = true;
      }
      options.scales = { x, y };
    }

    return new Chart(canvas, { type: spec.type, data: { labels: spec.labels, datasets }, options });
  }

  /* ---------- analytics charts ---------- */
  function buildAnalyticsCharts() {
    const regions = top(D.regions, "sales");
    const regionProfit = top(D.regions, "profit");
    const categoriesSales = top(D.categories, "sales");
    const categoriesProfit = top(D.categories, "profit");
    const categoriesOrders = top(D.categories, "orders");
    const segments = top(D.segments, "sales");
    const customers = D.top_customers;
    const products = D.top_products;

    const renderers = {
      regionSales: (c) =>
        makeChart(c, {
          type: "bar",
          labels: regions.map((r) => r.name),
          datasets: [{ label: "Sales", data: regions.map((r) => r.sales), backgroundColor: [C.green, C.blue, C.terracotta, C.gold] }],
          valueType: "money",
        }),
      regionProfit: (c) =>
        makeChart(c, {
          type: "bar",
          labels: regionProfit.map((r) => r.name),
          datasets: [{ label: "Profit", data: regionProfit.map((r) => r.profit), backgroundColor: regionProfit.map((r) => (r.profit < 0 ? C.terracotta : C.green)) }],
          valueType: "money",
        }),
      categorySales: (c) =>
        makeChart(c, {
          type: "doughnut",
          labels: categoriesSales.map((r) => r.name),
          datasets: [{ label: "Sales", data: categoriesSales.map((r) => r.sales), backgroundColor: [C.green, C.terracotta, C.gold], borderColor: "#ffffff", borderWidth: 3 }],
          valueType: "money",
        }),
      categoryProfit: (c) =>
        makeChart(c, {
          type: "bar",
          labels: categoriesProfit.map((r) => r.name),
          datasets: [{ label: "Profit", data: categoriesProfit.map((r) => r.profit), backgroundColor: [C.green, C.blue, C.gold] }],
          valueType: "money",
        }),
      monthly: (c) =>
        makeChart(c, {
          type: "line",
          labels: D.monthly.map((m) => m.label),
          datasets: [
            { label: "Sales", data: D.monthly.map((m) => m.sales), borderColor: C.green, backgroundColor: C.greenTint, fill: true, pointRadius: 0 },
            { label: "Profit", data: D.monthly.map((m) => m.profit), borderColor: C.terracotta, backgroundColor: C.terraTint, fill: true, pointRadius: 0 },
          ],
          valueType: "money",
          legend: true,
        }),
      segment: (c) =>
        makeChart(c, {
          type: "doughnut",
          labels: segments.map((r) => r.name),
          datasets: [{ label: "Sales", data: segments.map((r) => r.sales), backgroundColor: [C.green, C.blue, C.terracotta], borderColor: "#ffffff", borderWidth: 3 }],
          valueType: "money",
        }),
      categoryOrders: (c) =>
        makeChart(c, {
          type: "bar",
          labels: categoriesOrders.map((r) => r.name),
          datasets: [{ label: "Orders", data: categoriesOrders.map((r) => r.orders), backgroundColor: [C.gold, C.green, C.blue] }],
          valueType: "int",
        }),
      topCustomers: (c) =>
        makeChart(c, {
          type: "bar",
          horizontal: true,
          labels: customers.map((r) => r.name + " (" + r.id + ")"),
          datasets: [{ label: "Sales", data: customers.map((r) => r.sales), backgroundColor: C.green }],
          valueType: "money",
          truncateLabels: 26,
        }),
      topProducts: (c) =>
        makeChart(c, {
          type: "bar",
          horizontal: true,
          labels: products.map((r) => r.name),
          datasets: [{ label: "Sales", data: products.map((r) => r.sales), backgroundColor: C.blue }],
          valueType: "money",
          truncateLabels: 30,
        }),
      discount: (c) =>
        makeChart(c, {
          type: "bar",
          labels: D.discount_bands.map((b) => b.band),
          datasets: [{ label: "Profit", data: D.discount_bands.map((b) => b.profit), backgroundColor: D.discount_bands.map((b) => (b.profit < 0 ? C.terracotta : C.green)) }],
          valueType: "money",
        }),
      scatter: (c) =>
        makeChart(c, {
          type: "scatter",
          labels: D.scatter.map((p) => p.sales),
          datasets: [{ label: "Order lines", data: D.scatter.map((p) => ({ x: p.sales, y: p.profit })), backgroundColor: "rgba(14, 122, 95, 0.5)", borderColor: "rgba(14, 122, 95, 0.85)" }],
          valueType: "money",
        }),
    };

    const canvases = document.querySelectorAll("canvas[data-chart]");
    const draw = (canvas) => {
      const name = canvas.dataset.chart;
      if (!name || canvas.dataset.done || !renderers[name]) return;
      canvas.dataset.done = "1";
      renderers[name](canvas);
    };

    if (!("IntersectionObserver" in window)) {
      canvases.forEach(draw);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          draw(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "140px 0px" }
    );
    canvases.forEach((c) => io.observe(c));
  }

  /* ---------- findings ---------- */
  function buildFindings() {
    const host = document.getElementById("findings");
    if (!host) return;
    const regions = top(D.regions, "sales");
    const topRegion = regions[0];
    const catProfit = top(D.categories, "profit");
    const topProfitCat = catProfit[0];
    const lowMarginCat = [...D.categories].sort((a, b) => a.margin - b.margin)[0];
    const segments = top(D.segments, "sales");
    const modes = top(D.ship_modes, "sales");
    const bestSalesMonth = top(D.monthly, "sales")[0];
    const worstProfitMonth = [...D.monthly].sort((a, b) => a.profit - b.profit)[0];
    const badBands = D.discount_bands.filter((b) => parseInt(b.band, 10) > 20);
    const badProfit = badBands.reduce((a, b) => a + b.profit, 0);
    const zeroBand = D.discount_bands.find((b) => parseInt(b.band, 10) === 0);
    const worstSubs = [...D.sub_categories].sort((a, b) => a.profit - b.profit).slice(0, 2);

    const items = [
      {
        kicker: "Regional leader",
        title: fmtMoney(topRegion.sales),
        body:
          "<b>" + topRegion.name + "</b> brings " + share(topRegion.sales, S.total_sales) + " of all sales at a " +
          topRegion.margin + "% margin. <b>" + regions[1].name + "</b> is second with " + fmtMoney(regions[1].sales) + ".",
      },
      {
        kicker: "Profit engine",
        title: topProfitCat.name + " · " + topProfitCat.margin + "%",
        body:
          "<b>" + topProfitCat.name + "</b> sells " + fmtMoney(topProfitCat.sales) + " and earns " + fmtMoney(topProfitCat.profit) +
          " profit. <b>" + lowMarginCat.name + "</b> sells " + fmtMoney(lowMarginCat.sales) + " but keeps only " + fmtMoney(lowMarginCat.profit) +
          " (" + lowMarginCat.margin + "%).",
      },
      {
        kicker: "Discount warning",
        title: fmtMoney(badProfit),
        body:
          "Every discount band above 20% loses money in total. Lines with no discount earn " + fmtMoney(zeroBand.profit) +
          ". Across the dataset, " + fmtInt(S.loss_lines) + " order lines lost " + fmtMoney(Math.abs(S.loss_total)) + ".",
      },
      {
        kicker: "Seasonality",
        title: bestSalesMonth.label,
        body:
          "<b>" + bestSalesMonth.label + "</b> is the strongest month with " + fmtMoney(bestSalesMonth.sales) +
          " in sales. The weakest profit month is <b>" + worstProfitMonth.label + "</b> at " + fmtMoney(worstProfitMonth.profit) + ".",
      },
      {
        kicker: "Customer mix",
        title: segments[0].name + " · " + share(segments[0].sales, S.total_sales),
        body:
          "<b>" + segments[0].name + "</b> is the largest segment at " + fmtMoney(segments[0].sales) + ". " +
          segments[1].name + " adds " + fmtMoney(segments[1].sales) + " and " + segments[2].name + " adds " + fmtMoney(segments[2].sales) + ".",
      },
      {
        kicker: "Shipping",
        title: modes[0].name + " · " + share(modes[0].sales, S.total_sales),
        body:
          "<b>" + modes[0].name + "</b> carries " + fmtMoney(modes[0].sales) + " of sales across " + fmtInt(modes[0].orders) +
          " orders. Watch the loss makers: " + worstSubs[0].name + " (profit " + fmtMoney(worstSubs[0].profit) + ") and " + worstSubs[1].name + " (profit " + fmtMoney(worstSubs[1].profit) + ").",
      },
    ];

    host.innerHTML = items
      .map(
        (item, i) =>
          '<article class="finding"><div class="finding-top"><span class="finding-no">' + String(i + 1).padStart(2, "0") +
          '</span><span class="finding-kicker">' + item.kicker + '</span></div><h3>' + item.title + "</h3><p>" + item.body + "</p></article>"
      )
      .join("");
  }

  /* ---------- Ask MetricMind ---------- */
  const chatLog = document.getElementById("chatLog");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatSend = document.getElementById("chatSend");
  let busy = false;

  function barSpec(labels, data, opts) {
    opts = opts || {};
    return {
      type: opts.type || "bar",
      horizontal: !!opts.horizontal,
      labels,
      datasets: [
        {
          label: opts.label || "Sales",
          data,
          backgroundColor: opts.colors || (opts.horizontal ? C.green : PALETTE),
          borderColor: opts.colors || C.green,
        },
      ],
      valueType: opts.valueType || "money",
      truncateLabels: opts.truncateLabels || 0,
    };
  }

  function answerTotalSales() {
    return {
      html:
        "<p>Total sales are <b>" + fmtMoney(S.total_sales) + "</b> across <b>" + fmtInt(S.order_lines) +
        "</b> order lines from " + S.date_start + " to " + S.date_end + ". That is <b>" + fmtInt(S.total_orders) +
        "</b> unique orders at an average of <b>" + fmtMoney(S.avg_order_value) + "</b> per order.</p>",
    };
  }

  function answerTotalProfit() {
    return {
      html:
        "<p>Total profit is <b>" + fmtMoney(S.total_profit) + "</b>, a profit margin of <b>" + fmtPct(S.profit_margin) +
        "</b>. Profit comes from " + fmtInt(S.total_quantity) + " items sold. " + fmtInt(S.loss_lines) +
        " order lines lost money, for a total loss of <b>" + fmtMoney(Math.abs(S.loss_total)) + "</b>.</p>",
    };
  }

  function answerMargin() {
    const regions = top(D.regions, "margin");
    return {
      html:
        "<p>The overall profit margin is <b>" + fmtPct(S.profit_margin) + "</b>. <b>" + regions[0].name + "</b> has the best regional margin at <b>" +
        regions[0].margin + "%</b>. <b>" + regions[regions.length - 1].name + "</b> has the lowest at <b>" + regions[regions.length - 1].margin + "%</b>.</p>",
      chart: barSpec(regions.map((r) => r.name), regions.map((r) => r.margin), { label: "Profit margin", valueType: "percent", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerRegion(q) {
    const regions = top(D.regions, "sales");
    if (/margin/.test(q)) return answerMargin();
    if (/profit/.test(q)) {
      const byProfit = top(D.regions, "profit");
      return {
        html:
          "<p><b>" + byProfit[0].name + "</b> earns the most profit: <b>" + fmtMoney(byProfit[0].profit) + "</b> at a " + byProfit[0].margin +
          "% margin. It also has the highest profit per order (" + fmtMoney(byProfit[0].profit / byProfit[0].orders) + "). <b>" +
          byProfit[byProfit.length - 1].name + "</b> is last with " + fmtMoney(byProfit[byProfit.length - 1].profit) + ".</p>",
        chart: barSpec(byProfit.map((r) => r.name), byProfit.map((r) => r.profit), { label: "Profit", colors: [C.green, C.blue, C.terracotta, C.gold] }),
      };
    }
    return {
      html:
        "<p><b>" + regions[0].name + "</b> leads with <b>" + fmtMoney(regions[0].sales) + "</b> — " + share(regions[0].sales, S.total_sales) +
        " of total sales. " + regions[1].name + " follows with " + fmtMoney(regions[1].sales) + " (" + share(regions[1].sales, S.total_sales) + ").</p>",
      chart: barSpec(regions.map((r) => r.name), regions.map((r) => r.sales), { label: "Sales", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerCategory(q) {
    if (/profit/.test(q)) {
      const rows = top(D.categories, "profit");
      return {
        html:
          "<p><b>" + rows[0].name + "</b> generates the highest profit: <b>" + fmtMoney(rows[0].profit) + "</b> (" + rows[0].margin +
          "% margin). " + rows[1].name + " earns " + fmtMoney(rows[1].profit) + " and " + rows[2].name + " earns " + fmtMoney(rows[2].profit) +
          " (" + rows[2].margin + "% margin).</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", colors: [C.green, C.blue, C.gold] }),
      };
    }
    if (/order/.test(q)) {
      const rows = top(D.categories, "orders");
      return {
        html:
          "<p><b>" + rows[0].name + "</b> appears in the most orders: <b>" + fmtInt(rows[0].orders) + "</b>. " + rows[1].name + " appears in " +
          fmtInt(rows[1].orders) + " orders and " + rows[2].name + " in " + fmtInt(rows[2].orders) + ". An order with items from two categories counts in both.</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.orders), { label: "Orders", valueType: "int", colors: [C.gold, C.green, C.blue] }),
      };
    }
    const rows = top(D.categories, "sales");
    return {
      html:
        "<p><b>" + rows[0].name + "</b> has the highest sales: <b>" + fmtMoney(rows[0].sales) + "</b> (" + share(rows[0].sales, S.total_sales) +
        "). " + rows[1].name + " follows with " + fmtMoney(rows[1].sales) + " and " + rows[2].name + " with " + fmtMoney(rows[2].sales) + ".</p>",
      chart: {
        type: "doughnut",
        labels: rows.map((r) => r.name),
        datasets: [{ label: "Sales", data: rows.map((r) => r.sales), backgroundColor: [C.green, C.terracotta, C.gold], borderColor: "#ffffff", borderWidth: 3 }],
        valueType: "money",
      },
    };
  }

  function answerSubCategory(q) {
    if (/lowest|least|loss|negative|worst/.test(q)) {
      const rows = [...D.sub_categories].sort((a, b) => a.profit - b.profit).slice(0, 10);
      const losers = rows.filter((r) => r.profit < 0);
      return {
        html:
          "<p>" + (losers.length ? "<b>" + losers[0].name + "</b> has the lowest profit: <b>" + fmtMoney(losers[0].profit) + "</b>. " : "") +
          "Loss-making sub-categories: " + D.sub_categories.filter((r) => r.profit < 0).map((r) => "<b>" + r.name + "</b> (" + fmtMoney(r.profit) + ")").join(", ") + ".</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", colors: rows.map((r) => (r.profit < 0 ? C.terracotta : C.green)), horizontal: true, truncateLabels: 22 }),
      };
    }
    const rows = top(D.sub_categories, "sales").slice(0, 10);
    const best = rows[0];
    const bestProfit = top(D.sub_categories, "profit")[0];
    return {
      html:
        "<p><b>" + best.name + "</b> is the top sub-category with <b>" + fmtMoney(best.sales) + "</b> in sales. " + bestProfit.name +
        " is the most profitable sub-category at " + fmtMoney(bestProfit.profit) + " profit.</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 22 }),
    };
  }

  function answerSegment() {
    const rows = top(D.segments, "sales");
    return {
      html:
        "<p><b>" + rows[0].name + "</b> is the largest segment with <b>" + fmtMoney(rows[0].sales) + "</b> (" + share(rows[0].sales, S.total_sales) +
        " of sales). " + rows[1].name + " brings " + fmtMoney(rows[1].sales) + " (" + share(rows[1].sales, S.total_sales) + ") and " + rows[2].name + " brings " +
        fmtMoney(rows[2].sales) + " (" + share(rows[2].sales, S.total_sales) + ").</p>",
      chart: {
        type: "doughnut",
        labels: rows.map((r) => r.name),
        datasets: [{ label: "Sales", data: rows.map((r) => r.sales), backgroundColor: [C.green, C.blue, C.terracotta], borderColor: "#ffffff", borderWidth: 3 }],
        valueType: "money",
      },
    };
  }

  function answerShipping(q) {
    if (/profit/.test(q)) {
      const byProfit = top(D.ship_modes, "profit");
      return {
        html:
          "<p><b>" + byProfit[0].name + "</b> generates the most profit: <b>" + fmtMoney(byProfit[0].profit) + "</b>. " + byProfit[1].name +
          " earns " + fmtMoney(byProfit[1].profit) + ", " + byProfit[2].name + " earns " + fmtMoney(byProfit[2].profit) + " and " + byProfit[3].name +
          " earns " + fmtMoney(byProfit[3].profit) + ".</p>",
        chart: barSpec(byProfit.map((r) => r.name), byProfit.map((r) => r.profit), { label: "Profit", colors: [C.green, C.blue, C.terracotta, C.gold] }),
      };
    }
    const byOrders = top(D.ship_modes, "orders");
    return {
      html:
        "<p><b>" + byOrders[0].name + "</b> is used the most: <b>" + fmtInt(byOrders[0].orders) + "</b> orders (" + share(byOrders[0].orders, S.total_orders) +
        ") and " + fmtMoney(byOrders[0].sales) + " in sales. Same Day is the least used at " + fmtInt(byOrders[byOrders.length - 1].orders) + " orders.</p>",
      chart: barSpec(byOrders.map((r) => r.name), byOrders.map((r) => r.orders), { label: "Orders", valueType: "int", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerState(q) {
    const bySales = D.states.slice(0, 10);
    if (/profit/.test(q)) {
      const byProfit = [...D.states].sort((a, b) => b.profit - a.profit).slice(0, 10);
      const worst = [...D.states].sort((a, b) => a.profit - b.profit)[0];
      return {
        html:
          "<p><b>" + byProfit[0].name + "</b> is the most profitable state with <b>" + fmtMoney(byProfit[0].profit) + "</b>. " + byProfit[1].name +
          " earns " + fmtMoney(byProfit[1].profit) + ". <b>" + worst.name + "</b> has the biggest loss: " + fmtMoney(worst.profit) + ".</p>",
        chart: barSpec(byProfit.map((r) => r.name), byProfit.map((r) => r.profit), { label: "Profit", colors: byProfit.map((r) => (r.profit < 0 ? C.terracotta : C.green)), horizontal: true, truncateLabels: 18 }),
      };
    }
    return {
      html:
        "<p><b>" + bySales[0].name + "</b> has the highest sales: <b>" + fmtMoney(bySales[0].sales) + "</b>. " + bySales[1].name + " follows with " +
        fmtMoney(bySales[1].sales) + " and " + bySales[2].name + " with " + fmtMoney(bySales[2].sales) + ".</p>",
      chart: barSpec(bySales.map((r) => r.name), bySales.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 18 }),
    };
  }

  function answerCity() {
    const rows = D.cities.slice(0, 10);
    return {
      html:
        "<p><b>" + rows[0].name + "</b> has the highest sales of any city: <b>" + fmtMoney(rows[0].sales) + "</b>. " + rows[1].name + " is next with " +
        fmtMoney(rows[1].sales) + ".</p>",
      chart: barSpec(rows.map((r) => r.name + ", " + r.orders + " orders"), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerCustomers(q) {
    if (/profit/.test(q)) {
      const rows = D.top_customers_profit;
      return {
        html:
          "<p><b>" + rows[0].name + "</b> generated the highest profit: <b>" + fmtMoney(rows[0].profit) + "</b> from " + fmtMoney(rows[0].sales) +
          " in sales. " + rows[1].name + " follows with " + fmtMoney(rows[1].profit) + ".</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", horizontal: true, truncateLabels: 20 }),
      };
    }
    const rows = D.top_customers;
    return {
      html:
        "<p><b>" + rows[0].name + "</b> is the top customer with <b>" + fmtMoney(rows[0].sales) + "</b> in sales across " + fmtInt(rows[0].orders) +
        " orders. " + rows[1].name + " is second with " + fmtMoney(rows[1].sales) + ".</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerProducts(q) {
    if (/profit/.test(q)) {
      const rows = top(D.sub_categories, "profit").slice(0, 10);
      return {
        html:
          "<p><b>" + rows[0].name + "</b> is the most profitable sub-category at <b>" + fmtMoney(rows[0].profit) + "</b>, followed by " + rows[1].name +
          " (" + fmtMoney(rows[1].profit) + ") and " + rows[2].name + " (" + fmtMoney(rows[2].profit) + ").</p>",
        chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", horizontal: true, truncateLabels: 20 }),
      };
    }
    const rows = D.top_products;
    return {
      html:
        "<p><b>" + rows[0].name + "</b> is the best-selling product with <b>" + fmtMoney(rows[0].sales) + "</b> in sales and " + fmtMoney(rows[0].profit) +
        " profit. " + rows[1].name + " is second with " + fmtMoney(rows[1].sales) + ".</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 28, colors: C.blue }),
    };
  }

  function answerDiscount() {
    const rows = D.discount_bands;
    const zero = rows[0];
    const bad = rows.filter((b) => parseInt(b.band, 10) > 20);
    const badProfit = bad.reduce((a, b) => a + b.profit, 0);
    return {
      html:
        "<p>Discounts hurt profit. Lines with <b>no discount</b> earn <b>" + fmtMoney(zero.profit) + "</b> profit. Every band above 20% loses money; together they lose <b>" +
        fmtMoney(Math.abs(badProfit)) + "</b>. The average discount in the data is <b>" + S.avg_discount + "%</b>.</p>",
      chart: barSpec(rows.map((b) => b.band), rows.map((b) => b.profit), { label: "Profit", colors: rows.map((b) => (b.profit < 0 ? C.terracotta : C.green)) }),
    };
  }

  function answerDiscountByCategory() {
    const rows = top(D.categories, "avg_discount");
    return {
      html:
        "<p>Average discount by category: " + rows.map((r) => "<b>" + r.name + "</b> " + r.avg_discount + "%").join(", ") +
        ". The overall average discount is <b>" + S.avg_discount + "%</b>.</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.avg_discount), { label: "Average discount", valueType: "percent", colors: [C.terracotta, C.gold, C.green] }),
    };
  }

  function answerMonthly() {
    const bestSales = top(D.monthly, "sales")[0];
    const bestProfit = top(D.monthly, "profit")[0];
    const worstProfit = [...D.monthly].sort((a, b) => a.profit - b.profit)[0];
    return {
      html:
        "<p>Sales and profit for each month from <b>" + D.monthly[0].label + "</b> to <b>" + D.monthly[D.monthly.length - 1].label + "</b>. The strongest month is <b>" +
        bestSales.label + "</b> with <b>" + fmtMoney(bestSales.sales) + "</b> in sales. The best profit month is " + bestProfit.label + " (" + fmtMoney(bestProfit.profit) +
        "); the weakest is " + worstProfit.label + " (" + fmtMoney(worstProfit.profit) + ").</p>",
      chart: {
        type: "line",
        labels: D.monthly.map((m) => m.label),
        datasets: [
          { label: "Sales", data: D.monthly.map((m) => m.sales), borderColor: C.green, backgroundColor: C.greenTint, fill: true, pointRadius: 0 },
          { label: "Profit", data: D.monthly.map((m) => m.profit), borderColor: C.terracotta, backgroundColor: C.terraTint, fill: true, pointRadius: 0 },
        ],
        valueType: "money",
        legend: true,
      },
    };
  }

  function answerLowestProfitMonth() {
    const worst = [...D.monthly].sort((a, b) => a.profit - b.profit)[0];
    const rows = [...D.monthly].sort((a, b) => a.profit - b.profit).slice(0, 6);
    return {
      html:
        "<p><b>" + worst.label + "</b> has the lowest profit: <b>" + fmtMoney(worst.profit) + "</b> on " + fmtMoney(worst.sales) + " in sales across " +
        fmtInt(worst.orders) + " orders.</p>",
      chart: barSpec(rows.map((m) => m.label), rows.map((m) => m.profit), { label: "Profit", colors: rows.map((m) => (m.profit < 0 ? C.terracotta : C.gold)), horizontal: true }),
    };
  }

  function answerLosses() {
    const rows = [...D.sub_categories].sort((a, b) => a.profit - b.profit).slice(0, 10);
    const losers = D.sub_categories.filter((r) => r.profit < 0);
    return {
      html:
        "<p><b>" + fmtInt(S.loss_lines) + " order lines</b> lost money, for a total loss of <b>" + fmtMoney(Math.abs(S.loss_total)) + "</b>. The loss-making sub-categories are " +
        losers.map((r) => "<b>" + r.name + "</b> (" + fmtMoney(r.profit) + ")").join(", ") + ". High discounts on Tables and Bookcases are the main cause.</p>",
      chart: barSpec(rows.map((r) => r.name), rows.map((r) => r.profit), { label: "Profit", colors: rows.map((r) => (r.profit < 0 ? C.terracotta : C.green)), horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerSalesVsProfit() {
    const pts = D.scatter;
    const neg = pts.filter((p) => p.profit < 0).length;
    return {
      html:
        "<p>Sales and profit move together, but not always. The overall margin is <b>" + fmtPct(S.profit_margin) +
        "</b>. In a 400-line sample, " + neg + " lines have negative profit — usually lines with a large discount. Big sales do not guarantee big profit.</p>",
      chart: {
        type: "scatter",
        labels: pts.map((p) => p.sales),
        datasets: [{ label: "Order lines", data: pts.map((p) => ({ x: p.sales, y: p.profit })), backgroundColor: "rgba(14, 122, 95, 0.5)", borderColor: "rgba(14, 122, 95, 0.85)" }],
        valueType: "money",
      },
    };
  }

  function answerCounts(kind) {
    if (kind === "orders") {
      return {
        html: "<p><b>" + fmtInt(S.total_orders) + "</b> orders were placed across " + fmtInt(S.order_lines) + " order lines. The average order value is <b>" + fmtMoney(S.avg_order_value) + "</b>.</p>",
      };
    }
    if (kind === "quantity") {
      return { html: "<p><b>" + fmtInt(S.total_quantity) + "</b> items were sold across all orders.</p>" };
    }
    if (kind === "aov") {
      return {
        html: "<p>The average order value is <b>" + fmtMoney(S.avg_order_value) + "</b> (" + fmtMoney(S.total_sales) + " in sales divided by " + fmtInt(S.total_orders) + " orders).</p>",
      };
    }
    return {
      html: "<p>There are <b>" + fmtInt(S.customers) + "</b> unique customers and <b>" + fmtInt(S.products) + "</b> unique products in the dataset.</p>",
    };
  }

  function answerCustomerCount() {
    return {
      html: "<p>There are <b>" + fmtInt(S.customers) + "</b> unique customers and <b>" + fmtInt(S.products) + "</b> unique products. The top 10 customers by sales are listed in the chart below.</p>",
      chart: barSpec(D.top_customers.map((r) => r.name), D.top_customers.map((r) => r.sales), { label: "Sales", horizontal: true, truncateLabels: 20 }),
    };
  }

  function answerSummary() {
    const regions = top(D.regions, "sales");
    const cats = top(D.categories, "sales");
    const bestMonth = top(D.monthly, "sales")[0];
    return {
      html:
        "<p>MetricMind covers <b>" + fmtInt(S.order_lines) + "</b> order lines from " + S.date_start + " to " + S.date_end + ": <b>" + fmtMoney(S.total_sales) +
        "</b> in sales, <b>" + fmtMoney(S.total_profit) + "</b> profit (<b>" + fmtPct(S.profit_margin) + "</b> margin), <b>" + fmtInt(S.total_orders) +
        "</b> orders and <b>" + fmtInt(S.total_quantity) + "</b> items. <b>" + regions[0].name + "</b> leads sales, <b>" + cats[0].name +
        "</b> leads categories, and <b>" + bestMonth.label + "</b> is the strongest month. The biggest risk: discounts above 20% lose money.</p>",
      chart: barSpec(regions.map((r) => r.name), regions.map((r) => r.sales), { label: "Sales", colors: [C.green, C.blue, C.terracotta, C.gold] }),
    };
  }

  function answerGreeting() {
    return {
      html: "<p>Hello! Ask me about sales, profit, orders, customers, products, regions, categories or discounts. Pick an example question on the left, or ask in your own words.</p>",
    };
  }

  function answerFallback() {
    return {
      html:
        "<p>I could not match that question to a metric yet. I can answer questions like <b>“What is the total profit?”</b>, <b>“Show sales by region”</b>, " +
        "<b>“Monthly revenue trend”</b>, <b>“Top 10 customers by sales”</b> or <b>“How does discount affect profit?”</b></p>",
    };
  }

  const RULES = [
    { test: (q) => /^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(q), run: answerGreeting },
    { test: (q) => /(least|lowest|worst|weakest).*(profit).*month|month.*(least|lowest|worst|weakest).*(profit)/.test(q), run: answerLowestProfitMonth },
    { test: (q) => /(monthly|per month|month by month|by month|trend|over time|yearly|year by year|time series)/.test(q), run: answerMonthly },
    { test: (q) => /discount/.test(q) && /categor/.test(q), run: answerDiscountByCategory },
    { test: (q) => /region/.test(q), run: answerRegion },
    { test: (q) => /sub[- ]?categor/.test(q), run: answerSubCategory },
    { test: (q) => /categor/.test(q), run: answerCategory },
    { test: (q) => /segment/.test(q), run: answerSegment },
    { test: (q) => /ship/.test(q), run: answerShipping },
    { test: (q) => /state/.test(q), run: answerState },
    { test: (q) => /cit(y|ies)/.test(q), run: answerCity },
    { test: (q) => /customer/.test(q) && /profit/.test(q), run: () => answerCustomers("profit") },
    { test: (q) => /customer/.test(q) && /(top|best|highest|biggest|most|who|spent|valuable|10)/.test(q), run: () => answerCustomers("sales") },
    { test: (q) => /(how many|number of|unique|total).*(customer)/.test(q), run: answerCustomerCount },
    { test: (q) => /(product|selling|best[- ]?sell)/.test(q) && /(profit)/.test(q), run: () => answerProducts("profit") },
    { test: (q) => /(product|best[- ]?sell)/.test(q) && /(top|best|highest|most|10)/.test(q), run: () => answerProducts("sales") },
    { test: (q) => /discount/.test(q), run: answerDiscount },
    { test: (q) => /(loss|losing|unprofit|negative profit)/.test(q), run: answerLosses },
    { test: (q) => /(sales|revenue).*(vs\.?|versus|and).*(profit)|(profit).*(vs\.?|versus).*(sales)|correlation|scatter|relationship/.test(q), run: answerSalesVsProfit },
    { test: (q) => /margin/.test(q), run: answerMargin },
    { test: (q) => /(average|avg).*(order|value)|order value|aov/.test(q), run: () => answerCounts("aov") },
    { test: (q) => /(how many|number of|total|count).*orders?|orders?.*(total|count|many)/.test(q), run: () => answerCounts("orders") },
    { test: (q) => /(quantity|items? sold|units? sold)/.test(q), run: () => answerCounts("quantity") },
    { test: (q) => /(unique|how many|number of|total).*customers?/.test(q), run: answerCustomerCount },
    { test: (q) => /(summary|summarize|overview|performance|how.*business|business.*doing|kpi|snapshot)/.test(q), run: answerSummary },
    { test: (q) => /(total|overall).*(sales|revenue)|(sales|revenue).*(total|overall)|^(what is|what's|whats|show|give|tell).*(sales|revenue)/.test(q), run: answerTotalSales },
    { test: (q) => /(total|overall).*profit|^(what is|what's|whats|show|give|tell).*profit|^profit\??$/.test(q), run: answerTotalProfit },
    { test: (q) => /^sales\??$|^revenue\??$|^profit\??$/.test(q), run: (q) => (/profit/.test(q) ? answerTotalProfit() : answerTotalSales()) },
  ];

  function answerQuestion(question) {
    const q = question.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
    for (const rule of RULES) {
      if (rule.test(q)) return rule.run(q);
    }
    return answerFallback();
  }

  function addMessage(role, content, chartSpec) {
    const wrap = document.createElement("div");
    wrap.className = "msg " + role;

    const avatar = document.createElement("span");
    avatar.className = "msg-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = role === "user" ? "You" : "M";

    const body = document.createElement("div");
    body.className = "msg-body";
    if (role === "user") {
      const p = document.createElement("p");
      p.textContent = content;
      body.appendChild(p);
    } else {
      body.innerHTML = content;
      if (chartSpec) {
        const box = document.createElement("div");
        box.className = "msg-chart";
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-label", "Answer chart");
        canvas.setAttribute("role", "img");
        box.appendChild(canvas);
        body.appendChild(box);
        makeChart(canvas, chartSpec);
      }
    }

    wrap.appendChild(avatar);
    wrap.appendChild(body);
    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
    return wrap;
  }

  function ask(question) {
    const text = String(question || "").trim();
    if (!text || busy) return;
    busy = true;
    if (chatSend) chatSend.disabled = true;
    if (chatInput) chatInput.value = "";

    addMessage("user", text);

    const typing = document.createElement("div");
    typing.className = "msg ai typing";
    typing.innerHTML = '<span class="msg-avatar" aria-hidden="true">M</span><div class="msg-body"><p>Checking the data…</p></div>';
    chatLog.appendChild(typing);
    chatLog.scrollTop = chatLog.scrollHeight;

    window.setTimeout(() => {
      const result = answerQuestion(text);
      typing.remove();
      addMessage("ai", result.html, result.chart);
      busy = false;
      if (chatSend) chatSend.disabled = false;
      if (chatInput) chatInput.focus();
    }, 320);
  }

  if (chatForm) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      ask(chatInput ? chatInput.value : "");
    });
  }
  const suggest = document.getElementById("chatSuggest");
  if (suggest) {
    suggest.addEventListener("click", (event) => {
      const btn = event.target.closest("button");
      if (btn) ask(btn.textContent);
    });
  }

  /* ---------- boot ---------- */
  buildFindings();
  buildAnalyticsCharts();
})();
