---
description: 将 Trend 二进制传感器集成到 Home Assistant 的说明。
ha_release: 0.28
ha_domain: trend
---

**Trend** {% term integration %}（集成）允许您创建传感器，以显示其他实体的数值 `state` 或 `state_attributes` 的趋势。该传感器需要被跟踪实体至少更新两次才能建立趋势，因此可能需要一些时间才能显示准确的状态。它在自动化中很有用，可以让您根据趋势来执行动作。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Name:
  description: 传感器的名称。之后您可以再次更改。
Entity that the sensor tracks:
  description: 该传感器所跟踪的传感器或计数器实体。
Attribute of the entity that the sensor tracks:
  description: 该传感器所跟踪的先前所选实体的属性。如果未指定属性，传感器将跟踪状态。
Invert the result:
  description: 反转结果。`true` 值表示下降趋势而非上升趋势。
{% endconfiguration_basic %}

### YAML Configuration

要在您的安装中启用 Trend 二进制传感器，
请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: trend
    sensors:
      cpu_speed:
        entity_id: sensor.cpu_speed
```

{% configuration %}
sensors:
  description: 您的传感器列表。
  required: true
  type: map
  keys:
    entity_id:
      description: 该传感器所跟踪的实体。
      required: true
      type: string
    attribute:
      description: >
        该传感器所跟踪的实体的属性。
        如果未指定属性，传感器将跟踪状态。
      required: false
      type: string
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，更改前端显示的设备状态和图标。
      required: false
      type: string
    friendly_name:
      description: 在前端使用的名称。
      required: false
      type: string
    invert:
      description: >
        反转结果。`true` 值表示
        下降趋势而非上升趋势。
      required: false
      type: boolean
      default: false
    max_samples:
      description: 限制存储样本的最大数量。
      required: false
      type: integer
      default: 2
    min_samples:
      description: 在计算梯度之前必须收集的最小样本数量。
      required: false
      type: integer
      default: 2
    min_gradient:
      description: >
        该传感器切换为开启状态时，观测值
        必须达到的最小变化速率。
        梯度以传感器单位每秒来度量。
      required: false
      type: string
      default: 0.0
    sample_duration:
      description: >
        存储样本的持续时间（**以秒为单位**）。
        早于该值的样本将被丢弃。
      required: false
      type: integer
      default: 0
    unique_id:
      description: >
        唯一标识该传感器的 ID。将其设置为唯一值，以便
        通过 UI 进行自定义，并允许将传感器放置到区域中。
      required: false
      type: string
{% endconfiguration %}

## Using Multiple Samples

如果指定了可选的 `sample_duration` 和 `max_samples` 参数，
则可以存储多个样本并用于检测长期趋势。

每次状态改变时，都会存储一个新样本及其采样时间。早于 `sample_duration` 秒的样本将被丢弃。`max_samples` 参数必须足够大，以存储所请求持续时间内的传感器更新。如果您想跟踪两小时的趋势，而您的传感器每 120 秒更新一次，那么 `max_samples` 必须至少为 60，即 7200/120 = 60。

然后对可用样本拟合一条趋势线，并将该线的梯度与 `min_gradient` 进行比较，以确定趋势传感器的状态。梯度以传感器单位每秒来度量——因此，如果您想知道温度何时以每小时 2 度的速度下降，
请使用梯度 (-2) / (60 x 60) = -0.00055

当前存储的样本数量显示在状态页面上。

{% include integrations/actions.md %}

## Examples

在本节中，您可以找到一些关于如何使用该传感器的实际示例。

此示例在太阳仍在升起时指示 `true`：

```yaml
binary_sensor:
  - platform: trend
    sensors:
      sun_rising:
        entity_id: sun.sun
        attribute: elevation
```

此示例创建两个传感器，用于指示温度是否以至少每小时 3 度的速率上升或下降，
并在两小时的时间段内收集样本：

```yaml
binary_sensor:
  - platform: trend
    sensors:
      temp_falling:
        entity_id: sensor.outside_temperature
        unique_id: outside_temp_falling_trend
        sample_duration: 7200
        max_samples: 120
        min_samples: 20
        min_gradient: -0.0008
        device_class: cold

      temp_rising:
        entity_id: sensor.outside_temperature
        unique_id: outside_temp_rising_trend
        sample_duration: 7200
        max_samples: 120
        min_samples: 20
        min_gradient: 0.0008
        device_class: heat
```
