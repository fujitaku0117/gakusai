class AddDetailsToBlogs < ActiveRecord::Migration[8.1]
  def change
    add_column :blogs, :university_name, :string
    add_column :blogs, :prefecture, :string
    add_column :blogs, :access, :string
    add_column :blogs, :x_url, :string
    add_column :blogs, :instagram_url, :string
    add_column :blogs, :hp_url, :string
  end
end
