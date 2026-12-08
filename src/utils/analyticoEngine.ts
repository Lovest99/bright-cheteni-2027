export interface AnalyticoRow {
  rowIndex: number;
  raw: Record<string, string>;
}

export interface AnalyticoOutlier {
  rowIndex: number;
  label: string;
  value: number;
  zScore: number;
}

export interface AnalyticoChartPoint {
  rowIndex: number;
  label: string;
  value: number;
  isOutlier: boolean;
}

export interface AnalyticoColumnAnalysis {
  column: string;
  count: number;
  min: number;
  max: number;
  mean: number;
  median: number;
  stdDev: number;
  firstValue: number;
  lastValue: number;
  trendDelta: number;
  trendPercent: number | null;
  outliers: AnalyticoOutlier[];
  chartPoints: AnalyticoChartPoint[];
  sampled: boolean;
}

export interface AnalyticoDataset {
  fileName: string;
  fileSizeBytes: number;
  totalRows: number;
  columns: string[];
  numericColumns: string[];
  labelColumn: string;
  rows: AnalyticoRow[];
  analyses: Record<string, AnalyticoColumnAnalysis>;
}

export const SAMPLE_MONTHLY_CSV = `Month,Revenue,Orders,Avg_Order_Value
Month 01,22800,190,120.00
Month 02,24100,198,121.72
Month 03,25400,210,120.95
Month 04,24900,204,122.06
Month 05,27300,222,122.97
Month 06,29100,235,123.83
Month 07,30400,244,124.59
Month 08,31200,250,124.80
Month 09,54900,418,131.34
Month 10,33800,268,126.12
Month 11,36400,285,127.72
Month 12,41200,318,129.56`;

export const SAMPLE_SAAS_COHORT_CSV = `Week,Active_Accounts,API_Latency_ms,Error_Rate_pct
Week 01,410,48,0.22
Week 02,438,46,0.19
Week 03,465,45,0.21
Week 04,492,44,0.18
Week 05,528,43,0.16
Week 06,560,42,0.15
Week 07,594,41,0.14
Week 08,618,89,0.92
Week 09,652,40,0.14
Week 10,690,39,0.13
Week 11,734,38,0.12
Week 12,785,37,0.11`;

export const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_ROWS = 20000;
export const MAX_CHART_POINTS = 200;

