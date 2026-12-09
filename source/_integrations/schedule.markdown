---
description: 关于如何在 Home Assistant 中创建每周时间表的说明。
ha_release: 2022.9
ha_domain: schedule
---

**时间表（Schedule）**{% term integration %} 集成允许您在 Home Assistant 中根据定义了开始和结束时间的时间块，创建每周时间表{% term entity %}实体。当时间块开始时，时间表处于活动状态，当时间块结束时则变为非活动状态，因此您可以将其用作自动化和脚本中的触发器或条件。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Name:
  description: 时间表的友好名称。
Icon:
  description: 在前端为该时间表显示的图标。
Schedule blocks:
  description: >
    按住并拖动以选择一周中每天的时间块。
    同一天内无法创建重叠的时间块。
{% endconfiguration_basic %}

创建时间块后，您可以按住某个时间块来编辑其详细信息。

{% configuration_basic %}
Start:
  required: true
  type: time
  description: 将时间表标记为活动/开启的开始时间。
End:
  required: true
  type: time
  description: 将时间表再次标记为非活动/关闭的结束时间。
Additional data:
  required: false
  type: map
  description: 属性名称到值的映射，当时间块处于活动状态时，这些属性将被添加到实体的属性中。
{% endconfiguration_basic %}

### 添加附加数据

添加以下内容作为 `Additional data`，当时间块处于活动状态时，将显示 `brightness` 和 `color_temp` 作为{% term entity %}实体属性：

```yaml
brightness: 100
color_temp: 4000
```

## YAML 配置

或者，您也可以通过 YAML 手动配置和设置此集成。要在您的安装中启用**时间表**集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。

{% note %}

`data` 字段遵循与上文*添加附加数据*中所述相同的逻辑。

{% endnote %}

```yaml
schedule:
  light_schedule:
    name: "Light schedule"
    wednesday:
      - from: "17:00:00"
        to: "21:00:00"
        data:
          brightness: 100
          color_temp: 4000
    thursday:
      - from: "17:00:00"
        to: "23:00:00"
        data:
          brightness: 90
          color_temp: 3500
    friday:
      - from: "07:00:00"
        to: "10:00:00"
        data:
          brightness: 80
          color_temp: 3000
      - from: "16:00:00"
        to: "23:00:00"
        data:
          brightness: 60
          color_temp: 2500
```

{% configuration %}
schedule:
  description: 时间表的别名。允许多个条目。
  required: true
  type: map
  keys:
    name:
      description: 时间表的友好名称。
      required: true
      type: string
    icon:
      description: 在前端为该时间表显示的图标。
      required: false
      type: icon
    "monday|tuesday|wednesday|thursday|friday|saturday|sunday":
      description: 一周中每天的时间表。
      required: false
      type: list
      default: []
      keys:
        from:
          description: 将时间表标记为活动/开启的开始时间。
          required: true
          type: time
        to:
          description: 将时间表再次标记为非活动/关闭的结束时间。
          required: true
          type: time
        data:
          description: 属性名称到值的映射，当时间块处于活动状态时，这些属性将被添加到实体的属性中。
          required: false
          type: map
          default: {}
{% endconfiguration %}

## 属性

时间表实体导出的状态属性在自动化和模板中非常有用。

- `next_event`：一个日期时间对象，包含时间表下一次改变状态的时间。
- `key_1`、`key_2` 等：当时间块处于活动状态时，来自该时间块的**附加数据**或 `data` 设置的映射值。

## 时间块边界处的行为

时间块使用包含开始时间、不包含结束时间的规则。从 `09:00` 到 `12:00` 的时间块在 `09:00:00.000` 至 `12:00:00.000`（不包含）期间处于活动状态。

当同一天的两个时间块相接时（例如，一个时间块从 `07:00` 到 `10:00`，另一个从 `10:00` 到 `12:00`），时间表会从一个平稳地过渡到另一个：

