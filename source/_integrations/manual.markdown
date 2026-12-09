---
description: 将手动报警集成到 Home Assistant 的说明。
ha_release: 0.7.6
ha_domain: manual
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**手动报警控制面板**（Manual Alarm control panel）{% term integration %} 让您能够在 Home Assistant 中创建报警系统。

## 配置

要启用此 {% term integration %}，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: manual
```

{% configuration %}
name:
  description: 报警的名称。
  required: false
  type: string
  default: HA Alarm
unique_id:
  description: 为实体（entity）创建唯一 ID。
  required: false
  type: string
code:
  description: >
    如果定义了此项，则指定在前端启用或禁用报警所需的代码。
    **code** 和 **code_template** 只能指定其中一个。
  required: exclusive
  type: string
code_template:
  description: >
    如果定义了此项，则返回在前端启用或禁用报警所需的代码；空字符串表示不检查代码。
    在模板内部，变量 **from_state** 和 **to_state** 分别标识当前状态和目标状态。
    **code** 和 **code_template** 只能指定其中一个。
  required: exclusive
  type: string
code_arm_required:
  description: 如果为 true，则布防报警时需要输入代码。
  required: false
  type: boolean
  default: true
delay_time:
  description: 触发报警之前“pending”（待触发）状态的持续时间（秒）。
  required: false
  type: integer
  default: 60
arming_time:
  description: 状态实际改变之前“arming”（布防中）状态的持续时间（秒）。
  required: false
  type: integer
  default: 60
trigger_time:
  description: 报警处于“triggered”（已触发）状态并正在报警的持续时间（秒）。
  required: false
  type: integer
  default: 120
disarm_after_trigger:
  description: 如果为 true，报警在触发后将自动撤防，而不是返回到之前的状态。
  required: false
  type: boolean
  default: false
arming_states:
  description: 限制支持的布防状态。
  required: false
  type: list
  default: armed_away, armed_home, armed_night, armed_vacation, armed_custom_bypass
armed_custom_bypass/armed_home/armed_away/armed_night/armed_vacation/disarmed/triggered:
  description: 特定状态的设置
  required: false
  type: list
  keys:
    delay_time:
      description: "**delay_time** 的特定状态设置（除 **triggered** 外的所有状态）"
      required: false
      type: integer
    arming_time:
      description: "**arming_time** 的特定状态设置（除 **disarmed** 和 **triggered** 外的所有状态）"
      required: false
      type: integer
    trigger_time:
      description: "**trigger_time** 的特定状态设置（除 **triggered** 外的所有状态）"
      required: false
      type: integer
{% endconfiguration %}

### 事件：手动报警代码错误尝试

当更改手动报警控制面板状态的尝试（例如布防或撤防）因输入了无效代码而失败时，将触发 `manual_alarm_bad_code_attempt` 事件。

#### 事件数据

- **entity_id**（string）：报警控制面板的实体 ID（例如 `alarm_control_panel.my_alarm`）。
- **target_state**（string）：尝试的目标状态（例如 `disarmed`、`armed_away`、`armed_home`）。
- **user_id**（string）：发起该操作的用户 ID（如果可用）。

自动化触发器示例：

```yaml
automation:
  - alias: "Notify on invalid manual alarm code attempt"
    trigger:
      - trigger: event
        event_type: manual_alarm_bad_code_attempt
    actions:
      - action: notify.your_notification_service # Replace with your actual notification service
        data:
          message: >
            Invalid alarm code attempt for {{ trigger.event.data.entity_id }}
            by user ID {{ trigger.event.data.user_id }}
            while attempting to set state {{ trigger.event.data.target_state }}.
