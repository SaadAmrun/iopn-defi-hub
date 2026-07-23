"use client";

import {
  createChart,
  ColorType,
  CandlestickData,
  UTCTimestamp,
} from "lightweight-charts";

import {
  useEffect,
  useRef,
} from "react";

type Candle = CandlestickData<UTCTimestamp>;

type Props = {
  data: Candle[];
};

export default function PriceChart({
  data,
}: Props) {
  const chartContainerRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(
      chartContainerRef.current,
      {
        width:
          chartContainerRef.current.clientWidth,

        height: 400,

        layout: {
          background: {
            type: ColorType.Solid,
            color: "#0f172a",
          },

          textColor: "#ffffff",
        },

        grid: {
          vertLines: {
            color: "#1e293b",
          },

          horzLines: {
            color: "#1e293b",
          },
        },
      }
    );

    const series =
      chart.addCandlestickSeries();

    series.setData(data);

    const resize = () => {
      chart.applyOptions({
        width:
          chartContainerRef.current
            ?.clientWidth || 600,
      });
    };

    window.addEventListener(
      "resize",
      resize
    );

    return () => {
      window.removeEventListener(
        "resize",
        resize
      );

      chart.remove();
    };
  }, [data]);

  return (
    <div
      ref={chartContainerRef}
      className="w-full"
    />
  );
}