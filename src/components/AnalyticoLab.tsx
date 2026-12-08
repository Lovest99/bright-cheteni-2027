import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, FileSpreadsheet, Search, Upload } from 'lucide-react';
import {
  AnalyticoDataset,
  SAMPLE_MONTHLY_CSV,
  SAMPLE_SAAS_COHORT_CSV,
  formatMetricValue,
  runAnalyticoWorker,
} from '../utils/analyticoEngine';

export function AnalyticoLab() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dataset, setDataset] = useState<AnalyticoDataset | null>(null);
  const [activeColumn, setActiveColumn] = useState<string>('');
  const [activePreset, setActivePreset] = useState<'monthly' | 'saas' | 'custom'>('monthly');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [rowSearch, setRowSearch] = useState<string>('');
  const [outliersOnly, setOutliersOnly] = useState<boolean>(false);

  const processCsv = async (
    text: string,
    fileName: string,
    sizeBytes: number,
    preset: 'monthly' | 'saas' | 'custom'
  ) => {
    setLoading(true);
    setError('');
    setHoveredIndex(null);
    try {
      const parsed = await runAnalyticoWorker(text, fileName, sizeBytes);
      setDataset(parsed);
      setActiveColumn(parsed.numericColumns[0]);
      setActivePreset(preset);
      setRowSearch('');
      setOutliersOnly(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not parse CSV input. Please verify delimiter formatting.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    processCsv(
      SAMPLE_MONTHLY_CSV,
      'sample_monthly_revenue.csv',
      new Blob([SAMPLE_MONTHLY_CSV]).size,
      'monthly'
    );
  }, []);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await processCsv(text, file.name, file.size, 'custom');
    } catch {
      setError('Failed to read selected file from disk.');
    } finally {
      event.target.value = '';
    }
  };

  const analysis = useMemo(() => {
    if (!dataset || !activeColumn) return null;
    return dataset.analyses[activeColumn] || null;
  }, [dataset, activeColumn]);

  const outlierRowSet = useMemo(() => {
    if (!analysis) return new Set<number>();
    return new Set(analysis.outliers.map((o) => o.rowIndex));
  }, [analysis]);

  const filteredRows = useMemo(() => {
    if (!dataset) return [];
    const q = rowSearch.trim().toLowerCase();
    return dataset.rows.filter((row) => {
      if (outliersOnly && !outlierRowSet.has(row.rowIndex)) return false;
      if (!q) return true;
      return Object.values(row.raw).some((val) =>
        String(val).toLowerCase().includes(q)
      );
    });
  }, [dataset, rowSearch, outliersOnly, outlierRowSet]);

  // SVG Chart Geometry
  const chartGeometry = useMemo(() => {
    if (!analysis || analysis.chartPoints.length === 0) return null;
    const width = 680;
    const height = 240;
    const padLeft = 56;
    const padRight = 20;
    const padTop = 24;
    const padBottom = 34;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    const values = analysis.chartPoints.map((p) => p.value);
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const range = rawMax - rawMin || Math.abs(rawMax) * 0.2 || 10;
    const yMin = rawMin - range * 0.12;
    const yMax = rawMax + range * 0.12;
    const ySpan = yMax - yMin || 1;

    const coords = analysis.chartPoints.map((pt, i) => {
      const x =
        analysis.chartPoints.length === 1
          ? padLeft + plotW / 2
          : padLeft + (i / (analysis.chartPoints.length - 1)) * plotW;
      const y = padTop + plotH - ((pt.value - yMin) / ySpan) * plotH;
      return { ...pt, x, y };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
            padTop + plotH
          ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
        : '';

    const meanY = padTop + plotH - ((analysis.mean - yMin) / ySpan) * plotH;
    const upperTwoSigma = analysis.mean + 2 * analysis.stdDev;
    const upperTwoSigmaY =
      upperTwoSigma <= yMax
        ? padTop + plotH - ((upperTwoSigma - yMin) / ySpan) * plotH
        : null;

    return {
      width,
      height,
      padLeft,
      padRight,
      padTop,
      padBottom,
      plotH,
      yMin,
      yMax,
      coords,
      linePath,
      areaPath,
      meanY,
      upperTwoSigmaY,
    };
  }, [analysis]);

  const handleDownloadSample = () => {
    const csvText =
      activePreset === 'saas' ? SAMPLE_SAAS_COHORT_CSV : SAMPLE_MONTHLY_CSV;
    const filename =
      activePreset === 'saas'
        ? 'sample_saas_telemetry.csv'
        : 'sample_monthly_revenue.csv';
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const activePoint =
    chartGeometry && hoveredIndex !== null
      ? chartGeometry.coords[hoveredIndex]
      : chartGeometry
      ? chartGeometry.coords[chartGeometry.coords.length - 1]
      : null;

  return (
    <section
      id="lab"
      className="py-10 sm:py-12 bg-[#0D1117] text-slate-100 border-y border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-7">
        {/* Top Intro & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono text-sky-400">
              01. Product in Motion · Analytico Local Demo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight heading-gradient-dark [text-wrap:balance]">
              See the thinking move.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Analytico parses CSV files locally inside a dedicated Web Worker.
              Choose a sample or bring your own file—nothing is uploaded, no AI
              API is called, and every trend or 2σ outlier rule sits beside the
              raw rows.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                processCsv(
                  SAMPLE_MONTHLY_CSV,
                  'sample_monthly_revenue.csv',
                  new Blob([SAMPLE_MONTHLY_CSV]).size,
                  'monthly'
                )
              }
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                activePreset === 'monthly'
                  ? 'bg-white text-slate-900 border-white'
                  : 'bg-slate-800/70 text-slate-200 border-slate-700 hover:border-slate-500'
              }`}
            >
              Monthly Revenue CSV
            </button>

            <button
              type="button"
              onClick={() =>
                processCsv(
                  SAMPLE_SAAS_COHORT_CSV,
                  'sample_saas_telemetry.csv',
                  new Blob([SAMPLE_SAAS_COHORT_CSV]).size,
                  'saas'
                )
              }
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                activePreset === 'saas'
                  ? 'bg-white text-slate-900 border-white'
                  : 'bg-slate-800/70 text-slate-200 border-slate-700 hover:border-slate-500'
              }`}
            >
              SaaS Latency CSV
            </button>

            <button
              type="button"
              onClick={handleDownloadSample}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              Download sample
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload local CSV file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2E63D6] hover:bg-[#3B74EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload CSV</span>
            </button>
          </div>
        </div>

        {/* Boundary & Error Banner */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 p-4 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-sm"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-white">Local CSV validation rejected input</p>
              <p className="text-xs text-rose-200/90">{error}</p>
            </div>
          </div>
        )}

        {/* Main Analytico Workbench */}
        <div className="border border-slate-800 rounded-2xl bg-[#1B2026] overflow-hidden">
          {/* Workbench Bar */}
          <div className="px-6 py-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
              <FileSpreadsheet className="w-4 h-4 text-sky-400" aria-hidden="true" />
              <span className="text-slate-100 font-medium">
                {dataset ? dataset.fileName : 'Loading...'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{dataset ? `${dataset.totalRows.toLocaleString()} rows` : '—'}</span>
              <span aria-hidden="true">·</span>
              <span>{dataset ? `${dataset.columns.length} columns` : '—'}</span>
              <span aria-hidden="true">·</span>
              <span>Local Worker (5 MB / 20k cap)</span>
            </div>

            {dataset && (
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 w-fit">
                {dataset.numericColumns.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => {
                      setActiveColumn(col);
                      setHoveredIndex(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] ${
                      activeColumn === col
                        ? 'bg-[#2E63D6] text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {col.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-slate-400 font-mono">
              Parsing CSV inside Web Worker...
            </div>
          ) : analysis && chartGeometry ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
              {/* Left 8 cols: Interactive Chart + Inspectable Table */}
              <div className="lg:col-span-8 p-6 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-slate-400">
                      Inspected Metric · {analysis.column.replace(/_/g, ' ')}
                    </div>
                    {activePoint && (
                      <div className="mt-1 flex flex-wrap items-baseline gap-3">
                        <span className="font-display text-2xl font-bold text-white tabular-nums">
                          {formatMetricValue(activePoint.value, analysis.column)}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {activePoint.label} (Row {activePoint.rowIndex})
                        </span>
                        {activePoint.isOutlier && (
                          <span className="text-xs font-mono text-amber-300">
                            Outlier (&gt; 2σ from mean)
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="text-xs font-mono text-slate-400 tabular-nums">
                    {analysis.sampled
                      ? `Sampled to 200 display points from ${analysis.count} rows`
                      : `Showing all ${analysis.count} points`}
                  </div>
                </div>

                {/* SVG Line & Threshold Chart */}
                <div className="w-full overflow-hidden rounded-xl bg-[#14181D] border border-slate-800 p-3">
                  <svg
                    viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                    className="w-full h-56 sm:h-64 select-none"
                    role="img"
                    aria-label={`Chart of ${analysis.column} across ${analysis.count} records`}
                  >
                    <defs>
                      <linearGradient id="analyticoArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal baseline grid */}
                    {[0, 0.5, 1].map((frac) => {
                      const y =
                        chartGeometry.padTop +
                        chartGeometry.plotH * (1 - frac);
                      const val =
                        chartGeometry.yMin +
                        (chartGeometry.yMax - chartGeometry.yMin) * frac;
                      return (
                        <g key={frac}>
                          <line
                            x1={chartGeometry.padLeft}
                            y1={y}
                            x2={chartGeometry.width - chartGeometry.padRight}
                            y2={y}
                            stroke="#262D35"
                            strokeWidth="1"
                          />
                          <text
                            x={chartGeometry.padLeft - 8}
                            y={y + 3}
                            textAnchor="end"
                            fill="#6E7885"
                            fontSize="10"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {formatMetricValue(val, analysis.column)}
                          </text>
                        </g>
                      );
                    })}

                    {/* Mean line */}
                    <line
                      x1={chartGeometry.padLeft}
                      y1={chartGeometry.meanY}
                      x2={chartGeometry.width - chartGeometry.padRight}
                      y2={chartGeometry.meanY}
                      stroke="#64748B"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x={chartGeometry.width - chartGeometry.padRight}
                      y={chartGeometry.meanY - 5}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      Mean
                    </text>

                    {/* +2σ threshold line if visible in domain */}
                    {chartGeometry.upperTwoSigmaY !== null && (
                      <>
                        <line
                          x1={chartGeometry.padLeft}
                          y1={chartGeometry.upperTwoSigmaY}
                          x2={chartGeometry.width - chartGeometry.padRight}
                          y2={chartGeometry.upperTwoSigmaY}
                          stroke="#F59E0B"
                          strokeOpacity="0.55"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                        <text
                          x={chartGeometry.width - chartGeometry.padRight}
                          y={chartGeometry.upperTwoSigmaY - 5}
                          textAnchor="end"
                          fill="#FBBF24"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          +2σ threshold
                        </text>
                      </>
                    )}

                    {/* Area & Line */}
                    <path d={chartGeometry.areaPath} fill="url(#analyticoArea)" />
                    <path
                      d={chartGeometry.linePath}
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />

                    {/* Interactive Data Points */}
                    {chartGeometry.coords.map((pt, idx) => {
                      const isHovered = hoveredIndex === idx;
                      return (
                        <g key={pt.rowIndex}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={pt.isOutlier ? 5.5 : isHovered ? 5 : 3.5}
                            fill={pt.isOutlier ? '#F59E0B' : '#60A5FA'}
                            stroke="#14181D"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={14}
                            fill="transparent"
                            tabIndex={0}
                            aria-label={`${pt.label}: ${formatMetricValue(pt.value, analysis.column)}`}
                            className="cursor-pointer focus:outline-none"
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onFocus={() => setHoveredIndex(idx)}
                          />
                        </g>
                      );
                    })}

                    {/* First & Last X Labels */}
                    {chartGeometry.coords.length > 0 && (
                      <>
                        <text
                          x={chartGeometry.coords[0].x}
                          y={chartGeometry.height - 10}
                          textAnchor="start"
                          fill="#8B95A1"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {chartGeometry.coords[0].label}
                        </text>
                        <text
                          x={chartGeometry.coords[chartGeometry.coords.length - 1].x}
                          y={chartGeometry.height - 10}
                          textAnchor="end"
                          fill="#8B95A1"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {chartGeometry.coords[chartGeometry.coords.length - 1].label}
                        </text>
                      </>
                    )}
                  </svg>
                </div>

                {/* Inspectable Raw Rows */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-white">
                      Inspectable Rows
                    </h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search
                          className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          value={rowSearch}
                          onChange={(e) => setRowSearch(e.target.value)}
                          placeholder="Filter rows..."
                          aria-label="Filter CSV rows"
                          className="pl-8 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => setOutliersOnly((prev) => !prev)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${
                          outliersOnly
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        Outliers only ({analysis.outliers.length})
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto max-h-60 border border-slate-800 rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="sticky top-0 bg-slate-900 border-b border-slate-800 text-slate-400 font-mono">
                        <tr>
                          <th className="py-2.5 px-3">#</th>
                          {dataset?.columns.map((col) => (
                            <th key={col} className="py-2.5 px-3 whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                          <th className="py-2.5 px-3 text-right">Rule Flag</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80 font-mono tabular-nums">
                        {filteredRows.slice(0, 100).map((row) => {
                          const isOutlier = outlierRowSet.has(row.rowIndex);
                          return (
                            <tr
                              key={row.rowIndex}
                              className={
                                isOutlier
                                  ? 'bg-amber-950/25 text-amber-100'
                                  : 'bg-[#181D23] text-slate-300'
                              }
                            >
                              <td className="py-2 px-3 text-slate-500">
                                {row.rowIndex}
                              </td>
                              {dataset?.columns.map((col) => (
                                <td key={col} className="py-2 px-3 whitespace-nowrap">
                                  {row.raw[col]}
                                </td>
                              ))}
                              <td className="py-2 px-3 text-right whitespace-nowrap">
                                {isOutlier ? (
                                  <span className="text-amber-300 font-medium">
                                    ±2σ Outlier
                                  </span>
                                ) : (
                                  <span className="text-slate-500">Within 2σ</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                        {filteredRows.length === 0 && (
                          <tr>
                            <td
                              colSpan={(dataset?.columns.length || 1) + 2}
                              className="py-6 text-center text-slate-400 font-sans"
                            >
                              No rows match the current filter.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right 4 cols: Visible Deterministic Rules */}
              <div className="lg:col-span-4 p-6 space-y-6 bg-[#171B20]">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-sky-400">
                    Visible Calculation Rules
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    How each finding is derived
                  </h3>
                </div>

                {/* Rule 1: Trend */}
                <div className="p-4 rounded-xl bg-[#1D2229] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>01. First-to-Last Trend</span>
                    <span className="text-sky-400 tabular-nums">
                      {analysis.trendDelta >= 0 ? '+' : ''}
                      {analysis.trendPercent !== null
                        ? `${analysis.trendPercent.toFixed(1)}%`
                        : '—'}
                    </span>
                  </div>
                  <div className="font-display text-lg font-bold text-white tabular-nums">
                    {analysis.trendDelta >= 0 ? '+' : ''}
                    {formatMetricValue(analysis.trendDelta, analysis.column)}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Compares row 1 (
                    <span className="text-slate-200 tabular-nums">
                      {formatMetricValue(analysis.firstValue, analysis.column)}
                    </span>
                    ) against row {analysis.count} (
                    <span className="text-slate-200 tabular-nums">
                      {formatMetricValue(analysis.lastValue, analysis.column)}
                    </span>
                    ) in file order. Does not establish causation.
                  </p>
                </div>

                {/* Rule 2: 2-Sigma Outliers */}
                <div className="p-4 rounded-xl bg-[#1D2229] border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>02. Outliers (&gt; 2σ)</span>
                    <span className="text-amber-300 tabular-nums">
                      {analysis.outliers.length} flagged
                    </span>
                  </div>
                  {analysis.outliers.length > 0 ? (
                    <ul className="space-y-1.5 text-xs font-mono tabular-nums">
                      {analysis.outliers.slice(0, 4).map((o) => (
                        <li
                          key={o.rowIndex}
                          className="flex items-center justify-between text-amber-200"
                        >
                          <span>
                            {o.label} (Row {o.rowIndex})
                          </span>
                          <span>
                            {formatMetricValue(o.value, analysis.column)} ·{' '}
                            {o.zScore >= 0 ? '+' : ''}
                            {o.zScore.toFixed(2)}σ
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-300">
                      All numeric records fall within two standard deviations of
                      the mean.
                    </p>
                  )}
                  <p className="text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-800">
                    Flags rows where |x − μ| &gt; 2σ (σ ={' '}
                    <span className="tabular-nums text-slate-200">
                      {formatMetricValue(analysis.stdDev, analysis.column)}
                    </span>
                    ).
                  </p>
                </div>

                {/* Rule 3: Summary Metrics */}
                <div className="p-4 rounded-xl bg-[#1D2229] border border-slate-800 space-y-3">
                  <div className="text-xs font-mono text-slate-400">
                    03. Distribution Summary
                  </div>
                  <dl className="grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
                    <div>
                      <dt className="text-slate-500">Mean (μ)</dt>
                      <dd className="text-slate-100 font-medium mt-0.5">
                        {formatMetricValue(analysis.mean, analysis.column)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Median</dt>
                      <dd className="text-slate-100 font-medium mt-0.5">
                        {formatMetricValue(analysis.median, analysis.column)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Minimum</dt>
                      <dd className="text-slate-100 font-medium mt-0.5">
                        {formatMetricValue(analysis.min, analysis.column)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Maximum</dt>
                      <dd className="text-slate-100 font-medium mt-0.5">
                        {formatMetricValue(analysis.max, analysis.column)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
