import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('family-tours');

export default function FamilyToursPage() {
  return <CategoryPageTemplate slug="family-tours" />;
}
