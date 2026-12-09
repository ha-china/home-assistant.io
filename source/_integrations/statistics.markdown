---
description: "有关如何将统计传感器集成到 Home Assistant 中的说明。"
ha_release: '0.30'
ha_domain: statistics
---
**Statistics** {% term integration %} 观察源传感器的状态，并提供其近期历史的聚合统计特征。此集成在自动化中非常有用，例如，在浴室的空气湿度在热水淋浴后回落时触发动作，或者当一天内冲泡的咖啡数量过高时触发动作。

此集成不同于 Home Assistant 自动为许多传感器保留的[长期统计](/home-assistant/docs/configuration/long-term-statistics/)。

statistics 传感器可以使用数字传感器或 binary_sensor 作为其输入。配置必须包含时间段和/或应考虑的近期状态变化次数。详情请查看下方的配置部分。

假设 [`recorder`](/home-assistant/integrations/recorder/) 集成正在运行，历史传感器数据会在启动时从数据库中读取，并在平台重启后立即可用。如果 [`recorder`](/home-assistant/integrations/recorder/) 集成*没有*运行，传感器可能需要一些时间才能开始报告数据，因为某些特征计算需要多个源传感器值。

statistics 传感器有一个内部缓冲区，用于存储计算各种函数所需的值（例如，average step）。每当有新值加入缓冲区或有元素被移除时，传感器就会更新。这由源传感器的变化（其实际值可能变化也可能不变）或值过期（在指定了 max age 的情况下）触发。这意味着在值长时间不变的情况下，缓冲区中可能会保存一系列相同的值。

使用基于时间的缓冲区（通过提供 max-age）时，建议缓冲区中至少包含覆盖整个时间范围的足够数量的值。对于变化不大的传感器，可以通过使用带基于时间触发器的模板传感器作为输入来实现。如果输入值没有覆盖大部分时间范围，计算出的输出值可能导致意外结果。
示例：要判断某个开关在过去 5 分钟内是否被使用过，可以使用"Count on"。然而，如果没有频繁的读数，缓冲区中单个"Off"（可能仅在一秒前）就会产生 0，即使传感器在过去五分钟的大部分时间里都是"On"。

{% include integrations/config_flow.md %}

