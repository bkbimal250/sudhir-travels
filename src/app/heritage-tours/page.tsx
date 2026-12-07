import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('heritage-tours');

export default function HeritageToursPage() {
  return <CategoryPageTemplate slug="heritage-tours" />;
}
