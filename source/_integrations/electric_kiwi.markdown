---
description: 在 Home Assistant 中设置 Electric Kiwi 服务的说明。
ha_release: '2023.8'
ha_domain: electric_kiwi
---

[Electric Kiwi](https://www.electrickiwi.co.nz/) 是新西兰一家独立的电力和宽带公司，提供高峰、平段和低谷的可变电价，并可选择一小时免费用电。

此集成使用官方的 [Electric Kiwi API](https://developer.electrickiwi.co.nz) 提供账户信息，包括余额和节省金额，并显示和选择您的免费用电时段。

{% include integrations/config_flow.md %}

{% note %}
配置使用提供给 Home Assistant 的 `client_id` 和 `client_secret`，因此您只需安装该集成并使用您的账户凭据进行身份验证即可。
{% endnote %}


## 支持的功能

该集成提供包含账户余额、账单以及免费用电时段开始和结束时间的 `sensor` 实体。它还提供一个 `select` 实体，用于更改免费用电时段。

## 使用场景

此集成可以用作自动化的一部分，例如自动开启/关闭电器。

## 自动化示例

{% details "在免费用电时段运行热泵" %}

```yaml
alias: "Turn on expensive heat pump"
description: "Turn on the heat pump when the hour of free power starts"
triggers:
  - at: sensor.hour_of_free_power_start
    trigger: time
actions:
  - action: climate.turn_on
    target:
      entity_id: climate.heat_pump
    data: {}
```

```yaml
alias: "Turn off expensive heat pump"
description: "Turn off the heat pump when the hour of free power ends"
triggers:
  - at: sensor.hour_of_free_power_end
    trigger: time
actions:
  - action: climate.turn_off
    target:
      entity_id: climate.heat_pump
    data: {}
```
{% enddetails %}

## 数据更新

该集成每 20 分钟{% term polling "polling 轮询" %}一次 Electric Kiwi 以获取您的免费用电时段，每 6 小时获取一次您的账户余额。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
