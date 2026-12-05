---
description: 有关如何在 Home Assistant 中将键盘或遥控器用作自动化输入设备的说明。
ha_release: 0.29
ha_domain: keyboard_remote
---

**Keyboard Remote** {% term integration %}（键盘遥控器）集成允许您使用 USB 或蓝牙键盘、遥控器，或任何兼容 Linux `evdev` 的输入设备来触发 Home Assistant 中的自动化。该集成不会创建实体，而是在按键被按下、释放或长按时触发事件。您可以在自动化中监听这些事件，以控制灯光、媒体播放器或智能家居中的其他任何设备。

每个输入设备都会作为一个单独的集成条目添加，因此您可以连接多个键盘或遥控器，并分别进行配置。

由于该集成使用 Linux `evdev` 接口，因此只能在基于 Linux 的 Home Assistant 安装上运行。默认情况下，该集成会以独占方式捕获设备。这意味着您在此处添加的键盘将无法再用于常规打字。如果其他程序需要继续接收该设备的事件，例如同时用于玩游戏的游戏手柄，请在[配置选项](#configuration-options)中关闭**独占访问**。

## 前提条件

在设置该集成之前，请确保满足以下要求：

- 您的 Home Assistant 实例运行在基于 Linux 的系统上（Home Assistant OS，或 Linux 上的 Home Assistant Container）。
- 您要使用的输入设备已连接到系统并被 Linux 识别。对于蓝牙设备，请先使用操作系统的蓝牙设置进行配对。
- Home Assistant 进程对 `/dev/input/` 下的设备文件具有读写权限。在 [Home Assistant Operating System](#running-on-home-assistant-operating-system) 上，这已自动处理。对于 [Home Assistant Container](#running-in-a-container)，您需要自行传入设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
输入设备：
  description: "要使用的输入设备。下拉列表中列出的是已连接、可以发送按键事件且尚未设置的设备。具有 `/dev/input/by-id/` 链接的设备显示为 `Device Name (link-name)`，并通过该链接进行标识。没有此类链接的设备（例如蓝牙遥控器或 PS/2 键盘）显示为 `Device Name (address)`，并通过其地址和名称进行标识。如果设备未报告地址，则显示为 `Device Name (eventN)`，仅通过名称进行标识。如果您的设备未列出，请参阅[设置期间设备未列出](#device-not-listed-during-setup)。为您要使用的每个设备添加一个单独的集成条目。"
{% endconfiguration_basic %}

## 配置选项

设置完成后，您可以为每个设备调整以下选项。要访问这些选项，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，找到您的 **Keyboard Remote** 条目，然后选择**配置**。

{% configuration_basic %}
按键事件类型：
  description: "集成监听哪些按键事件。您可以选择以下一项或多项：`key_up`（按键释放）、`key_down`（按键按下）和 `key_hold`（按键长按）。默认仅启用 `key_up`。请注意，`key_hold` 可能会在极短时间内产生大量事件。"
独占访问：
  description: "启用后，集成将独占该设备，使其他任何程序（包括操作系统）都无法接收其按键。默认启用。关闭此选项可与其他程序共享该设备，例如同时用于玩游戏的游戏手柄。此时 Home Assistant 将与其他程序一同接收事件。"
模拟按键长按：
  description: "启用后，对于本身不发送 `key_hold` 事件的设备，集成将在软件中模拟这些事件。默认禁用。"
按键长按延迟：
  description: "触发第一个模拟按键长按事件之前等待的秒数（0.01 到 5.0 秒）。仅在启用**模拟按键长按**时适用。默认值：0.250 秒。"
按键长按重复间隔：
  description: "后续模拟按键长按事件之间等待的秒数（0.001 到 1.0 秒）。仅在启用**模拟按键长按**时适用。默认值：0.033 秒。"
{% endconfiguration_basic %}

## 事件

该集成不会创建任何实体。相反，它会在 Home Assistant 事件总线上触发事件，您可以将这些事件用作自动化中的触发器。

{% tip %}
要查找您设备的按键代码，请前往 {% my developer_events title="**Settings** > **Tools** > **Events**" %}。在 **Listen to events** 部分中，输入 `keyboard_remote_command_received` 并选择 **Start listening**。然后按下设备上的一个按键，即可查看其按键代码和其他事件数据。
{% endtip %}

### 收到键盘遥控器命令

每当发生与您所配置事件类型匹配的按键事件时，就会触发 `keyboard_remote_command_received` 事件。

- `key_code` — 事件中涉及的按键的数字按键代码（evdev）
- `type` — 事件类型：`key_up`、`key_down` 或 `key_hold`
- `device_descriptor` — 设备的已配置路径
- `device_name` — 设备的人类可读名称

对于通过 UI 设置且具有 `/dev/input/by-id/` 链接的设备，`device_descriptor` 就是该链接。对于没有此类链接的设备，它是设备所连接的 `/dev/input/event*` 节点，该节点在设备重新连接时可能会变化，因此请改为按 `device_name` 匹配。从 YAML 导入的条目会报告您 YAML 配置中的 `device_descriptor`，如果它是通过 `device_name` 配置的，则报告设备所连接的节点。在自动化中按其匹配时，请从 **Settings** > **Tools** > **Events** 复制确切的值。

### 键盘遥控器已连接

当检测到或重新连接已配置的设备时，会触发 `keyboard_remote_connected` 事件。这对于会自动关机以节省电量的蓝牙设备非常有用。

- `device_descriptor` — 设备的已配置路径
- `device_name` — 设备的人类可读名称

### 键盘遥控器已断开连接

当已配置的设备断开连接或被移除时，会触发 `keyboard_remote_disconnected` 事件。

- `device_descriptor` — 设备的已配置路径
- `device_name` — 设备的人类可读名称

## 自动化示例

### 自动化：使用按键打开所有灯光

以下示例在特定设备上的特定按键被释放时打开所有灯光：

```yaml
automation:
  - alias: "Keyboard all lights on"
    triggers:
      - trigger: event
        event_type: keyboard_remote_command_received
        event_data:
          # Target a specific device by its path, as shown in the event data
          device_descriptor: "/dev/input/by-id/usb-Example_Keyboard-event-kbd"
          # Find your key code in Settings > Tools > Events
          key_code: 107
          # Only trigger on key released events
          type: key_up
    actions:
      - action: light.turn_on
        target:
          entity_id: all
```

您可以在事件数据中包含 `device_descriptor` 或 `device_name`，以针对特定键盘。当您有多个控制不同设备的蓝牙遥控器时，这尤其有用。如果两者都省略，则任何已连接的键盘都会触发该自动化。

您还可以包含 `type`，将触发器限制为特定的事件类型，例如 `key_down`、`key_up` 或 `key_hold`。

### 自动化：响应设备的连接与断开

该集成会自动处理重新连接，无需重启。以下示例在键盘连接或断开时通过媒体播放器播放声音，这对于为节省电量而关机的蓝牙设备非常有用：

```yaml
automation:
  - alias: "Keyboard connected"
    triggers:
      - trigger: event
        event_type: keyboard_remote_connected
    actions:
      - action: media_player.play_media
        target:
          entity_id: media_player.speaker
        data:
          media_content_id: "keyboard_connected.wav"
          media_content_type: music

  - alias: "Bluetooth keyboard disconnected"
    triggers:
      - trigger: event
        event_type: keyboard_remote_disconnected
        event_data:
          device_name: "00:58:56:4C:C0:91"
    actions:
      - action: media_player.play_media
        target:
          entity_id: media_player.speaker
        data:
          media_content_id: "keyboard_disconnected.wav"
          media_content_type: music
```

## 从 YAML 配置迁移

{% important %}
**Keyboard Remote** 集成的 YAML 配置已被弃用，并将在 Home Assistant 2027.4.0 中移除。升级时，您现有的 YAML 配置会自动导入，每个设备对应一个集成条目。确认导入成功后，请从您的 {% term "`configuration.yaml`" %} 中移除 `keyboard_remote` 键。
{% endimportant %}

要完成迁移：

1. 重启 Home Assistant 以触发自动导入。
2. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，确认您的 Keyboard Remote 条目已创建。
3. 打开您的 {% term "`configuration.yaml`" %} 文件并移除 `keyboard_remote:` 块。
4. 再次重启 Home Assistant。

您的自动化无需更改，因为该集成触发的事件保持不变。

如果 YAML 配置中的长按时间设置超出了选项可接受的范围，它将被调整到范围内；空的 `type` 列表将使用 `key_up`。Home Assistant 在执行这两种调整时都会记录一条警告。

以下参考显示了之前的 YAML 配置选项：

{% configuration %}
device_descriptor:
  description: "与键盘对应的本地事件输入设备文件的路径。与 `device_name` 互斥。"
  required: false
  type: string
device_name:
  description: "键盘设备的名称。与 `device_descriptor` 互斥。"
  required: false
  type: string
type:
  description: "要监听的按键事件类型。可能的值为 `key_up`、`key_down` 和 `key_hold`。可以是单个值或列表。"
  required: false
  type: [string, list]
  default: key_up
emulate_key_hold:
  description: "在按键被长按时模拟按键长按事件。某些输入设备本身不发送这些事件。"
  required: false
  type: boolean
  default: false
emulate_key_hold_delay:
  description: "触发第一个模拟按键长按事件之前等待的秒数。"
  required: false
  type: float
  default: 0.250
emulate_key_hold_repeat:
  description: "后续模拟按键长按事件之间等待的秒数。"
  required: false
  type: float
  default: 0.033
{% endconfiguration %}

## 故障排除

### 设置期间设备未列出

如果设置期间的设备下拉列表为空或不包含您的设备，请尝试以下操作：

1. 确保设备已物理连接到您的系统。对于蓝牙设备，请确保它们已配对并处于活动状态。
2. 确保设备可以发送按键事件。仅报告移动或开关状态的设备（例如鼠标或合盖开关）不会被列出。
3. 连接设备后重新启动设置流程。

系统自身总线上的设备（例如电源按钮、合盖开关、GPIO 按钮和红外接收器）也不会被列出，因为接管它们会导致它们无法为系统正常工作。此类设备的 YAML 配置仍会被导入。

### 相同的 USB 设备

没有序列号的 USB 设备（例如两台相同型号的键盘）共享一个 `/dev/input/by-id/` 链接，该链接指向最后连接的那台设备。另一台设备则按其名称列出。您可以同时设置两者，但当它们重新连接时，每个条目所使用的物理设备可能会互换。蓝牙设备通过其地址进行区分，因此不受此影响。

### 权限被拒绝错误

如果集成无法访问设备，可能是 Home Assistant 进程对输入设备文件没有读写权限。您可以使用以下命令授予权限：

```bash
sudo setfacl -m u:HASS_USER:rw /dev/input/event*
```

将 `HASS_USER` 替换为运行 Home Assistant 的用户。

要使此设置永久生效，请创建一个为所有事件输入设备应用权限的 udev 规则。添加一个文件 `/etc/udev/rules.d/99-userdev-input.rules`，内容如下：

```bash
KERNEL=="event*", SUBSYSTEM=="input", RUN+="/usr/bin/setfacl -m u:HASS_USER:rw $env{DEVNAME}"
```

您可以使用以下命令验证当前权限：

```bash
getfacl /dev/input/event*
```

### 在 Home Assistant Operating System 上运行

Home Assistant Operating System 无需额外配置。主机的 `/dev` 已可供 Home Assistant 使用，包括本集成使用的 `/dev/input/by-id/` 符号链接，并且在 Home Assistant 运行期间连接或断开的设备无需重启即可被识别。

### 在容器中运行

如果您运行的是 Home Assistant Container，则需要将输入设备传入容器。您可以使用 `--device` 标志传入特定设备（可以重复使用此标志以传入多个设备）。但是，重启容器或拔出键盘会中断连接，因为容器内只有容器启动时已存在的设备实例可用。

以下不完整的 `docker-compose.yml` 示例展示了如何在容器中为 Home Assistant 提供对输入设备的持久访问：

```yaml
version: '3.7'

services:
  homeassistant:
    image: ghcr.io/homeassistant/home-assistant:stable
    volumes:
      - config:/config/
      - /dev/input:/dev/input/ # This is needed to read input events.
    restart: unless-stopped
    device_cgroup_rules:
      # Allow creation of /dev/input/* with mknod
      - 'c 13:* rmw'
    devices:
      # Since input IDs may change, pass them all in
      - "/dev/input/"
    ...

```

## 移除集成

此集成遵循标准的集成移除流程。您配置的每个设备都会显示为一个单独的集成条目，因此如果您想停止使用所有键盘遥控器，需要逐个移除。

{% include integrations/remove_device_service.md %}
