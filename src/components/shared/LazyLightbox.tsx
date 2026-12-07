'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import type { LazyLightboxProps } from '@/components/shared/LightboxClient';

const DynamicLightboxClient = dynamic(
  () => import('@/components/shared/LightboxClient'),
  { ssr: false }
);

export function LazyLightbox(props: LazyLightboxProps) {
  const [hasOpened, setHasOpened] = React.useState(props.open);

  React.useEffect(() => {
    if (props.open && !hasOpened) {
      setHasOpened(true);
    }
  }, [props.open, hasOpened]);

  if (!hasOpened && !props.open) {
    return null;
  }

  return <DynamicLightboxClient {...props} />;
}
