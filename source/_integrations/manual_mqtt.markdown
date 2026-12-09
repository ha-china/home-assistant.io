---
description: 关于如何通过 MQTT 支持将手动报警集成到 Home Assistant 的说明。
ha_release: '0.50'
ha_domain: manual_mqtt
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MQTT** {% term integration %} 集成扩展了[手动报警](/home-assistant/integrations/manual)功能，增加了通过远程设备使用 MQTT 控制报警的支持。它可用于创建外部键盘，只需更改 Home Assistant 中手动报警的状态即可。

它本质上是 [MQTT 报警面板](/home-assistant/integrations/alarm_control_panel.mqtt/)的反向操作，后者允许 Home Assistant 观察一个现有的、功能齐全的报警系统，其中所有报警逻辑都嵌入在该物理设备中。

该 {% term integration %} 将通过 `command_topic` 接受来自报警面板的以下命令：

- `DISARM`
- `ARM_HOME`
- `ARM_AWAY`
- `ARM_NIGHT`
- `ARM_VACATION`
- `ARM_CUSTOM_BYPASS`

当手动报警的状态发生变化时，Home Assistant 将向 `state_topic` 发布以下状态之一：

- 'disarmed'
- 'armed_home'
- 'armed_away'
- 'armed_night'
- 'armed_vacation'
- 'armed_custom_bypass'
- 'pending'
- 'triggered'

## 配置

要在您的安装中使用报警面板，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: manual_mqtt
    state_topic: home/alarm
    command_topic: home/alarm/set
```

以下来自基础手动报警平台的配置变量可用：

{% configuration %}
name:
  description: 报警的名称。
  required: false
  type: string
  default: HA Alarm
code:
  description: >
    如果定义，则指定在前端启用或禁用报警所需的代码。
    MQTT 交互不需要此代码。
    **code** 和 **code_template** 只能指定其中一个。
  required: exclusive
  type: string
code_template:
  description: >
    如果定义，则返回在前端启用或禁用报警所需的代码；空字符串表示禁用代码检查。
    在模板内部，变量 **from_state** 和 **to_state** 标识当前状态和期望状态。
    **code** 和 **code_template** 只能指定其中一个。
  required: exclusive
  type: string
code_arm_required:
  description: >
   如果为 true，则布防报警需要代码。如果为 false，则不验证代码。
  required: false
  type: boolean
  default: true
delay_time:
  description: 在触发报警之前，添加到触发状态的 **pending_time** 的延迟时间（秒）。
  required: false
  type: integer
  default: 0
pending_time:
  description: 在生效状态更改之前的等待时间（秒）。
  required: false
  type: integer
  default: 60
trigger_time:
  description: 报警鸣响的触发时间（秒）。
  required: false
  type: integer
  default: 120
disarm_after_trigger:
  description: 如果为 true，报警在触发后将自动撤防，而不是返回到之前的状态。
  required: false
  type: boolean
  default: false
armed_home/armed_away/armed_night/armed_vacation/armed_custom_bypass/disarmed/triggered:
  description: 特定于状态的设置
  required: false
  type: list
  keys:
    delay_time:
      description: "**delay_time** 的特定于状态的设置（除 **triggered** 外的所有状态）。"
      required: false
      type: integer
    pending_time:
      description: "**pending_time** 的特定于状态的设置（除 **disarmed** 外的所有状态）。"
      required: false
      type: integer
    trigger_time:
      description: "**trigger_time** 的特定于状态的设置（除 **triggered** 外的所有状态）。"
      required: false
      type: integer
{% endconfiguration %}

有关说明，请参阅[手动报警平台](/home-assistant/integrations/manual)的文档。

此外，以下 MQTT 配置变量也可用。

{% configuration %}
state_topic:
  description: Home Assistant 将向其发布状态更新的 MQTT 主题。
  required: true
  type: string
command_topic:
  description: Home Assistant 将订阅的 MQTT 主题，用于接收来自远程设备更改报警状态的命令。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
payload_disarm:
  description: 用于撤防此报警面板的有效载荷。
  required: false
  type: string
  default: DISARM
payload_arm_home:
  description: 用于在此报警面板上设置在家布防模式的有效载荷。
  required: false
  type: string
  default: ARM_HOME
payload_arm_away:
  description: 用于在此报警面板上设置离家布防模式的有效载荷。
  required: false
  type: string
  default: ARM_AWAY
payload_arm_night:
  description: 用于在此报警面板上设置夜间布防模式的有效载荷。
  required: false
  type: string
  default: ARM_NIGHT
payload_arm_vacation:
  description: 用于在此报警面板上设置度假布防模式的有效载荷。
  required: false
  type: string
  default: ARM_VACATION
payload_arm_custom_bypass:
  description: 用于在此报警面板上设置自定义绕过布防模式的有效载荷。
  required: false
  type: string
  default: ARM_CUSTOM_BYPASS
{% endconfiguration %}

## 示例

在下面的配置示例中：

- 撤防状态永远不会触发报警
- armed_home 状态将不留下离开建筑物或撤防报警的时间
- 而其他状态将在触发报警之前提供 30 秒的离开建筑物时间，以及返回时 20 秒的撤防时间
- 为 triggered 状态将 pending_time 设置为 0，可使报警仅在前一状态的延迟时间之后触发。如果未设置，报警将在前一状态的 delay_time 加上默认 pending_time 的等待时间之后才触发。

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: manual_mqtt
    state_topic: home/alarm
    command_topic: home/alarm/set
    pending_time: 30
    delay_time: 20
    trigger_time: 4
    disarmed:
      trigger_time: 0
    armed_home:
      pending_time: 0
      delay_time: 0
    triggered:
      pending_time: 0
```

有关如何使用此面板的更多实际示例，请参阅[手动报警控制页面](/home-assistant/integrations/manual#examples)。

## MQTT 控制

此报警的状态可以使用 [MQTT](/home-assistant/integrations/mqtt/) 进行控制。在添加此组件之前，请确保您已配置好 MQTT。

要更改报警的状态，请向 `command_topic` 发布以下消息之一：

 - `DISARM`
 - `ARM_HOME`
 - `ARM_AWAY`
 - `ARM_NIGHT`
 - `ARM_VACATION`
 - `ARM_CUSTOM_BYPASS`

要接收来自 HA 的状态更新，请订阅 `state_topic`。每当状态发生变化时，Home Assistant 都会发布一条新消息：

 - `disarmed`
 - `armed_home`
 - `armed_away`
 - `armed_night`
 - `armed_vacation`
 - `armed_custom_bypass`
 - `pending`
 - `triggered`
