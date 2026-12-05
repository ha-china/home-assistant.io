---
title: "在指定时长内激活配置文件"
action: vallox.set_profile
domain: vallox
description: "在 Vallox 设备上激活通风配置文件，可选择设置持续时长。"
related_actions:
  - vallox.set_profile_fan_speed_home
  - vallox.set_profile_fan_speed_away
  - vallox.set_profile_fan_speed_boost
---

使用此动作在您的 Vallox 设备上激活通风配置文件，并可选择设置其保持激活状态的时长。

{% include actions/ui_header.md %}

要从自动化或脚本中设置配置文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Vallox: Activate profile for duration**。
6. 设置 **Profile**，并可选择设置 **Duration**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Profile:
  description: "要激活的配置文件：`home`、`away`、`boost`、`fireplace`、`extra` 或 `auto`。"
  required: true
Duration:
  description: "配置文件保持激活状态的时长（以分钟为单位），取值范围为 1 到 65535。仅适用于 `boost`、`fireplace` 和 `extra` 配置文件。值为 65535 时将激活配置文件且不设超时。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `vallox.set_profile`。一个基本示例如下：

{% example %}
action: |
  action: vallox.set_profile
  data:
    profile: boost
    duration: 30
{% endexample %}

这会将 Boost 配置文件激活 30 分钟。

### YAML 中的选项

{% options_yaml %}
profile:
  description: "要激活的配置文件：`home`、`away`、`boost`、`fireplace`、`extra` 或 `auto`。"
  required: true
  type: string
duration:
  description: "配置文件保持激活状态的时长（以分钟为单位），取值范围为 1 到 65535。仅适用于 `boost`、`fireplace` 和 `extra` 配置文件。值为 65535 时将激活配置文件且不设超时。"
  required: false
  type: integer
{% endoptions_yaml %}

此动作不支持目标（target）。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
