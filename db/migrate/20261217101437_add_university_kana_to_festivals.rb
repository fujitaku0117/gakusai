class AddUniversityKanaToFestivals < ActiveRecord::Migration[8.1]
  def change
    add_column :festivals, :university_kana, :string
  end
end
