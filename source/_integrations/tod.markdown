---
description: 关于如何在 Home Assistant 中集成 Times of the Day 二进制传感器的说明。
ha_release: 0.89
ha_domain: tod
---

**Times of the Day**（每日时段）{% term integration %} 提供一个二进制传感器，它通过检查当前时间是否处于定义的时间范围内来获取其值。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Name:
  description: 二进制传感器应具有的名称。之后可以更改。
On time:
  description: 传感器应开启的时间。
Off time:
  description: 传感器应关闭的时间。
{% endconfiguration_basic %}

## YAML 配置

或者，可以通过 YAML 手动配置和设置此集成。与通过 UI 设置相比，这具有一些额外的功能。

时间范围可以以绝对本地时间提供，也可以使用 `sunrise` 或 `sunset` 关键字，根据所在位置的太阳位置计算得出。

此外，对于基于太阳位置的时间范围，可以配置负或正的偏移量。

要在您的安装中启用 Times of Day 二进制传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: tod
    name: Early Morning
    after: sunrise
    after_offset: "-02:00"
    before: "07:00"
    unique_id: early_morning_sensor

  - platform: tod
    name: Late Morning
    after: "10:00"
    before: "12:00"
    unique_id: late_morning_sensor
```

{% configuration %}
name:
  description: 传感器的名称。
  required: true
  type: string
before:
  description: 时间范围结束的绝对本地时间值或太阳事件。
  required: true
  type: [string, time]
before_offset:
  description: 结束时间范围的时间偏移量。
  required: false
  type: time
after:
  description: 时间范围开始的绝对本地时间值或太阳事件。
  required: true
  type: [string, time]
after_offset:
  description: 开始时间范围的时间偏移量。
  type: time
  required: false
unique_id:
  description: 唯一标识此传感器的 ID。这允许从网页界面更改名称、图标和 entity_id。
  type: string
  required: false
{% endconfiguration %}

## 注意事项

此传感器的主要目的是使用简单的时间范围定义，而不是创建引用 `sun.sun` 集成属性的复杂模板。

当满足条件 `after` + `after_offset` <= `current time` < `before` + `before_offset` 时，传感器状态为 ON。

如果 `after` 时间晚于 `before`，则考虑下一天，即：

```yaml
binary_sensor:
  - platform: tod
    name: Night
    after: sunset
    before: sunrise
```

在上面的示例中，下一天的 `sunrise` 被计算为时间范围的结束。

## 夏令时处理

ToD 传感器处理以下传感器时间间隔的情况：
- 完全不存在
- 在不存在的时间结束
- 在不存在的时间开始。

为了帮助理解所有这 3 种情况，下面提供了实际示例。

### 情况 1：传感器时间间隔不存在

让我们做以下假设：
- 夏令时从凌晨 2 点开始
- 在夏令时当天，ToD 传感器的时间间隔是从不存在的凌晨 2:30 到不存在的凌晨 2:40。

在这种情况下，ToD 传感器不会触发，因为在时间从凌晨 2 点跳到凌晨 3 点的那一天，凌晨 2:30-2:40 的时间间隔不存在。然而，在第二天，传感器恢复正常运行。

### 情况 2：传感器结束时间不存在

- 夏令时从凌晨 2 点开始
- 在夏令时当天，ToD 传感器的时间间隔是从凌晨 1:50 到不存在的凌晨 2:10。

在这种情况下，ToD 传感器将从凌晨 1:50 开始持续 10 分钟，并在凌晨 3 点停止（凌晨 2 点到 3 点的时间被跳过，不存在）。

### 情况 3：传感器开始时间不存在

- 夏令时从凌晨 2 点开始
- 在夏令时当天，ToD 传感器的时间间隔是从不存在的凌晨 2:50 到凌晨 3:10。

在这种情况下，ToD 传感器将持续 10 分钟，从凌晨 3:00 开始，到凌晨 3:10 停止（凌晨 2 点到 3 点的时间被跳过，不存在）。
