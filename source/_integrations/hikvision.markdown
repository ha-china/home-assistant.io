---
description: 在 Home Assistant 中设置 Hikvision 摄像头和 NVR 的说明。
ha_release: 0.35
ha_domain: hikvision
---

**Hikvision** {% term integration %} 集成将您的 [Hikvision 网络摄像头或 <abbr title="Network Video Recorder">NVR</abbr>（网络视频录像机）](https://www.hikvision.com/) 连接到 Home Assistant，提供：

- 二进制传感器，用于解析事件流，并将摄像头/NVR 事件以"关"或"开"状态的传感器形式呈现；当事件流断开时，这些传感器将变为不可用
- 支持 <abbr title="Real Time Streaming Protocol">RTSP</abbr>（实时流传输协议）流媒体和 <abbr title="Hypertext Transfer Protocol">HTTP</abbr> 快照功能的摄像头实体

该平台会自动将摄像头/NVR 界面中配置为"通知监控中心"（Notify the surveillance center）作为触发器的所有传感器添加到 Home Assistant。如果您想隐藏某种传感器类型，可以在摄像头配置中取消勾选"通知监控中心"。

{% important %}
为了使传感器正常工作，hikvision 用户必须拥有"Remote: Notify Surveillance Center/Trigger Alarm Output"（远程：通知监控中心/触发报警输出）权限，该权限可以在 Web 界面的用户管理部分启用。如果在验证权限后仍然存在身份验证问题，请尝试使用管理员用户访问。某些设备即使权限设置正确，也只接受管理员账户的身份验证。
此外，在安全/身份验证部分，需要将"WEB Authentication"（Web 身份验证）设置为"digest/basic"。如果使用 NVR，请确保对每台摄像头单独应用此设置。
{% endimportant %}

例如，如果您配置了一台名为"Front Porch"的摄像头，启用了移动侦测和越线侦测事件并通知监控中心，则以下二进制传感器将被添加到 Home Assistant：

```text
binary_sensor.front_porch_motion
binary_sensor.front_port_line_crossing
```

当与 NVR 设备一起使用时，传感器名称将附加其所代表的通道编号。例如，如果您配置了一台名为"Home"的 NVR，支持 2 台摄像头，并启用了移动侦测和越线侦测事件以通知监控中心，则以下二进制传感器将被添加到 Home Assistant：

```text
binary_sensor.home_motion_1
binary_sensor.home_motion_2
binary_sensor.home_line_crossing_1
binary_sensor.home_line_crossing_2
```

此平台应适用于所有 Hikvision 摄像头和 NVR，并已确认可与以下型号配合使用：

- DS-2CD2032-I
- DS-2CD2042WD-I
- DS-2CD2043G0-I
- DS-2CD2142FWD-I
- DS-2CD2155FWD-IS
- DS-2CD2232-I5
- DS-2CD2385G1
- DS-2CD2387G2-LU
- DS-2CD2686G2
- DS-2CD3132-I
- DS-7616NI-K2 (NVR)
- ERI-K104-PR (NVR)
- IPC-D140H(-M)

此平台也已确认可与以下基于 Hikvision 的 NVR 配合使用：

- N46PCK (Annke H800 4K NVR)
- N48PAW (Annke 4K NVR)
- Luma NVRs

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Hikvision 设备的主机名或 IP 地址。例如，`192.168.1.100`。"
Port:
  description: "设备 Web 界面的端口号。默认为 `80`。"
Username:
  description: "设备上某个用户的用户名。该用户需要具有本页前面所述的权限。"
Password:
  description: "该用户的密码。"
Use SSL:
  description: "如果您的设备使用 HTTPS，请开启此选项。默认关闭。"
Verify SSL certificate:
  description: "如果您的设备使用自签名证书（Hikvision 设备出厂即附带自签名证书），请关闭此选项。此选项仅在 **Use SSL** 开启时生效。默认开启。"
{% endconfiguration_basic %}

添加设备后，您无法更改这些设置。要使用不同的设置，请移除该集成并重新添加。

## 摄像头

该集成会为 Hikvision 设备上的每个视频通道创建摄像头实体。这些摄像头实体支持：

- RTSP 流媒体：使用 RTSP 协议进行实时视频流传输
- HTTP 快照：通过摄像头的 HTTP API 捕获静态图像

### NVR 视频通道发现

当连接到管理多台摄像头的 NVR（网络视频录像机）时，该集成会自动发现所有视频通道。系统会为每个通道创建一个单独的摄像头实体，让您可以单独查看和管理每台已连接的摄像头。

例如，如果您配置了一台名为"Home"的 NVR，连接了 4 台摄像头，则会创建以下摄像头实体：

```text
camera.home_channel_1
camera.home_channel_2
camera.home_channel_3
camera.home_channel_4
```

## 二进制传感器

### 事件通知方式

该集成通过摄像头的事件流检测事件。对于独立摄像头，配置为"通知监控中心"的事件会被自动检测。

对于 NVR 设备，除了标准的"center"和"HTTP"通知方式外，该集成还支持通过其他通知方式进行扩展事件检测。支持以下通知触发器：

- Center：通知监控中心（标准方式）
- HTTP：HTTP 通知
- Record：录像触发
- Email：电子邮件通知触发
- Beep：蜂鸣声通知

这种扩展支持可以检测 NVR 上可能配置了非标准通知方式的事件，某些设备默认使用这些方式。

### 支持的事件类型

支持的事件类型有：

- 移动侦测（Motion）
- 越线侦测（Line Crossing）
- 区域入侵侦测（Field Detection）
- 防破坏侦测（Tamper Detection）
- 遮挡报警（Shelter Alarm）
- 磁盘已满（Disk Full）
- 磁盘错误（Disk Error）
- 网络接口断开（Net Interface Broken）
- IP 冲突（IP Conflict）
- 非法访问（Illegal Access）
- 视频不匹配（Video Mismatch）
- 视频异常（Bad Video）
- PIR 报警（PIR Alarm）
- 人脸侦测（Face Detection）
- 场景变更侦测（Scene Change Detection）
- I/O
- 遗留物品（Unattended Baggage）
- 拿走物品（Attended Baggage）
- 录像失败（Recording Failure）
- 离开区域（Exiting Region）
- 进入区域（Entering Region）
- 测温（Thermometry，热成像摄像头，作为**温度报警**热传感器）

### 可用性

二进制传感器会跟随与设备事件流的连接状态。当事件流中断时（例如设备断电或在您的网络中不可达），传感器将显示为不可用，而不是保持其最后的状态。一旦连接恢复，它们将重新报告"关"或"开"。

## 事件

某些 Hikvision 设备会对触发智能事件的对象进行分类，从而让您能够区分人和驶过的车辆。该集成会为每个通道上的每类此类事件创建一个事件（event）实体：

- 移动侦测
- 越线侦测
- 区域入侵侦测

每个事件实体在触发时会报告以下事件类型之一：

- `human`
- `pet`
- `vehicle`
- `triggered`，当设备未说明事件原因时

您的设备是否对事件进行分类，以及使用其中哪些值，取决于型号和固件。不进行分类的设备每次都会报告 `triggered`。

当您希望自动化只对特定类型的触发器做出反应时，请使用这些实体，例如只为跨越警戒线的人发送通知，而不为车辆发送通知。当您想知道某个事件当前是否处于活动状态时，请改用二进制传感器。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