const WORKER_SCRIPT = `
self.onmessage = function(e) {
  const { text, fileName, fileSizeBytes } = e.data;
  try {
    const result = parseAndAnalyze(text, fileName, fileSizeBytes);
    self.postMessage({ ok: true, dataset: result });
  } catch (err) {
    self.postMessage({ ok: false, error: err && err.message ? err.message : 'Unable to parse CSV input.' });
  }
};

function splitCsvLine(line) {
  const cells = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseNumeric(val) {
  if (val === undefined || val === null) return NaN;
  const cleaned = String(val).replace(/[$,%\\s]/g, '').replace(/,/g, '');
  if (!cleaned) return NaN;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function parseAndAnalyze(text, fileName, fileSizeBytes) {
  if (fileSizeBytes > ${MAX_FILE_BYTES}) {
    throw new Error('File exceeds the 5 MB local processing cap.');
  }
  const lines = text.replace(/\\r\\n/g, '\\n').replace(/\\r/g, '\\n').split('\\n').filter(l => l.trim().length > 0);
  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }
  const headers = splitCsvLine(lines[0]).map((h, i) => h || ('Column_' + (i + 1)));
  if (headers.length < 2) {
    throw new Error('CSV must contain at least two comma-separated columns.');
  }
  const dataLines = lines.slice(1);
  if (dataLines.length > ${MAX_ROWS}) {
    throw new Error('Row count (' + dataLines.length + ') exceeds the 20,000-row local cap.');
  }

  const rows = [];
  for (let i = 0; i < dataLines.length; i++) {
    const cells = splitCsvLine(dataLines[i]);
    const raw = {};
    for (let c = 0; c < headers.length; c++) {
      raw[headers[c]] = cells[c] !== undefined ? cells[c] : '';
    }
    rows.push({ rowIndex: i + 1, raw });
  }

  const numericColumns = [];
  for (const col of headers) {
    let validCount = 0;
    for (const r of rows) {
      if (!Number.isNaN(parseNumeric(r.raw[col]))) validCount++;
    }
    if (validCount >= Math.max(2, Math.floor(rows.length * 0.6))) {
      numericColumns.push(col);
    }
  }

  if (numericColumns.length === 0) {
    throw new Error('No numeric columns detected. Include at least one column with numeric values.');
  }

  const labelColumn = headers.find(h => !numericColumns.includes(h)) || headers[0];
  const analyses = {};

  for (const col of numericColumns) {
    const entries = [];
    for (const r of rows) {
      const val = parseNumeric(r.raw[col]);
      if (!Number.isNaN(val)) {
        entries.push({
          rowIndex: r.rowIndex,
          label: r.raw[labelColumn] || ('Row ' + r.rowIndex),
          value: val,
        });
      }
    }
    const count = entries.length;
    const sum = entries.reduce((acc, item) => acc + item.value, 0);
    const mean = sum / count;
    const sorted = entries.map(e => e.value).sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    const variance = entries.reduce((acc, item) => acc + Math.pow(item.value - mean, 2), 0) / count;
    const stdDev = Math.sqrt(variance);

    const firstValue = entries[0].value;
    const lastValue = entries[entries.length - 1].value;
    const trendDelta = lastValue - firstValue;
    const trendPercent = firstValue !== 0 ? (trendDelta / Math.abs(firstValue)) * 100 : null;

    const outliers = [];
    const pointsWithFlags = entries.map(item => {
      const zScore = stdDev > 0 ? (item.value - mean) / stdDev : 0;
      const isOutlier = stdDev > 0 && Math.abs(zScore) > 2;
      if (isOutlier) {
        outliers.push({
          rowIndex: item.rowIndex,
          label: item.label,
          value: item.value,
          zScore,
        });
      }
      return {
        rowIndex: item.rowIndex,
        label: item.label,
        value: item.value,
        isOutlier,
      };
    });

    let chartPoints = pointsWithFlags;
    let sampled = false;
    if (pointsWithFlags.length > ${MAX_CHART_POINTS}) {
      sampled = true;
      const step = pointsWithFlags.length / ${MAX_CHART_POINTS};
      chartPoints = [];
      for (let i = 0; i < ${MAX_CHART_POINTS}; i++) {
        chartPoints.push(pointsWithFlags[Math.floor(i * step)]);
      }
    }

    analyses[col] = {
      column: col,
      count,
      min,
      max,
      mean,
      median,
      stdDev,
      firstValue,
      lastValue,
      trendDelta,
      trendPercent,
      outliers,
      chartPoints,
      sampled,
    };
  }

  return {
    fileName,
    fileSizeBytes,
    totalRows: rows.length,
    columns: headers,
    numericColumns,
    labelColumn,
    rows,
    analyses,
  };
}
`;

export function runAnalyticoWorker(
  text: string,
  fileName: string,
  fileSizeBytes: number
): Promise<AnalyticoDataset> {
  return new Promise((resolve, reject) => {
    if (fileSizeBytes > MAX_FILE_BYTES) {
      reject(new Error('File exceeds the 5 MB local processing cap.'));
      return;
    }

    if (typeof Worker === 'undefined' || typeof Blob === 'undefined') {
      reject(new Error('Web Workers are unavailable in this browser environment.'));
      return;
    }

    const blob = new Blob([WORKER_SCRIPT], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    worker.onmessage = (event) => {
      URL.revokeObjectURL(workerUrl);
      worker.terminate();
      if (event.data?.ok) {
        resolve(event.data.dataset as AnalyticoDataset);
      } else {
        reject(new Error(event.data?.error || 'Failed to process CSV file.'));
      }
    };

    worker.onerror = (err) => {
      URL.revokeObjectURL(workerUrl);
      worker.terminate();
      reject(new Error(err.message || 'Worker failed while parsing CSV.'));
    };

    worker.postMessage({ text, fileName, fileSizeBytes });
  });
}

export function formatMetricValue(value: number, columnName: string): string {
  const lower = columnName.toLowerCase();
  if (lower.includes('revenue') || lower.includes('price') || lower.includes('avg_order') || lower.includes('cost')) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: Math.abs(value) < 1000 ? 2 : 0,
    }).format(value);
  }
  if (lower.includes('pct') || lower.includes('rate')) {
    return `${value.toFixed(2)}%`;
  }
  if (lower.includes('ms') || lower.includes('latency')) {
    return `${Math.round(value)} ms`;
  }
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}
