import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('adventure-tours');

export default function AdventureToursPage() {
  return <CategoryPageTemplate slug="adventure-tours" />;
}
