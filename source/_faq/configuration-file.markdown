---
title: "为什么 Home Assistant 使用 YAML 进行高级用户配置？"
description: "YAML 对人类友好且易于阅读，这使它非常适合仍在文件中配置的少量高级用户设置。"
ha_category: Configuration
---

Home Assistant 中的大多数内容都通过用户界面进行配置，您无需查看配置文件。对于仍在文件中配置的少量高级用户设置，Home Assistant 使用 [YAML](/home-assistant/docs/configuration/yaml/) 而不是 JSON 或 XML，因为 YAML 更易于手动阅读和编写。没有容易忘记的逗号，没有需要配对的闭合标签，缩进也让文档结构一目了然。

如果您想知道是否需要学习 YAML，请参阅[使用 Home Assistant 需要学习 YAML 吗？](/home-assistant/faq/#do-i-need-to-learn-yaml-to-use-home-assistant)
