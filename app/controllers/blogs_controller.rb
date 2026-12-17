class BlogsController < ApplicationController

  def index
    today = Time.current.beginning_of_day
    upcoming, past = Blog.all.partition { |b| b.start_time.present? && b.start_time >= today }

    # これから開催：近い順（昇順）
    upcoming.sort_by!(&:start_time)
    # 終了済み：最近終わった順（降順）、日付未定は最後
    past.sort_by! { |b| [b.start_time ? 0 : 1, b.start_time ? -b.start_time.to_i : 0] }

    @blogs = upcoming + past
  end

  def new
    @blog = Blog.new
  end

  def create
    p "===== 送信されたデータ ====="
    p params

    @blog = Blog.new(blog_params)

    p "===== 保存前のデータ ====="
    p @blog.attributes

    if @blog.save
      redirect_to blogs_path, notice: "予定を作成しました！"
    else
      p @blog.errors.full_messages
      render :new, status: :unprocessable_entity
    end
  end

  def show
    @blog = Blog.find(params[:id])
  end

  def edit
    @blog = Blog.find(params[:id])
  end

  def update
    @blog = Blog.find(params[:id])

    if @blog.update(blog_params)
      redirect_to blogs_path, notice: "予定を更新しました！"
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @blog = Blog.find(params[:id])
    @blog.destroy

    redirect_to blogs_path, notice: "予定を削除しました！"
  end

  private

  def blog_params
    params.require(:blog).permit(
      :title,
      :start_time,
      :university_name,
      :prefecture,
      :category,
      :access,
      :x_url,
      :instagram_url,
      :hp_url,
      :latitude,
      :longitude
    )
  end

end