class AddLatLngToBlogs < ActiveRecord::Migration[8.1]
  def change
    add_column :blogs, :latitude, :float
    add_column :blogs, :longitude, :float
  end
end
