"use client";

import { useCallback, useEffect, useState } from "react";

export type TxHistoryItem = {
  id: string;
  title: string;
  hash: string | null;
  timestamp: string;
};

const STORAGE_KEY = "cypherflow:txHistory";

function loadItems(): TxHistoryItem[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as TxHistoryItem[];
  } catch {
    return [];
  }
}

function saveItems(items: TxHistoryItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 20)));
}

export function useTxHistory() {
  const [items, setItems] = useState<TxHistoryItem[]>([]);

  useEffect(() => {
    setItems(loadItems());
  }, []);

  const addItem = useCallback((title: string, hash: string | null) => {
    const entry: TxHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title,
      hash,
      timestamp: new Date().toISOString(),
    };
    setItems((prev) => {
      const next = [entry, ...prev];
      saveItems(next);
      return next;
    });
  }, []);

  return { items, addItem };
}
