---
description: 如何将 System Bridge 集成集成到 Home Assistant 中。
ha_release: 2021.6
ha_domain: system_bridge
---

[System Bridge](https://system-bridge.timmo.dev) 是一个运行在本地计算机上的应用程序，通过其 API/WebSocket 共享系统信息。你还可以向设备发送命令，例如打开 URL 或发送键盘按键。

## 使用场景

- **关注你的计算机**：在仪表盘上查看 CPU、内存、磁盘、GPU、网络和电池使用情况，并在磁盘将满或电池电量不足时收到通知。
- **围绕计算机进行自动化**：在计算机锁定时调暗灯光，或对摄像头正在使用做出反应。
- **从 Home Assistant 控制计算机**：锁定、睡眠或关闭计算机，关闭其显示器，控制其媒体，或在其上打开 URL。
- **向桌面发送通知**：在计算机上显示带按钮和声音的通知，例如有人按门铃时。

## 支持的设备

该集成适用于任何运行 [System Bridge](https://system-bridge.timmo.dev) 5.28.6 或更高版本的计算机。System Bridge 提供 Linux 和 Windows 安装包。macOS 未获得官方支持，但你可以从源代码构建 System Bridge 以在其上运行。某些功能取决于操作系统；请参阅[已知限制](#known-limitations)。

## 前提条件

### 版本

此集成需要 System Bridge 5.28.6 或更高版本。不支持旧版本。

### 密钥或配对码

Home Assistant 使用自己的密钥登录 System Bridge。要进行设置，你需要来自计算机的密钥或配对码。在该计算机上打开 System Bridge [Web 客户端](https://system-bridge.timmo.dev/using/web-client/)，前往 **Settings** > **Devices**，或在该处运行 `system-bridge client key create "Home Assistant"`。配对码只能使用一次，有效期为 5 分钟，Home Assistant 会用它换取自己的密钥。

如果你在引入密钥之前使用 System Bridge 令牌设置了集成，Home Assistant 会在下次连接时用该令牌换取自己的密钥。你无需执行任何操作。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 运行 System Bridge 的计算机的主机名或 IP 地址。
Port:
  description: System Bridge 监听的端口。默认值为 `9170`，你可以在计算机上通过 `SYSTEM_BRIDGE_PORT` 环境变量进行更改。
Key or pairing code:
  description: 来自 System Bridge Web 客户端中 **Settings** > **Devices** 的密钥或配对码。你也可以粘贴配对码附带的链接。重新配对会替换 Home Assistant 的密钥，而不是添加另一个。
{% endconfiguration_basic %}

Home Assistant 会发现网络上运行 System Bridge 的计算机。发现的计算机会显示在 {% my integrations title="**Settings** > **Devices & services**" %} 下，你只需输入密钥或配对码。

## 二进制传感器

此集成提供以下二进制传感器：

| 名称                  | 描述                                      |
| --------------------- | ------------------------------------------------ |
| AC Power              | 设备是否使用交流电源                |
| Battery Is Charging   | 电池是否正在充电                  |
| Camera In Use         | 摄像头/网络摄像头是否正在使用              |
| Session lock          | 用户会话是已锁定还是已解锁 |
| Pending Reboot        | 是否有待处理的重启                      |
| New Version Available | 是否有新版本可用               |

## 传感器

此集成提供以下传感器：

| 名称                      | 描述                                                       |
| ------------------------- | ----------------------------------------------------------------- |
| Battery                   | 设备的电池电量                                       |
| Battery State             | 电池的充电状态                                     |
| Battery Time Remaining    | 电池预计耗尽的时间                           |
| Boot Time                 | 设备开机时间                                     |
| CPU Package Power         | 整个 CPU 封装的功耗（瓦）                      |
| CPU Speed                 | 当前 CPU 速度                                             |
| Disk Read Rate            | 所有磁盘的总读取速率                                  |
| Disk Write Rate           | 所有磁盘的总写入速率                                 |
| Displays Connected        | 已连接的显示器数量                                      |
| Display Resolution X      | 显示器分辨率（横向）                                       |
| Display Resolution Y      | 显示器分辨率（纵向）                                         |
| Display Refresh Rate      | 显示器刷新率                                              |
| Filesystem(s)             | 每个驱动器号/文件系统挂载点使用的空间               |
| GPU Memory Free           | GPU 空闲显存（GB）                                             |
| GPU Usage %               | GPU 使用率百分比                                              |
| Idle Time                 | 距用户上次键盘或鼠标输入的时间                |
| Kernel                    | 内核的版本信息                                 |
| Latest Version            | System Bridge 最新版本                                      |
| Load                      | 系统负载百分比                                            |
| Load Average (1 min)      | 1 分钟内的平均负载                                        |
| Power Usage               | 功耗（瓦）（如果可用）                               |
| Memory Free               | 空闲内存（RAM）（GB）                                           |
| Memory Used               | 已用内存（RAM）（GB）                                           |
| Memory Usage              | 内存（RAM）使用百分比                                               |
| Network Download Rate     | System Bridge 报告的设备总下载速率          |
| Network Upload Rate       | System Bridge 报告的设备总上传速率            |
| Interface SSID            | 无线接口连接的 Wi-Fi 网络            |
| Interface Signal Strength | 无线接口的 Wi-Fi 信号强度（dBm）              |
| Operating System          | 操作系统的版本信息                       |
| Processes                 | 显示系统上的进程数量                            |
| Swap Usage                | 交换分区使用百分比                                                       |
| Version                   | System Bridge 版本                                             |

以下传感器也可用，但默认未启用：

| 名称                     | 描述                                     |
| ------------------------ | ----------------------------------------------- |
| Battery Power            | 电池功耗（瓦）                     |
| Battery Voltage          | 电池电压（伏）                        |
| CPU Core Power           | 每个 CPU 核心的功耗（瓦）            |
| CPU Temperature          | CPU 的当前温度              |
| CPU Voltage              | CPU 的当前电压                  |
| Per-disk Read Rate       | 每个磁盘的读取速率                          |
| Per-disk Write Rate      | 每个磁盘的写入速率                         |
| GPU Core Clock Speed     | GPU 核心时钟速度（MHz）                     |
| GPU Decoder Usage        | GPU 视频解码器使用率百分比              |
| GPU Encoder Usage        | GPU 视频编码器使用率百分比              |
| GPU Memory Clock Speed   | GPU 显存时钟速度（MHz）                   |
| GPU Fan Speed            | GPU 风扇转速（RPM）                            |
| GPU Fan Speed Percentage | GPU 风扇转速百分比                        |
| GPU Memory Total         | GPU 总显存                                |
| GPU Memory Used          | GPU 已用显存（GB）                           |
| GPU Memory Usage         | GPU 显存使用百分比                      |
| GPU Performance State    | GPU 性能状态，例如 `P0`             |
| GPU Power Limit          | GPU 功耗限制（瓦）                        |
| GPU Power Usage          | GPU 功耗                                 |
| GPU Temperature          | GPU 的当前温度              |
| Interface Download Rate  | 每个网络接口的下载速率         |
| Interface Upload Rate    | 每个网络接口的上传速率           |
| Interface Link Rate      | 无线接口的 Wi-Fi 链路速率（Mbps） |
| Load CPU                 | 每个 CPU 核心的负载百分比                |
| Load Average (5 min)     | 5 分钟内的平均负载                     |
| Load Average (15 min)    | 15 分钟内的平均负载                    |
| Swap Used                | 已用交换分区（GB）                                 |

平均负载传感器仅添加到报告平均负载的设备上。

按核心划分的 CPU 传感器以核心命名，例如 `Load CPU 0` 和 `CPU core 0 power`。在不报告 CPU 功耗的设备上，CPU 功耗传感器显示为未知。

并非每个 GPU 都会报告每个数值。System Bridge 无法为某个 GPU 读取的 GPU 传感器（例如某些集成显卡上的编码器和解码器使用率）显示为未知。

网络接口传感器以接口命名，例如 `eth0 download rate`。下载和上传速率传感器默认显示 Mbit/s，你可以在实体设置中更改单位。回环接口被排除在外，稍后出现的接口（例如 USB 网络适配器）的传感器会在其首次出现时添加。当接口未连接时，Wi-Fi 传感器显示为未知，并且在 macOS 上不可用。

按磁盘划分的传感器以磁盘命名，例如 `/dev/sda1 read rate`。它们仅针对报告读取和写入活动的磁盘添加，稍后出现的磁盘（例如 USB 驱动器）会在其首次出现时获得其传感器。

System Bridge 发现的每块电池，包括连接设备中的电池（例如无线鼠标或耳机），也会获得以其型号命名的电量和状态传感器，例如 `PRO X SUPERLIGHT 2c battery`。对于已连接的设备，它们是启用的；对于设备自身的电池，默认是禁用的，因为上面的电池传感器已经涵盖了它们。稍后出现的电池（例如耳机被打开）的传感器会在其首次出现时添加。AC Power 二进制传感器仅添加到报告它的设备上，因此台式机不会获得该传感器。

## 显示器控制

每个报告亮度的显示器都会获得一个 `Display YOUR_DISPLAY_ID brightness` 数字实体，用于将其亮度设置为 0 到 100%。每个报告电源状态的显示器都会获得一个 `Display YOUR_DISPLAY_ID power` 开关实体，用于打开或关闭它。当显示器处于待机、挂起或关闭状态时，开关显示为关闭。稍后连接的显示器会在其首次报告这些值时获得其实体。不报告这两个值的显示器不会获得这些实体。

亮度在内置屏幕上通过背光设置，在外接显示器上通过显示数据通道命令接口（DDC/CI）设置。电源通过 DDC/CI 设置。在带有 Hyprland 的 Linux 上，不支持 DDC/CI 的屏幕通过 Hyprland 打开和关闭。

## 电源按钮

该集成为每个电源命令提供一个按钮：**Sleep**、**Hibernate**、**Restart**、**Shut down**、**Lock** 和 **Log out**。按下其中一个会立即将命令发送到设备，无需确认，因此请为使用它们的任何仪表盘按钮添加确认。如果 System Bridge 为某个命令报告错误，按下按钮会显示该错误。

这些按钮与 [`system_bridge.power_command`](/home-assistant/actions/system_bridge.power_command/) 动作的功能相同，并且更容易添加到仪表盘或自动化中。

## 命令按钮

设备[命令允许列表](https://system-bridge.timmo.dev/features/commands/)中的每个命令都会获得一个以其命名的按钮。在 System Bridge 中添加、重命名或删除命令会立即添加、重命名或删除其按钮。

按下按钮会在设备上运行该命令并等待其完成。如果命令无法运行、以 `0` 以外的代码退出，或在几秒钟内未完成，按下按钮会显示错误。耗时较长的命令会继续在设备上运行。

任何能在 Home Assistant 中按下按钮的人都可以运行该命令，因此只将你愿意从 Home Assistant 运行的命令添加到允许列表中。

## 电源控制

在带有 power-profiles-daemon 的 Linux 上，**Power profile** 选择实体会显示当前活动的电源配置文件，例如 **Balanced**、**Performance** 或 **Power saver**，并可切换到其他配置文件。仅列出设备支持的配置文件。

在 Linux 上，**Keep awake** 开关实体会阻止设备进入空闲状态，因此它不会因空闲而锁定、黑屏或睡眠。将其关闭可让设备再次进入空闲。在 Omarchy 上，这与栏中的保持唤醒开关相同。

每个实体都会在设备首次报告它时添加，因此不支持电源配置文件或保持唤醒的设备不会获得它们。这些功能需要 System Bridge 5.20.0 或更高版本。

## 媒体播放器

该集成为设备上当前播放的媒体提供一个媒体播放器。它显示 System Bridge 报告的标题、艺术家、专辑、进度和其他详细信息，你可以播放、暂停、停止和跳过曲目。如果 System Bridge 报告媒体的封面图（例如专辑封面），媒体播放器也会显示它。这适用于图像的网址，以及 GIF、JPEG、PNG 或 WebP 格式的图像。

你还能控制什么取决于操作系统：

- **Linux**：使用 System Bridge 5.20.0 或更高版本，当播放器支持时，你还可以快进/快退、设置音量，以及打开或关闭随机播放和循环播放。
- **Windows**：随机播放和循环播放会显示，但无法更改。
- **macOS**：仅提供播放、暂停和停止。

当多个应用程序正在播放时，媒体播放器会跟随正在播放的那个，否则跟随第一个已暂停的。使用 System Bridge 5.23.0 或更高版本，其源列表包含它能看到的所有播放器：选择一个以显示和控制该播放器，或选择 `Automatic` 以恢复跟随正在播放的那个。Home Assistant 重启时，该选择会重置。

### 音频设备
`Audio` 媒体播放器设置系统默认输出的音量并将其静音，因此它代表的是系统音量。当你切换输出时它会跟随默认输出，这使它成为自动化中使用的首选。它的音源列表包含你的输出设备：选择其中一个即可将其设为默认。主媒体播放器上的音量是正在播放的应用自身的音量，而不是系统音量。

每个音频输出设备（如扬声器或耳机）也会有一个以它命名的媒体播放器，例如 `Speakers output`，用于设置其音量并将其静音。

每个音频输入设备（如麦克风）会有一个 `Microphone input volume` 数字实体，用于将其音量设置为 0 到 100%，以及一个 `Microphone input mute` 开关实体，用于将其静音。只有当 System Bridge 报告了输入设备的音量或静音状态后，它才会获得这些实体。`Audio input` 选择实体用于选择默认输入设备。

之后连接的音频设备（如 USB 耳机）会在首次出现时获得其实体，并在断开连接时变为不可用。

音频设备需要 System Bridge 5.16.0 或更高版本，且仅支持 Linux 或 Windows。在 Linux 上，还需要支持 JSON 的 `pactl`（PulseAudio 16 或更高版本），并使用 PulseAudio 或带有 `pipewire-pulse` 的 PipeWire。

## 媒体源

此集成可作为媒体源，与媒体浏览器集成一起使用。你可以浏览并查看系统中的媒体，并在媒体播放器（如你的网页浏览器和其他受支持的媒体播放器）中播放。

## 更新

该集成提供了一个更新组件，当应用程序有新版本可用时会通知你。

## 通知器

**System Bridge** {% term integration %} 会为每台计算机添加一个 notify {% term entity %}。要发送普通通知，请使用 `notify.send_message` {% term action %}。有关更多通知选项，请参阅[发送消息](/home-assistant/actions/system_bridge.send_message/)。要关闭通知，请参阅[关闭消息](/home-assistant/actions/system_bridge.dismiss_message/)。有关在自动化中使用通知器的更多说明，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

{% example %}
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_computer
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
{% endexample %}

### 通知事件

使用 System Bridge 5.20.0 或更高版本时，每台计算机都有一个通知 {% term event %} {% term entity %}，例如 `event.my_computer_notification`。当 Home Assistant 发送的通知在计算机上被点击或关闭时会触发该事件；使用 System Bridge 5.27.0 或更高版本时，当 System Bridge 从任何地方发送通知时也会触发。

| 事件类型 | 属性 | 时机 |
| ---------- | ---------- | ---- |
| `sent` | `notification_id`、`title`、`message`、`buttons` | System Bridge 发送了一条通知，来自 Home Assistant 或其他应用。`buttons` 列出了每个按钮的 `id` 和 `label`。 |
| `clicked` | `notification_id`、`action` | 通知或其某个按钮被点击。`action` 是按钮的 `id`，如果是通知本身则为 `default`。 |
| `closed` | `notification_id`、`reason` | 通知在没有点击的情况下关闭。`reason` 为 `expired`、`dismissed` 或 `closed`。 |

`notification_id` 对于关于同一条通知的所有事件都是相同的，并且与 `system_bridge.send_message` 返回的 `id` 匹配，因此你可以跟踪一条通知从 `sent` 到被点击或关闭的全过程。Linux 会报告点击和关闭，Windows 仅报告点击，macOS 两者都不报告。

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: event.my_computer_notification
      not_from: unavailable
  conditions:
    - condition: state
      entity_id: event.my_computer_notification
      attribute: event_type
      state: clicked
    - condition: template
      value_template: "{{ trigger.to_state.attributes.action == 'unlock' }}"
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
{% endexample %}

{% include integrations/actions.md %}

## 数据更新

System Bridge 通过 WebSocket 连接在数据变化时将其发送到 Home Assistant。如果 30 秒内没有数据到达，Home Assistant 会检查连接是否仍然打开，如果没有则重新连接。

使用 System Bridge 5.24.0 及更高版本时，计算机会在进入睡眠或关机之前告知 Home Assistant，因此其实体会立即变为不可用。Home Assistant 会在计算机不可用时记录一次日志，并在其恢复时再记录一次。

当无法连接到计算机时，Home Assistant 会在 30 秒后尝试重新连接，之后每次失败后的等待时间翻倍，最长为 2 分钟。一旦重新连接，实体会再次更新。

## 已知限制

- macOS 上不支持显示亮度控制和电源控制。
- 显示器可以报告其亮度或电源状态，但不支持对其进行更改。在这种情况下，动作会失败并显示来自 System Bridge 的错误消息。
- 某些显示器在关闭时会停止响应 DDC/CI，因此无法从 Home Assistant 重新打开它们。

## System Bridge 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：离开家时锁定计算机

此自动化会在所有人都离开家时锁定计算机。将 `button.my_computer_lock` 替换为你计算机的 **Lock** 按钮。

- **触发器**：区域占用已清空
  - **区域**：Home（`zone.home`）
- **动作**：按下按钮
  - **目标**：计算机锁定（`button.my_computer_lock`）

{% details "离开家时锁定计算机的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the computer when leaving home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: button.press
      target:
        entity_id: button.my_computer_lock
{% endexample %}

{% enddetails %}

### 自动化：磁盘快满时通知

此自动化会在计算机上的磁盘使用率超过 90% 时向你的手机发送通知。将 `sensor.my_computer_c_space_used` 替换为该磁盘的已用空间传感器。

- **触发器**：数值状态超过阈值
  - **实体**：C: 盘已用空间（`sensor.my_computer_c_space_used`）
  - **高于**：`90`
- **动作**：发送通知消息
  - **目标**：我的手机（`notify.my_phone`）
  - **标题**：`Disk nearly full`
  - **消息**：你计算机上的 C: 盘使用率已超过 90%。

{% details "磁盘快满时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Computer disk nearly full"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_computer_c_space_used
      above: 90
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "Disk nearly full"
        message: "The C: drive on your computer is more than 90% full."
{% endexample %}

{% enddetails %}

### 自动化：门铃响时在计算机上显示通知

此自动化会在有人按门铃时在计算机上显示通知。将 `event.front_door_doorbell` 替换为你门铃的事件实体，将 `notify.my_computer` 替换为你计算机的 notify 实体。

- **触发器**：门铃已响
  - **目标**：前门门铃（`event.front_door_doorbell`）
- **动作**：发送通知消息
  - **目标**：我的计算机（`notify.my_computer`）
  - **标题**：`Doorbell`
  - **消息**：有人在门口。

{% details "门铃响时在计算机上显示通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Doorbell notification on the computer"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_computer
      data:
        title: "Doorbell"
        message: "Someone is at the door."
{% endexample %}

{% enddetails %}

## 故障排除

{% details "无法连接到 System Bridge" %}

### 症状：设置无法连接，或计算机的实体一直不可用

#### 描述

Home Assistant 无法连接到你输入的主机和端口上的 System Bridge。计算机在睡眠或关机时其实体也会不可用。这是正常现象，一旦计算机恢复，实体会再次更新。

#### 解决方法

1. 检查 System Bridge 是否正在计算机上运行，例如打开其[网页客户端](https://system-bridge.timmo.dev/using/web-client/)。
2. 检查主机和端口。从网络上的另一台设备，在浏览器中打开 `http://YOUR_COMPUTER:9170`（如果你更改了端口，请使用你的端口）。如果 System Bridge 网页客户端能够加载，说明该设备可以连接到计算机。
3. 检查计算机的防火墙以及 Home Assistant 与计算机之间的任何路由，确保允许在 System Bridge 端口上的传入连接。
4. 如果计算机通过 DHCP 获取 IP 地址，请为其分配固定地址，或使用其主机名。要更改已添加计算机的主机或端口，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **System Bridge**，然后在该计算机条目上选择 **Reconfigure**。Home Assistant 发现的计算机其地址会自动更新。

{% enddetails %}

{% details "身份验证失败" %}

### 症状：Home Assistant 要求你重新进行身份验证

#### 描述

System Bridge 不再接受 Home Assistant 的密钥，例如在网页客户端的 **Settings** > **Devices** 下删除了密钥之后，或重新安装 System Bridge 之后。

#### 解决方法

在 {% my integrations title="**Settings** > **Devices & services**" %} 下，在通知上选择 **Reconfigure**，然后输入新的密钥或配对码。

{% enddetails %}

{% details "需要升级 System Bridge" %}

### 症状：修复问题显示"需要升级 System Bridge"

#### 描述

计算机运行的 System Bridge 版本低于 5.28.6。在 System Bridge 更新之前，Home Assistant 不会设置该集成。

#### 解决方法

在计算机上更新 System Bridge。Home Assistant 会持续重试，并在更新完成后设置该集成。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。移除它不会更改你计算机上的 System Bridge。如果也要停止 System Bridge，请在计算机上将其卸载。

{% include integrations/remove_device_service.md %}
