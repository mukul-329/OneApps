import { createAppListing, createCategory } from "../app/admin/actions";

type AdminFormsProps = {
  categories: Array<{
    id: string;
    name: string;
  }>;
};

export function AdminForms({ categories }: AdminFormsProps) {
  return (
    <section className="section-block">
      <div className="section-heading">
        <span>Admin Actions</span>
        <h2>Create categories and onboard official app links.</h2>
      </div>

      <div className="grid admin-grid">
        <form action={createCategory} className="card admin-form-card">
          <h3>Add Category</h3>
          <label>
            <span>Name</span>
            <input name="name" placeholder="Entertainment" required type="text" />
          </label>
          <label>
            <span>Description</span>
            <textarea
              name="description"
              placeholder="Streaming, music, and video platforms in one place."
              rows={4}
            />
          </label>
          <button className="primary-button" type="submit">
            Save Category
          </button>
        </form>

        <form action={createAppListing} className="card admin-form-card">
          <h3>Add App Listing</h3>
          <label>
            <span>Name</span>
            <input name="name" placeholder="Netflix" required type="text" />
          </label>
          <label>
            <span>Description</span>
            <textarea
              name="description"
              placeholder="Stream movies and series from the official platform."
              rows={4}
            />
          </label>
          <label>
            <span>Official URL</span>
            <input
              name="officialUrl"
              placeholder="https://www.netflix.com"
              required
              type="url"
            />
          </label>
          <label>
            <span>Category</span>
            <select defaultValue="" name="categoryId" required>
              <option disabled value="">
                Select a category
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <button className="primary-button" type="submit">
            Save App
          </button>
        </form>
      </div>
    </section>
  );
}
