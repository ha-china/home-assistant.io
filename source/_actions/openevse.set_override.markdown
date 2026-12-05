---
title: "设置手动覆盖"
action: openevse.set_override
domain: openevse
description: "设置或更新充电桩上的手动覆盖。"
---

使用此动作在您的 OpenEVSE 充电桩上设置或更新手动覆盖。您可以指定充电应处于激活还是禁用状态，调整目标充电电流和最大充电电流，为覆盖会话设置能量或时间限制，并选择是否在达到限制或车辆断开连接时自动清除覆盖。

此动作需要 OpenEVSE Wi-Fi 固件版本 4.0.1 或更高版本。

{% include actions/ui_header.md %}

要从自动化或脚本中设置手动覆盖：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要管理的 OpenEVSE 设备或实体（entity）。
6. 从该目标显示的动作中，选择 **设置手动覆盖**。
7. 填写您希望应用的可选覆盖设置。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
State:
  description: 覆盖充电状态（`active` 或 `disabled`）。
  required: false
Charge current:
  description: 目标充电电流，单位为安培（6–80 A）。
  required: false
Maximum current:
  description: 允许的最大充电电流，单位为安培（6–80 A）。
  required: false
Energy limit:
  description: 覆盖会话的能量限制，单位为瓦时。
  required: false
Time limit:
  description: 覆盖会话的时间限制时长。
  required: false
Auto release:
  description: 当会话完成或达到限制时自动清除覆盖。如果省略，则保留充电桩上的现有值。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `openevse.set_override`。

{% example %}
action: |
  action: openevse.set_override
  target:
    entity_id: switch.openevse_manual_override
  data:
    state: active
    charge_current: 32
    auto_release: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
state:
  description: 覆盖充电状态（`active` 或 `disabled`）。
  required: false
  type: string
charge_current:
  description: 目标充电电流，单位为安培（6–80 A）。
  required: false
  type: integer
max_current:
  description: 允许的最大充电电流，单位为安培（6–80 A）。
  required: false
  type: integer
energy_limit:
  description: 覆盖会话的能量限制，单位为瓦时。
  required: false
  type: integer
time_limit:
  description: "覆盖会话的时间限制时长，以映射（mapping）形式指定，例如 `{hours: 1, minutes: 30}`。"
  required: false
  type: map
auto_release:
  description: 当会话完成或达到限制时自动清除覆盖。
  required: false
  type: boolean
  default: "充电桩上的现有值"
{% endoptions_yaml %}

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

以 OpenEVSE 设备或其某个实体（entity）为目标，例如 `switch.openevse_manual_override`。即使多个所选实体属于同一充电桩，该动作也只对每个目标充电桩应用一次。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
