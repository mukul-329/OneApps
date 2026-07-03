import { Category } from "../lib/mock-data";

type CategoryCardProps = {
  category: Category;
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="card category-card">
      <h3>{category.name}</h3>
      <p>{category.description}</p>
    </article>
  );
}
