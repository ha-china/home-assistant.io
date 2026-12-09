---
description: 关于如何使用 AlarmDecoder 设备将 DSC/Honeywell 报警主机与 Home Assistant 集成的说明。
ha_release: 0.43
ha_domain: alarmdecoder
---

**AlarmDecoder** {% term integration %} 集成让拥有 DSC 或 Honeywell 报警主机的 Home Assistant 用户能够利用其报警系统及其传感器，为 Home Assistant 提供关于家庭的丰富信息。Home Assistant 与报警主机之间的连接通过 Nu Tech Software Solutions 生产的一款名为 AlarmDecoder 的设备实现。AlarmDecoder 设备提供串口、TCP/IP 套接字或 USB 接口连接到报警主机，并模拟一个报警键盘。

请访问 [AlarmDecoder 网站](https://www.alarmdecoder.com/) 了解有关 AlarmDecoder 设备的更多信息。

Home Assistant 目前支持以下 {% term device %} 类型：

- [报警控制面板](#alarm-control-panel)：报告报警状态，可用于布防/撤防系统
- 传感器：模拟键盘显示屏
- 二进制传感器：报告防区状态

这是一个完全基于事件的集成。AlarmDecoder 设备发送的任何 {% term event %} 都会立即反映在 Home Assistant 中。

{% include integrations/config_flow.md %}

系统会提示您选择一种协议（例如 `socket` 或 `serial`）。根据您的选择，系统会要求您提供以下连接信息：

- **socket**：
  - **host** - 连接到您报警主机的 AlarmDecoder 设备的主机名或 IP 地址。
  - **port** - AlarmDecoder 可访问的端口（例如 `10000`）。
- **serial**：
  - **path** - AlarmDecoder 设备的路径（例如 `/dev/ttyUSB0`）。
  - **baud rate** - AlarmDecoder 设备的波特率（例如 `115200`）。

## 设置

按照上述说明完成 AlarmDecoder 的设置后，可以在**{% my integrations title="Settings > Devices & services" %}**页面上的 _AlarmDecoder_ 卡片中选择_选项_来配置布防设置和防区。

### 布防设置

AlarmDecoder 目前有 3 项布防设置（如下所示）。

- **Alternative Night Mode（备用夜间模式）** - 对于 Honeywell 系统，设置为 `true` 可在夜间布防时启用 _Night-Stay_ 模式而非 _Instant_ 模式。对于 DSC 系统，设置为 `true` 可在夜间布防时启用 _No-Entry_ 模式而非 _Stay_ 模式。对于这两种系统，只要此选项设置为 `true`，夜间布防时就需要输入密码，**无论_布防需要密码_设置如何。**更多信息请参阅下文的[布防按键序列](#arming-key-sequences)部分。
- **Auto Bypass on Arm（布防时自动旁路）** - （仅限 Honeywell）设置为 `true` 可在布防前通过发送 `code` + `6#` 自动旁路所有打开的防区。此设置仅在布防时存在故障防区的情况下才需要密码。
- **Code Required for Arming（布防需要密码）** - 设置为 `false` 可在无需密码的情况下布防。更多信息请参阅下文的[布防按键序列](#arming-key-sequences)部分。

### 防区

要添加、编辑或删除防区，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **AlarmDecoder**，选择**选项**，然后选择**防区**。

添加到 AlarmDecoder 的每个 {% term zone %} 都会创建其对应的[二进制传感器](/home-assistant/integrations/binary_sensor/)。

#### 添加新防区

在提示时，输入您要添加的 {% term zone %} 编号。选择_提交_进入下一屏幕，系统会提示您输入[防区设置](#zone-settings)。再次选择_提交_以保存。

**注意：**输入的防区编号将作为属性显示在所创建的二进制传感器实体上，以便日后轻松编辑防区设置。

#### 编辑现有防区

在提示时，输入您要编辑的 {% term zone %} 编号。选择_提交_进入下一屏幕，现有防区设置将被预填充。编辑防区设置并选择_提交_以保存更改。

#### 删除现有防区

在提示时，输入您要删除的 {% term zone %} 编号。选择_提交_进入下一屏幕，现有防区设置将被预填充。清空_防区名称_字段并选择_提交_。

#### 防区设置

{% term zone %} 的设置说明如下：

- **Zone Name（防区名称）** - 防区的名称
- **Zone Type（防区类型）** - 传感器类型（参见[设备类别](/home-assistant/integrations/binary_sensor/#device-class)）
- **RF Serial（RF 序列号）** - （可选）与无线 RF 防区关联的 RF 序列号。提供此字段可让 Home Assistant 将原始传感器数据关联到指定防区，从而直接监控状态、电池和监管状态。
- **RF Loop（RF 回路）** - （可选）与 RF 防区关联的回路编号（1、2、3 或 4）。提供此字段可让 Home Assistant 除了从主机显示屏读取开/闭状态外，还能从原始传感器数据中读取开/闭状态，这意味着在报警布防时，它可以正确显示被旁路的 RF 防区为打开或关闭。（这是下文 relayaddr/relaychan 针对 RF 防区的替代方案。）
- **Relay Address（继电器地址）** - （可选）要与该防区关联的继电器或防区扩展板的地址（例如：12、13、14 或 15）。通常用于主机不会发送被旁路防区（如在家布防状态下的移动探测器）的情况，Vista 20P 就是一个例子。AlarmDecoder 可以模拟一块防区扩展板，并且可以将主机编程为向该虚拟扩展板推送防区事件。这样就可以使用被旁路防区的二进制传感器。一个例子是在系统布防且移动探测器被旁路的情况下，夜间使用被旁路的移动探测器实现基于移动的自动灯光。
- **Relay Channel（继电器通道）** - （可选）要与该防区关联的继电器或防区扩展板的通道（例如：继电器扩展板为 1、2、3 或 4，防区扩展板为 1 - 8）

## 报警控制面板

报警面板上有多个可用属性，可为您提供有关报警的更多信息。

- `ac_power`：如果您的系统有交流电源供电，则设置为 `true`。
- `alarm_event_occurred`：如果您的系统最近被触发，则设置为 `true`。当 `alarm_event_occurred` 为 `true` 时，必须先输入密码 + 1（或调用 `alarm_control_panel.alarm_disarm` 动作）清除该状态，然后才能尝试布防报警。
- `backlight_on`：如果键盘背光已开启，则设置为 `true`。
- `battery_low`：如果系统的备用电池电量低，则设置为 `true`。
- `check_zone`：如果系统检测到某个防区存在问题，则设置为 `true`。
- `chime`：如果系统的门铃提示音已激活，则设置为 `true`。激活后，只要在报警撤防状态下门或窗被触发，系统就会发出蜂鸣声。
- `entry_delay_off`：如果您的系统处于"Instant"（即时）模式，则设置为 `true`，这意味着任何触发都会立即响起警报。
- `programming_mode`：如果您的系统处于编程模式，则设置为 `true`。
- `ready`：如果您的系统已准备好布防，则设置为 `true`。任何故障（包括移动传感器）都会使该值变为 `false`。
- `zone_bypassed`：如果您的系统当前正在旁路某个防区，则设置为 `true`。
- `code_arm_required`：设置为在 AlarmDecoder 选项中指定的值。

{% include integrations/actions.md %}

除此之外，**AlarmDecoder** {% term integration %} 集成还支持标准的报警控制面板动作来控制您的报警：离家布防、在家布防、夜间布防和撤防。

{% note %}
`alarm_arm_custom_bypass` 和 `alarm_trigger` 虽然在 Home Assistant 的动作列表中可用，但目前尚未在 AlarmDecoder 平台中实现。
{% endnote %}

## 示例

### 门铃提示音状态与控制

结合可用的 {% term actions %} 和属性，您可以创建开关模板。

```yaml
# Example configuration.yaml entry
template:
  - switch:
      - name: "Chime"
        unique_id: alarm_chime
        state: >
          {{ is_state_attr('alarm_control_panel.alarm_panel', 'chime', true) }}
        turn_on:
          - condition: state
            entity_id: alarm_control_panel.alarm_panel
            attribute: chime
            state: false
          - action: alarmdecoder.alarm_toggle_chime
            target:
              entity_id: alarm_control_panel.alarm_panel
            data:
              code: !secret alarm_code
        turn_off:
          - condition: state
            entity_id: alarm_control_panel.alarm_panel
            attribute: chime
            state: true
          - action: alarmdecoder.alarm_toggle_chime
            target:
              entity_id: alarm_control_panel.alarm_panel
            data:
              code: !secret alarm_code
        icon: >
          {{ 'mdi:bell-ring'
             if is_state_attr('alarm_control_panel.alarm_panel', 'chime', true)
             else 'mdi:bell-off' }}
```


## 布防按键序列

下表显示了针对不同主机品牌和配置设置组合进行布防所使用的按键序列。它们取自 [adext](https://pypi.org/project/adext/) PyPI 软件包。

### Honeywell

#### code_arm_required = true（默认）

| 模式                                                    | 按键序列      |
| ------------------------------------------------------- | ------------- |
| `alarm_arm_home`                                        | `code` + `3`  |
| `alarm_arm_away`                                        | `code` + `2`  |
| `alarm_arm_night` (`alt_night_mode` = `false`，默认)    | `code` + `7`  |
| `alarm_arm_night` (`alt_night_mode` = `true`)           | `code` + `33` |

#### code_arm_required = false

| 模式                                                    | 按键序列      |
| ------------------------------------------------------- | ------------- |
| `alarm_arm_home`                                        | `#3`          |
| `alarm_arm_away`                                        | `#2`          |
| `alarm_arm_night` (`alt_night_mode` = `false`，默认)    | `#7`          |
| `alarm_arm_night` (`alt_night_mode` = `true`)           | `code` + `33` |

### DSC

#### code_arm_required = true（默认）

| 模式                                                    | 按键序列      |
| ------------------------------------------------------- | ------------- |
| `alarm_arm_home`                                        | `code`        |
| `alarm_arm_away`                                        | `code`        |
| `alarm_arm_night` (`alt_night_mode` = `false`，默认)    | `code`        |
| `alarm_arm_night` (`alt_night_mode` = `true`)           | `*9` + `code` |

#### code_arm_required = false

{% note %}

下文中的 `chr(4)` 和 `chr(5)` 序列分别等同于按下键盘上的 <em>Stay</em>（在家）和 <em>Away</em>（离家）按键（如 <a href='https://www.alarmdecoder.com/wiki/index.php/Protocol#Special_Keys'>AlarmDecoder 文档</a>所述）。

{% endnote %}

| 模式                                                    | 按键序列                       |
| ------------------------------------------------------- | ------------------------------ |
| `alarm_arm_home`                                        | `chr(4)` + `chr(4)` + `chr(4)` |
| `alarm_arm_away`                                        | `chr(5)` + `chr(5)` + `chr(5)` |
| `alarm_arm_night` (`alt_night_mode` = `false`，默认)    | `chr(4)` + `chr(4)` + `chr(4)` |
| `alarm_arm_night` (`alt_night_mode` = `true`)           | `*9` + `code`                  |
