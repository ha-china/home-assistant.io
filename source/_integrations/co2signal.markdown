---
description: 有关如何在 Home Assistant 中使用 Electricity Maps（原名为 CO2Signal）数据的说明
ha_release: 0.87
ha_domain: co2signal
---

**Electricity Maps** {% term integration %}（原名为 CO2Signal）会查询 [Electricity Maps](https://app.electricitymaps.com/home-assistant) API，以获取特定区域的 CO2 强度。
可以通过家庭位置、纬度/经度或区域键（zone key）为你的家庭收集数据。

此 API 使用与 [Electricity Maps 应用](https://app.electricitymaps.com/map/) 所示相同的数据。
并非世界上所有国家/地区都受支持，因此在设置集成之前，请检查该应用以验证本地可用性。

## 使用场景

Electricity Maps 集成可帮助你实时了解电网的碳强度。此信息可用于：

- 在碳强度较低的时段安排高能耗任务（例如为电动汽车充电或运行电器）。
- 创建响应电网条件变化的自动化。
- 可视化你所在区域在迈向更清洁能源方面的进展。
- 了解天气条件如何影响你所在区域的可再生能源可用性。
- 在 {% my energy title="**Energy Dashboard**" %} 中跟踪你家庭能源使用的碳影响。

## 前提条件

要配置并使用此集成，你需要通过在 [Electricity Maps Home Assistant 页面](https://app.electricitymaps.com/home-assistant) 上激活 Home Assistant 访问权限，从 Electricity Maps 获取免费的 API 密钥。

请注意，API 密钥仅限于一个位置，称为区域（zone）。区域表示特定的电网区域。这些区域与你的公用事业提供商不匹配。激活访问时，你需要为家庭位置选择并指定区域。例如，美国有多个区域，如 `US-CENT-SWPP`（Southwest Power Pool）、`US-CAR-DUK`（Duke Energy Carolinas）或 `US-CAR-CPLE`（Duke Energy Progress East）。

要查找你的区域标识符，你可以：
- 检查 [Electricity Maps 应用](https://app.electricitymaps.com/map/live/fifteen_minutes)，查看哪个区域覆盖你的位置。你可以从 URL 获取确切的区域键。对于法国，URL 类似于 `.../map/zone/FR/live/...`。区域键位于 `.../zone/{zone key}` 之后。在此示例中，区域键为 `FR`。
- 使用 [覆盖范围表](https://app.electricitymaps.com/coverage) 按地理区域查找区域。

{% include integrations/config_flow.md %}

该集成在设置时提供以下配置选项：

{% configuration_basic %}
位置:
  description: 在以下选项中选择：使用 Home Assistant 配置的家庭位置、特定区域键，或自定义纬度/经度坐标。
API 密钥:
  description: 激活访问后，在 [Electricity Maps Home Assistant 页面](https://app.electricitymaps.com/home-assistant) 上显示的 API 密钥。
{% endconfiguration_basic %}

当基于纬度/经度配置位置时，系统会提示你输入以下内容：

{% configuration_basic %}
纬度:
  description: 你家庭位置的纬度。
经度:
  description: 你家庭位置的经度。
{% endconfiguration_basic %}

当基于区域键配置位置时，系统会提示你输入以下内容：

{% configuration_basic %}
区域键:
  description: 你家庭位置的区域键。对于大多数国家/地区，这是两位字母的 ISO 3166-1 alpha-2 国家/地区代码（例如，德国的 `DE`，英国的 `GB`）。但是，对于美国，你需要指定包含特定电网区域的区域键，例如 Southwest Power Pool 的 `US-CENT-SWPP`、Duke Energy Carolinas 的 `US-CAR-DUK`，或 Duke Energy Progress East 的 `US-CAR-CPLE`。你可以在 [Electricity Maps 应用](https://app.electricitymaps.com) 中找到区域键，或使用 [Zones API 参考](https://app.electricitymaps.com/developer-hub/api/reference#zones)。
{% endconfiguration_basic %}

## 支持的功能

### 传感器

该集成会为每个已配置的位置创建两个传感器：

- **碳强度**：显示你所在区域电力生产的碳强度，单位为 gCO2eq/kWh（每千瓦时二氧化碳当量的克数）。
- **化石燃料百分比**：显示当前电网中有多少比例的电力生产依赖化石燃料。

## 示例

### 创建仪表盘卡片

你可以创建仪表卡片来可视化电力的碳强度：

```yaml
type: gauge
entity: sensor.electricity_maps_carbon_intensity
name: Carbon Intensity
min: 0
max: 500
severity:
  green: 0
  yellow: 150
  red: 300
```

### 自动化示例：在碳强度低时运行电器

此自动化会在碳强度降至特定阈值以下时启动洗碗机：

```yaml
alias: "Run Dishwasher at Low Carbon Intensity"
description: "Starts the dishwasher when carbon intensity is low"
trigger:
  - trigger: numeric_state
    entity_id: sensor.electricity_maps_carbon_intensity
    below: 100
    for:
      minutes: 10
condition:
  - condition: time
    after: "22:00:00"
    before: "06:00:00"
  - condition: state
    entity_id: binary_sensor.dishwasher_ready
    state: "on"
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.dishwasher
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Dishwasher started during low carbon intensity period ({{ states('sensor.electricity_maps_carbon_intensity') }} gCO2eq/kWh)"
```


### 创建历史记录图表以跟踪变化

将此添加到你的仪表盘，以跟踪碳强度在一天中的变化：

```yaml
type: history-graph
entities:
  - entity: sensor.electricity_maps_carbon_intensity
    name: Carbon Intensity
hours_to_show: 24
refresh_interval: 60
```

### 能源仪表盘集成

设置完成后，Electricity Maps 集成会自动用于能源仪表盘。碳强度数据会在能源仪表盘中显示为实时仪表，展示你家庭用电的碳足迹。

你无需手动配置任何内容——能源仪表盘会自动检测并使用该集成，根据你的能源消耗和当前电网碳强度来计算并显示你家庭的碳排放。

要查看此信息：
1. 导航到 {% my energy title="**Energy Dashboard**" %}。
2. 在仪表盘中查找碳强度仪表。

如果你在能源仪表盘中看不到碳信息：
1. 确保 Electricity Maps 集成已正确设置并正常工作。
2. 确认你已在 Home Assistant 中配置能源监控。

## 数据更新

该集成默认每 15 分钟从 Electricity Maps API {% term polling polls %} 数据。实际更新频率可能受你的 API 套餐的速率限制约束。

## 已知限制

- API 密钥仅限于一个区域。区域表示特定的电网区域。激活访问时你需要指定该区域。你可以在 [Electricity Maps Home Assistant 页面](https://app.electricitymaps.com/home-assistant) 上更改区域。如果你需要更改区域，则需要删除并重新配置该集成。
- 并非所有地理区域都受 Electricity Maps 支持。请查看其应用以了解你所在区域是否有覆盖。

## 故障排除

### 集成设置失败

#### 症状：设置期间显示“给定的令牌无效”

如果你在设置期间看到令牌无效错误，你的 API 密钥可能无效或已过期。

##### 解决方法

1. 确认你已从 [Electricity Maps Home Assistant 页面](https://app.electricitymaps.com/home-assistant) 正确复制 API 密钥。
2. 检查你的 Home Assistant 访问权限在 [Electricity Maps Home Assistant 页面](https://app.electricitymaps.com/home-assistant) 上是否仍然有效。
3. 如果问题仍然存在，请尝试生成新的 API 密钥。

#### 症状：设置期间显示“所选位置没有可用数据”

如果你收到“所选位置没有可用数据”错误，则你提供的坐标或区域键可能不受 Electricity Maps 支持，或者可能存在区域不匹配。

##### 解决方法

1. 检查 [Electricity Maps 应用](https://app.electricitymaps.com) 以验证你所在位置的覆盖情况。
2. 如果使用区域键，请确认你使用的是正确格式。例如，对于美国，你应该使用像 `US-CENT-SWPP` 这样的特定区域键，而不是仅使用 `US`。对于国家级数据，请使用两位 ISO 国家/地区代码。
3. 确保你在 Home Assistant 中输入的区域键与激活访问时选择的区域一致。如果你需要更改区域，请在 [Electricity Maps Home Assistant 页面](https://app.electricitymaps.com/home-assistant) 上更改，然后删除并重新配置该集成。
4. 尝试使用区域键而不是坐标。这样更准确，也更不容易出错。
5. 如果你的确切位置不受支持，请尝试使用最近的支持位置。

### 传感器显示“不可用”

如果成功设置后传感器显示为“不可用”，则 API 连接可能存在问题。

#### 解决方法

1. 检查你的互联网连接。
2. 确认你的 API 密钥当天仍有可用配额。
3. 检查 Electricity Maps 服务是否正在经历停机。
4. 如果问题仍然存在，请重启 Home Assistant。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
