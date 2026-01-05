# 酒店客房管理系统 - 小程序

本项目是基于 uni-app 开发的酒店客房管理系统移动端应用，支持微信小程序平台。

## 技术栈

- **框架**: [uni-app](https://uniapp.dcloud.net.cn/) (Vue 3 + Composition API)
- **样式**: SCSS / CSS3 (全系统采用淡紫色偏蓝渐变 UI 主题)
- **网络请求**: uni.request (封装于 `utils/request.js`)

## 主要功能

- **首页概览**: 实时展示今日入住率、剩余空房等统计数据。
- **客房管理**: 浏览房间状态、快速搜索房间、录入/编辑房间信息。
- **入住管理**: 办理入住手续、查看当前入住列表、办理退房及费用结算。
- **宾客管理**: 统一管理宾客信息，支持按姓名/手机号/身份证搜索。
- **数据统计**: 包含客房出租率、年度收入统计、实时房态占比等多维度分析。
- **界面视觉**: 全系统统一的淡紫色偏蓝渐变风格，功能卡片化设计。

## 目录结构

```text
miniApp/
├── pages/
│   ├── index/        # 首页
│   ├── rooms/        # 客房列表及编辑
│   ├── business/     # 入住办理及列表
│   ├── guests/       # 宾客信息查询
│   └── statistics/   # 数据分析统计页 (新增)
├── utils/
│   ├── request.js    # 接口请求封装
│   └── format.js     # 数据格式化工具
├── App.vue           # 应用入口组件
├── main.js           # Vue 初始化入口
├── pages.json        # 页面路由配置
└── manifest.json     # 项目配置 (AppID 等)
```

## 界面预览

> 提示：请在 `miniApp/` 下创建 `screenshots/` 目录并放入对应图片。

| 首页概览 | 数据统计 | 客房管理 |
| :---: | :---: | :---: |
| ![首页](screenshots/home.png) | ![统计](screenshots/stats.png) | ![客房](screenshots/rooms.png) |

| 办理入住 | 费用结算 | 宾客列表 |
| :---: | :---: | :---: |
| ![入住](screenshots/checkin.png) | ![结算](screenshots/checkout.png) | ![宾客](screenshots/guests.png) |

## 运行与部署

1.  使用 [HBuilderX](https://www.dcloud.io/hbuilderx.html) 打开 `miniApp` 目录。
2.  点击菜单栏的 **运行 -> 运行到小程序模拟器 -> 微信开发者工具**。
3.  确保后端服务已启动，并根据需要修改 `utils/request.js` 中的 `baseUrl`。

## 敏感信息处理

本项目采用后端脱敏机制，确保数据安全：
- 手机号: `138****8888`
- 身份证: `110101********1234`
前端直接展示后端返回的已处理数据，相关数据模型定义见后端的 `schemas.py`。
