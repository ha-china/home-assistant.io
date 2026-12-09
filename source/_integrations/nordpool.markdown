---
description: 如何与 Nord Pool 能源市场价格集成的说明。
ha_release: 2024.12
ha_domain: nordpool
---

**Nord Pool** {% term integration %} 集成将 [Nord Pool Group](https://www.nordpoolgroup.com/) 的能源价格接入 Home Assistant。

该 {% term integration %} 提供 [Nord Pool Auction 页面](https://data.nordpoolgroup.com/auction/day-ahead/prices) 上显示的公开市场价格。

欧洲大部分能源都是通过 Nord Pool Group 市场交易的。如果你的能源供应商没有专用的 Home Assistant 集成，并且你使用的是基于现货价格的合同，那么可以使用 **Nord Pool** {% term integration %}。该集成为你所选市场提供现货价格，例如，你可以在 {% term template %} 中使用它来为你的[能源仪表盘](#energy-dashboard)计算价格。

{% important %}

能源市场正在从 60 分钟的 <abbr title="market time unit">MTU</abbr> 过渡到 15 分钟的 MTU。

当这一变化最终发生时，**Nord Pool** {% term integration %} 将自动切换并使用 15 分钟的 <abbr title="market time unit">MTU</abbr>。这意味着在过渡期间，你可能会同时看到基于小时计算的当前价格和以 15 分钟为单位的未来价格。

如果你使用此集成来计算自己的能源成本，建议了解这对你的影响。检查是否有任何自动化、模板或其他设置需要相应地进行修改。

你可以在 [Nordpool 关于过渡到 15 分钟 MTU 的页面](https://www.nordpoolgroup.com/en/trading/transition-to-15-minute-market-time-unit-mtu/)上了解更多信息并关注时间表。

{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Areas:
  description: 选择一个或多个市场区域以创建相应的传感器。
Currency:
  description: 显示价格所用的货币。EUR 是 Nord Pool 价格的基础货币。
{% endconfiguration_basic %}

{% tip %}
仅支持单个集成条目。要修改设置，可以使用集成条目中的重新配置选项。

EUR 是市场价格的基础货币。如果你选择其他货币，可以在 `Exchange rate` 传感器中找到换算汇率。
所有价格均以 `[Currency]/kWh` 显示。
{% endtip %}

## 数据获取与限制

数据每小时整点从 **Nord Pool** API 轮询一次，以确保价格传感器显示正确的价格。

如果由于没有网络连接或 API 出现故障而无法进行轮询，它将等待并重试几次，然后才会失败。
如果用户已经解决了连接问题，可以使用 [`homeassistant.update_entity`](/home-assistant/integrations/homeassistant/#action-update-entity) 动作稍后手动重试。

## 故障排除

此服务依赖于互联网连接以及 **Nord Pool** API 的可用性。在提交问题之前，你可以尝试以下操作：

- 检查你的 Home Assistant 实例是否可以访问互联网。
- 点击[此处](https://dataportal-api.nordpoolgroup.com/api/DayAheadPrices)检查 **Nord Pool** API 是否可用。你应该会收到一个标题为 `Unauthorized` 的 JSON。
- 在 Home Assistant 实例的终端中使用 `curl`，并使用之前在浏览器中打开的相同 URL。`curl https://dataportal-api.nordpoolgroup.com/api/DayAheadPrices`

## 传感器

该集成将创建实体，显示所配置市场区域今天的能源价格。仅显示基础能源价格，不包括增值税（VAT）和其他附加费用。

### 主要传感器

| 传感器                    | 类型              | 描述                                                                       |
| ------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| 当前价格             | [Currency]/kWh    | 当前（每小时）能源价格。                                                |
| 上一小时价格            | [Currency]/kWh    | 上一小时的价格。                                                   |
| 下一小时价格                | [Currency]/kWh    | 下一小时的价格。                                                       |
| 日均价             | [Currency]/kWh    | 今天能源价格的平均值。                                             |
| 最低价格              | [Currency]/kWh    | 今天的最低价格（开始和结束时间在状态属性中提供）        |
| 最高价格             | [Currency]/kWh    | 今天的最高价格（开始和结束时间在状态属性中提供）       |

### 高峰与低谷传感器

还为高峰和低谷时段提供了额外的传感器。

- 高峰（Peak）指从早上 8 点到晚上 8 点期间的价格。
- 低谷 1（Off-peak 1）指从午夜到早上 8 点期间的价格。
- 低谷 2（Off-peak 2）指从晚上 8 点到午夜期间的平均价格。

<p class='img'>
  <img src='/home-assistant/images/integrations/nordpool/nordpool-blocks.png' alt='Time blocks'>
</p>

| 传感器                          | 类型              | 描述                                                                       |
| ------------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| [peak/off-peak] highest price   | [Currency]/kWh    | 给定时间段内的最高小时价格。                             |
| [peak/off-peak] lowest  price   | [Currency]/kWh    | 给定时间段内的最低小时价格。                               |
| [peak/off-peak] average         | [Currency]/kWh    | 给定时间段的平均价格。                                         |
| [peak/off-peak] time from       | Datetime          | 给定时间段的开始日期/时间。                                       |
| [peak/off-peak] time until      | Datetime          | 给定时间段的结束日期/时间。                                         |

时段价格传感器默认未启用。

### 诊断传感器

| 传感器                    | 类型              | 描述                                                                       |
| ------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| Currency                  | [Currency]        | 所配置的货币。                                                          |
| Exchange rate             | Decimal           | 所配置货币与欧元之间的汇率。                      |
| Last updated              | Datetime          | 市场价格上次更新的时间。                                |
| Tomorrow price available  | Binary            | 明天的价格是否可用，为 True 或 False                                    |

{% include integrations/actions.md %}

## 示例

使用模板传感器添加增值税和固定费用，有助于在能源仪表盘中获得实际的能源成本。

### UI 模板

通过 UI 创建辅助元素（helper）。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，然后在顶部选择 **Helpers** 标签页。
2. 在右下角，选择 **Create helper**。
3. 选择 **Template** 和 **Template a sensor**。
4. 按如下所示填写各字段。

下面的模板获取当前价格属性，添加 0.1293 EUR 作为固定费用，并加上 21% 的增值税。

<p class='img'>
  <img src='/home-assistant/images/integrations/nordpool/nordpool_create_template.png' alt='Screenshot: Create template sensor'>
</p>

### YAML 模板

一个模板传感器，用于添加增值税以及来自辅助元素实体 `input_number.add_fixed_cost` 的固定费用。

```yaml
template:
  - sensor:
      - name: "Nordpool"
        unit_of_measurement: "EUR/kWh"
        state_class: measurement
        state: >
          # create a variable with the current price
          {% set cost = states('sensor.nord_pool_nl_current_price') | float(0) %}
          # create a variable with the additional fixed cost
          {% set add_cost = states('input_number.add_fixed_cost') | float(0) %}
          # Add cost and additional fixed cost. Add VAT (25%) by multiplying with 1.25 and round to 2 digits: 
          {{ ((cost + add_cost) * 1.25) | round(2, default=0) }}
```

### 明天的最低价格

使用触发器模板，你可以创建一个模板传感器来计算明天的最低价格，同时将所有价格的列表放入传感器的属性中。所有价格均以 [Currency]/MWh 返回。

{% note %}

下面的示例将把动作调用的响应转换为所选货币的 kWh 价格，并将明天的所有价格以列表形式添加到一个属性中。

{% endnote %}

{% tip %}
你可以通过在[工具](/home-assistant/docs/tools/dev-tools/)中使用动作来获取你的 `config_entry`：使用其中一个 Nord Pool 动作并查看 YAML。
{% endtip %}

```yaml
template:
  - trigger:
      - trigger: time_pattern
        minutes: /10
      - trigger: homeassistant
        event: start
    action:
      - action: nordpool.get_prices_for_date
        data:
          config_entry: 01JEDAR1YEHJ6DZ376MP24MRDG
          date: "{{ now().date() + timedelta(days=1) }}"
          areas: SE3
          currency: SEK
        response_variable: tomorrow_price
    sensor:
      - name: Tomorrow lowest price
        unique_id: se3_tomorrow_low_price
        state: >
          {% set data = namespace(prices=[]) %}
          {% for state in tomorrow_price['SE3'] %}
            {% set data.prices = data.prices + [(state.price / 1000)] %}
          {% endfor %}
          {{min(data.prices)}}
        attributes:
          data: >
            {% set data = namespace(prices=[]) %}
            {% for state in tomorrow_price['SE3'] %}
              {% set data.prices = data.prices + [{'start':state.start, 'end':state.end, 'price': state.price/1000}] %}
            {% endfor %}
            {{data.prices}}
```

<p class='img'>
  <img src='/home-assistant/images/integrations/nordpool/nordpool_tomorrow_lowest_price.png' alt='Screenshot: Trigger template: Tomorrow lowest price'>
</p>

### 能源仪表盘

要在 **Energy** 仪表盘中使用 Nordpool 集成，在配置电网用电和产电时，请使用 **Use an entity with current price** 选项。

<p class='img'>
  <img src='/home-assistant/images/integrations/nordpool/nordpool_energy_dashboard.png' alt='Screenshot: Create template sensor'>
</p>

## 移除集成

{% include integrations/remove_device_service.md %}
