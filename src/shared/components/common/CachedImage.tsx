import { memo } from "react";
import { Image, type ImageProps } from "expo-image";
import { cssInterop } from "nativewind";

// Let NativeWind turn `className` into `style` for expo-image.
cssInterop(Image, { className: "style" });

type CachedImageProps = Omit<ImageProps, "source" | "cachePolicy" | "recyclingKey"> & {
  uri: string;
  className?: string;
};

const TRANSITION_MS = 200;

const CachedImage = ({ uri, contentFit = "cover", ...props }: CachedImageProps) => (
  <Image
    {...props}
    source={uri}
    contentFit={contentFit}
    cachePolicy="memory-disk"
    recyclingKey={uri}
    transition={TRANSITION_MS}
  />
);

export default memo(CachedImage);
