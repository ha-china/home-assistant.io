---
title: "重启 Home Assistant"
action: homeassistant.restart
domain: homeassistant
description: "在检查配置后重启 Home Assistant。"
related_actions:
  - homeassistant.stop
  - homeassistant.check_config
  - homeassistant.reload_all
related:
  - docs: /common-tasks/general/restarting/#restarting-home-assistant
    title: 重启 Home Assistant
---

使用此动作来重启 Home Assistant。在重启之前，Home Assistant 会检查配置。如果检查失败，重启将被取消，以免您留下一个损坏的设置。一个常见的用途是应用那些只有在完全重启后才会生效的更改。

您也可以重启进入安全模式，该模式会在不加载自定义集成和自定义仪表盘卡片的情况下启动 Home Assistant。当其中某一项导致 Home Assistant 无法正常启动时，这会很有用。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中重启 Home Assistant：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Restart Home Assistant**。
6. 要在不加载自定义集成和卡片的情况下启动，请打开 **Safe mode**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Safe mode:
  description: 在不加载自定义集成和自定义仪表盘卡片的情况下重启。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `homeassistant.restart`。一个基本示例如下所示：

{% example %}
action: |
  action: homeassistant.restart
{% endexample %}

要重启进入安全模式：

{% example %}
action: |
  action: homeassistant.restart
  data:
    safe_mode: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
safe_mode:
  description: 在不加载自定义集成和自定义仪表盘卡片的情况下重启。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- 如果配置检查失败，Home Assistant 不会重启。相反，它会创建一个 ID 为 `persistent_notification.homeassistant_check_config` 的持久通知，并且日志中会显示检查失败的原因。
- 要在不重启的情况下检查配置，请使用[检查 Home Assistant 配置](/home-assistant/actions/homeassistant.check_config/)动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
