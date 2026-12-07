import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('wildlife-tours');

export default function WildlifeToursPage() {
  return <CategoryPageTemplate slug="wildlife-tours" />;
}
