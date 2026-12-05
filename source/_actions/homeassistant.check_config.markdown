---
title: "检查 Home Assistant 配置"
action: homeassistant.check_config
domain: homeassistant
description: "检查 Home Assistant YAML 配置文件是否存在错误。"
related_actions:
  - homeassistant.restart
  - homeassistant.reload_all
---

使用此操作可以在不应用更改的情况下检查 Home Assistant YAML 配置文件是否存在错误。它会读取并验证这些文件，但不会将其加载到 Home Assistant 中。一个常见的用途是在重启之前确认配置有效。

如果发现错误，Home Assistant 会创建一条持久通知，并将详细信息写入日志。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中检查配置：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Check Home Assistant configuration**。
6. 选择 **Save**。

### UI 中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `homeassistant.check_config`。一个基本示例如下：

{% example %}
action: |
  action: homeassistant.check_config
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 此操作仅检查配置，不会加载或应用任何更改。
- 如果发现错误，请在[日志]({% my logs %})中查看详细信息。

{% include actions/stuck.md %}

{% include actions/related.md %}
