import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('pilgrimage-tours');

export default function PilgrimageToursPage() {
  return <CategoryPageTemplate slug="pilgrimage-tours" />;
}
