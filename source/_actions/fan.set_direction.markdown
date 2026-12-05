---
title: "设置风扇方向"
action: fan.set_direction
domain: fan
description: "设置风扇的旋转方向。"
related_actions:
  - fan.turn_on
  - fan.toggle
---

**设置风扇方向**动作适用于可以反转旋转方向的风扇。当你希望一个方向用于制冷、相反方向用于更柔和的气流模式时，可以使用它。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在创建自动化，请在 **当** 部分添加触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择区域、楼层、设备或标签。
6. 从该目标显示的动作中，选择 **设置风扇方向**。
7. 在 **方向** 下，选择 **正向** 或 **反向**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Direction:
  description: 风扇旋转的方向。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.set_direction`。一个基本示例如下：

{% example %}
action: |
  action: fan.set_direction
  target:
    entity_id: fan.ceiling_fan
  data:
    direction: forward
{% endexample %}

这会将 `fan.ceiling_fan` 设置为 `forward` 方向。

### YAML 中的选项

{% options_yaml %}
direction:
  description: 风扇旋转的方向。接受 `forward` 或 `reverse`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持改变方向的风扇。
- 有效的 YAML 值为 `forward` 和 `reverse`。
- 改变方向本身不会打开风扇。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：下午将吊扇设置为正向

如果你希望在一天中最热的时候有更强的向下气流，可以自动将风扇切换为正向。

- **触发器**：时间：13:00
- **动作**：设置风扇方向
  - **目标**：吊扇
  - **方向**：正向

{% details "下午正向气流的 YAML 示例" %}

{% example %}
automation: |
  alias: "Ceiling fan forward in the afternoon"
  triggers:
    - trigger: time
      at: "13:00:00"
  actions:
    - action: fan.set_direction
      target:
        entity_id: fan.ceiling_fan
      data:
        direction: forward
{% endexample %}

{% enddetails %}

### 自动化：夜间将卧室风扇设置为反向

如果你的风扇支持，反向旋转可以在你睡觉时带来更柔和的感觉。

- **触发器**：时间：22:00
- **动作**：设置风扇方向
  - **目标**：卧室风扇
  - **方向**：反向

{% details "夜间反向气流的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedroom fan reverse at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: fan.set_direction
      target:
        entity_id: fan.bedroom
      data:
        direction: reverse
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
