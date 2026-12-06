---
title: "2015年1月24日发布说明"
description: "2015年1月24日发布说明"
date: 2015-01-24 18:36 0000
date_formatted: "January 24, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

我刚刚将开发分支的最新版本合并到 master。以下是本次发布的一些亮点：

**通过前端进行配置**<br>
Phliips Hue 现在将被自动发现，并使用新的 `configurator` 组件与用户交互以完成设置过程。

**Wink Hub 支持**<br>
感谢 John McLaughlin 和 Geoff Norton 所做的工作，我们现在支持连接到 Wink hub 的灯、开关和传感器。

**入门指南和组件页面已重新组织**<br>
入门说明已拆分为每个组件单独的页面和一个总体概览页面。目标是让每个组件都有一个页面来描述：

- 它的功能
- 如何设置
- 它维护哪些状态
- 它提供哪些服务
- 额外的开发提示

**更合理的错误**<br>
Home Assistant 现在应会抛出更好的错误，并在你没有正确的 Python 3 版本、忘记克隆 git 子模块或安装依赖项时提供解决方案。

**更顺畅的首次启动**<br>
Home Assistant 现在支持 `--open-ui` 和 `--demo-mode` 命令行属性，以自动打开浏览器并有内容可展示。Home Assistant 现在支持在没有密码的情况下运行，允许界面在启动时自动登录。
