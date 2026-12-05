---
title: "设置房间温度"
action: mill.set_room_temperature
domain: mill
description: "为 Mill 房间设置离家、舒适和睡眠温度。"
---

使用此动作在 Mill 应用中设置房间的温度。您通过房间名称来标识房间，并为其设置离家、舒适和睡眠温度中的任意一项。

这在自动化中非常实用，例如，在您外出时降低房间的舒适温度，并在您到家之前再将其调高。

{% include actions/ui_header.md %}

要从自动化或脚本中设置房间温度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mill: Set room temperature**。
6. 输入 **房间名称**，并设置您想要更改的温度。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Room name:
  description: 要更改的房间的名称。
  required: true
Away temperature:
  description: 离家模式下的房间温度。
  required: false
Comfort temperature:
  description: 舒适模式下的房间温度。
  required: false
Sleep temperature:
  description: 睡眠模式下的房间温度。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `mill.set_room_temperature`。一个基本示例如下：

{% example %}
action: |
  action: mill.set_room_temperature
  data:
    room_name: "Kitchen"
    comfort_temp: 21
{% endexample %}

这会将厨房房间的舒适温度设置为 21 度。

### YAML 中的选项

{% options_yaml %}
room_name:
  description: >
    要更改的房间的名称。
  required: true
  type: string
away_temp:
  description: >
    离家模式下的房间温度。
  required: false
  type: integer
comfort_temp:
  description: >
    舒适模式下的房间温度。
  required: false
  type: integer
sleep_temp:
  description: >
    睡眠模式下的房间温度。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 房间名称必须与 Mill 应用中配置的房间相匹配。
- 您只需设置想要更改的温度。留空的温度将保持不变。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：外出时降低舒适温度

当所有人都离开家时，降低客厅的舒适温度以节省能源。

- **触发器**：状态改变
  - **实体**：Home 地理位置区域
  - **到**：0
- **动作**：Mill: Set room temperature

{% details "外出时降低温度的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower Mill living room temperature when away"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: mill.set_room_temperature
      data:
        room_name: "Living room"
        comfort_temp: 17
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
