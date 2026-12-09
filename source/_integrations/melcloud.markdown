---
description: MELCloud 集成
ha_release: 0.106
ha_domain: melcloud
---

**MELCloud** {% term integration %} 集成将三菱电机（Mitsubishi Electric）支持 [MELCloud](https://www.melcloud.com/) 的设备接入 Home Assistant。

## 设备支持

- 空气-空气热泵，例如空调机组 - **支持**
- 空气-水热泵 - **支持**
- 能量回收通风机 - **不支持**
- 其他 - **不支持**

{% include integrations/config_flow.md %}

## 空气-空气设备

空气-空气热泵提供 `climate` 和 `sensor` 平台。设备能力可能会限制可用的参数和传感器。

### Climate

`climate` 平台实体可以控制以下参数：

- 电源（通过 HVAC 模式）
- 目标温度
- 运行模式（HVAC 模式）
- 风扇速度
- 水平与垂直导风板位置

#### 状态属性

|属性|描述|示例|
|---------|-----------|-------|
|`vane_horizontal` |当前水平导风板位置或模式|`auto`|
|`vane_horizontal_positions` |可用的水平导风板位置和模式|`auto, split, swing`|
|`vane_vertical` |当前垂直导风板位置或模式|`auto`|
|`vane_vertical_positions` |可用的垂直导风板位置和模式|`auto, split, swing`|

#### 控制导风板

可以使用 [Set vane horizontal](/home-assistant/actions/melcloud.set_vane_horizontal/) 和 [Set vane vertical](/home-assistant/actions/melcloud.set_vane_vertical/) 动作来控制水平和垂直导风板位置。

climate 实体的摆动模式也会控制垂直导风板位置，水平摆动模式则控制水平导风板位置。

### Sensor

`sensor` 平台实体提供以下属性：

- 室内温度
- 室外温度
- 能耗 - 总耗电量（kWh）。**并非所有型号都支持。**
- 每日能耗 - 24 小时内的耗电量（kWh）。该读数会在 MELCloud 服务所在时区的午夜重置。确切时间需要通过观察传感器数值直到检测到重置来确定。

### Switch

可以使用以下开关：

- **防冻保护**：启用或禁用已配置的防冻保护。
- **过热保护**：启用或禁用已配置的过热保护。

## 空气-水设备

空气-水设备提供 `water_heater`、`climate`、`select`、`number`、`sensor` 和 `binary_sensor` 平台。

### Climate

空气-水系统中的每个暖气区域都会提供一个 `climate` 平台实体。可以控制以下参数：

- 电源（开/关）。MELCloud 只暴露一个系统级的电源状态，因此关闭某个区域也会停止其他区域和热水箱。
- HVAC 模式：`heat` 或 `off`，具备制冷能力的系统还支持 `cool`。
- 目标室内温度。

每个区域的温度控制方式（**Room**、**Flow** 或 **Curve**）通过运行模式 `select` 实体选择，在水温（flow temperature）模式下通过水温 `number` 实体设置目标水温。请参阅下文的 [Select](#select) 和 [Number](#number) 部分。

#### 状态属性

|属性|描述|示例|
|---------|-----------|-------|
|`status` |当前运行状态|`idle`|

### Select

每个暖气区域都会提供一个运行模式 `select` 实体。它设置区域如何控制温度，对应 MELCloud 应用中的 **Room** / **Flow** / **Curve** 选项：

- **Room**：区域以 `climate` 实体上设置的室内温度为目标。
- **Flow**：区域以某个水温为目标。
- **Curve**：区域遵循设备上配置的天气补偿曲线；目标自动确定。仅限制热。

制热或制冷方向通过 `climate` 实体的 HVAC 模式单独设置，切换方向时会保留所选的控制方式。

### Number

每个暖气区域都会提供一个水温 `number` 实体，用于设置其目标水温。它跟随区域当前的制热或制冷方向，并且仅在区域由水温方式控制时可用。该设置在其他控制方式下不生效。

### Sensor

`sensor` 平台实体提供以下属性：

**区域传感器**（每个暖气区域）：

- 室内温度
- 区域供水温度，每 1-2 小时轮询一次
- 区域回水温度，每 1-2 小时轮询一次

**设备传感器：**

- 水箱水温
- 室外温度 – 精度 1°C，每 1-2 小时轮询一次
- 系统供水温度
- 系统回水温度
- 锅炉供水温度
- 锅炉回水温度
- 混合水箱温度
- 冷凝温度
- 热泵频率（压缩机频率，单位 Hz）
- 需求百分比
- 每日制热能耗：
  - 消耗
  - 产出
- 每日制冷能耗：
  - 消耗
  - 产出
- 每日热水能耗：
  - 消耗
  - 产出

每日能耗传感器使用状态类 `total_increasing`，与能源仪表盘兼容。数值会在 MELCloud 服务时区的午夜重置。

### Binary sensor

以下二进制传感器指示部件的运行状态，并被归类为诊断实体：

- 锅炉
- 增温加热器 1
- 增温加热器 2 _([默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))_
- 增温加热器 2+ _（默认禁用）_
- 浸入式加热器
- 水泵 1
- 水泵 2
- 水泵 3 _（默认禁用）_
- 水泵 4 _（默认禁用）_
- 三通阀
- 两通阀 _（默认禁用）_

只有当设备报告相应部件状态时才会创建二进制传感器。标记为_默认禁用_的实体可以在实体设置中启用。

### Water heater

`water_heater` 平台实体可以控制以下参数：

- 电源 - 控制整个系统。
- 目标水箱温度
- 运行模式

#### 状态属性

|属性|描述|示例|
|---------|-----------|-------|
|`status` |当前运行状态|`heat`|

{% include integrations/actions.md %}

## MELCloud 自动化示例

通过导风板动作，您可以决定空调吹出的风吹向哪里。

{% include docs/paste_yaml_tip.md %}

### 自动化：制冷时让风左右摆动

当空调开始制冷时，让导风板左右摆动，使冷风散布到整个房间。

- **触发器**：状态改变
  - **实体**：客厅温控器
  - **属性**：HVAC 动作
  - **到**：制冷
- **动作**：MELCloud: Set vane horizontal
  - **目标**：客厅空调（`climate.living_room`）
  - **位置**：`swing`

{% details "YAML example for swinging the air while cooling" %}

{% example %}
automation: |
  alias: "Swing the air from side to side while cooling"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: hvac_action
      to: "cooling"
  actions:
    - action: melcloud.set_vane_horizontal
      target:
        entity_id: climate.living_room
      data:
        position: swing
{% endexample %}

{% enddetails %}

### 自动化：制热时让风上下摆动

热空气会上升。当空调开始制热时，让导风板上下摆动，使暖风与室内空气更好地混合。

- **触发器**：状态改变
  - **实体**：客厅空调（`climate.living_room`）
  - **到**：制热
- **动作**：MELCloud: Set vane vertical
  - **目标**：客厅空调（`climate.living_room`）
  - **位置**：`swing`

{% details "YAML example for swinging the air while heating" %}

{% example %}
automation: |
  alias: "Swing the air up and down while heating"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      to: "heat"
  actions:
    - action: melcloud.set_vane_vertical
      target:
        entity_id: climate.living_room
      data:
        position: swing
{% endexample %}

{% enddetails %}
