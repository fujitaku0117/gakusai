class AddUniversityKanaToBlogs < ActiveRecord::Migration[8.1]
  def change
    add_column :blogs, :university_kana, :string
  end
end
