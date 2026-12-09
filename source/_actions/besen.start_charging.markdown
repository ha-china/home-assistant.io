---
title: "开始充电"
action: besen.start_charging
domain: besen
description: "在稍后的时间开始充电、限时充电，或两者兼有。"
related_actions:
  - switch.turn_on
  - switch.turn_off
---

**开始充电**动作可以在稍后的时间开始充电、限时充电，或两者兼有。充电桩的**充电**开关总是立即开始充电且没有时间限制。使用此动作，充电桩会在您选择的时间自动开始充电，例如在低谷电价开始时，并在时间到后自动停止。

{% include actions/ui_header.md %}

要从自动化或脚本中安排充电：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Besen: Start charging**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择充电桩的**充电**开关。
7. 可选：设置**开始**时间和**持续时间**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Start:
  description: 充电桩何时开始充电，最多可提前 24 小时。留空则立即开始。
  required: false
Duration:
  description: 充电桩在结束本次充电会话之前充电多长时间，以小时和分钟计。留空则不限制时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `besen.start_charging`。一个基本示例如下：

{% example %}
action: |
  action: besen.start_charging
  target:
    entity_id: switch.besen_charge
  data:
    start: "{{ (now() + timedelta(hours=2)).isoformat() }}"
    duration:
      hours: 3
{% endexample %}

这会使充电桩从现在起两小时后开始充电，并在那之后三小时停止。

### YAML 中的选项

{% options_yaml %}
start:
  description: >
    充电桩何时开始充电，最多可提前 24 小时。接受 `YYYY-MM-DD HH:MM:SS`
    格式的日期和时间，或返回该格式的模板。不带 UTC 偏移量的时间
    采用 Home Assistant 的时区。省略此项则立即开始。
  required: false
  type: datetime
duration:
  description: >
    充电桩在结束本次充电会话之前充电多长时间。接受带有 `hours` 和
    `minutes` 键的时长对象。时长必须是整分钟数，且至少为 1 分钟。
    省略此项则不限制时间。
  required: false
  type: time
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

## 了解更多

- 充电计划存储在充电桩上。充电桩一次只保存一个计划，您可以在车辆插入之前就安排充电。
- 在安排了开始时间的情况下，**充电**开关保持关闭，**充电消息**传感器显示**充电预约**。**计划开始**和**充电时间限制**传感器显示充电桩接受的内容。
- 要取消已安排的开始时间，请对**充电**开关使用[**关闭开关**](/home-assistant/actions/switch.turn_off/)动作。在安排了开始时间的情况下开关已经是关闭状态，因此仪表盘上的开关无法发送该命令。
- 在已安排开始时间或充电会话正在进行时，充电桩会拒绝新的开始请求。请先取消计划或停止会话。
- 仅设置**持续时间**时，充电会立即开始，因此车辆必须已插入。
- 充电会话使用**充电电流**数字实体设置的电流。
- 当开始时间不在未来、超过 24 小时之后，或充电桩拒绝请求时，该动作会失败并报错。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在低谷电价期间充电

每天晚上，安排在低谷电价开始时充电，并让充电桩在电价结束时停止。

- **触发器**：时间：20:00
- **动作**：Besen: Start charging
  - **目标**：充电桩的充电开关（`switch.besen_charge`）
  - **开始**：今天 23:30
  - **持续时间**：6 小时

{% details "低谷电价期间充电的 YAML 示例" %}

{% example %}
automation: |
  alias: "Charge the EV during the off-peak tariff"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: besen.start_charging
      target:
        entity_id: switch.besen_charge
      data:
        start: "{{ today_at('23:30').isoformat() }}"
        duration:
          hours: 6
{% endexample %}

{% enddetails %}

### 自动化：中午前后充电两小时

利用太阳能电池板发电最多的时段。每天中午开始充电，并让充电桩在两小时后停止。

- **触发器**：时间：12:00
- **动作**：Besen: Start charging
  - **目标**：充电桩的充电开关（`switch.besen_charge`）
  - **持续时间**：2 小时

{% details "中午前后充电两小时的 YAML 示例" %}

{% example %}
automation: |
  alias: "Charge the EV for two hours around midday"
  triggers:
    - trigger: time
      at: "12:00:00"
  actions:
    - action: besen.start_charging
      target:
        entity_id: switch.besen_charge
      data:
        duration:
          hours: 2
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
