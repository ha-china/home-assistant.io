---
title: "获取行程时间"
action: google_travel_time.get_travel_times
domain: google_travel_time
response: required
description: "获取两个地点之间的路线备选方案和行程时间。"
related_actions:
  - google_travel_time.get_transit_times
---

**Google Maps Travel Time: Get travel times**（获取行程时间）动作可获取两个地点之间的路线备选方案和行程时间，并将其作为响应数据返回。它支持驾车、步行和骑行。如需公共交通，请改用 [Get transit times](/home-assistant/actions/google_travel_time.get_transit_times/)（获取公交时间）动作。

此动作不针对实体（entity）。相反，您需要选择使用 [Google Maps Travel Time](/home-assistant/integrations/google_travel_time/) 集成的哪个配置条目，并提供起点和终点。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取行程时间：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Maps Travel Time: Get travel times**。
6. 选择要使用的 **Config entry**，输入 **Origin** 和 **Destination**，并根据需要设置其他选项。
7. 在 **Response variable** 字段中，输入一个用于存储结果的名称，例如 `travel_times`。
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
Mode:
  description: 出行方式，可以是驾车、步行或骑行。
  required: false
Units:
  description: 要使用的单位制，可以是公制或英制。
  required: false
Language:
  description: 响应所使用的语言。
  required: false
Avoid:
  description: 要避开的路线特征，可以是收费路段、高速公路、轮渡或室内路段。
  required: false
Travel routing preference:
  description: 计算路线时需要考虑的因素，对应于 [RoutingPreference](https://developers.google.com/maps/documentation/routes/reference/rest/v2/RoutingPreference)。默认值为 traffic-aware optimal，可提供最高质量的行程时间。Traffic-unaware 路线规划使用 Compute Routes Essentials SKU，其免费使用额度更高。
  required: false
Traffic model:
  description: 计算驾车路线时使用的交通模型，可以是 best guess、pessimistic 或 optimistic。
  required: false
Departure time:
  description: 期望的出发时间，以时间字符串表示，例如 `08:00:00`。
  required: false
Response variable:
  description: 用于存储结果的变量名称。如果未提供，则不会存储结果。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `google_travel_time.get_travel_times`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: google_travel_time.get_travel_times
  data:
    config_entry_id: "013713c172577bada2874a32dbe44feb"
    origin: "1600 Amphitheatre Parkway, Mountain View, CA"
    destination: "1 Infinite Loop, Cupertino, CA"
  response_variable: travel_times
{% endexample %}

这会获取行程时间并将其存储在 `travel_times` 响应变量中。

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
mode:
  description: >
    出行方式。可以是 `driving`、`walking` 或
    `bicycling` 之一。
  required: false
  type: string
  default: driving
units:
  description: "要使用的单位制。可以是 `metric` 或 `imperial` 之一。"
  required: false
  type: string
  default: metric
language:
  description: 响应所使用的语言。
  required: false
  type: string
avoid:
  description: >
    要避开的路线特征。可以是 `tolls`、`highways`、`ferries` 或
    `indoor` 之一。
  required: false
  type: string
travel_routing_preference:
  description: >
    计算路线时使用的路线规划偏好。可以是
    `traffic_aware_optimal`、`traffic_aware` 或 `traffic_unaware` 之一。
  required: false
  type: string
  default: traffic_aware_optimal
traffic_model:
  description: >
    计算驾车路线时使用的交通模型。可以是
    `best_guess`、`pessimistic` 或 `optimistic` 之一。当
    `travel_routing_preference` 为 `traffic_unaware` 或 `traffic_aware` 时不允许使用。
  required: false
  type: string
departure_time:
  description: 期望的出发时间，以时间字符串表示，例如 `08:00:00`。
  required: false
  type: string
response_variable:
  description: >
    用于存储结果的变量名称。
    如果未提供，则不会存储结果。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应数据是一个包含 `routes` 列表的映射。每条路线具有以下字段：

- `duration`：以秒为单位的行程时间。
- `duration_text`：以易读文本表示的行程时间，例如 `27 mins`。
- `static_duration_text`：不含交通状况的行程时间，以易读文本表示。
- `distance_meters`：以米为单位的距离。
- `distance_text`：以易读文本表示的距离，例如 `15.2 km`。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
