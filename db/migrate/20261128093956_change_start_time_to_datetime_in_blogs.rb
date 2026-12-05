class ChangeStartTimeToDatetimeInBlogs < ActiveRecord::Migration[8.1]
  def change
    change_column :blogs, :start_time, :datetime
  end
end

