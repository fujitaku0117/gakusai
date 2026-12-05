class CreateBlogs < ActiveRecord::Migration[8.1]
  def change
    create_table :blogs do |t|
      t.string :title
      t.text :content
      t.time :start_time

      t.timestamps
    end
  end
end
