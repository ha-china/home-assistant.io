---
title: "设置 HEV 循环状态"
action: lifx.set_hev_cycle_state
domain: lifx
description: "在 LIFX Clean 灯泡上启动或停止 HEV（Clean）循环。"
related_actions:
  - lifx.set_state
  - lifx.effect_pulse
---

**LIFX: 设置 HEV 循环状态**动作可控制 LIFX Clean 灯泡上的 HEV（高能可见光）LED。启动循环（也称为 Clean 循环）会让 HEV LED 在设定的时间内保持开启，然后将灯泡恢复到之前的状态。停止循环则会提前结束它。

只有 LIFX Clean 灯泡才配有 HEV LED。如果你将目标设为没有 HEV LED 的灯泡，Home Assistant 会返回错误，且该灯泡不会发生任何变化。

{% include actions/ui_header.md %}

要在自动化或脚本中启动或停止 Clean 循环：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **LIFX: 设置 HEV 循环状态**。
6. 选择你要控制的对象。在**按目标**下（参见[目标](#targets)），选择你的 LIFX Clean 灯泡所在的区域（例如浴室或厨房）。你也可以选择楼层、设备、特定实体或标签。
7. 打开**启用**以启动 Clean 循环，或关闭以停止循环。_可选_：设置**持续时间**来控制循环运行的时间。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Enable:
  description: 打开此项以启动 Clean 循环，或关闭以停止已在运行的循环。
  required: true
Duration:
  description: HEV LED 保持开启的时长，以秒为单位，范围为 0 到 86400（24 小时）。留空则让灯泡使用其自身配置的循环时长。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lifx.set_hev_cycle_state`。一个基本示例如下：

{% example %}
action: |
  action: lifx.set_hev_cycle_state
  target:
    entity_id: light.bathroom
  data:
    power: true
    duration: 7200
{% endexample %}

这会在浴室灯泡上启动一个两小时的 Clean 循环。

### YAML 中的选项

{% options_yaml %}
power:
  description: 设为 true 以启动 Clean 循环，或设为 false 以停止已在运行的循环。
  required: true
  type: boolean
duration:
  description: HEV LED 保持开启的时长，以秒为单位，范围为 0 到 86400（24 小时）。留空则让灯泡使用其自身配置的循环时长。
  required: false
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

## 了解更多

- 只有 LIFX Clean 灯泡才配有 HEV LED。将目标设为任何其他 LIFX 灯泡都会返回“does not have HEV LEDs”错误。
- 如果你不填写**持续时间**，Home Assistant 会要求灯泡按其自身配置的时长运行。Home Assistant 不会自行应用时长，即使在界面中打开该字段时它显示为 7200 秒（两小时）。
- 持续时间以整秒发送给灯泡，因此带小数的值会被四舍五入。
- 每个 Clean 循环应至少连续运行两小时。例如凌晨 2:00 到 4:00 的夜间时段是不错的选择，因为那时房间里不太可能有人。
- 两小时适合靠近其清洁对象的灯，例如台灯。对于距离较远的灯，例如浴室水槽上方的吊灯，[LIFX 建议](https://support.lifx.com/hc/en-us/articles/14509275849623-Using-antibacterial-HEV-on-your-LIFX-Clean)在夜间运行循环或运行 8 小时。
- Home Assistant 会为每个配有 HEV LED 的灯泡创建一个 **Clean 循环**{% term entity %}实体。它会告诉你当前是否有循环正在运行，这作为条件非常方便，可以避免启动第二个循环或停止一个从未运行的循环。
- **Clean 循环**实体每 10 秒刷新一次以降低网络流量，因此在启动或停止循环后，它可能需要一点时间才能更新。
- 停止循环会让灯泡恢复到循环开始前的颜色和亮度。如果你想将其设置为其他状态，请接着使用[设置状态](/home-assistant/actions/lifx.set_state/)动作。
- 此动作仅适用于 LIFX 集成提供的灯。目标中的其他灯不会受影响，如果你指定了非 LIFX 灯，Home Assistant 会记录警告而不是返回错误。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间运行 Clean 循环

在凌晨 2:00 于浴室启动一个两小时的 Clean 循环。它会一直运行到凌晨 4:00，那时房间里不太可能有人。

- **触发器**：时间：02:00
- **动作**：LIFX: 设置 HEV 循环状态
  - **目标**：浴室灯（`light.bathroom`）
  - **启用**：开
  - **持续时间**：`7200` 秒

{% example %}
automation: |
  alias: "Run a Clean cycle overnight"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: lifx.set_hev_cycle_state
      target:
        entity_id: light.bathroom
      data:
        power: true
        duration: 7200
{% endexample %}

### 自动化：有人进入时停止 Clean 循环

如果在 Clean 循环运行期间，运动传感器检测到浴室中有人，则立即停止循环。**Clean 循环**实体被用作条件，因此自动化只会在循环确实正在运行时才执行操作。

- **触发器**：状态改变
  - **实体**：浴室运动传感器
  - **到**：已检测到
- **条件**：状态
  - **实体**：浴室 Clean 循环传感器
  - **状态**：开
- **动作**：LIFX: 设置 HEV 循环状态
  - **目标**：浴室灯（`light.bathroom`）
  - **启用**：关

{% example %}
automation: |
  alias: "Stop the Clean cycle when someone walks in"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_motion
      to: "on"
  conditions:
    - condition: state
      entity_id: binary_sensor.bathroom_clean_cycle
      state: "on"
  actions:
    - action: lifx.set_hev_cycle_state
      target:
        entity_id: light.bathroom
      data:
        power: false
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
