'use client';

import { BRAND } from '@/data/brand';
import type { IndiaRegion } from '@/types/travel';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { EnquiryForm } from '@/features/enquiry/EnquiryForm';

interface EnquiryDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCircuit?: string;
  defaultRegion?: IndiaRegion;
}

export function EnquiryDrawer({
  open,
  onOpenChange,
  defaultCircuit,
  defaultRegion,
}: EnquiryDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent side="right" className="sm:max-w-lg">
        <DrawerHeader>
          <DrawerTitle>{BRAND.name} — Enquiry Desk</DrawerTitle>
          <DrawerDescription>
            Departing from {BRAND.headquarters.fullLocation}. Domestic India journeys curated by {BRAND.management}.
          </DrawerDescription>
        </DrawerHeader>
        <div className="pt-5">
          <EnquiryForm
            defaultCircuit={defaultCircuit}
            defaultRegion={defaultRegion}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
