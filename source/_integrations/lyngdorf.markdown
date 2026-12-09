---
description: 将 Lyngdorf 音频处理器集成到 Home Assistant 的说明。
ha_release: 2026.8
ha_domain: lyngdorf
---

**Lyngdorf** {% term integration %} 允许您从 Home Assistant 控制 [Lyngdorf] 和 [Steinway & Lyngdorf] 音频处理器和功放。Lyngdorf Audio 以其 RoomPerfect 房间校正技术而闻名。此集成（integration）可让您控制电源、音量、音源选择、声音模式以及音频处理参数。

[Lyngdorf]: https://lyngdorf.steinwaylyngdorf.com/electronics/
[Steinway & Lyngdorf]: https://steinwaylyngdorf.com/

## 支持的设备

每个型号都会有一个主区域媒体播放器，以及 RoomPerfect 位置和声音风格（voicing）选择器。其余功能取决于型号本身：

| 型号 | 区域 B | 正在播放和传输控制 | 遥控 | 唇音同步 | 低音和高音微调 | 通道微调 | 输入传感器 |
| ----- | ------ | ------------------------- | ------ | -------- | --------------------- | ------------- | ------------- |
| [MP-40](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-mp-40/) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| [MP-50](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-mp-50/) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| [MP-60](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-mp-60/) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| [TDAI-1120](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-tdai-1120/) | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| [TDAI-2170](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-tdai-2170/) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| [TDAI-2210](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-tdai-2210/) | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| [TDAI-3400](https://lyngdorf.steinwaylyngdorf.com/lyngdorf-tdai-3400/) | ❌ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| [P100](https://steinwaylyngdorf.com/steinway-sons-p100/) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ |
| [P200](https://steinwaylyngdorf.com/steinway-sons-p200/) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ |
| [P300](https://steinwaylyngdorf.com/steinway-sons-p300/) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ |

P100、P200 和 P300 由 Lyngdorf 制造，并以 [Steinway & Lyngdorf] 品牌销售。

{% note %}
只有 MP-60、TDAI-1120、TDAI-3400 和 P200 经过真实硬件测试。此处列出的其他型号是根据协议文档实现的，尚未经过用户验证，因此如果您拥有其中某个型号，请在 [GitHub](https://github.com/home-assistant/core/issues) 上报告任何无法正常工作的功能。
{% endnote %}

## 前提条件

- Home Assistant 必须能够通过 TCP 端口 84 访问设备，该端口承载控制协议。
- 设备通过其 UPnP 描述中的序列号进行识别。Home Assistant 会向设备的 UDP 端口 1900 发送单播 SSDP 请求，然后通过设备通告的端口通过 HTTP 获取描述。该端口由设备自行分配，并非固定不变，因此防火墙规则不能依赖特定端口号。这适用于通过 IP 地址添加设备以及设备被发现的情况。
- 自动发现还需要设备与 Home Assistant 处于同一子网中，因为它依赖于多播 SSDP。其他子网中的设备仍然可以通过 IP 地址添加。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Lyngdorf 设备的主机名或 IP 地址。"
{% endconfiguration_basic %}

## 支持的功能

### 媒体播放器

此集成会创建以下媒体播放器{% term entities %}：

- **主区域**：控制您的 Lyngdorf 设备，包括电源、音量、静音、音源选择和声音模式。
- **区域 B**：控制区域 B 输出，包括电源、音量、静音和音源选择。仅为具有区域 B 输出的型号创建（TDAI 系列没有区域 B 输出）。

在带有流媒体模块的型号上，主区域还会显示正在播放的内容：曲目名称、艺术家、专辑、封面和播放位置。当流媒体音源提供传输控制（播放、暂停、下一曲、上一曲、跳转、随机播放和重复播放）时，这些控件会出现，具体取决于音源。例如，Spotify Connect 提供跳转和随机播放，而 AirPlay 则不提供。

### 数字（number）

数字实体用于调整音频校准，仅为型号具有的控件创建：

- **唇音同步**：音频延迟，以毫秒为单位。设备会报告其自身允许的范围。
- **低音微调**和**高音微调**：音调微调，以分贝为单位。
- **中置通道微调**、**高度通道微调**、**LFE 微调**和**环绕通道微调**：通道微调，以分贝为单位。仅在环绕声型号上创建。

### 遥控

对于具有遥控按键的型号，遥控（remote）实体会驱动处理器自身的屏幕菜单。TDAI 系列没有此功能，因此不会创建遥控实体。

使用 `remote.send_command` 动作发送按键。可用的按键有 `up`、
`down`、`left`、`right`、`enter`、`back`、`exit`、`menu`、`info`、`settings`、
`multiview`，以及数字 `0` 到 `9`。并非每个型号都有所有按键，如果发送设备不支持的按键，将报告其支持的按键，而不会发送任何内容。

`num_repeats` 重复整个序列而不是每个按键，因此 `["1", "2"]`
重复两次会发送 `1 2 1 2`。`delay_secs` 不会被使用，因为该集成已经自行控制向设备发送命令的节奏。

### 选择（select）

- **RoomPerfect 位置**：RoomPerfect 焦点位置，包括全局位置。
- **声音风格（Voicing）**：RoomPerfect 声音风格。

### 传感器

诊断传感器报告设备正在接收和播放的内容：

- **音频输入**和**视频输入**：当前活动的输入。
- **音频信息**和**视频信息**：输入信号的格式。
- **流媒体音源**：当前活动的流媒体服务。
- **区域 B 音频输入**和**区域 B 流媒体音源**：区域 B 的相同信息（如果存在）。
- **最大音量**：设备允许的最高音量，在其自身菜单中设置。超过此限制的音量提升命令无效。此传感器仅在报告最大音量的型号上创建。它[默认被禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 使用场景

- 当电影开始时切换到电影声音风格和环绕声模式，之后切换回音乐声音风格。
- 为人们实际就座的位置选择 RoomPerfect 焦点位置，而不是全局位置。
- 为画面和声音不同步的音源提高唇音同步延迟，并在切换离开时重置。
- 使用音频信息传感器检测环绕声格式，并仅针对这些格式调暗灯光。

## 示例

### 观看时使用不同的声音风格

为音乐选择的声音风格很少适合观看电影。此蓝图在选择了指定音源且处理器实际正在接收视频和音频时切换 RoomPerfect 声音风格，并在不再接收时立即切换回来。

{% my blueprint_import badge blueprint_url="https://www.home-assistant.io/blueprints/integrations/lyngdorf_cinema_mode.yaml" %}

### 为单个音源校正唇音同步

画面和声音不同步的单个音源需要其他音源不需要的延迟。此蓝图在选择了该音源时应用唇音同步延迟，并在切换离开时恢复到您的正常延迟。

{% my blueprint_import badge blueprint_url="https://www.home-assistant.io/blueprints/integrations/lyngdorf_lip_sync_per_source.yaml" %}

### 环绕声音频开始时运行场景

音频信息传感器报告输入格式，因此即使音源没有变化，它也能知道环绕声配乐已经开始。当出现环绕声格式时，此蓝图会运行您选择的任意动作，当恢复为立体声时运行另一个动作。

{% my blueprint_import badge blueprint_url="https://www.home-assistant.io/blueprints/integrations/lyngdorf_surround_scene.yaml" %}

## 数据更新

**Lyngdorf** 集成使用本地推送通过 TCP 连接从设备接收实时更新。设备上的状态变化会立即推送到 Home Assistant。

## 已知限制

- 只有 MP-60、TDAI-1120、TDAI-3400 和 P200 经过真实硬件测试。其他型号是根据协议文档实现的，可能不支持所有功能。
- 仅支持本地网络控制。
- 暂停由其他应用（如 AirPlay）控制的音源会结束会话而不是暂停。设备无法恢复会话；只有控制应用才能重新启动它。这是这些协议的工作方式，并非 Home Assistant 特有。
- 正在播放信息、播放位置和传输控制需要带有流媒体模块的型号。TDAI-2170 没有流媒体模块。
- 微调和唇音同步仅适用于主区域。
- 遥控按键仅驱动设备自身的菜单。无法读取屏幕上的内容，因此自动化无法知道当前处于菜单中的哪个位置。

## 故障排除

### 未发现设备

#### 症状：设备未被自动发现

Lyngdorf 设备未在 Home Assistant 中显示为已发现的设备。

#### 解决方案

要解决此问题，请尝试以下步骤：

1. 确保您的 Lyngdorf 设备已通电并连接到与 Home Assistant 相同的子网。自动发现使用多播 SSDP，它不会跨子网。
2. 检查您的网络上 UPnP/SSDP 是否未被阻止。
3. 使用设备的 IP 地址手动添加设备。这可以跨子网工作，但仍需要 UPnP 可访问，因为设备是通过其 UPnP 描述识别的。

### 连接问题

#### 症状：设备显示为不可用

集成显示为不可用或频繁断开连接。

#### 解决方案

要解决此问题，请尝试以下步骤：

1. 确保您的 Lyngdorf 设备具有静态 IP 地址或 DHCP 保留。
2. 检查您的网络是否存在稳定性问题。
3. 确认没有防火墙规则阻止 Home Assistant 与您的设备之间的 TCP 通信。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
