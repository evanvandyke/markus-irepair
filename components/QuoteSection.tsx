"use client";

import { useMemo, useState } from "react";
import { categories, type Device } from "@/data/devices";

type ServiceRow = {
  label: string;
  value: number;
  fromPrice?: boolean;
};

function ServiceCard({ device }: { device: Device }) {
  const rows: ServiceRow[] = [
    { label: "Screen replacement", value: device.prices.screen },
    { label: "Battery replacement", value: device.prices.battery },
    { label: "Charging port repair", value: device.prices.chargingPort },
    {
      label: "Water damage / other repairs",
      value: device.prices.other,
      fromPrice: true,
    },
  ];

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
      <div className="border-b border-slate-100 bg-blue-600 px-6 py-4">
        <h3 className="text-lg font-semibold text-white">{device.name}</h3>
        <p className="text-sm text-blue-100">Estimated repair pricing</p>
      </div>
      <ul className="divide-y divide-slate-100">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-center justify-between px-6 py-4"
          >
            <span className="text-slate-700">{row.label}</span>
            <span className="font-semibold text-slate-900">
              {row.fromPrice ? (
                <>
                  From ${row.value}
                  <span className="ml-2 text-sm font-normal text-blue-600">
                    — free diagnostic
                  </span>
                </>
              ) : (
                <>${row.value}</>
              )}
            </span>
          </li>
        ))}
      </ul>
      <div className="bg-slate-50 px-6 py-3">
        <p className="text-xs text-slate-500">
          Prices are estimates — final quote confirmed in store.
        </p>
      </div>
    </div>
  );
}

export default function QuoteSection() {
  const [categoryName, setCategoryName] = useState("");
  const [deviceName, setDeviceName] = useState("");

  const selectedCategory = useMemo(
    () => categories.find((c) => c.name === categoryName),
    [categoryName],
  );

  const selectedDevice = useMemo(
    () => selectedCategory?.devices.find((d) => d.name === deviceName),
    [selectedCategory, deviceName],
  );

  return (
    <section id="quote" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Instant Quote
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Pick your device to see estimated repair pricing in seconds.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Device category
            </label>
            <select
              id="category"
              value={categoryName}
              onChange={(e) => {
                setCategoryName(e.target.value);
                setDeviceName("");
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
            >
              <option value="">Select a category…</option>
              {categories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="device"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Device model
            </label>
            <select
              id="device"
              value={deviceName}
              onChange={(e) => setDeviceName(e.target.value)}
              disabled={!selectedCategory}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="">
                {selectedCategory ? "Select a model…" : "Pick a category first"}
              </option>
              {selectedCategory?.devices.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedDevice ? (
          <ServiceCard device={selectedDevice} />
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <p className="text-slate-500">
              Select a category and model above to view your repair estimate.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
