---
title: "获取公交出行时间"
action: google_travel_time.get_transit_times
domain: google_travel_time
response: required
description: "使用公共交通检索两个地点之间的路线备选方案和出行时间。"
related_actions:
  - google_travel_time.get_travel_times
---

**Google Maps Travel Time: Get transit times**（获取公交出行时间）动作使用公共交通检索两个地点之间的路线备选方案和出行时间，并将其作为响应数据返回。如果是驾车、步行或骑行，请改用 [Get travel times](/home-assistant/actions/google_travel_time.get_travel_times/) 动作。

此动作不针对实体（entity）。相反，您需要选择要使用的 Google Maps Travel Time 配置条目，并提供起点和终点。

{% include actions/ui_header.md %}

要从自动化或脚本中获取公交出行时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Maps Travel Time: Get transit times**。
6. 选择要使用的 **Config entry**，输入 **Origin** 和 **Destination**，并根据需要设置其他选项。
7. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `transit_times`。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Config entry:
  description: 此动作要使用的 Google Maps Travel Time 配置条目。
  required: true
Origin:
  description: 路线的起点。您可以使用地址、GPS 坐标或实体 ID。
  required: true
Destination:
  description: 路线的终点。您可以使用地址、GPS 坐标或实体 ID。
  required: true
Units:
  description: 要使用的单位制，公制或英制。
  required: false
Language:
  description: 响应使用的语言。
  required: false
Transit mode:
  description: 首选的公共交通方式，可以是 bus、subway、train、tram 或 rail。
  required: false
Transit routing preference:
  description: 公共交通路线偏好，可以是 less walking（少步行）或 fewer transfers（少换乘）。
  required: false
Departure time:
  description: 期望的出发时间，以时间字符串表示，例如 `08:00:00`。
  required: false
Arrival time:
  description: 期望的到达时间，以时间字符串表示，例如 `08:00:00`。
  required: false
Response variable:
  description: 存储结果的变量名称。如果未提供，结果将不会被存储。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `google_travel_time.get_transit_times`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: google_travel_time.get_transit_times
  data:
    config_entry_id: "013713c172577bada2874a32dbe44feb"
    origin: "1600 Amphitheatre Parkway, Mountain View, CA"
    destination: "1 Infinite Loop, Cupertino, CA"
  response_variable: transit_times
{% endexample %}

这会检索公交出行时间并将其存储在 `transit_times` 响应变量中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 此动作要使用的 Google Maps Travel Time 配置条目。
  required: true
  type: string
origin:
  description: 路线的起点。您可以使用地址、GPS 坐标或实体 ID。
  required: true
  type: string
destination:
  description: 路线的终点。您可以使用地址、GPS 坐标或实体 ID。
  required: true
  type: string
units:
  description: "要使用的单位制。为 `metric` 或 `imperial` 之一。"
  required: false
  type: string
  default: metric
language:
  description: 响应使用的语言。
  required: false
  type: string
transit_mode:
  description: >
    首选的公共交通方式。为 `bus`、`subway`、`train`、`tram` 或
    `rail` 之一。
  required: false
  type: string
transit_routing_preference:
  description: >
    公共交通路线偏好。为 `less_walking` 或
    `fewer_transfers` 之一。
  required: false
  type: string
departure_time:
  description: 期望的出发时间，以时间字符串表示，例如 `08:00:00`。
  required: false
  type: string
arrival_time:
  description: 期望的到达时间，以时间字符串表示，例如 `08:00:00`。
  required: false
  type: string
response_variable:
  description: >
    存储结果的变量名称。
    如果未提供，结果将不会被存储。
  required: false
  type: string
{% endoptions_yaml %}

{% note %}
您可以设置出发时间或到达时间，但不能在同一次动作调用中同时设置两者。
{% endnote %}

## 响应数据

{% include actions/response.md %}

响应数据是一个包含 `routes` 列表的映射。每条路线具有以下字段：

- `duration`: 以秒为单位的出行时间。
- `duration_text`: 以可读文本表示的出行时间，例如 `27 mins`。
- `static_duration_text`: 不含交通状况的出行时间，以可读文本表示。
- `distance_meters`: 以米为单位的距离。
- `distance_text`: 以可读文本表示的距离，例如 `15.2 km`。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
