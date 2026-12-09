---
title: "导航至途经点"
action: tesla_fleet.navigate_to_waypoints
domain: tesla_fleet
description: "使用 Google Place ID 向您的 Tesla 车辆发送有序行程。"
related_actions:
  - tesla_fleet.navigate_to_destination
  - tesla_fleet.navigate_to_coordinates
---

**导航至途经点**（Navigate to waypoints）动作会向您的 Tesla 车辆导航发送一个有序的地点列表。最后一个地点是最终目的地，之前的所有地点都是中途停靠点。

使用 [Google Place ID](https://developers.google.com/maps/documentation/places/web-service/place-id) 来标识地点。您可以通过 Google 的 [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder) 查找 ID。

{% include actions/ui_header.md %}

要从自动化或脚本中发送行程：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当（When）** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行（Then do）** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tesla Fleet: Navigate to waypoints**。
6. 选择要接收行程的 **车辆**。
7. 按照行程顺序输入每个 **Place ID**。将最终目的地放在最后。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要接收行程的车辆。
Place IDs:
  description: 按行程顺序排列的 Google Place ID。输入不带 `refId:` 前缀的纯 ID。最后一个 ID 是最终目的地。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tesla_fleet.navigate_to_waypoints`。一个基本示例如下：

{% example %}
action: |
  action: tesla_fleet.navigate_to_waypoints
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    place_ids:
      - ChIJVTPokywQkFQRmtVEaUZlJRA
      - ChIJQWCmo89rkFQRZQfQ6oJUz7o
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要接收行程的车辆的 ID。
  required: true
  type: string
place_ids:
  description: >
    按行程顺序排列的非空 Google Place ID 纯 ID 列表。最后一个 ID 是最终目的地。
  required: true
  type: list
{% endoptions_yaml %}

## 注意事项

- 在此动作中提供完整行程，包括最终目的地。
- 如有需要，车辆会被唤醒，并且需要 **Vehicle Commands** 权限范围。
- 该动作只发送您提供的 ID。它不会查询地址或坐标，也不会向 Google 验证这些 ID。
- Place ID 可能会发生变化。Google 建议刷新存储超过 12 个月的 ID。如果地点迁移或某个 ID 失效，请更新您保存的 ID。
- 重复的 ID 会原样转发。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：工作日早晨发送送学路线

每个工作日早上 7:30，向汽车发送送孩子上学加办公室的路线，以便您上车前导航已就绪。

- **触发器**：时间：早上 7:30
- **条件**：周一至周五
- **动作**：导航至途经点，包含学校停靠点和办公室目的地

{% details "工作日早晨发送送学路线的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send school run on weekday mornings"
  triggers:
    - trigger: time
      at: "07:30:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: tesla_fleet.navigate_to_waypoints
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        place_ids:
          - ChIJVTPokywQkFQRmtVEaUZlJRA
          - ChIJQWCmo89rkFQRZQfQ6oJUz7o
{% endexample %}

{% enddetails %}

### 自动化：从仪表盘启动已保存的行程

在您的仪表盘上添加一个按钮，向汽车发送已保存的多点行程。该按钮是一个需要单独创建的 [input button](/home-assistant/integrations/input_button/) {% term helper %}（辅助元素）。

- **触发器**：Input button：按下
- **动作**：导航至途经点，包含已保存的停靠点

{% details "从仪表盘启动已保存行程的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start saved trip from dashboard"
  triggers:
    - trigger: state
      entity_id: input_button.car_trip
  actions:
    - action: tesla_fleet.navigate_to_waypoints
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        place_ids:
          - ChIJVTPokywQkFQRmtVEaUZlJRA
          - ChIJQWCmo89rkFQRZQfQ6oJUz7o
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
