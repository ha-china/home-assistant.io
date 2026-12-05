---
title: "安装更新"
action: update.install
domain: update
description: "为设备或服务安装更新。"
related_actions:
  - update.skip
  - update.clear_skipped
---

使用此动作为设备或服务安装可用的更新，例如在您方便的时间更新灯泡的固件或加载项（add-on）。

{% include actions/ui_header.md %}

要从自动化或脚本中安装更新：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要安装的更新。
6. 在该目标显示的动作中，选择 **Install update**。
7. 可选：设置特定版本，或在您的更新支持时请求备份。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Version:
  description: 要安装的版本。如果留空，将安装最新的可用版本。您的更新实体（entity）必须支持选择版本。
  required: false
Backup:
  description: 在安装更新之前创建备份。您的更新实体必须支持创建备份。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `update.install`。一个基本示例如下：

{% example %}
action: |
  action: update.install
  target:
    entity_id: update.my_light_bulb
{% endexample %}

这将为 `update.my_light_bulb` 安装最新的可用更新。

### YAML 中的选项

{% options_yaml %}
version:
  description: 要安装的版本。如果留空，将安装最新的可用版本。您的更新实体必须支持选择版本。
  required: false
  type: string
backup:
  description: 在安装更新之前创建备份。您的更新实体必须支持创建备份。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持安装更新的更新实体。
- version 和 backup 选项仅在您的更新实体支持时才有效。请查阅提供该更新的集成（integration）的文档。
- 即使您之前跳过了某个更新，此动作仍会安装最新的可用版本。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：如果更新仍然可用，则在晚上安装更新

在确认更新仍然可用后，在较为空闲的时间安装更新。

- **Trigger**：Time: 21:00
- **Condition**：State
  - **Entity**：Office router firmware update
  - **State**：Update available
- **Action**：Install update
  - **Target**：Office router update

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Install an update during the evening if it is still available"
    triggers:
      - trigger: time
        at: "21:00:00"
    conditions:
      - condition: state
        entity_id: update.office_router_firmware
        state: "on"
    actions:
      - action: update.install
        target:
          entity_id: update.office_router_firmware
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