```

## 状态机

手动报警集成的状态机复杂但功能强大。状态转换根据三个值进行计时：**delay_time**、**arming_time** 和 **trigger_time**。这些值可以来自默认配置变量，也可以来自特定状态的覆盖设置。

当报警被布防时，其状态首先进入 **arming**（布防中），持续秒数等于目标状态的 **arming_time**，然后转换为某个“armed”（已布防）状态。请注意，**code_template** 在 **to_state** 变量中永远不会接收到“arming”；相反，**to_state** 包含用户请求的状态。不过，**from_state** *可以* 包含“arming”。

当报警被触发时，其状态首先进入 **pending**（待触发），持续秒数等于之前状态的 **delay_time**。然后报警转换为“triggered”（已触发）状态。触发报警时从不检查代码，因此 **code_template** 的 **to_state** 变量也永远不会包含“triggered”；同样，**from_state** *可以* 包含“triggered”。

报警在“triggered”状态下保持的秒数等于之前状态的 **trigger_time**。然后，根据 **disarm_after_trigger** 的设置，它会返回到之前的状态或 **disarmed**（已撤防）。如果之前状态的 **trigger_time** 为零，则到“triggered”的转换将被完全阻止，报警保持已布防状态。

每项设置在不同的场景中都有用。**arming_time** 给您留出离开建筑物的时间（针对“armed”状态）。

**delay_time** 可以灵活地用于留出撤防报警的时间。例如，您可以为“armed away”（离家布防）状态指定延迟时间，以避免在车库门打开时触发报警，但不为“armed home”（在家布防）状态指定。

**trigger_time** 可用于在撤防时禁用报警，但也可以用于例如在夜间让警笛响较短的时间。

## 示例

在下面的配置示例中：

- 允许的布防状态只有 `armed_away` 和 `armed_home`。
- `disarmed` 状态从不触发报警。
- `armed_home` 状态不会留出离开建筑物或撤防报警的时间。
- 其他状态将给出 30 秒的时间在触发报警前离开建筑物，以及 20 秒的时间在返回后撤防报警。

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: manual
    name: Home Alarm
    unique_id: a_very_unique_id
    code: "1234"
    arming_time: 30
    delay_time: 20
    trigger_time: 4
    arming_states:
      - armed_away
      - armed_home
    disarmed:
      trigger_time: 0
    armed_home:
      arming_time: 0
      delay_time: 0
```

在本节的其余部分，您将找到一些关于如何使用此面板的实际示例。

### 传感器

使用传感器触发报警。

```yaml
automation:
- alias: 'Trigger alarm while armed away'
  triggers:
    - trigger: state
      entity_id: sensor.pir1
      to: "active"
    - trigger: state
      entity_id: sensor.pir2
      to: "active"
    - trigger: state
      entity_id: sensor.door
      to: "open"
    - trigger: state
      entity_id: sensor.window
      to: "open"
  conditions:
    - condition: state
      entity_id: alarm_control_panel.home_alarm
      state: armed_away
  actions:
    - action: alarm_control_panel.alarm_trigger
      target:
        entity_id: alarm_control_panel.home_alarm
```

在报警被触发时发送通知。

```yaml
automation:
  - alias: 'Send notification when alarm triggered'
    triggers:
      - trigger: state
        entity_id: alarm_control_panel.home_alarm
        to: "triggered"
    actions:
      - action: notify.notify
        data:
          message: "ALARM! The alarm has been triggered"
```

在门被正确解锁时撤防报警。

```yaml
automation:
  - alias: 'Disarm alarm when door unlocked by keypad'
    triggers:
      - trigger: state
        entity_id: sensor.front_door_lock_alarm_type
        to: "19"
        # many z-wave locks use Alarm Type 19 for 'Unlocked by Keypad'
    actions:
      - action: alarm_control_panel.alarm_disarm
        target:
          entity_id: alarm_control_panel.home_alarm
```

在报警布防（离家/在家）、撤防和处于待触发状态时发送通知

```yaml
- alias: 'Send notification when alarm is Disarmed'
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "disarmed"
  actions:
    - action: notify.notify
      data:
        message: "ALARM! The alarm is Disarmed at {{ states('sensor.date_time') }}"
```

```yaml
- alias: 'Send notification when alarm is in pending status'
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "pending"
  actions:
    - action: notify.notify
      data:
        message: "ALARM! The alarm is in pending status at {{ states('sensor.date_time') }}"
```

```yaml
- alias: 'Send notification when alarm is Armed in Away mode'
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "armed_away"
  actions:
    - action: notify.notify
      data:
        message: "ALARM! The alarm is armed in Away mode {{ states('sensor.date_time') }}"
```

```yaml
- alias: 'Send notification when alarm is Armed in Home mode'
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "armed_home"
  actions:
    - action: notify.notify
      data:
        # Using multi-line notation allows for easier quoting
        message: >
          ALARM! The alarm is armed in Home mode {{ states('sensor.date_time') }}
```
