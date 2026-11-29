import CardGrid from './CardGrid';

interface CategorySectionProps {
  category: string;
  questions: string[];
  isSpecial?: boolean;
}

const CategorySection = ({
  category,
  questions,
  isSpecial = false,
}: CategorySectionProps) => (
  <details className={`category-section${isSpecial ? ' category-section--special' : ''}`}>
    <summary className={`category-title${isSpecial ? ' category-title--special' : ''}`}>
      {category}
    </summary>
    <div className="category-panel">
      <CardGrid questions={questions} />
    </div>
  </details>
);

export default CategorySection;
