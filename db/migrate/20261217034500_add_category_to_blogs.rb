class AddCategoryToBlogs < ActiveRecord::Migration[8.1]
  def change
    add_column :blogs, :category, :string
  end
end
