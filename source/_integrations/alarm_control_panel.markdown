---
description: 将家中的报警系统连接到 Home Assistant，实现自动布防、撤防，以及在报警触发时即时通知。
ha_release: 0.7.3
ha_domain: alarm_control_panel
related:
  - docs: /integrations/manual/
    title: 手动报警
  - docs: /integrations/template/#alarm-control-panel
    title: 模板报警
---

**报警控制面板** {% term integration %} 将家中的报警系统引入 Home Assistant。无论你使用的是专业安装的安防系统，还是自制的方案，此集成都能让你从任何地方完全掌控布防与撤防。想象一下：当最后一个人离开家时，报警系统自动布防；当你回到家的一瞬间自动撤防；当凌晨 3 点报警触发时向你手机发送紧急通知；或者在睡觉时间到来时悄然切换到夜间模式。有 Home Assistant 守护你的安防系统，你就能安心地知道家会保护自己。

{% include integrations/building_block_integration.md %}

## 报警控制面板状态

报警面板 {% term entity %} 反映你家报警系统的当前状态。并非每个报警面板都支持所有状态或所有布防模式。Home Assistant 只显示你的硬件所提供的模式。

每一项显示的是你在 Home Assistant 界面中看到的标签，随后是 Home Assistant 存储该状态所用的值。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态值。

- **已撤防** (`disarmed`)：报警关闭。传感器未被监控。
- **居家布防** (`armed_home`)：你身在家中时的周边防护。门窗受到监控，但室内移动传感器会被忽略，以便你在屋内自由走动。
- **外出布防** (`armed_away`)：无人在家时的全面防护。所有传感器（周边和室内）均处于活动状态。
- **夜间布防** (`armed_night`)：与居家模式类似，但针对睡眠进行了调整。通常覆盖周边传感器和选定的室内区域，同时让卧室区域不受监控。
- **度假布防** (`armed_vacation`)：针对较长出行的延长外出防护。某些系统在此模式下会启用额外的监控或提醒。
- **自定义旁路布防** (`armed_custom_bypass`)：布防时有意跳过一个或多个区域。当你希望让某一扇特定的门或窗保持打开、同时对系统其余部分布防时，这非常有用。
- **布防中** (`arming`)：报警正在倒计时其离开延时。你有一小段时间可以离开房屋，之后监控开始。
- **等待中** (`pending`)：报警检测到传感器触发，正在倒计时其进入延时。你有一小段时间可以撤防，之后报警触发。
- **已触发** (`triggered`)：报警已响起。警报器、通知以及任何其他提醒动作均已激活。
- **撤防中** (`disarming`)：报警正处于撤防过程中。
- **不可用** (`unavailable`)：该实体当前不可用。
- **未知** (`unknown`)：状态尚不清楚。

## 在动作中使用报警 PIN 码

有些报警面板需要 PIN 码才能布防、撤防或两者皆需。另一些则无需 PIN 码即可工作。如果你的面板需要 PIN 而你没有提供或输入错误，动作会静默失败，报警会保持当前状态。

1. 查阅你的报警集成文档，了解布防、撤防或两者是否需要 PIN 码。
2. 在你的自动化或脚本中，添加报警动作。
3. 如果需要 PIN 码，请在 **数据** 下添加 `code` 并填入你的 PIN：

   ```yaml
   actions:
     - action: alarm_control_panel.alarm_disarm
       target:
         entity_id: alarm_control_panel.home_alarm
       data:
         code: "1234"
   ```

## 关于“Changed by”属性

如果你的报警面板支持，**Changed by**（`changed_by`）属性会告诉你 _谁_ 最后一次更改了报警状态。这是你的报警系统所报告的名称或标识符，例如人名“Franck Nijhof”或钥匙扣 ID。你可以在通知和自动化中使用此属性，让你的家人了解是谁布防或撤防了报警。

## 报警自动化示例

此集成的真正强大之处在于将触发器和条件组合成自动化，让家在你无需操心的情况下得到保护。以下是一些帮你上手的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：所有人都离开时布防

当最后一个人离开家时，自动以外出模式布防。再也不用担心匆匆出门后是否记得设置报警。

- **触发器**：离开地理位置区域
  - **目标**：Alex
  - **地理位置区域**：家
- **触发器**：离开地理位置区域
  - **目标**：Jamie
  - **地理位置区域**：家
- **条件**：非
  - **条件**：在区域内
    - **目标**：Alex、Jamie
    - **地理位置区域**：家
- **动作**：报警外出布防
  - **目标**：家用报警

{% details "所有人离开时布防的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm alarm when everyone leaves"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.alex
      options:
        zone: zone.home
    - trigger: zone.left
      target:
        entity_id: person.jamie
      options:
        zone: zone.home
  conditions:
    - condition: not
      conditions:
        - condition: zone.in_zone
          target:
            entity_id:
            - person.alex
            - person.jamie
          options:
            zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

### 自动化：到家时撤防

当你把车开进车道时，Home Assistant 识别到你已到家并撤防报警。你可以径直从前门走进来，无需摸索键盘或 App。

- **触发器**：进入地理位置区域
  - **目标**：Alex
  - **地理位置区域**：家
- **动作**：撤防报警
  - **目标**：家用报警
  - **代码**：`1234`

{% details "到家时撤防的 YAML 示例" %}

{% example %}
automation: |
  alias: "Disarm alarm on arrival"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：报警触发时发送紧急通知

如果报警响起，你会希望立刻知道，哪怕你人在城市的另一头。此自动化会在报警触发的那一刻向你的手机发送一条关键通知。

- **触发器**：报警触发
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "报警触发通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify on alarm trigger"
  triggers:
    - trigger: alarm_control_panel.triggered
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Alarm triggered"
        message: >
          Your home alarm has been triggered.
          Check your cameras immediately.
{% endexample %}

{% enddetails %}

### 自动化：就寝时切换到夜间模式

当就寝时间到来时，将报警切换到夜间模式，让周边传感器保持活动状态，同时你可以自由地在屋内走动。

- **触发器**：时间
  - **时间**：`23:00`
- **动作**：报警夜间布防
  - **目标**：家用报警

{% details "就寝时布防的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm alarm at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_night
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

### 自动化：通知家人是谁撤防了报警

如果你的报警面板会报告是谁做出了更改，你就能收到一条通知，准确告知你是谁撤防了系统。对于想知道孩子何时到家的家庭来说很方便，也便于记录是谁打开了房屋。

- **触发器**：报警撤防
- **动作**：发送通知
  - **标题**：`Alarm disarmed`
  - **消息**：`The alarm was disarmed by {{ state_attr( 'alarm_control_panel.home_alarm', 'changed_by') }}.`

{% details "changed-by 通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify who disarmed the alarm"
  triggers:
    - trigger: alarm_control_panel.disarmed
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
  actions:
    - action: notify.notify
      data:
        title: "Alarm disarmed"
        message: >
          The alarm was disarmed
          by {{ state_attr(
          'alarm_control_panel.home_alarm',
          'changed_by') }}.
{% endexample %}

{% enddetails %}

{% include integrations/triggers_conditions_actions.md %}
