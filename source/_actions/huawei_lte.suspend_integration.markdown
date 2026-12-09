---
title: "暂停集成"
action: huawei_lte.suspend_integration
domain: huawei_lte
description: "暂停该集成并从路由器注销登录。"
related_actions:
  - huawei_lte.resume_integration
---

**Huawei LTE: Suspend integration** 动作会暂停该集成。它会从路由器注销该集成并停止访问路由器。当你临时需要从其他来源（例如网页浏览器）访问路由器 Web 界面时，这很有用。使用 [Resume integration](/home-assistant/actions/huawei_lte.resume_integration/) 动作来恢复。

此动作不以实体为目标。只有具有管理员权限的用户才能运行它。如果你配置了多台路由器，则需要提供路由器 URL。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停该集成：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Huawei LTE: Suspend integration**。
6. 如果你配置了多台路由器，请输入要暂停的路由器的 **URL**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
URL:
  description: 要暂停集成的路由器的 URL。仅配置了一台路由器时为可选。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `huawei_lte.suspend_integration`。一个基本示例如下：

{% example %}
action: |
  action: huawei_lte.suspend_integration
  data:
    url: "http://192.168.100.1/"
{% endexample %}

这会暂停给定路由器的该集成。

### YAML 中的选项

{% options_yaml %}
url:
  description: >
    要暂停集成的路由器的 URL。仅配置了一台路由器时为可选。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
