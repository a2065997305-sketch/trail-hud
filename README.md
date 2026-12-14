# 山野导航 HUD · 云端自动编译包

本压缩包内置 **GitHub Actions 双平台全自动云端编译脚本**，上传后 GitHub 免费云端服务器会自动安装 Android SDK 和 Windows 打包工具，同时生成 **Android `.apk`** 和 **Windows 免安装 `.exe`**：

1. 在 GitHub 新建一个仓库（公开或私有均可）。
2. 解压本压缩包，将所有文件（包含 `.github` 文件夹、`www` 文件夹、`scripts` 文件夹、`main.js`、`package.json`）上传到仓库根目录。
3. 打开仓库顶部的 **Actions** 标签页，等待约 3~4 分钟（两个任务都变成绿色对勾 ✅）。
4. 点进该次运行记录，拉到页面最底部的 **Artifacts** 区域：
   - 点击 **`ShanYeDaoHang-HUD-Android-APK`** 下载安卓安装包（解压得到 `app-debug.apk`）。
   - 点击 **`ShanYeDaoHang-HUD-Windows-EXE`** 下载电脑单文件版（解压得到 `山野导航HUD 1.0.0.exe`）。