有关这些配置选项的更多信息，请参阅 [YAML 配置](#yaml-configuration)

{% configuration_basic %}
Name:
  description: 传感器应具有的名称。
Entity:
  description: 提供输入的实体。支持数字型 `sensor` 和 `binary_sensor`。
State_characteristic:
  description: 可供选择的统计特征列表。
Sampling size:
  description: 存储的源传感器测量值的最大数量。
Max age:
  description: 存储的源传感器测量值的最大时长。
Keep last sample:
  description: 定义是否应保留最近的采样值，而不受"Max age"设置的影响。
Percentile:
  description: 仅在与 percentile 特征结合使用时相关。必须是 1 到 99 之间的值。
Precision:
  description: 定义计算出的传感器值的小数位数。
{% endconfiguration_basic %}

## 特征

以下选项可用作配置参数 `state_characteristic` 的统计特征。请特别注意 `sampling_size` 和/或 `max_age` 的正确配置，因为大多数特征都直接受这些设置的影响。

### 数字源传感器

以下特征支持用于 `sensor` 源传感器 `state_characteristic`：

| 状态特征 | 描述 |
| -------------------- | ----------- |
| `average_linear` | 在考虑测量值之间时间距离的情况下的存储测量值的平均值。对每对测量值应用线性插值。适用于观察具有频繁、非周期性传感器更新且测量值代表连续行为的源传感器（例如您的用电量）。警告：这不会计算 `max_age` 定义的全部区间内的精确平均值。它只考虑缓冲区中第一个值和最后一个值之间的区间。 |
| `average_step` | 在考虑测量值之间时间距离的情况下的存储测量值的平均值。应用 LOCF（末次观测结转）加权，即假设两个测量值之间的值为旧值。这更符合 Home Assistant 处理恒定值的方式（与线性函数相比），也更适合在稳定阶段之间切换的传感器（例如加热档位设置为 1、2 或 3）。警告：这不会计算 `max_age` 定义的全部区间内的精确平均值。它只考虑缓冲区中第一个值和最后一个值之间的区间。 |
| `average_timeless` | 存储测量值的平均值。此方法假设所有测量值都是等间隔的，因此忽略时间，只计算值的简单平均。等同于 `mean`。 |
| `change_sample` | 每个样本的平均变化量。最新测量值与最旧测量值之间的差值除以中间测量值的数量（n-1）。 |
| `change_second` | 每秒的平均变化量。最新测量值与最旧测量值之间的差值除以它们之间的秒数。 |
| `change` | 最新测量值与最旧测量值之间的差值。 |
| `count` | 存储的源传感器读数的数量。此数量受 `sampling_size` 限制，在 `max_age` 的范围内可能较低。 |
| `datetime_newest` | 最新测量值的时间戳。 |
| `datetime_oldest` | 最旧测量值的时间戳。 |
| `datetime_value_max` | 数值上最大的测量值的时间戳。 |
| `datetime_value_min` | 数值上最小的测量值的时间戳。 |
| `distance_95_percent_of_values` | 从假设正态分布的标准差导出的统计指标。95% 的存储值落在返回值大小的范围内。 |
| `distance_99_percent_of_values` | 从假设正态分布的标准差导出的统计指标。99% 的存储值落在返回值大小的范围内。 |
| `distance_absolute` | 测量值极值之间的差值或"极差"。等于 `value_max` 减去 `value_min`。 |
| `mean` | 为所有测量值计算的平均值。请注意，这不考虑测量值之间不均匀的时间间隔。 |
| `mean_circular` | 角度测量值（例如风向）的[圆均值](https://en.wikipedia.org/wiki/Circular_mean)。假设测量值以度数表示（例如 180° 或 -90°），并以正度数（0-360°）输出均值。 |
| `median` | 为所有测量值计算的[中位数](https://en.wikipedia.org/wiki/Mode_(statistics)#Comparison_of_mean,_median_and_mode)。 |
| `noisiness` | 信噪比的简化版本。高值表示源传感器值变化迅速，小值则表示源传感器稳定。后续源传感器测量值之间的绝对变化量被累加并除以区间数量。 |
| `percentile` | [百分位数](https://en.wikipedia.org/wiki/Percentile)将所有考虑的源传感器测量值分布的范围划分为 100 个等概率的连续区间。该特征计算出一个值，使得给定百分比的源传感器测量值小于该值。第 20 百分位数是指 20% 的测量值低于该值。需要额外的配置参数 `percentile`，见下文。 |
| `standard_deviation` | 所有测量值的假设正态分布的[标准差](https://en.wikipedia.org/wiki/Standard_deviation)。 |
| `sum` | 在给定时间和采样数量限制内所有源传感器测量值的数学总和。 |
| `sum_differences` | 在给定时间和采样数量限制内后续源传感器测量值之间差值的数学总和。 |
| `sum_differences_nonnegative` | 在给定时间和采样数量限制内后续源传感器测量值之间非负差值的数学总和。该特征假设源传感器值只能增加，但可能偶尔被重置为零。如果某个值小于前一个值，该函数会假设前一个值本应为零。 |
| `total` | 在给定时间和采样数量限制内所有源传感器测量值的数学总和。等同于 `sum`。 |
| `value_max` | 测量值中的最大值。 |
| `value_min` | 测量值中的最小值。 |
| `variance` | 所有测量值的假设正态分布的[方差](https://en.wikipedia.org/wiki/Variance)。 |

### 二进制源传感器

以下特征支持用于 `binary_sensor` 源传感器 `state_characteristic`：

| 状态特征 | 描述 |
| -------------------- | ----------- |
| `average_step` | 在所有存储的测量值中，二进制源传感器处于"On"状态的时间百分比。如果在一小时内检测到运动的时间为 6 分钟，则 `average_step` 为 10%。
| `average_timeless` | 存储的测量值中二进制源传感器处于"On"状态的百分比。忽略处于 on/off 状态的时间。如果在一小时内检测到一次运动，则 `average_timeless` 为 33.3%（假设存储的测量值为"Off"、"On"、"Off"）。等同于 `mean`。
| `count` | 存储的源传感器读数的数量。 |
| `count_on` | 值为"On"的存储源传感器读数的数量。请注意，默认情况下只记录值的变化，除非源传感器的属性 `force_update` 设置为 true。 |
| `count_off` | 值为"Off"的存储源传感器读数的数量。请注意，默认情况下只记录值的变化，除非源传感器的属性 `force_update` 设置为 true。 |
| `datetime_newest` | 最新测量值的时间戳。 |
| `datetime_oldest` | 最旧测量值的时间戳。 |
| `mean` | 存储的测量值中二进制源传感器处于"On"状态的百分比。忽略处于 on/off 状态的时间。如果在一小时内检测到一次运动，则 `average_timeless` 为 33.3%（假设存储的测量值为"Off"、"On"、"Off"）。

## 属性

statistics 传感器提供以下属性，用于说明其内部状态。

| 属性 | 描述 |
| --------- | ----------- |
| `age_coverage_ratio` | 仅在定义了 `max_age` 时有效。所考虑的源传感器测量值配置时长（时间段 `max_age`）在存储的最旧值和最新值之间被覆盖的比例（0.0-1.0）。较低的数值可能表示配置的限制与源传感器行为之间存在不期望的不匹配。值 1.0 表示至少有两个值覆盖了整个时间段。值 0 表示只考虑了一个测量值。如果没有存储任何测量值，传感器将变为 `Unknown`。 |
| `buffer_usage_ratio` | 仅在定义了 `sampling_size` 时有效。存储的源传感器测量值所使用的配置缓冲区大小的比例（0.0-1.0）。较低的数值可能表示配置的限制与源传感器行为之间存在不期望的不匹配。值 1.0 表示缓冲区已满，值 0 表示缓冲区为空。 |
| `source_value_valid` | 指示源传感器是否向 statistics 传感器提供有效值（根据收到的最后一个值判断）的真/假值。

## YAML 配置

通过在 `configuration.yaml` 中添加类似以下示例的行来定义 statistics 传感器：

```yaml
sensor:
  - platform: statistics
    name: "Bathroom humidity mean over last 24 hours"
    entity_id: sensor.bathroom_humidity
    state_characteristic: mean
    max_age:
      hours: 24

  - platform: statistics
    entity_id: binary_sensor.movement
    state_characteristic: count_on
    sampling_size: 100

  - platform: statistics
    name: "Bathroom humidity change over 5 minutes"
    entity_id: sensor.bathroom_humidity
    state_characteristic: change
    max_age:
      minutes: 5
    sampling_size: 50
    precision: 1
```

{% configuration %}
entity_id:
  description: 要观察并为其计算统计特征的源传感器。仅支持[传感器](/home-assistant/integrations/sensor/)和[二进制传感器](/home-assistant/integrations/binary_sensor/)。
  required: true
  type: string
name:
  description: 新 statistics 传感器的名称。
  required: false
  default: Statistical characteristic
  type: string
state_characteristic:
  description: 应作为 statistics 传感器状态使用的特征（参见上表）。
  required: true
  type: string
sampling_size:
  description: 存储的源传感器测量值的最大数量。请确保选择一个足够大的数值，或者如果样本应由 `max_age` 驱动则省略此项。statistics 传感器需要定义 `sampling_size`、`max_age` 或两者。
  required: false
  type: integer
max_age:
  description: 存储的源传感器测量值的最大时长。将其设置为一段时间将导致较旧的值被丢弃。如果省略，所考虑的源传感器测量值的数量仅受 `sampling_size` 限制。请适当设置这两个参数，以为您的用例创建合适的限制。如果源传感器在该时间段内未更新，传感器值将变为 `unknown`。statistics 传感器需要定义 `sampling_size`、`max_age` 或两者。
  required: false
  type: time
keep_last_sample:
  description: 定义是否应保留最近的采样值，而不受 `max_age` 设置的影响。 
  required: false
  default: false
  type: boolean
percentile:
  description: 仅在与 `percentile` 特征结合使用时相关。必须是 1 到 99 之间的值。该值定义要考虑的百分位数值。第 25 百分位数也称为第一四分位数，第 50 百分位数称为中位数。
  required: false
  default: 50
  type: integer
precision:
  description: 定义计算出的传感器值的小数位数。
  required: false
  default: 2
  type: integer
unique_id:
  description: 唯一标识 statistics 传感器的 ID。将其设置为唯一值以便通过 UI 进行自定义。在更改先前配置的传感器的 `state_characteristic` 后更改唯一 ID，以便从全新的记录器历史开始。
  required: false
  type: string
{% endconfiguration %}

### 关于 `max_age` 和 `sampling_size` 的重要说明

如果同时给出 `max_age` 和 `sampling_size`，则所考虑的样本是 `max_age` 时间窗口内但限于 `sampling_size` 个最新样本的样本。如果使用较大的 `max_age`，请指定足够宽的 `sampling_size`（例如，当查找 `max_age` 为 1 小时时，每分钟产生一个测量值的传感器应具有至少 60 的 `sampling_size`，以使用 `max_age` 时间范围内的所有样本。）

如果只给出 `sampling_size`，则没有时间限制。如果只给出 `max_age`，则所考虑的样本数量不受限制。

{% include integrations/actions.md %}
