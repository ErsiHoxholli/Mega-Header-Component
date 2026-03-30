"use client";

import { MegaHeader } from "@/mega-header-component";
import {
  sampleItems,
  sampleBrand,
  sampleNavSettings,
} from "@/mega-header-component";

export function SiteHeader() {
  return (
    <MegaHeader
      items={sampleItems}
      brand={sampleBrand}
      navSettings={sampleNavSettings}
    />
  );
}
