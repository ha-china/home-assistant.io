---
title: "获取行程时间"
action: waze_travel_time.get_travel_times
domain: waze_travel_time
response: required
description: "获取两个地点之间的路线备选方案和行程时间。"
---

**Waze Travel Time: Get travel times**（获取行程时间）动作可获取两个地点之间的路线备选方案和行程时间。

当你希望自动化或脚本按需查询实时行程时间时，这非常有用，例如决定何时出发，或查找沿线的确切街道名称。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体（entity）或标签（label）。相反，你需要提供起点、终点和路线偏好。

{% include actions/ui_header.md %}

要从自动化或脚本中获取行程时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Waze Travel Time: Get travel times**。
6. 输入 **Origin**、**Destination** 和 **Region**，然后可选地设置其他选项。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Origin:
  description: 路线的起点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
  required: true
Destination:
  description: 路线的终点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
  required: true
Region:
  description: 区域，用于控制使用哪个 Waze 服务器。可选 US、North America、Europe、Israel 或 Australia。
  required: true
Realtime travel time?:
  description: 使用实时数据而非统计数据。默认关闭。
  required: false
Vehicle type:
  description: 要使用的车辆。可选 car、taxi 或 motorcycle。默认为 car。
  required: false
Units:
  description: 要使用的单位制。可选 metric 或 imperial。默认为 metric。
  required: false
Avoid toll roads?:
  description: 避开收费公路。默认关闭。
  required: false
Avoid roads needing a vignette / subscription?:
  description: 避开需要通行证（vignette）或订阅的公路。默认关闭。
  required: false
Avoid ferries?:
  description: 避开轮渡。默认关闭。
  required: false
Streets to include:
  description: 一个或多个必须包含在所选路线中的确切街道名称。匹配区分大小写，必须包含空格和特殊字符。
  required: false
Streets to exclude:
  description: 一个或多个不得包含在所选路线中的确切街道名称。匹配区分大小写，必须包含空格和特殊字符。
  required: false
Time delta:
  description: 相对于当前的时间偏移，用于计算该时间的路线。正值表示未来，负值表示过去。
  required: false
Base coordinates:
  description: 当 Waze 为一个地址找到多个匹配地点时，会选择最接近这些坐标的地点。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `waze_travel_time.get_travel_times`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: waze_travel_time.get_travel_times
  data:
    origin: "51.330436, 3.802043"
    destination: "51.445677, 3.749929"
    region: eu
  response_variable: routes
{% endexample %}

这会查询路线并将结果存储在 `routes` 变量中。

### YAML 中的选项

{% options_yaml %}
origin:
  description: >
    路线的起点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
  required: true
  type: string
destination:
  description: >
    路线的终点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
  required: true
  type: string
region:
  description: >
    区域，用于控制使用哪个 Waze 服务器。可选 `us`
    （美国）、`na`（北美）、`eu`（欧洲）、`il`（以色列）
    或 `au`（澳大利亚）。
  required: true
  type: string
realtime:
  description: >
    使用实时数据而非统计数据。
  required: false
  type: boolean
  default: false
vehicle_type:
  description: >
    要使用的车辆。可选 `car`、`taxi` 或 `motorcycle`。
  required: false
  type: string
  default: car
units:
  description: >
    要使用的单位制。可选 `metric` 或 `imperial`。
  required: false
  type: string
  default: metric
avoid_toll_roads:
  description: >
    避开收费公路。
  required: false
  type: boolean
  default: false
avoid_subscription_roads:
  description: >
    避开需要通行证（vignette）或订阅的公路。
  required: false
  type: boolean
  default: false
avoid_ferries:
  description: >
    避开轮渡。
  required: false
  type: boolean
  default: false
incl_filter:
  description: >
    一个或多个必须包含在所选路线中的确切街道名称。匹配区分大小写，
    必须包含空格和特殊字符。
  required: false
  type: list
excl_filter:
  description: >
    一个或多个不得包含在所选路线中的确切街道名称。匹配区分大小写，
    必须包含空格和特殊字符。
  required: false
  type: list
time_delta:
  description: >
    相对于当前的时间偏移，用于计算该时间的路线。正值表示未来，
    负值表示过去。
  required: false
  type: map
base_coordinates:
  description: >
    当 Waze 为一个地址找到多个匹配地点时使用的坐标（纬度和经度）。
    例如：`latitude: 52.5200` 和 `longitude: 13.4050`。
  required: false
  type: map
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `routes` 列表。每条路线包含：

- `name`：路线的简短描述，通常是沿途的一条主要道路。
- `distance`：路线的距离，使用所选单位制。
- `duration`：路线的行程时间，单位为分钟。
- `street_names`：沿线的街道名称列表。

对于上面的示例，响应类似于：

{% example %}
output: |
  routes:
    - duration: 16.15
      distance: 13.942
      name: B455 - Boelckestraße Wiesbaden
      street_names:
        - Eleonorenstraße
        - Wiesbadener Straße
        - Otto-Suhr-Ring
        - Boelckestraße
    - duration: 16.9
      distance: 15.319
      name: L3482 - Wiesbadener Landstraße Wiesbaden
      street_names:
        - Eleonorenstraße
        - Wiesbadener Landstraße
        - Kasteler Straße
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
