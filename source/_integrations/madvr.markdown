---
description: 将 madVR Envy 集成到 Home Assistant 的说明。
ha_release: '2024.8'
ha_domain: madvr
---

**madVR Envy** {% term integration %} 集成允许对 [madVR Envy 设备](https://madvrenvy.com)进行自动化和控制。

## 支持的设备

此集成支持当前所有的 madVR Envy 型号。

{% include integrations/config_flow.md %}

## 遥控器

madVR Envy 遥控平台将为该设备创建一个[遥控器（remote）](/home-assistant/integrations/remote/)实体。此实体允许您通过 [remote.send_command](/home-assistant/integrations/remote/) 动作发送以下命令。

命令结构使用与[官方文档](https://madvrenvy.com/wp-content/uploads/EnvyIpControl.pdf?r=113a)相同的关键字，并简单地将相应的命令发送到设备。更多细节和用法请参阅官方文档。

使用这些命令，您可以在 UI 中创建一个数字遥控器。

示例：

```yaml
# Command with parameters
action: remote.send_command
data:
  command: KeyPress, SETTINGS
target:
  entity_id: remote.madvr_envy
```

```yaml
# Single command
action: remote.send_command
data:
  command: Restart
target:
  entity_id: remote.madvr_envy
```

### 单一命令

这些是可以独立发送的命令，无需参数。

- `PowerOff`
- `Standby`
- `Restart`
- `ReloadSoftware`
- `Bye`
- `ResetTemporary`
- `CloseMenu`
- `GetMaskingRatio`
- `GetMacAddress`
- `ToneMapOn`
- `ToneMapOff`
- `Hotplug`
- `RefreshLicenseInfo`
- `Force1080p60Output`

### 带参数的命令

这些是带有参数的命令，参数之间用逗号分隔。

- `ActivateProfile (SOURCE | DISPLAY | CUSTOM)`
- `OpenMenu (Info | Settings | Configuration | Profiles | TestPatterns)`
- `KeyPress (MENU | UP | DOWN | LEFT | RIGHT | OK | INPUT | SETTINGS | RED | GREEN | BLUE | YELLOW | POWER)`
- `KeyHold (MENU | UP | DOWN | LEFT | RIGHT | OK | INPUT | SETTINGS | RED | GREEN | BLUE | YELLOW | POWER)`

### 二进制传感器

此集成会创建以下二进制传感器：

- `Power state` 在设备开启时为 On。
- `Signal state` 在设备正在接收来自信号源的信号时为 On。
- `HDR flag` 在设备正在接收 HDR 信号时为 On。这对于基于 HDR 标志触发自动化非常有用，例如更改投影仪设置。
- `Outgoing HDR flag` 在设备正在发送 HDR 信号时为 On。

这些传感器可用于多种用途，例如根据检测到的宽高比触发您的遮幅系统。

### 传感器

以下传感器默认启用：

- `Aspect ratio decimal`：以小数值表示的宽高比。
- `Incoming bit depth`：输入视频信号的位深。
- `Incoming black levels`：输入视频信号的黑位设置。
- `Incoming color space`：输入视频信号的色彩空间。
- `Incoming colorimetry`：输入视频信号的色度。
- `Incoming frame rate`：输入视频信号的帧率。
- `Incoming resolution`：输入视频信号的分辨率。
- `Masking decimal`：以小数值表示的遮幅比例。
- `Outgoing bit depth`：输出视频信号的位深。
- `Outgoing black levels`：输出视频信号的黑位设置。
- `Outgoing color space`：输出视频信号的色彩空间。
- `Outgoing colorimetry`：输出视频信号的色度。
- `Outgoing frame rate`：输出视频信号的帧率。
- `Outgoing resolution`：输出视频信号的分辨率。

以下传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：

- `Aspect ratio integer`：以整数比例表示的宽高比。
- `Aspect ratio name`：当前宽高比的名称。
- `Aspect ratio resolution`：与当前宽高比对应的分辨率。
- `CPU temperature`：CPU 的温度。
- `GPU temperature`：GPU 的温度。
- `HDMI temperature`：HDMI 接口的温度。
- `Incoming aspect ratio`：输入视频信号的宽高比。
- `Incoming signal type`：输入信号的类型（3D 或 2D）。
- `Mainboard temperature`：主板的温度。
- `Masking integer`：以整数比例表示的遮幅比例。
- `Masking resolution`：当前遮幅设置对应的分辨率。
- `Outgoing signal type`：输出信号的类型（3D 或 2D）。

这些传感器被禁用是因为它们的值通常不需要，但您可以根据需要在 UI 中启用它们。
