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

  /*
   * ============================================================
   * NORMALIZE CUBE DATA
   * ============================================================
   *
   * Cube often returns measure values as strings:
   *
   * "725457.8245"
   *
   * Convert numeric strings into actual numbers so Recharts
   * can recognize and display them correctly.
   */
  const normalizedData = data.map((row) => {
    const newRow: Record<string, any> = {};

    Object.keys(row).forEach((key) => {
      const value = row[key];

      if (
        typeof value === "string" &&
        value.trim() !== "" &&
        !isNaN(Number(value))
      ) {
        newRow[key] = Number(value);
      } else {
        newRow[key] = value;
      }
    });

    return newRow;
  });

  const firstRow = normalizedData[0];

  if (
    !firstRow ||
    typeof firstRow !== "object"
  ) {
    return null;
  }

  const keys = Object.keys(firstRow);

  if (keys.length < 2) {
    return null;
  }

  /*
   * ============================================================
   * FIND NUMERIC KEYS
   * ============================================================
   */

  const numericKeys = keys.filter((key) =>
    normalizedData.some(
      (row) =>
        typeof row[key] === "number" &&
        Number.isFinite(row[key])
    )
  );

  /*
   * ============================================================
   * BAR CHART
   * ============================================================
   */

  if (normalizedType === "bar") {
    if (numericKeys.length === 0) {
      return null;
    }

    const categoryKey =
      keys.find(
        (key) => !numericKeys.includes(key)
      ) || keys[0];

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Analytics"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={normalizedData}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 20,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey={categoryKey}
                tick={{
                  fontSize: 12,
                }}
              />

              <YAxis
                tick={{
                  fontSize: 12,
                }}
              />

              <Tooltip />

              <Legend />

              {numericKeys.map((key) => (
                <Bar
                  key={key}
                  dataKey={key}
                  name={formatLabel(key)}
                  radius={[6, 6, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * LINE CHART
   * ============================================================
   */

  if (normalizedType === "line") {
    if (numericKeys.length === 0) {
      return null;
    }

    const xKey =
      keys.find(
        (key) => !numericKeys.includes(key)
      ) || keys[0];

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Trend"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart
              data={normalizedData}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 20,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis
                dataKey={xKey}
                tick={{
                  fontSize: 12,
                }}
              />

              <YAxis
                tick={{
                  fontSize: 12,
                }}
              />

              <Tooltip />

              <Legend />

              {numericKeys.map((key) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={formatLabel(key)}
                  strokeWidth={3}
                  dot={{
                    r: 3,
                  }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * PIE CHART
   * ============================================================
   */

  if (normalizedType === "pie") {
    if (numericKeys.length === 0) {
      return null;
    }

    const valueKey = numericKeys[0];

    const nameKey =
      keys.find(
        (key) => key !== valueKey
      ) || keys[0];

    return (
      <div style={styles.chartCard}>
        <h3 style={styles.chartTitle}>
          {chartTitle || "Distribution"}
        </h3>

        <div style={styles.chartArea}>
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>
              <Pie
                data={normalizedData}
                dataKey={valueKey}
                nameKey={nameKey}
                cx="50%"
                cy="50%"
                outerRadius={115}
                label
              >
                {normalizedData.map(
                  (_, index) => (
                    <Cell
                      key={`cell-${index}`}
                    />
                  )
                )}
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
   * ============================================================
   * SCATTER CHART
   * ============================================================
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
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <ScatterChart
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 20,
              }}
            >
              <CartesianGrid />

              <XAxis
                type="number"
                dataKey={xKey}
                name={formatLabel(xKey)}
                tick={{
                  fontSize: 12,
                }}
              />

              <YAxis
                type="number"
                dataKey={yKey}
                name={formatLabel(yKey)}
                tick={{
                  fontSize: 12,
                }}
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
                data={normalizedData}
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
 * ============================================================
 * FORMAT LABEL
 * ============================================================
 */

function formatLabel(value: string) {
  return value
    .replace(/\./g, " ")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}

/*
 * ============================================================
 * STYLES
 * ============================================================
 */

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