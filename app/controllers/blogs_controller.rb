class BlogsController < ApplicationController

  def index
    @blogs = Blog.all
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
    params.require(:blog).permit(:title, :content, :start_time)
  end

end
