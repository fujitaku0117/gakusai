Rails.application.routes.draw do
  resources :blogs
  resources :perfumes
  root "blogs#index"

  get "up" => "rails/health#show", as: :rails_health_check

  resources :events, only: %i[index new create show edit update]


end
