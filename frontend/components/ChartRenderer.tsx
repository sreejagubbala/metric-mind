"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface ChartRendererProps {
  chartType?: string | null;
  chartTitle?: string | null;
  data?: any[];
}

export default function ChartRenderer({
  chartType,
  chartTitle,
  data,
}: ChartRendererProps) {
  if (
    !chartType ||
    chartType === "none" ||
    !Array.isArray(data) ||
    data.length === 0
  ) {
    return null;
  }

  const normalizedType = chartType.toLowerCase();

  const keys = Object.keys(data[0]);

  if (keys.length < 2) {
    return null;
  }

  const numericKeys = keys.filter((key) =>
    data.some(
      (item) =>
        typeof item[key] === "number" &&
        Number.isFinite(item[key])
    )
  );

  /*
   * ----------------------------------------------------------
   * BAR CHART
   * ----------------------------------------------------------
   */

  if (normalizedType === "bar") {
    const categoryKey = keys[0];
    const valueKey = numericKeys[0];

    if (!valueKey) {
      return null;
    }

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Analytics"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey={categoryKey}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Legend />

              <Bar
                dataKey={valueKey}
                name={formatLabel(valueKey)}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  /*
   * ----------------------------------------------------------
   * LINE CHART
   * ----------------------------------------------------------
   */

  if (normalizedType === "line") {
    const xKey = keys[0];
    const valueKey = numericKeys[0];

    if (!valueKey) {
      return null;
    }

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Trend"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey={xKey}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey={valueKey}
                name={formatLabel(valueKey)}
                strokeWidth={3}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  /*
   * ----------------------------------------------------------
   * PIE CHART
   * ----------------------------------------------------------
   */

  if (normalizedType === "pie") {
    const nameKey = keys[0];
    const valueKey = numericKeys[0];

    if (!valueKey) {
      return null;
    }

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Distribution"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey={valueKey}
                nameKey={nameKey}
                cx="50%"
                cy="50%"
                outerRadius={115}
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                  />
                ))}
              </Pie>

              <Tooltip />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  /*
   * ----------------------------------------------------------
   * SCATTER CHART
   * ----------------------------------------------------------
   */

  if (normalizedType === "scatter") {
    if (numericKeys.length < 2) {
      return null;
    }

    const xKey = numericKeys[0];
    const yKey = numericKeys[1];

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Relationship"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid />

              <XAxis
                type="number"
                dataKey={xKey}
                name={formatLabel(xKey)}
                tick={{ fontSize: 12 }}
              />

              <YAxis
                type="number"
                dataKey={yKey}
                name={formatLabel(yKey)}
                tick={{ fontSize: 12 }}
              />

              <Tooltip
                cursor={{
                  strokeDasharray: "3 3",
                }}
              />

              <Legend />

              <Scatter
                name={`${formatLabel(
                  xKey
                )} vs ${formatLabel(yKey)}`}
                data={data}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  return null;
}


/*
 * Convert snake_case into readable text.
 */
function formatLabel(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}


const styles: {
  [key: string]: React.CSSProperties;
} = {
  chartCard: {
    width: "100%",
    marginTop: "15px",
    padding: "16px",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    boxSizing: "border-box",
  },

  chartTitle: {
    margin: "0 0 12px 0",
    fontSize: "16px",
    fontWeight: "700",
    color: "#172033",
  },

  chartArea: {
    width: "100%",
    height: "350px",
  },
};
