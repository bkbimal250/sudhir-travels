'use client';

import Lightbox, { type SlideImage } from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/counter.css';

export interface LazyLightboxProps {
  open: boolean;
  close: () => void;
  index: number;
  slides: SlideImage[];
  withPlugins?: boolean;
}

export default function LightboxClient({
  open,
  close,
  index,
  slides,
  withPlugins = true,
}: LazyLightboxProps) {
  return (
    <Lightbox
      open={open}
      close={close}
      index={index}
      slides={slides}
      plugins={withPlugins ? [Captions, Fullscreen, Counter] : undefined}
    />
  );
}
