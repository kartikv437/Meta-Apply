"use client";

import dynamic from "next/dynamic";
import type { CustomSliderProps } from "./CustomSliderImpl";

const CustomSliderImpl = dynamic(() => import("./CustomSliderImpl"), {
  ssr: false,
}) as any;

export default function CustomSlider<T>(props: CustomSliderProps<T>) {
  return <CustomSliderImpl {...props} />;
}