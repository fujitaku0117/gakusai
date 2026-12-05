class DropTweetTagRelations < ActiveRecord::Migration[8.1]
  def change
    drop_table :tweet_tag_relations, if_exists: true
  end
end
