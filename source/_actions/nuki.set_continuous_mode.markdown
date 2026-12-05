---
title: "设置持续模式"
action: nuki.set_continuous_mode
domain: nuki
description: "启用或禁用 Nuki Opener 的持续模式。"
related_actions:
  - nuki.lock_n_go
---

使用此动作（action）为 Nuki Opener 开启或关闭持续模式。持续模式类似于 Ring-to-Open 功能，但没有时间限制。启用后，只要按下门铃按钮，门就会打开，例如在诊所或营业中的商店。在其他 Nuki 产品上，此动作不会产生任何效果。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中设置持续模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要控制的区域、楼层、设备、标签或实体（entity）。
6. 在该目标显示的动作中，在 **Nuki Bridge** 下，选择 **Set continuous mode**。
7. 打开 **Enable** 以启用持续模式，或保持关闭以禁用它。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Enable:
  description: "打开以启用持续模式，或保持关闭以禁用它。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nuki.set_continuous_mode`。一个基本示例如下：

{% example %}
action: |
  action: nuki.set_continuous_mode
  target:
    entity_id: lock.front_door_opener
  data:
    enable: true
{% endexample %}

这将在 `lock.front_door_opener` 上启用持续模式。

### YAML 中的选项

{% options_yaml %}
enable:
  description: "是否启用或禁用持续模式。"
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 持续模式仅适用于 Nuki Opener。在其他 Nuki 设备上运行此动作没有效果。
- 与 Ring-to-Open 不同，持续模式会一直保持激活状态，直到您将其禁用，因此当您不再希望门铃响起时门自动打开，请记得将其关闭。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在办公时间启用持续模式

使用此自动化在每天早上启用持续模式，并在晚上再次禁用它，以便在您营业期间访客可以进入。

- **触发器**：时间：09:00
- **动作**：Nuki Bridge：Set continuous mode
  - **目标**：Front door opener
  - **Enable**：开

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Enable continuous mode during office hours"
    triggers:
      - trigger: time
        at: "09:00:00"
    actions:
      - action: nuki.set_continuous_mode
        target:
          entity_id: lock.front_door_opener
        data:
          enable: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
