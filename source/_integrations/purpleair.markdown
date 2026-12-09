---
description: 将 PurpleAir 传感器与 Home Assistant 集成的说明。
ha_release: 2023.1
ha_domain: purpleair
---

[PurpleAir](https://www2.purpleair.com/) 制造的传感器可以测量超本地空气质量数据并与公众共享。

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Add Sensor:
  description: 追踪一个额外的传感器。
Remove Sensor:
  description: 取消追踪一个传感器。
Settings:
  description: 配置其他设置（例如，在地图上显示/隐藏传感器图标）。
{% endconfiguration_basic %}

## 创建 API 密钥

要添加此集成，您需要一个（免费的）Purple Air API 密钥。新账户目前附带 100 万个免费点数。之后，您需要购买额外的点数才能继续使用 API。当前插件每天使用约 3 万点数。100 万点数大约可以使用一个月。点数不足将触发 API 错误，直到您购买更多点数。

详细说明可以在[这里](https://community.purpleair.com/t/creating-api-keys/3951)找到，但概括来说，您需要：

- 在 https://develop.purpleair.com/ 创建一个账户（该网站通过 Google 账户使用单点登录）。
- 在['keys'](https://develop.purpleair.com/keys)页面上，按下"加号"按钮创建一个 API 密钥。保持 **Read** 和 **Enabled** 的默认设置。
- 前往['projects'](https://develop.purpleair.com/projects)页面，选择所列项目上的编辑（铅笔）按钮。添加点数（例如 1,000,000），然后选择 **Update**。
- 返回['keys'](https://develop.purpleair.com/keys)页面并复制 API 密钥。它将是一个类似 XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXXX 的值。
- 在 Home Assistant 中创建集成时，将该 API 密钥粘贴到 **API Key** 字段中。

请注意，如果您使用自己的传感器，则需要将其设置为 **Public** 才能被看到。


## 从原始颗粒物数据创建 AQI 评级

PurpleAir API 不提供 AQI 数据；因此，该集成不会自动创建 AQI 传感器。不过，可以使用提供原始颗粒物数据的传感器来创建一个人类友好的 AQI 评级传感器。

{% warning %}
本文档中的指南仅供参考估算，旨在帮助做出明智的决策。它们不能替代经过培训的医疗专业人员的分析、建议或诊断。
{% endwarning %}

### 了解 EPA 指南

美国环境保护署（EPA）提供了[指南](https://aqs.epa.gov/aqsweb/documents/codetables/aqi_breakpoints.html)，用于将一段时间内的污染浓度与整体"健康程度"相关联。例如，24 小时内 0.0 到 12.0 µg/m³ 之间的 PM2.5 浓度相当于"良好"的 AQI 评级。

因此，一种常见的策略是使用 PurpleAir 集成所提供的颗粒物类型的指南，并将它们"合并"为单一的 AQI 评级。

### 创建统计传感器

有了 EPA 指南，下一步是为您感兴趣的每个颗粒物传感器创建[`statistics`](/home-assistant/integrations/statistics/)传感器。此示例使用 24 小时内的 PM2.5 和 PM10.0：

{% note %}
下面提供的实体 ID 是模拟的；请确保使用在您的 Home Assistant 实例中实际存在的实体 ID。
{% endnote %}

```yaml
sensor:
  - platform: statistics
    name: "Average Outdoor PM2.5 (24h)"
    entity_id: sensor.sensor_pm2_5_mass_concentration
    state_characteristic: mean
    max_age:
      hours: 24

  - platform: statistics
    name: "Average Outdoor PM10.0 (24h)"
    entity_id: sensor.sensor_pm10_0_mass_concentration
    state_characteristic: mean
    max_age:
      hours: 24
```

### 创建 AQI 评级传感器

然后可以将[`statistics`](/home-assistant/integrations/statistics/)传感器组合成一个模板传感器。请注意，此示例采用保守的方法：使用两个值（PM2.5 或 PM10.0）中"较差"的一个来确定整体评级。

{% tip %}
提醒一下，下面使用的断点可以根据前述的 EPA 指南确定。
{% endtip %}

```yaml
template:
  - sensor:
    - name: "Local Outdoor Air Quality"
      state: >
        {% set pm2_5_avg = states("sensor.average_outdoor_pm2_5_24h") | int %}
        {% if 0 <= pm2_5_avg <= 12.0 %}
          {% set pm2_5_rating = 0 %}
        {% elif 12.0 < pm2_5_avg <= 35.4 %}
          {% set pm2_5_rating = 1 %}
        {% elif 35.4 < pm2_5_avg <= 55.4 %}
          {% set pm2_5_rating = 2 %}
        {% elif 55.4 < pm2_5_avg <= 150.4 %}
          {% set pm2_5_rating = 3 %}
        {% elif 150.4 < pm2_5_avg <= 250.4 %}
          {% set pm2_5_rating = 4 %}
        {% else %}
          {% set pm2_5_rating = 5 %}
        {% endif %}

        {% set pm10_0_avg = states("sensor.average_outdoor_pm10_0_24h") | int %}
        {% if 0 <= pm10_0_avg <= 54.0 %}
          {% set pm10_0_rating = 0 %}
        {% elif 54.0 < pm10_0_avg <= 154.0 %}
          {% set pm10_0_rating = 1 %}
        {% elif 154.0 < pm10_0_avg <= 254.0 %}
          {% set pm10_0_rating = 2 %}
        {% elif 254.0 < pm10_0_avg <= 354.0 %}
          {% set pm10_0_rating = 3 %}
        {% elif 354.0 < pm10_0_avg <= 424.0 %}
          {% set pm10_0_rating = 4 %}
        {% else %}
          {% set pm10_0_rating = 5 %}
        {% endif %}

        {% set rating = [pm2_5_rating, pm10_0_rating] | max %}
        {% if rating == 0 %}
          Good
        {% elif rating == 1 %}
          Moderate
        {% elif rating == 2 %}
          Unhealthy for sensitive groups
        {% elif rating == 3 %}
          Unhealthy
        {% elif rating == 4 %}
          Very unhealthy
        {% else %}
          Hazardous
        {% endif %}
      unique_id: local_outdoor_air_quality
```
