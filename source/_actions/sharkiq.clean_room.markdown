---
title: "清扫房间"
action: sharkiq.clean_room
domain: sharkiq
description: "清扫用户指定的一个或多个特定房间。"
---

**Shark IQ: 清扫房间** 动作会让 Shark IQ 扫地机器人清扫一个或多个特定房间，而不是清扫整个家。可用房间是您在 Shark Clean 应用中设置的房间。

如果您想要定点清扫，可以使用此动作。例如，创建一个自动化，在晚餐后只清扫厨房，而无需运行完整的清扫流程。

{% include actions/ui_header.md %}

要在自动化或脚本中清扫特定房间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Shark IQ: 清扫房间**。
6. 在 **目标** 下，选择要控制的扫地机器人实体。
7. 输入要清扫的 **房间**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Rooms:
  description: 要清扫的房间列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sharkiq.clean_room`。一个基本示例如下：

{% example %}
action: |
  action: sharkiq.clean_room
  target:
    entity_id: vacuum.my_vacuum
  data:
    rooms:
      - "Entry"
      - "Living Room"
{% endexample %}

这会让 Shark IQ 扫地机器人 `vacuum.my_vacuum` 清扫玄关和客厅。

### YAML 中的选项

{% options_yaml %}
rooms:
  description: >
    要清扫的房间列表。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="vacuum" %}

## 了解更多

- 每个房间名称的书写方式必须与 Shark Clean 应用中显示的完全一致。要查找 Home Assistant 能识别的名称，请查看您的 Shark 扫地机器人实体的 `Rooms` 属性，例如在[工具](/home-assistant/docs/tools/dev-tools/)中查看。
- 如果您在 UI 中使用区域选择器，请将区域名称的格式设置为与扫地机器人 `Rooms` 属性中的名称一致。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：晚餐后清扫厨房和餐厅

创建一个自动化，在晚餐后让扫地机器人只清扫厨房和餐厅，跳过全屋清扫流程。

- **触发器**：时间：20:30
- **动作**：Shark IQ: 清扫房间
  - **目标**：厨房和餐厅

{% details "晚餐后清扫特定房间的 YAML 示例" %}

{% example %}
automation: |
  alias: "Clean kitchen and dining room after dinner"
  triggers:
  - trigger: time
    at: "20:30:00"
  actions:
  - action: sharkiq.clean_room
    target:
      entity_id: vacuum.shark_iq
    data:
      rooms:
        - "Kitchen"
        - "Dining Room"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
