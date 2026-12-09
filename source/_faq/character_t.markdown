---
title: "发现无法作为任何标记开头的字符 '\t'"
description: "这个 YAML 错误意味着制表符混入了你的某个配置文件中。请将其替换为两个空格。"
ha_category: Usage
---

这个错误意味着在你的某个 {% term YAML %} 配置文件中使用了制表符而不是两个空格。将制表符替换为两个空格，错误就会消失。

只有当你手动编辑 YAML 时才需要考虑这个问题。大多数用户从不这样做，因为 {% term integrations %}（集成）、仪表盘和 {% term automations %}（自动化）都是通过用户界面配置的。如果你自己没有打开过 YAML 文件，那么这个错误很可能来自某个自定义集成或你从别处复制过来的代码片段。

了解更多：

- [YAML 语法](/home-assistant/docs/configuration/yaml/)
- [使用 Home Assistant 需要学习 YAML 吗？](/home-assistant/faq/#do-i-need-to-learn-yaml-to-use-home-assistant)
