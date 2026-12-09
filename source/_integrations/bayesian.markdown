---
description: 将阈值贝叶斯（Bayesian）传感器集成到 Home Assistant 的说明。
ha_release: 0.53
ha_domain: bayesian
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**贝叶斯（Bayesian）**传感器是一种虚拟二进制传感器，它通过结合其他传感器的状态并使用概率来确定自身状态。

这种方法能够检测那些无法直接或轻松测量的事件，例如做饭、洗澡、躺在床上或开始晨间例行事务。此外，它还可以提高某些可能不可靠的传感器（例如一些存在检测器）所测事件的可信度和可靠性。

贝叶斯的工作原理是应用[贝叶斯定理](https://en.wikipedia.org/wiki/Bayes%27_theorem)。它基于一个基准概率（称为“先验”概率）与“被观测”传感器状态的组合，来估计特定事件正在发生的可能性。当计算出的概率（称为“后验”概率）超过定义的 `probability_threshold` 时，`bayesian` 传感器将变为 `on`；否则为 `off`。

同时支持 UI 和 YAML 两种配置方式，需要注意的是，YAML 使用 `0` 到 `1` 的概率值，而 UI 使用百分比，即 `0` 到 `100`。

{% include integrations/config_flow.md %}

创建贝叶斯辅助元素（helper）后，您可以在此处添加和编辑“观测”（observations）：
{% my integration badge domain="bayesian" %}

要通过 YAML 配置贝叶斯传感器，请按照以下结构在您的 {% term "`configuration.yaml`" %} 文件中添加条目。
 {% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: bayesian
    name: "Kitchen Occupied by Humans"
    prior: 0.3 # The kitchen is occupied by humans about 30% of the time
    probability_threshold: 0.5 # I care about false positives and false negatives equally
    observations:
      - entity_id: "binary_sensor.kitchen_motion"
        prob_given_true: 0.95 # When humans are in the kitchen, the motion sensor detects them 95% of the time
        prob_given_false: 0.33 # When no humans are in the kitchen, the cats trigger the motion sensor 33% of the time
        platform: "state"
        to_state: "on"
```

{% configuration %}
prior:
  description: >
     事件的基准概率（0 到 1）。在任何给定时刻（如果您对“观测”一无所知），该事件发生的可能性有多大？
  required: true
  type: float
probability_threshold:
  description: >
    触发传感器变为 `on` 的后验概率阈值。
    使用较高的值可以减少误报（但会增加漏报）。
    注意：如果该阈值高于 `prior`，则默认状态将为 `off`
  required: false
  type: float
  default: 0.5
name:
  description: 在前端显示的传感器名称。
  required: false
  type: string
  default: Bayesian Binary Sensor
unique_id:
  description: 唯一标识此贝叶斯实体的 ID。如果两个实体具有相同的唯一 ID，Home Assistant 将抛出异常。
  required: false
  type: string
device_class:
  description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，从而改变前端显示的设备状态和图标。
  required: false
  type: string
observations:
  description: 应影响给定事件发生概率的观测。
  required: true
  type: list
  keys:
    platform:
      description: >
        支持的平台有 `state`、`numeric_state` 和 `template`。
        它们仿照自动化中对应的触发器建模，
        分别需要 `to_state`（用于 `state`）、`below` 和/或 `above`（用于 `numeric_state`）以及 `value_template`（用于 `template`）。
      required: true
      type: string
    entity_id:
      description: 要监控的实体名称。`state` 和 `numeric_state` 必需。
      required: false
      type: string
    to_state:
      description: 定义观测的实体状态。（`state`）必需。
      required: false
      type: string
    value_template:
      description: 定义要使用的模板，其结果应为 `True` 或 `False`。`template` 必需。
      required: false
      type: template
    prob_given_true:
      description: >
        假设贝叶斯 binary_sensor 为 `on`，该实体状态出现的概率。
      required: true
      type: float
    prob_given_false:
      description: 假设贝叶斯 binary_sensor 为 `off`，该实体状态出现的概率。
      required: true
      type: float
{% endconfiguration %}

## 理论

贝叶斯定理中的一个基本概念是区分“给定观测时事件发生的概率”与“给定事件时观测出现的概率”。这两个概率不可互换，必须分别考虑。虽然它们在某些情况下可能相似——例如，当运动传感器很准确时，*给定*检测到运动时房间里有人存在的概率，通常接近*给定*房间里有人时检测到运动的概率。

现在考虑上述情况，但假设家里养了猫。如果这个房间很受猫的欢迎，那么*给定*检测到运动时房间有人存在的概率可能相当低（例如 20%，p=0.2）。然而，如果我们的运动传感器很准确，*给定*房间有人时检测到运动的概率则很高（例如 95%，p = 0.95）。简而言之，并非所有运动都来自人，但所有人都会动。

在配置这些条件概率时，请定义*给定*您想要估计的对象（例如房间内有人）时传感器观测（例如检测到运动）的概率。

## 估算概率

1. 避免 `0` 和 `1`；这些值会扰乱几率，而且很少是真实的——传感器会出错。
2. 使用 `0.99` 和 `0.001` 时，`9` 和 `0` 的个数很重要。
3. 大多数概率都是基于时间的——某事为真的时间比例也是它为真的概率。
4. 利用您的 Home Assistant 历史记录来帮助估算概率。
   - **贝叶斯传感器为 `on` 时的概率**（`prob_given_true:`）——在您认为 `bayesian` 传感器本应为 `on` 的时间范围内选择相关传感器。`prob_given_true:` 就是该传感器处于 `to_state:` 状态的时间比例。
   - **贝叶斯传感器为 `off` 时的概率**（`prob_given_false:`）——在您认为 `bayesian` 传感器本应为 `off` 的时间范围内选择相关传感器。`prob_given_false:` 就是该传感器处于 `to_state:` 状态的时间比例。
5. 不要通过反复调整 `prob_given_true:` 和 `prob_given_false:` 来反向强行得到期望的结果；请使用准则 #4 尽可能准确地估算概率。如果行为仍不符合预期，请考虑添加更多传感器或参见 #6。
6. 如果您的贝叶斯传感器最终太容易触发为 `on`，请重新检查概率是否合理，然后考虑提高 `probability_threshold:`，反之亦然。

## 完整示例

以下是针对每种观测类型的几个完整示例，可能会对您有所帮助。虽然这些是 YAML 示例，但 UI 配置的工作方式相同，只是概率以百分比表示。

### State

以下示例仅使用测试实体 `state` 是否完全匹配的观测。

```yaml
# Example configuration.yaml entry
binary_sensor:
  platform: "bayesian"
  name: "in_bed"
  unique_id: "172b6ef1-e37e-4f04-8d64-891e84c02b43" # generated on https://www.uuidgenerator.net/
  prior: 0.25 # I spend 6 hours a day in bed 6hr/24hr is 0.25 
  probability_threshold: 0.8 # I am going to be using this sensor to turn out the lights so I only want to activate when I am sure
  observations:
    - platform: "state"
      entity_id: "sensor.living_room_motion"
      prob_given_true: 0.05 # If I am in bed then I shouldn't be in the living room, very occasionally I have guests, however
      prob_given_false: 0.2 # My sensor history shows If I am not in bed I spend about a fifth of my time in the living room
      to_state: "on"
    - platform: "state"
      entity_id: "sensor.basement_motion"
      prob_given_true: 0.5 # My sensor history shows, when I am in bed, my basement motion sensor is active about half the time because of my cat
      prob_given_false: 0.3 # As above but my cat tends to spend more time upstairs or outside when I am awake and I rarely use the basement
      to_state: "on"
    - platform: "state"
      entity_id: "sensor.bedroom_motion"
      prob_given_true: 0.5 # My sensor history shows when I am in bed the sensor picks me up about half the time
      prob_given_false: 0.1 # My sensor history shows I spend about 10% of my waking hours in my bedroom
      to_state: "on"
    - platform: "state"
      entity_id: "sun.sun"
      prob_given_true: 0.7 # If I am in bed then there is a good chance the sun will be down, but in the summer mornings I may still be in bed
      prob_given_false: 0.45 # If I am awake then there is a reasonable chance the sun will be below the horizon - especially in winter
      to_state: "below_horizon"
    - platform: "state"
      entity_id: "sensor.android_charger_type"
      prob_given_true: 0.95 # When I am in bed, I nearly always plug my phone in to charge
      prob_given_false: 0.1 # When I am awake, I occasionally AC charge my phone
      to_state: "ac"
```

### Numeric State

接下来是一个使用 `numeric_state` 的示例——测试数值实体的状态是否落在指定范围内，
如配置所示，它需要 `below` 和/或 `above` 而不是 `to_state`。

```yaml
# Example configuration.yaml entry
binary_sensor:
  name: "Heat On"
  platform: "bayesian"
  prior: 0.2
  probability_threshold: 0.9
  observations:
    - platform: "numeric_state"
      entity_id: "sensor.outside_air_temperature_fahrenheit"
      prob_given_true: 0.95
      prob_given_false: 0.05
      below: 50
```

### Template

以下是一个 `template` 观测的示例，如配置所示，它需要 `value_template`。如果设备追踪器 `device_tracker.paulus` 在过去 5 分钟内未被检测到，则此模板的结果将为 true。


```yaml
# Example configuration.yaml entry
binary_sensor:
  name: "Paulus Home"
  platform: "bayesian"
  device_class: "presence"
  prior: 0.5
  probability_threshold: 0.9
  observations:
    - platform: template
      value_template: >
        {{is_state('device_tracker.paulus','not_home') and ((as_timestamp(now()) - as_timestamp(states.device_tracker.paulus.last_changed)) > 300)}}
      prob_given_true: 0.05
      prob_given_false: 0.99
```


### 每个实体的多个 state 和数值条目

最后，这个示例说明了当存在两个以上关注状态以及多个可能的数值范围时如何配置贝叶斯。当一个实体可以持有超过 2 个关注值（数值范围或状态）时，您可能希望为每个可能的值指定概率。一旦您指定了多个值，贝叶斯就无法像通常那样对未指定的状态或数值进行任何推断，因此建议包含所有可能的值。如上所述，所有可能状态的 `prob_given_true` 之和应为 1，`prob_given_false` 之和也应为 1。如果观测到未指定的值，则该观测将被忽略，就像实体处于 `UNKNOWN` 或 `UNAVAILABLE` 状态时一样。

当为同一实体定义多个范围时，对于任何指定了 `below` 的范围，`below` 是包含边界（≤）的。对于单个范围，`above` 和 `below` 仍为不包含边界。

以下示例传感器可以检测垃圾桶是否被留在了路边，需要移到离房子更近的地方。它结合了一个理论上的存在传感器（提供数值信号强度）和一个来自地方政府的 API 传感器，后者可以有 3 种可能的状态：`due` 表示接下来 24 小时内将进行收集，`collected` 表示过去 24 小时内已完成收集，`not_due` 表示其他时间。

```yaml
# Example configuration.yaml entry
binary_sensor:
  name: "Bins need bringing in"
  platform: "bayesian"
  prior: 0.14 # bins are left out for usually about one day a week
  probability_threshold: 0.5
  observations:
    - platform: "numeric_state"
      entity_id: "sensor.signal_strength"
      prob_given_true: 0.01 # if the bins are out and need bringing in there is only a 1% chance we will get a strong signal of above 10
      prob_given_false: 0.3 # if the bins are not out, we still tend not to get a signal this strong
      above: 10
    - platform: "numeric_state"
      entity_id: "sensor.signal_strength"
      prob_given_true: 0.02
      prob_given_false: 0.5 #if the bins are not out, we often get a signal this strong
      above: 5
      below: 10
    - platform: "numeric_state"
      entity_id: "sensor.signal_strength"
      prob_given_true: 0.07
      prob_given_false: 0.1
      above: 0
      below: 5
    - platform: "numeric_state"
      entity_id: "sensor.signal_strength"
      prob_given_true: 0.3
      prob_given_false: 0.07
      above: -10
      below: 0
    - platform: "numeric_state"
      entity_id: "sensor.signal_strength"
      prob_given_true: 0.6 #if the bins are out, we often get a signal this weak or even weaker
      prob_given_false: 0.03
      below: -10
    # then lets say we want to combine this with an imaginary sensor.bin_collection which reads a local government API that can have one of three values (collected, due, not due)
    - platform: "state"
      entity_id: "sensor.bin_collection"
      prob_given_true: 0.8 # If the bins need bringing in, usually it's because they've just been collected
      prob_given_false: 0.05 # 
      to_state: "collected"
    - platform: "state"
      entity_id: "sensor.bin_collection"
      prob_given_true: 0.05 # If the bins need bringing in, then the sensor.bin_collection shouldn't be 'due'
      prob_given_false: 0.11 # The sensor will be 'due' for about 1 day a week (the 24 hours before collection)
      to_state: "due"
    - platform: "state"
      entity_id: "sensor.bin_collection"
      prob_given_true: 0.15 #All the prob_given_true should add to 1
      prob_given_false: 0.84 # All the prob_given_false should add to 1
      to_state: "not due"
```

{% include integrations/actions.md %}
