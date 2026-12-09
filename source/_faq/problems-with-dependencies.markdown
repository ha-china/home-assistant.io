---
title: "依赖项问题"
description: "Home Assistant 中几乎所有依赖项问题都来自自定义集成，例如从 Marketplace（以前称为 HACS）安装的集成。"
ha_category: Usage
---

Home Assistant 中几乎所有依赖项问题都来自自定义 {% term integrations %}，例如你从 Marketplace（以前称为 HACS）安装的集成。

Home Assistant 会为每个官方集成测试并附带自己的一套依赖项，并将它们一起更新。在正常使用中，你不应该看到来自官方集成的依赖项错误。如果出现了，请[报告问题](https://github.com/home-assistant/core/issues)，以便我们进行调查。

对于自定义集成，当自定义集成尚未针对新的 Home Assistant 版本进行更新，或与其他自定义集成冲突时，可能会出现依赖项问题。第一步是重启 Home Assistant，并查看[日志](/home-assistant/integrations/logger/#viewing-logs)以获取确切的错误信息。然后：

- 检查自定义集成是否有可用的新版本，并进行更新。
- 查看自定义集成的问题跟踪器，看看其他人是否遇到同样的问题。
- 如果问题是在 Home Assistant 更新后立即出现的，在等待自定义集成修复期间，你可以恢复更新之前的[自动备份](/home-assistant/common-tasks/general/backups/)（如果有的话）。
