---
title: "重新加载核心配置"
action: homeassistant.reload_core_config
domain: homeassistant
description: "重新加载 YAML 中 homeassistant 部分下的核心配置。"
related_actions:
  - homeassistant.reload_all
  - homeassistant.set_location
---

使用此操作可以重新加载 YAML 中 `homeassistant:` 部分下的核心配置，以及它所链接的文件。重新加载后，新配置即被应用。一个常见用途是在不完整重启的情况下应用对 `homeassistant:` 部分的更改。

新的 `customize:` 设置将在受影响实体（entity）的状态下次更新时生效。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中重新加载核心配置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Reload Core configuration**。
6. 选择 **Save**。

### UI 中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `homeassistant.reload_core_config`。一个基本示例如下：

{% example %}
action: |
  action: homeassistant.reload_core_config
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 新的 `customize:` 设置将在受影响实体的状态下次更新时生效。
- 要一次性重新加载所有内容，请使用 [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/) 操作。

{% include actions/stuck.md %}

{% include actions/related.md %}
