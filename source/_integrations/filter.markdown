---
description: 将数据过滤器传感器集成到 Home Assistant 的说明。
ha_release: 0.65
ha_domain: filter
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Filter**（过滤器）{% term integration %} 集成提供了能够处理其他实体状态的传感器。

`filter` 会对传感器的前一个状态和当前状态应用信号处理算法，并根据所选算法生成一个 `new state`（新状态）。下图展示了原始传感器以及使用 [历史图表](/home-assistant/dashboards/history-graph/) 集成创建的该传感器的过滤器传感器。

<p class='img'>
  <img src='/home-assistant/images/screenshots/filter-sensor.png' />
</p>

{% include integrations/config_flow.md %}

{% note %}
UI 配置仅支持设置一个过滤器。对于需要多个过滤器的更高级配置，请使用 YAML 配置选项来配置您的过滤器传感器。
{% endnote %}

有关这些配置选项的更多信息，请参阅 [YAML 配置](#yaml-configuration)

{% configuration_basic %}
Name:
  description: 传感器应具有的名称。
Entity:
  description: 提供输入的实体。仅支持 `sensor` 实体。
Filter:
  description: 用于过滤数据的算法。可用的过滤器有 "Lowpass"、"Outlier"、"Range"、"Throttle"、"Time throttle" 和 "Moving Average (Time based)"。
Precision:
  description: 定义过滤后状态的精度。
Window size:
  description: 之前状态窗口的大小。基于时间的过滤器需要时间段，而其他过滤器需要整数。
Time constant:
  description: 大致对应于一个状态影响输出所需的时间量。
Radius:
  description: 与之前状态中位数的距离半径。
Type:
  description: 定义简单移动平均的类型。
Lower bound:
  description: 过滤范围的下限。
Upper bound:
  description: 过滤范围的上限。
{% endconfiguration_basic %}

## YAML 配置

要在您的安装中启用过滤器传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: filter
    name: "filtered realistic humidity"
    entity_id: sensor.realistic_humidity
    filters:
      - filter: outlier
        window_size: 4
        radius: 4.0
      - filter: lowpass
        time_constant: 10
        precision: 2
  - platform: filter
    name: "filtered realistic temperature"
    entity_id: sensor.realistic_temperature
    filters:
      - filter: outlier
        window_size: 4
        radius: 2.0
      - filter: lowpass
        time_constant: 10
      - filter: time_simple_moving_average
        window_size: "00:05"
        precision: 2
```

过滤器可以串联使用，并按照配置文件中出现的顺序依次应用。

{% configuration %}
entity_id:
  description: 要过滤的传感器的实体 ID。
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  type: string
unique_id:
  description: 唯一标识过滤器传感器的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
  required: false
  type: string
filters:
  description: 要使用的过滤器。
  required: true
  type: list
  keys:
    filter:
      description: 用于过滤数据的算法。可用的过滤器有 `lowpass`、`outlier`、`range`、`throttle`、`time_throttle` 和 `time_simple_moving_average`。
      required: true
      type: string
    precision:
      description: 通过 round() 的参数定义过滤后状态的精度。
      required: false
      type: integer
      default: 2
    window_size:
      description: 之前状态窗口的大小。基于时间的过滤器（如 `time_simple_moving_average`）需要时间段（以时间表示的大小），而其他过滤器（如 `outlier`）需要整数（以状态数量表示的大小）。时间段采用 _hh:mm_ 格式，且必须加引号。
      required: false
      type: [integer, time]
      default: 1
    time_constant:
      description: 参见 [_lowpass_](#low-pass) 过滤器。大致对应于一个状态影响输出所需的时间量。
      required: false
      type: integer
      default: 10
    radius:
      description: 参见 [_outlier_](#outlier) 过滤器。与之前状态中位数的距离半径。
      required: false
      type: float
      default: 2.0
    type:
      description: 参见 [_time_simple_moving_average_](#time-simple-moving-average) 过滤器。定义简单移动平均的类型。
      required: false
      type: string
      default: last
    lower_bound:
      description: 参见 [_range_](#range) 过滤器。过滤范围的下限。
      required: false
      type: float
      default: negative infinity
    upper_bound:
      description: 参见 [_range_](#range) 过滤器。过滤范围的上限。
      required: false
      type: float
      default: positive infinity
{% endconfiguration %}

{% warning %}
当配置的 `window_size` 不是时间且其值大于默认值 `1` 时，数据库在 Home Assistant 启动期间必须检查该实体几乎每一个已存储的状态。如果您修改了 [Recorder 的 `purge_keep_days`](/home-assistant/integrations/recorder/#purge_keep_days) 值，或者数据库中为被过滤的实体存储了大量状态，这可能会导致您的 Home Assistant 实例在启动期间响应缓慢。
{% endwarning %}

## 过滤器

### 低通（Low-pass）

低通过滤器（`lowpass`）是信号处理中最常见的过滤器之一，它通过削减峰值和谷值来平滑数据。

内置的低通过滤器非常基础，基于 [指数平滑](https://en.wikipedia.org/wiki/Exponential_smoothing)，其中前一个数据点会与新数据点进行加权。

```python
B = 1.0 / time_constant
A = 1.0 - B
LowPass(state) = A * previous_state + B * state
```

### 离群值（Outlier）

离群值过滤器（`outlier`）是一种基本的带通过滤器，它会剔除特定范围之外的任何值。

内置的离群值过滤器会丢弃超出以之前值的中位数为中心的频带之外的任何值，并用之前值的中位数替换它。如果当前状态在频带之内，则返回当前状态。

```python
distance = abs(state - median(previous_states))

if distance > radius:
    median(previous_states)
else:
    state
```

### 节流（Throttle）

节流过滤器（`throttle`）只会为窗口中的第一个状态更新传感器的状态。这意味着该过滤器会跳过所有其他值。

要调整速率，您需要设置 window_size。要将传感器节流至 10%，`window_size` 应设置为 10；节流至 50% 则应设置为 2。

当您有一个以非常高的速率产生状态的传感器，并且您可能希望为了存储或可视化目的而对其进行节流时，此过滤器非常有用。

### 时间节流（Time throttle）

时间节流过滤器（`time_throttle`）只会为窗口中的第一个状态更新传感器的状态。这意味着该过滤器会跳过所有其他值。

要调整速率，您需要设置 window_size。要将传感器节流至每分钟 1 个值，`window_size` 应设置为 "00:01"。

当您有一个以非常高的不稳定速率产生状态的传感器，并且您可能希望为了存储或可视化目的而将其节流到某个恒定速率时，此过滤器非常有用。

### 时间简单移动平均（Time Simple Moving Average）

时间 SMA 过滤器（`time_simple_moving_average`）基于 Andreas Eckner 的论文 [Algorithms for Unevenly Spaced Time Series: Moving Averages and Other Rolling Operators](http://www.eckner.com/papers/Algorithms%20for%20Unevenly%20Spaced%20Time%20Series.pdf)。

该论文定义了简单移动平均（SMA）的三种类型/版本：*last*、*next* 和 *linear*。目前仅实现了 *last*。

如论文中所述，Theta 即 `window_size` 参数，可以使用时间表示法表示（例如，"00:05" 表示五分钟的时间窗口）。

### 范围（Range）


范围过滤器（`range`）将传入数据限制在由下限和上限指定的范围内。

所有大于上限的值都会被替换为上限值，所有小于下限的值都会被替换为下限值。
默认情况下，既没有上限也没有下限。

```python
if new_state > upper_bound:
    upper_bound
if new_state < lower_bound:
    lower_bound
new_state
```

{% include integrations/actions.md %}
