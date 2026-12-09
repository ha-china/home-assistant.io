---
title: "导航到目的地"
action: tesla_fleet.navigate_to_destination
domain: tesla_fleet
description: "将车辆的导航设置为一个地址、地点名称或地图链接。"
related_actions:
  - tesla_fleet.navigate_to_coordinates
---

**导航到目的地**动作会向您的 Tesla 车辆的导航发送一个地址、地点名称或地图链接，效果与从手机向汽车分享位置相同。

{% include actions/ui_header.md %}

要从自动化或脚本发送目的地：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Tesla Fleet: Navigate to destination**。
6. 选择要发送目的地的 **Vehicle**。
7. 输入 **Destination**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Vehicle:
  description: 要发送目的地的车辆。
Destination:
  description: 要导航到的地址、地点名称或地图链接。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tesla_fleet.navigate_to_destination`。一个基本示例如下：

{% example %}
action: |
  action: tesla_fleet.navigate_to_destination
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    destination: "1600 Amphitheatre Parkway, Mountain View, CA"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要发送目的地的车辆的 ID。
  required: true
  type: string
destination:
  description: >
    要导航到的地址、地点名称或地图链接。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 如有需要，车辆会被唤醒，并且需要 **Vehicle Commands** 权限范围。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：导航到您的下一个日程

在日历事件开始前半小时，将事件的位置发送到汽车。

- **触发器**：Calendar: 事件开始前 30 分钟
- **条件**：事件有位置信息
- **动作**：导航到目的地，使用事件的位置

{% details "导航到下一个日程的 YAML 示例" %}

{% example %}
automation: |
  alias: "Navigate to next appointment"
  triggers:
    - trigger: calendar
      entity_id: calendar.personal
      event: start
      offset: "-0:30:0"
  conditions:
    - condition: template
      value_template: "{{ trigger.calendar_event.location | default('', true) != '' }}"
  actions:
    - action: tesla_fleet.navigate_to_destination
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        destination: "{{ trigger.calendar_event.location }}"
{% endexample %}

{% enddetails %}

### 自动化：从仪表盘发送目的地

在仪表盘的文本输入框中输入目的地并发送到汽车。该文本输入框是您单独创建的 [input text](/home-assistant/integrations/input_text/) {% term helper %}（辅助元素）。

- **触发器**：Input text: 值发生变化
- **动作**：导航到目的地，使用新值

{% details "从仪表盘发送目的地的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send destination to car"
  triggers:
    - trigger: state
      entity_id: input_text.car_destination
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.state not in ['', 'unknown', 'unavailable'] }}"
  actions:
    - action: tesla_fleet.navigate_to_destination
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        destination: "{{ trigger.to_state.state }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