- 时间表的状态在边界处保持为 `on`。它不会在两个相接的时间块之间短暂切换为 `off`。
- `data` 属性在过渡时刻被替换为新时间块的数据。
- 以状态变为 `off` 为触发条件的自动化不会在两个相接时间块的边界处触发。
- **时间表块已开始**触发器会在每个新时间块开始时触发，包括在两个相接时间块的边界处。
- **时间表块已结束**触发器不会在两个相接时间块的边界处触发，因为时间表不会变为非活动状态（`off`）。
- 以属性变化为触发条件的自动化（例如，新的设定值）会触发一次，并使用新时间块的数据。

同一天的重叠时间块是不允许的，会在配置验证期间被拒绝。

时间块不能跨越午夜。要让时间表跨越午夜保持活动状态，请在连续的两天内创建两个相接的时间块。例如，对于从 `22:00` 到 `05:00` 的时间表：

1. 在第一天创建一个从 `22:00` 到 `24:00` 的时间块。
2. 在第二天创建一个从 `00:00` 到 `05:00` 的时间块。

当这些时间块相接时，时间表会跨越午夜保持 `on` 状态。

## 复制时间表

要基于您在 UI 中设置的时间表创建新时间表，可以复制它：

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}。
2. 在时间表旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**复制**。
3. 根据需要更改名称和时间块。
4. 选择**创建**。

在 YAML 中设置的时间表无法复制。要复制一个时间表，请使用[**获取时间表**](/home-assistant/actions/schedule.get_schedule/)动作读取其时间块：

1. 前往 {% my tools_actions title="**设置** > **工具** > **动作**" %}。
2. 搜索并选择**获取时间表**，然后选择**添加目标**并选择该时间表。
3. 选择**执行动作**。
4. 将**响应**下的时间块复制到 {% term "`configuration.yaml`" %} 文件的 `schedule:` 部分中，然后运行[**重新加载时间表**](/home-assistant/actions/schedule.reload)动作。

{% note %}
在 YAML 中创建的时间表无法在 UI 中编辑。要编辑它们，请更改 YAML 并重新加载时间表。
{% endnote %}

### YAML 示例

此示例展示了 `schedule.vacuum_robot` 的响应以及使用该响应的新时间表。然后，您可以根据需要更改新时间表的时间块。

```yaml
schedule.vacuum_robot:
  monday:
    - from: "09:00:00"
      to: "15:00:00"
  tuesday: []
  wednesday: []
  thursday:
    - from: "09:00:00"
      to: "15:00:00"
  friday: []
  saturday: []
  sunday: []
```

```yaml
schedule:
  vacuum_robot_weekend:
    name: "Vacuum robot weekend"
    monday:
      - from: "09:00:00"
        to: "15:00:00"
    tuesday: []
    wednesday: []
    thursday:
      - from: "09:00:00"
        to: "15:00:00"
    friday: []
    saturday: []
    sunday: []
```

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 时间表自动化示例

您可以使用时间表来决定自动化何时启动，或检查某个例程当前是否处于活动状态。
以下是两个可以适配您自己时间表的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：当晚间时间表开始时打开门廊灯

如果您使用时间表来定义门廊灯何时应处于活动状态，则可以在该时间表块开始时自动打开灯光。

- **触发器**：时间表块已开始
  - **目标**：晚间门廊灯时间表
- **动作**：打开灯
  - **目标**：门廊灯

{% details "当晚间时间表开始时打开门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when the evening schedule starts"
  triggers:
    - trigger: schedule.block_started
      target:
        entity_id: schedule.evening_porch_light
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：仅在两个安静时间表都关闭时启动机器人吸尘器

如果您使用时间表来保持某些时间段不受打扰，则可以仅在两个时间表都不再处于活动状态时才启动机器人吸尘器。

- **触发器**：时间：14:00
- **条件**：时间表处于关闭状态
  - **目标**：安静时间时间表、会议时间表
  - **条件通过条件**：全部
- **动作**：启动吸尘器
  - **目标**：客厅吸尘器

{% details "当两个安静时间表都关闭时启动机器人吸尘器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start the robot vacuum when both quiet-time schedules are off"
  triggers:
    - trigger: time
      at: "14:00:00"
  conditions:
    - condition: schedule.is_off
      target:
        entity_id:
          - schedule.quiet_time
          - schedule.meeting_time
      options:
        behavior: all
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.living_room
{% endexample %}

{% enddetails %}
