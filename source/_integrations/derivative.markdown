---
description: 将导数传感器集成到 Home Assistant 的说明。
ha_release: 0.105
ha_domain: derivative
---

导数（derivative，[维基百科](https://en.wikipedia.org/wiki/Derivative)）{% term integration %} 会创建一个传感器，用于估算另一个传感器（**源传感器**）所提供数值的导数。导数传感器会在**源传感器**发生变化时更新。

对于断电后归零且需要“非负导数”的传感器，例如路由器中的流量计数器或雨量计，现在可以直接使用此集成。请确保输入传感器具有 `total_increasing` 状态类别，这是集成正确处理重置所必需的，可避免在导数传感器中记录显著变化。

{% include integrations/config_flow.md %}
{% configuration_basic %}
Name:
  description: 传感器应使用的名称。之后可以再次更改。
Input sensor:
  description: 提供数值读数以计算导数的实体。
Precision:
  description: 将计算出的导数值四舍五入到最多 N 位小数。
Time window:
  description: 用于计算导数的时间窗口。此窗口内的导数将通过按时间加权的简单移动平均算法（SMA）进行平均。这对于输出离散值的传感器，或用于滤除短时噪声非常有用。默认情况下，导数在两次连续更新之间计算，不做任何平滑处理。
Metric Prefix:
  description: 用于前缀导数结果的公制单位（[维基百科](https://en.wikipedia.org/wiki/Unit_prefix)）。
Time unit:
  description: 导数的时间 SI 单位。如果设置了此参数，测量单位将被设置为 **x/y**，其中 **x** 是源传感器的单位，**y** 是此参数的值。
Max sub-interval:
  description: 通常，导数在源传感器每次更新时计算。如果为此选项指定了时间，则在此时间过去而源传感器没有更新时，也会重新计算导数。
{% endconfiguration_basic %}

## YAML 配置

或者，也可以通过 YAML 手动配置和设置此集成。要在你的安装中启用导数传感器，请将以下内容添加到你的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: derivative
    source: sensor.current_speed
```

{% configuration %}
source:
  description: 提供数值读数的传感器的实体 ID
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  default: source entity ID derivative
  type: string
unique_id:
  description: 唯一标识导数传感器的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
  required: false
  type: string  
round:
  description: 将计算出的导数值四舍五入到最多 N 位小数。
  required: false
  default: 3
  type: integer
unit_prefix:
  description: 用于前缀导数结果的公制单位（[维基百科](https://en.wikipedia.org/wiki/Unit_prefix)）。可用符号为 "n" (1e-9)、"µ" (1e-6)、"m" (1e-3)、"k" (1e3)、"M" (1e6)、"G" (1e9)、"T" (1e12)。
  required: false
  default: None
  type: string
unit_time:
  description: 导数的时间 SI 单位。可用单位为 s、min、h、d。如果设置了此参数，属性 **unit_of_measurement** 将被设置为 x/y 的形式，其中 x 是通过 **source** 参数给出的传感器的单位，y 是此处给出的值。
  required: false
  default: h
  type: string
unit:
  description: 用于导数的测量单位。这将覆盖如上所述自动设置的 **unit_of_measurement**。
  required: false
  type: string
time_window:
  description: 用于计算导数的时间窗口。此窗口内的导数将通过按时间加权的简单移动平均算法进行平均。这对于输出离散值的传感器，或用于滤除短时噪声非常有用。默认情况下，导数在两次连续更新之间计算，不做任何平滑处理。
  default: 0
  required: false
  type: time
max_sub_interval:
  description: 通常，导数在源传感器每次更新时计算。如果为此选项指定了时间，则在此时间过去而源传感器没有更新时，也会重新计算导数。
  required: false
  type: time
  default: 0
{% endconfiguration %}

## 温度示例

例如，你有一个温度传感器 `sensor.temperature`，每隔几秒输出一个值，但会四舍五入到最接近的半数。
这意味着两个连续的输出值可能相同（因此导数为 `Δy/Δx=0`，因为 `Δy=0`！）
然而，温度实际上可能随时间在变化。
为了捕捉这一点，你应该使用 `time_window`，这样瞬间的跳变不会导致较高的导数，并且在下一次传感器更新后，导数也不会消失为零。
一个使用 `time_window` 的 YAML 配置示例如下：

```yaml
sensor:
  - platform: derivative
    source: sensor.temperature
    name: Temperature change per hour
    round: 1
    unit_time: h # the resulting "unit_of_measurement" will be °C/h if the sensor.temperate has set °C as its unit
    time_window: "00:30:00"  # we look at the change over the last half hour
```

{% include integrations/actions.md %}
