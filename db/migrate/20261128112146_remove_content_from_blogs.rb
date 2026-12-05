class RemoveContentFromBlogs < ActiveRecord::Migration[8.1]
  def change
    remove_column :blogs, :content, :text
  end
end
