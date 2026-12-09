---
description: 如何在 Home Assistant 中集成 easyEnergy 的说明。
ha_release: 2023.3
ha_domain: easyenergy
---

**easyEnergy** {% term integration %} 集成将 [easyEnergy](https://www.easyenergy.com) API 平台与 Home Assistant 集成在一起。

该集成可以从 easyEnergy 获取动态能源/天然气价格，帮助您了解当天的价格趋势，并据此调整您的用电用气行为。

使用 easyEnergy 数据的公司：

- [NieuweStroom](https://nieuwestroom.nl)

{% include integrations/config_flow.md %}

## 支持的功能

### 传感器

easyEnergy 集成为天然气和电力价格创建多个传感器实体。

#### 电力市场价格

easyEnergy 为您使用（购买）和回馈（出售）的电力提供不同的价格。

- `current hour`（当前小时）和 `next hour`（下一小时）电力市场价格
- 当天平均电价
- 最低能源价格
- 最高能源价格
- 价格最高的时间
- 价格最低的时间
- 当前价格相对于最高价格的百分比

对于用电，另有一个传感器统计价格等于或低于当前用电价格的小时数。对于电力回馈，另有一个传感器统计价格等于或高于当前回馈价格的小时数。利用这些信息，您可以在一天中最便宜的时段使用设备，如下图所示。

<p class='img'>
  <img src='/home-assistant/images/integrations/easyenergy/pricegraph.png' alt='显示能源价格图表的截图。'>
  显示能源价格图表的示例。
</p>

#### 天然气市场价格

对于动态天然气价格，由于价格在 24 小时内始终固定，因此只创建显示 `current hour`（当前小时）和 `next hour`（下一小时）价格的实体。

{% include integrations/actions.md %}

## 使用场景

借助[能源仪表盘](/home-assistant/energy)，您可以使用 `current hour` 价格实体，根据 easyEnergy 的价格计算每小时电力或天然气的费用。或者将其中一个动作与[模板传感器](#prices-sensor-with-response-data)结合使用，在仪表盘的图表中显示今天的价格。

## easyEnergy 自动化示例

这些蓝图使用 easyEnergy **Energy market price - Usage** 设备上的 **Current hour** 传感器。请以 EUR/kWh 为单位设置您的价格阈值；传感器价格包含增值税，但不包含能源税和采购成本。两个蓝图都会在价格跌破阈值时运行。如果您在价格已经低于阈值时启用它们，它们不会立即运行。当价格数据重新可用且数值低于阈值时，它们也可以运行。

### 自动化：能源价格低时发送通知

当用电价格低于您选择的阈值时接收通知。创建自动化时，请选择您的 easyEnergy 价格传感器和一个通知实体。消息中包含当前价格。

{% blueprint_example blueprint="easyenergy/easyenergy_low_price_notification.yaml" %}

### 自动化：能源价格低时启动洗碗机

当用电价格低于您选择的阈值时打开一个开关。对于洗碗机，请选择一个能启动其程序的开关；仅接通电源可能无法启动洗涤程序。您也可以将此蓝图用于其他由开关控制的设备。价格上涨时，开关保持开启状态。

{% blueprint_example blueprint="easyenergy/easyenergy_low_price_switch.yaml" %}

## 模板

创建模板传感器以在图表中显示价格，或计算全包小时价格。

### 带响应数据的价格传感器

要使用动作的响应数据，您可以创建一个每小时更新的模板传感器。此示例以一刻钟为间隔获取今天的全包用电价格。请将 `YOUR_CONFIG_ENTRY_ID` 替换为您的 easyEnergy 配置条目 ID。

```yaml
template:
  - triggers:
      - trigger: time_pattern
        minutes: 0
    actions:
      - action: easyenergy.get_energy_usage_prices
        response_variable: prices
        data:
          config_entry: YOUR_CONFIG_ENTRY_ID
          incl_vat: true
          granularity: quarter
          price_type: invoice
    sensor:
      - name: Energy prices
        device_class: timestamp
        state: "{{ now() }}"
        attributes:
          prices: "{{ prices }}"
```

### 全包价格传感器

通过在当前 easyEnergy 用电价格上加上您的能源税和采购成本，创建一个全包电价传感器。

{% blueprint_example blueprint="easyenergy/easyenergy_all_in_price_sensor.yaml" %}

## 数据更新

该集成将每 10 分钟{% term polling poll %}一次 easyEnergy API，以更新 Home Assistant 中的数据。

次日的电力价格和天然气价格每天发布一次。您可以使用动作获取特定日期已发布的价格。

## 已知限制

传感器价格是包含增值税的裸价格，但能源公司还会收取其他费用，例如能源税和采购成本。该集成没有添加这些数值的配置选项，但您可以为此创建一个[模板传感器](#all-in-price-sensor)。

## 故障排除

{% details "无法获取明天的价格" %}

**症状：** 动作无法获取明天的价格。

**描述：** 所请求日期的价格可能尚未发布。请参阅[数据更新](#data-updates)。

**解决方法：**
等待 easyEnergy 发布价格，然后再次运行动作，并将 `start` 和 `end` 设置为 `YYYY-MM-DD` 格式的同一日期。在 YAML 中，请为日期值加上引号，使其保持为字符串。

{% enddetails %}

{% details "价格与我的能源账单不符" %}

**症状：** Home Assistant 显示的价格低于能源公司收取的价格。

**描述：** 传感器价格不包含[已知限制](#known-limitations)中所述的额外费用。

**解决方法：**
创建一个模板传感器，将这些额外费用加到当前价格中。请参阅[全包价格传感器](#all-in-price-sensor)示例。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除步骤。如果您还使用了模板传感器，则需要手动移除它们。

{% include integrations/remove_device_service.md %}
