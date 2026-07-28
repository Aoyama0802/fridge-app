import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pagesは https://ユーザー名.github.io/リポジトリ名/ のように
  // サブフォルダ配下で公開されるため、そのフォルダ名に置き換えてください。
  // 例: リポジトリ名が "fridge-app" なら base: "/fridge-app/"
  // ※ リポジトリ名が "ユーザー名.github.io" の場合(ユーザー用サイト)は base: "/" のままでOK
  base: "/fridge-app/",
});
