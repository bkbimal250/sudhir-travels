import {
  CategoryPageTemplate,
  createCategoryMetadata,
} from '@/features/tours/CategoryPageFactory';

export const metadata = createCategoryMetadata('hill-station-tours');

export default function HillStationToursPage() {
  return <CategoryPageTemplate slug="hill-station-tours" />;
}
