import { ReactNode } from "react";

export interface Product {
  id: number;
  name: string;
  description: ReactNode;
  link?: string;
  file?: string;
  moto?: string;
  video?: string;
  videos?: string[];
  iframeUrls?: string[];
  imageUrl: string;
  type?:string;
  dashboard?: string;
  vslaPhotos?: VslaPhoto[];
  /** Position among the photos where videos are inserted (default 0 = videos first). */
  videoIndex?: number;
  produtType?:string;

}
interface VslaPhoto {
  src: string;
  alt: string;
}

export interface ImageSliderProps1 {
vslaPhotos: VslaPhoto[];
  autoplayInterval?: number
  className?: string
}


export interface ImageSliderProps {
  vslaPhotos: VslaPhoto[];
}

export interface DashboardStat {
  key: string;
  label: string;
  target: number;
  suffix?: string;
  icon: ReactNode;
}

export interface AwardCard {
  id: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}


