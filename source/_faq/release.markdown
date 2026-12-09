---
title: “Home Assistant 的下一个版本什么时候发布？”
description: “Home Assistant 的新稳定版于每月第一个星期三发布，发布前一周为测试期。”
ha_category: Common
---

Home Assistant 的新稳定版于每月第一个星期三发布。确切日期列在 Home Assistant 贡献者网站的[即将举行的活动日历](https://contributors.home-assistant.io/community/reference/events/)中。

你可以浏览[完整的发布历史和发布公告博客文章](/home-assistant/blog/categories/core/)，查看任何过去的版本。

## 每月发布的版本稳定吗？

稳定。每月发布的版本就是 Home Assistant 的稳定版，也是我们推荐所有人使用的版本。每个版本都会经过：

- 为期约一周的测试期（beta），期间由数千名用户在真实环境中测试候选版本。
- 每次更改时对数百个{% term integrations %}进行持续自动化测试。
- 如果在初始发布后出现重要问题，会在当月内发布较小的补丁版本（例如 `2026.5.1`、`2026.5.2`）。

更新可以直接从用户界面安装，你可以在[每次更新前创建备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)，以便在出现问题时回滚。更多信息请参阅 [Home Assistant 的更新会破坏东西吗？](/home-assistant/faq/#do-home-assistant-updates-break-things)。

## 帮助测试下一个版本

每次发布前的最后一周是测试期（beta）。如果你想帮助测试下一个版本，可以在{% my system_dashboard title="Settings > System > Updates" %}中选择加入 beta 渠道。Beta 测试者可以阅读 [beta 版本发布说明](https://rc.home-assistant.io/latest-release-notes/)，在 [Home Assistant Discord 服务器](/home-assistant/join-chat)的 `#beta` 频道获取帮助，并被鼓励[在 GitHub 上报告问题](/home-assistant/help/#bugs-and-feature-requests)。
