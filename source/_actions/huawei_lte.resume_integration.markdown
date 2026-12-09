---
title: "恢复集成"
action: huawei_lte.resume_integration
domain: huawei_lte
description: "恢复一个已暂停的集成。"
related_actions:
  - huawei_lte.suspend_integration
---

**Huawei LTE: 恢复集成** 动作会在集成通过 [暂停集成](/home-assistant/actions/huawei_lte.suspend_integration/) 动作被暂停后将其恢复。该集成会按需重新登录路由器。

此动作不以实体为目标。只有具有管理员权限的用户才能运行它。如果你配置了多个路由器，则需要提供路由器 URL。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复集成：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Huawei LTE: 恢复集成**。
6. 如果你配置了多个路由器，请输入要恢复的路由器的 **URL**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
URL:
  description: 要为其恢复集成的路由器的 URL。仅配置一个路由器时为可选。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `huawei_lte.resume_integration`。一个基本示例如下所示：

{% example %}
action: |
  action: huawei_lte.resume_integration
  data:
    url: "http://192.168.100.1/"
{% endexample %}

这会为给定的路由器恢复集成。

### YAML 中的选项

{% options_yaml %}
url:
  description: >
    要为其恢复集成的路由器的 URL。仅配置一个路由器时为可选。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
