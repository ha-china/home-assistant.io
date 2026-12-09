---
description: 将 Harmony Hub 遥控器集成到 Home Assistant 的说明。
ha_release: 0.34
ha_domain: harmony
---

**Logitech Harmony Hub** {% term integration %} 集成允许您控制 [Harmony Hub 设备](https://support.myharmony.com/hub) 的状态。

支持的设备：

- Harmony Hub
- Harmony Companion
- Harmony Pro
- Harmony Elite
- Harmony Pro 2400

{% include integrations/config_flow.md %}

**注意：** 根据固件版本，您可能需要启用 XMPP 才能使此集成正常工作。在 Harmony 应用中，依次进入：**Menu** > **Harmony Setup** > **Add/Edit Devices & Activities** > **Remote & Hub** > **Enable XMPP**。

配置 Logitech Harmony Hub 后，可以在 {% my integrations title="**Settings** > **Devices & services**" %} > **Your Logitech Harmony Hub** 的设置中调整默认活动以及向设备发送命令之间的间隔秒数。

### 配置文件

启动时，会为每台设备在 Home Assistant 配置目录的 `.storage/harmony` 文件夹中写入一个文件，格式为：`harmony_UNIQUE_ID.conf`。该文件将包含：

- 所有已编程活动的名称和 ID 编号列表
- 所有已编程设备的名称和 ID 编号列表
- 每个已编程设备的所有可用命令列表

每当 Harmony HUB 有新配置时，此文件都会被覆盖，无需重启 Home Assistant。

### 动作 `remote.turn_off`

关闭自当前活动开始以来已开启的所有设备。

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | -------------------- |
| `entity_id`            | 否       | 要定位的实体 ID。 |

### 动作 `remote.turn_on`

启动一个活动。如果未指定活动，将启动 {% term "`configuration.yaml`" %} 中的默认 `activity`。指定的活动可以是活动名称，也可以是写入 [Home Assistant 配置目录](/home-assistant/docs/configuration/) 的配置文件中的活动 ID。

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | -------------------------------------- |
| `entity_id`            | 否       | 要定位的实体 ID。                   |
| `activity`             | 是      | 要启动的活动 ID 或活动名称。 |

#### 示例

在文件 'harmony_REMOTENAME.conf' 中可以找到可用的活动，例如：

```text
{
    "Activities": {
        "-1": "PowerOff",
        "20995306": "Watch TV",
        "20995307": "Play Games",
        "20995308": "Listen Music"
    }
}
```

使用活动名称 'Watch TV'，您可以通过自动化执行动作来开启此活动：

```yaml
actions:
  - action: remote.turn_on
    target:
      entity_id: remote.bed_room_hub
    data:
       activity: "Watch TV"
```

### 动作 `remote.send_command`

向一台设备发送单个命令或一组命令，设备 ID 和可用命令会在启动时写入配置文件。您可以选择指定希望重复命令的次数，以及重复命令之间所需的延迟。

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | --------------------------------------------------- |
| `entity_id`            | 否       | 要定位的实体 ID。                                |
| `device`               | 否       | 要向其发送命令的设备 ID 或设备名称。    |
| `command`              | 否       | 要发送的单个命令或命令列表。     |
| `num_repeats`          | 是      | 重复命令的次数。       |
| `delay_secs`           | 是      | 每次发送命令之间的秒数。 |
| `hold_secs`            | 是      | 遥控器按钮在发送释放信号之前被按住的秒数。 |

在文件 'harmony_REMOTENAME.conf' 中可以找到可用的设备和命令，例如：

```text
{
    "Devices": {
        "TV": {
            "commands": [
                "PowerOff",
                "PowerOn"
            ],
            "id": "327297814"
        },
        "Receiver": {
            "commands": [
                "PowerOff",
                "PowerOn",
                "VolumeUp",
                "VolumeDown",
                "Mute"
            ],
            "id": "428297615"
        }
    }
}
```

一个发送多次按键的典型动作如下所示：

```yaml
action: remote.send_command
target:
  entity_id: remote.tv_room
data:
  command:
    - PowerOn
    - Mute
  device: Receiver
  delay_secs: 0.6
```
或
```yaml
action: remote.send_command
target:
  entity_id: remote.tv_room
data:
  command:
    - PowerOn
    - Mute
  device: 428297615
  delay_secs: 0.6
```

{% include integrations/actions.md %}

### 示例

可以使用模板传感器在前端显示当前活动。

```yaml
template:
  - sensor:
    - name: 'Family Room Harmony Remote'
      state: >
        {{ state_attr('remote.family_room', 'current_activity') }}
    - name: 'Bedroom Harmony Remote'
      state: >
        {{ state_attr('remote.bedroom', 'current_activity') }}
```

下面的示例展示了如何使用 Harmony 遥控器的当前活动来控制 `input_boolean` 开关。当遥控器状态发生变化且 Kodi 活动启动时，开关将开启；当遥控器状态发生变化且当前活动为 "PowerOff" 时，开关将关闭。

```yaml
automation:
  - alias: "Watch TV started from harmony hub"
    triggers:
      - trigger: state
        entity_id: remote.family_room
    conditions:
      - condition: template
        value_template: '{{ trigger.to_state.attributes.current_activity == "Kodi" }}'
    actions:
      - action: input_boolean.turn_on
        target:
          entity_id: input_boolean.notify
  - alias: "PowerOff started from harmony hub"
    triggers:
      - trigger: state
        entity_id: remote.family_room
    conditions:
      - condition: template
        value_template: '{{ trigger.to_state.attributes.current_activity == "PowerOff" }}'
    actions:
      - action: input_boolean.turn_off
        target:
          entity_id: input_boolean.notify
```
