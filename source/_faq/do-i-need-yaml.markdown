---
title: "使用 Home Assistant 需要学习 YAML 吗？"
description: "不需要。Home Assistant 可以完全通过用户界面进行设置和使用。YAML 是一项可选的高级用户功能。"
ha_category: About Home Assistant
---

不需要。使用 Home Assistant 无需学习 {% term YAML %}。

这是关于 Home Assistant 最常见的问题之一，而过去的答案有所不同。在项目早期，几乎所有内容都需要手动编辑 YAML 文件来配置。这种情况早已不复存在。如今，用户界面可以处理绝大多数设置，只有少数特殊用例才需要 YAML。

添加 {% term integrations %}（集成）、构建仪表盘以及创建 {% term automations %}（自动化）都可以在用户界面中完成。可视化自动化编辑器可以处理绝大多数自动化，而大多数集成都是通过带有菜单和表单的引导式对话框进行设置的。

YAML 是一种简单的文本格式，Home Assistant 将其作为可选的高级用户功能提供支持。当你想要以下操作时，它会很有用：

- 在多个自动化中复用相同的配置。
- 设置少数尚未提供用户界面的集成。
- 将你的配置纳入版本控制。

如果以上情况都不适用于你，你可以放心地忽略 YAML，依然可以拥有一个功能完备的智能家居。

了解更多：

- [`configuration.yaml`](/home-assistant/docs/configuration/)
- [YAML 语法](/home-assistant/docs/configuration/yaml/)
- [添加集成](/home-assistant/getting-started/integration/)
- [自动化 Home Assistant](/home-assistant/docs/automation/)
