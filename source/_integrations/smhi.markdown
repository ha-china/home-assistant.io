---
description: 在 Home Assistant 中显示瑞典各地位置的 SMHI 天气预报、天气雷达、雷暴概率和火灾风险。
ha_release: 0.81
ha_domain: smhi
---

**SMHI** {% term integration %} 集成将来自瑞典气象水文研究所 [SMHI](https://www.smhi.se/) 的天气预报、天气雷达和火灾风险预报引入 Home Assistant。您可以用它在仪表盘上显示您家的天气和预报，查看现在哪里在下雨，或在预计有雷暴或高火灾风险时收到通知。

该集成适用于瑞典境内及附近的位置，无需账户或 API 密钥。您添加的每个位置都会成为 Home Assistant 中的一个独立条目，包含该位置的天气实体和传感器。

## 使用场景

- 在仪表盘上显示您家当前的天气以及每日或每小时的预报。
- 在可能有雷暴时收到通知，让您有时间收起花园家具或拔掉敏感电子设备的电源。
- 在天气雷达上查看您家现在是否在下雨，并在仪表盘上显示瑞典的雷达地图。
- 在点燃烧烤或篝火之前查看火灾风险，或在风险较高时收到通知。
- 通过将第二个位置（如避暑别墅）添加为单独条目，来关注那里的天气。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Location:
  description: "您想要获取天气数据的位置。在地图上选择它。默认情况下，地图显示您的 Home Assistant 家庭位置。该位置必须位于 SMHI 预报区域内，该区域覆盖瑞典及其附近地区。"
{% endconfiguration_basic %}

如果您将地图图钉保持在 Home Assistant 家庭位置，该条目将被命名为 **Home**。对于任何其他位置，条目将被命名为 **Weather** 加上坐标。要添加更多位置，请再次添加该集成。

## 重新配置

您可以将条目移动到不同的位置，而无需移除该集成。您的实体及其历史记录将被保留。

条目在移动后会保留其名称。如果名称不再适合新位置，请重命名该条目。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **SMHI** 集成。
2. 在条目旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
3. 在地图上选择新的 **Location**，然后选择 **Submit**。

## 支持的功能

**SMHI** 集成为每个位置提供以下实体。

### 天气

- **Weather**
  - **描述**：该位置当前的天气和预报。可在仪表盘上与天气预报卡片一起使用，或在自动化和脚本中与 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作一起使用。
  - **当前值**：天气状况、温度、湿度、气压、风速、阵风速度、风向、能见度和云量。
  - **预报**：每日、每小时和每日两次（白天和夜间）。
  - **备注**：实体以条目命名，其实体 ID 以 `weather.smhi_` 开头。例如，`weather.smhi_home`。
  - **属性**：
    - **雷暴概率**：雷暴的概率，以百分比表示。

### 天气传感器

- **雷暴概率**
  - **描述**：雷暴的概率。
  - **单位**：%
- **降水类别**
  - **描述**：预期的降水类型。
  - **选项**：无降水、雨、雷暴、冻雨、混合/冰、雪、湿雪、雨夹雪、冰粒、霰、冰雹、毛毛雨、冻毛毛雨
- **冻结降水**
  - **描述**：以冻结形式（如雪或冰）降下的降水比例。
  - **单位**：%
- **总云量**
  - **描述**：总云量的平均值。
  - **单位**：%
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **低云量**
  - **描述**：低层云量的平均值。
  - **单位**：%
  - **备注**：默认禁用。
- **中云量**
  - **描述**：中层云量的平均值。
  - **单位**：%
  - **备注**：默认禁用。
- **高云量**
  - **描述**：高层云量的平均值。
  - **单位**：%
  - **备注**：默认禁用。

### 火灾风险传感器

所有火灾风险传感器默认禁用。要使用它们，请[启用您需要的传感器](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **FWI 指数**
  - **描述**：以风险等级表示的火灾天气指数（FWI）。
  - **选项**：极低风险、低风险、中等风险、高风险、极高风险、极端高风险
- **火灾天气指数**
  - **描述**：以数字表示的火灾天气指数（FWI）。数值越高表示火灾风险越高。
- **初始蔓延指数**
  - **描述**：预期的火灾蔓延速度（ISI）。
- **累积指数**
  - **描述**：可供火灾使用的燃料总量（BUI）。
- **细小可燃物湿度码**
  - **描述**：地面上死亡的细小可燃物的含水量（FFMC）。
- **腐殖质湿度码**
  - **描述**：中等深度的松散压实有机层中的含水量（DMC）。
- **干旱码**
  - **描述**：深层压实有机层中的含水量（DC）。
- **最高草地火灾风险**
  - **描述**：根据 SMHI 草地火灾模型得出的最高草地火灾风险。
  - **选项**：积雪覆盖、草地火灾季节结束、低、中等、高、极高
- **潜在蔓延速度**
  - **描述**：火灾在未修剪且未放牧的天然草地中蔓延的速度。
  - **单位**：m/min
- **燃料干燥度**
  - **描述**：森林燃料中可用的水量。
  - **选项**：非常潮湿、潮湿、中等潮湿、干燥、非常干燥、极端干燥

### 雷达传感器

雷达传感器显示 SMHI 天气雷达当前在该位置测量的数据。两个传感器默认禁用。要使用它们，请[启用您需要的传感器](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **雷达降水强度**
  - **描述**：根据最新的雷达图像，该位置的降水强度。
  - **单位**：mm/h
  - **备注**：当雷达未在该位置检测到任何降水时，该值为 0。
- **雷达反射率**
  - **描述**：根据最新的雷达图像，该位置的雷达反射率。数值越高表示降水越强。
  - **单位**：dBZ
  - **备注**：当雷达未在该位置检测到任何降水时，该值为 -30，即雷达刻度上的最低值。

### 图像

- **雷达**
  - **描述**：地图上最新的瑞典 SMHI 雷达图像，并标记了该条目的位置。可使用图片实体卡片在仪表盘上显示。
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。实体的状态是雷达图像的时间，因此每次 SMHI 发布新图像时它都会变化。

## SMHI 自动化示例

您可以在自动化中使用 SMHI 传感器，例如在雷暴来临前或火灾风险较高时收到警告。

{% include docs/paste_yaml_tip.md %}

### 自动化：雷暴可能来临时收到通知

当雷暴概率超过 50% 时，此自动化会向您的手机发送通知。

- **触发器**：实体：数值状态
  - **目标**：Home Thunder probability (`sensor.home_thunder_probability`)
  - **高于**：50
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "雷暴可能来临时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when thunder is likely"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.home_thunder_probability
      above: 50
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          SMHI forecasts a high probability of thunder.
{% endexample %}

{% enddetails %}

### 自动化：火灾风险较高时收到通知

当火灾风险变为高、极高或极端高时，此自动化会向您的手机发送通知。它使用默认禁用的 **FWI 指数** 传感器。请在创建自动化之前启用它。

- **触发器**：实体：状态
  - **目标**：Home FWI index (`sensor.home_fwi_index`)
  - **变为**：高风险、极高风险、极端高风险
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "火灾风险较高时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the fire risk is high"
  triggers:
    - trigger: state
      entity_id: sensor.home_fwi_index
      to:
        - high
        - very_high
        - extreme
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          SMHI reports a high fire risk. Avoid open fires and barbecues.
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 31 分钟向 SMHI {% term polling "polling 轮询" %} 一次，以获取新的天气预报、火灾风险预报和雷达数据。

雷达数据在集成启动时加载。此后，只有在至少启用了一个雷达实体时才会进行轮询。雷达图像本身只在显示时下载，且每张新雷达图像只下载一次。

`weather.get_forecasts` 动作使用已加载的预报数据，因此不会向 SMHI 发送额外的请求。

数据来自 [SMHI 开放数据 API](https://opendata.smhi.se/metfcst)。SMHI 根据 [Creative Commons Attribution 4.0 International 许可证](https://creativecommons.org/licenses/by/4.0/)免费提供这些数据。

## 已知限制

- 只能添加 [SMHI 预报区域](https://opendata.smhi.se/metfcst/pmp/geographic_area)内的位置。该区域覆盖瑞典及其附近地区。
- 当前天气和天气传感器使用最新 SMHI 预报的第一个小时。火灾风险传感器显示今天的 SMHI 火灾风险预报。这些值都不是气象站的实测值。
- 雷达传感器基于 SMHI 天气雷达，而非雨量计，因此它们可能与地面上测得的降水有所不同。如果位置在雷达覆盖区域之外，雷达传感器将显示为未知。
- 雷达图像始终显示整个瑞典。您无法放大到您的位置。
- 天气实体从不报告冰雹、大风或异常等状况，因为 SMHI 预报不提供这些内容。
- 火灾风险传感器在火灾季节最有用。在季节之外，其中一些传感器可能显示 **积雪覆盖** 或 **草地火灾季节结束** 等值，或完全没有值。
- 每个条目覆盖一个位置。要关注多个位置，请为每个位置添加一次该集成。

## 故障排除

{% details "仅支持瑞典境内的位置" %}

### 症状："Only locations in Sweden are supported"

在设置或重新配置集成时，表单显示消息 "Only locations in Sweden are supported"。

#### 描述

SMHI 未返回所选位置的预报。可能是该位置在 SMHI 预报区域之外，也可能是当时无法连接到 SMHI。

#### 解决方法

1. 检查您在地图上选择的位置是否在瑞典境内。要查看支持的区域，请打开 [SMHI 预报区域地图](https://opendata.smhi.se/metfcst/pmp/geographic_area)。
2. 如果位置正确，请等待几分钟后再试。

{% enddetails %}

{% details "账户已配置" %}

### 症状："Account is already configured"

在设置或重新配置集成时，设置停止并显示消息 "Account is already configured"。

#### 描述

您已经拥有针对此确切位置的条目。在重新配置时，如果您选择了该条目已使用的位置，也会发生这种情况。

#### 解决方法

使用现有条目，或在地图上选择其他位置。

{% enddetails %}

{% details "天气实体和传感器不可用" %}

### 症状：天气实体和传感器不可用

天气实体和传感器显示为不可用，或集成显示设置失败。

#### 描述

Home Assistant 无法从 SMHI 获取数据。这可能在您的互联网连接中断或 SMHI 服务出现临时问题时发生。

天气预报、火灾风险预报和雷达数据是分别加载的。如果其中只有一个失败，则只有使用它的实体变为不可用。例如，如果只有雷达失败，则只有雷达传感器和雷达图像变为不可用。当 Home Assistant 启动时，三者必须全部加载成功，集成才能完成设置。

#### 解决方法

1. 检查 Home Assistant 是否有可用的互联网连接。
2. 等待下一次更新。集成会自动重试，一旦 SMHI 响应，实体就会变为可用。
3. 如果问题仍然存在，请检查 {% my logs title="**Settings** > **System** > **Logs**" %} 中来自 SMHI 集成的消息。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
