# health-ui-prototypes

暖色系健康管理小程序的移动端 Web 交互原型。基于已经确认的四页设计：个人健康档案、健康数据与饮食运动、血糖管理、体脂管理。仅使用虚构示例数据。

## 运行

```bash
python3 -m http.server 8080
```

打开 http://localhost:8080 。也可用任意静态服务器部署。无需 npm 安装或构建。

## 交互

- 移动端自适应，桌面侧栏预览。
- 档案切换、编辑年龄/性别/体型、数字人自动匹配。
- 健康史、饮食、运动、用药及血糖/体脂记录录入，本地 localStorage 保存。
- SVG 趋势图、时间范围和记录标签切换。趋势数据为固定示例，时间筛选仅演示界面，不做真实统计。
- 设备绑定、上传、测评和社区为明确标注的占位入口。

## 设计规范

品牌渐变 #FF3131 → #FF914D；辅助渐变 #EB4B3F → #F0945B；砖红 #BF504E、温暖橙 #ED7D31、蒲公英绿 #6A984D、浅棕 #B09A6B、落叶黄 #F5BE40、香槟色 #F6EDDD。

## 数字人

将之前生成的透明 PNG 放入 assets/avatars/，名称为 `{gender}-{age_group}-{body}.png`。gender 为 male/female，age_group 为 young (18–39)、middle (40–59)、senior (60+)，body 为 slim/standard/full。未安装原始图片时显示明确的导入入口，不使用任何替代 SVG 人物。用户主动选择体型，不按 BMI 自动判断。原型 PNG 可放在 docs/reference/。

## 说明

没有真实用户认证、服务器、医疗建议、设备接口或权限控制。所有数据为示例，不能用于诊疗。浏览器本地存储仅用于原型，勿录入真实个人或医疗信息。

## 安装已确认的原始素材

必须使用之前交付的 `health-ui-repository-assets.zip`（18 张透明数字人 + 5 张原型设计图），不要重新绘制或压缩人物。

方式 A（推荐，团队共享）：在仓库根目录解压素材包，再提交 Git。

```bash
unzip ~/Downloads/health-ui-repository-assets.zip -d .
git add assets/avatars docs/reference
git commit -m "assets: add approved original avatar and reference PNGs"
git push origin main
```

方式 B（立即在浏览器体验）：启动原型后，点击「导入原始图片素材」，直接选择完整 ZIP 或多个 PNG。浏览器会将原始文件保存在 IndexedDB；无需每次导入，但不会自动推送到 GitHub。桌面端可点击「查看确认版设计图」对照原始页面。ZIP 解压需要支持 DecompressionStream(deflate-raw) 的现代浏览器；旧版本可先解压并多选 PNG。

没有素材文件时，页面显示导入入口，不再绘制低保真占位人物。
