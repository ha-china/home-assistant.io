---
description: 有关如何在 Home Assistant 中集成 Open-Meteo 的说明。
ha_release: 2022.2
ha_domain: open_meteo
---

**Open-Meteo** {% term integration %} 集成为 Home Assistant 添加免费的天气预报，适用于您选择的任何位置，无需注册账户或设置 API 密钥。

[Open-Meteo](https://open-meteo.com) 是一项对开源和非商业用途免费的天气服务。它与各国气象部门合作，为您所在位置挑选最佳可用的预报模型，分辨率在 1 到 11 公里之间。将它指向您的家、度假地址，或您设置为地理位置区域（zone）的任何其他地点，Home Assistant 就能获取当前天气状况和预报，您可以在仪表盘上展示，或用于驱动自动化，例如在下雨前提醒您收衣服。

## 前提条件

您需要一个用于预报的 {% term zone %}。Home Assistant 已经有一个设置为安装位置的“Home”区域，因此在大多数情况下无需任何准备。要为其他地点进行预报，请先在 {% my zones title="**Settings** > **Areas, labels & zones**" %} 下添加一个区域。

无需账户或 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Zone:
  description: "用于天气预报位置的区域。选择 Home 区域，或您创建的任何其他区域。"
{% endconfiguration_basic %}

您添加的每个区域都会为您提供一个以该区域命名的天气实体。要为多个位置进行预报，请再次添加该集成并选择不同的区域。

## 支持的功能

### 天气

该集成为所选区域提供一个天气实体。它报告当前天气状况以及每日和每小时预报。

当前天气状况包括：

- 天气状况，例如晴天、多云或雨天
- 温度
- 风速和风向

每日预报涵盖每天的状况、最高和最低温度、体感温度、预计降水量以及风速、阵风和风向。每小时预报涵盖未来每小时的状况、温度和体感温度、降水量、湿度、露点、云量、气压以及风速、阵风和风向。

您可以使用天气卡片在仪表盘上显示预报，或通过 [`weather.get_forecasts`](/home-assistant/integrations/weather/) 动作在自动化或脚本中读取它。温度、风速和降水量以您的 Home Assistant 设置中的单位显示。

## 使用场景

- 使用天气卡片在仪表盘上显示家里的天气，并添加第二个区域，以便在旁边查看度假屋或父母家的天气。
- 在预计有雨时，收到收衣服或暂停浇花的提醒。
- 在霜冻夜晚的前一晚收到警告，以便为植物覆盖保护或给汽车挡风玻璃盖上罩。
- 在大风天气来临前收起遮阳篷或遮阳帘。

## 示例

以下示例使用 Home 区域的每日预报 `weather.home`，通过 [`weather.get_forecasts`](/home-assistant/integrations/weather/#action-weatherget_forecasts) 动作读取。预报中的第一天是今天，第二天是明天。

### 明天预计有雨时通知

每天晚上 20:00，此自动化会检查明天的预报，并在预计有雨时发送通知。

{% raw %}

```yaml
automation:
  - alias: "Rain expected tomorrow"
    triggers:
      - trigger: time
        at: "20:00:00"
    actions:
      - action: weather.get_forecasts
        target:
          entity_id: weather.home
        data:
          type: daily
        response_variable: forecast
      - variables:
          tomorrow: "{{ forecast['weather.home'].forecast[1] }}"
      - condition: template
        value_template: "{{ tomorrow.precipitation | float(0) > 0 }}"
      - action: notify.notify
        data:
          message: >
            Rain is expected tomorrow: {{ tomorrow.precipitation }}
            {{ state_attr('weather.home', 'precipitation_unit') }}.
```

{% endraw %}

### 明天有霜冻时警告

每天晚上 18:00，此自动化会在明天最低温度低于冰点时发送通知，让您有时间保护植物。它将最低温度与 0 比较，适用于摄氏度（°C）；如果您的 Home Assistant 使用华氏度（°F），请改用 32。

{% raw %}

```yaml
automation:
  - alias: "Frost expected tomorrow"
    triggers:
      - trigger: time
        at: "18:00:00"
    actions:
      - action: weather.get_forecasts
        target:
          entity_id: weather.home
        data:
          type: daily
        response_variable: forecast
      - variables:
          tomorrow: "{{ forecast['weather.home'].forecast[1] }}"
      - condition: template
        value_template: "{{ tomorrow.templow | float(99) < 0 }}"
      - action: notify.notify
        data:
          message: >
            Frost is expected tomorrow, down to {{ tomorrow.templow }}
            {{ state_attr('weather.home', 'temperature_unit') }}. Cover your plants!
```

{% endraw %}

## 数据更新

Home Assistant 每 30 分钟向 Open-Meteo {% term polling "polling 轮询" %} 一次新数据。

## 已知限制

- Open-Meteo 对开源和非商业用途免费。商业用途请参阅 [Open-Meteo 网站](https://open-meteo.com)。
- 预报的精度取决于所选位置可用的天气模型，因此准确度因地点而异。
- 新数据每 30 分钟到达一次，因此当前天气状况并非实时。

## 故障排除

### 天气实体显示为不可用

Open-Meteo 是一项在线服务。如果天气实体变为不可用，请检查您的 Home Assistant 实例是否可以访问互联网。一旦 Open-Meteo 重新可访问且下一次更新成功，实体会自行恢复。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
