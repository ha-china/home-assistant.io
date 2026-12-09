---
title: "Home Assistant 更新会导致问题吗？"
description: "对大多数用户来说，更新 Home Assistant 是安全的。你可以在每次更新前创建备份，破坏性变更会提前公告，如果出现问题还可以回滚。"
ha_category: About Home Assistant
---

对大多数用户来说，更新 Home Assistant 是安全且顺利的。

你可能会遇到的许多旧文章和论坛帖子，描述的是更新 Home Assistant 曾经是一件非常麻烦的事情。那时你必须小心谨慎，阅读每一篇发布说明，并且经常需要深入配置文件来事后修复问题。对大多数人来说，情况早已不再如此。如今，Home Assistant 会为你处理所有升级工作，包括其操作系统、核心（core）、用户界面以及你的 {% term apps %}。

Home Assistant 每月第一个星期三发布新版本，期间还会有较小的修复版本。有几项机制让更新过程在默认情况下就是安全的：

- 你可以[在每次更新前创建备份](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)，这样如果某些功能不适合你，就可以回滚。
- 每个版本发布前都有一个公开的测试期，因此问题通常会在稳定版发布之前被发现并修复。
- 破坏性变更会提前记录在[发布说明](/home-assistant/blog/categories/core/)中，让你知道需要注意什么。
- 内置的[修复系统](/home-assistant/integrations/repairs/)会在更新后主动标记任何问题，并引导你逐步解决它们。
- 你可以选择何时更新，如果愿意等待，也可以跳过某个版本。

当更新后确实出现问题时，通常只影响单个 {% term integration %}，尤其是社区维护的集成，而不是整个安装。如果你遇到困难，可以[恢复最近的备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)，回到更新前的状态。

了解更多：

- [备份](/home-assistant/common-tasks/general/backups/)
- [发布说明](/home-assistant/blog/categories/core/)
- [修复](/home-assistant/integrations/repairs/)
