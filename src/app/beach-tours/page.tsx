import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('beach-tours');

export default function BeachToursPage() {
  return <CategoryPageTemplate slug="beach-tours" />;
}
