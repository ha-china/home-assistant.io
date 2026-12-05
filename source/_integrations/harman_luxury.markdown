---
description: 将 Harman Luxury 音频流媒体播放器集成到 Home Assistant 的说明。
ha_release: 2026.8
ha_domain: harman_luxury
---

**Harman Luxury Audio** {% term integration %} 集成（integration）可让您控制基于 Harman Luxury Audio（StreamUnlimited StreamSDK）平台构建的网络流媒体播放器，例如 Arcam Radia **ST5** 和 **ST60**，以及同类的 JBL 和 Mark Levinson 流媒体播放器。

它直接在您的本地网络上与设备通信，无需云账户。

{% include integrations/config_flow.md %}

设备会通过 SSDP 自动发现。您也可以通过输入其主机名或 IP 地址手动添加。

{% configuration_basic %}
Host:
  description: 流媒体播放器在您网络中的主机名或 IP 地址。
{% endconfiguration_basic %}

## 支持的设备

以下设备已知可以正常工作：

- Arcam Radia ST5
- Arcam Radia ST60

同一 Harman Luxury Audio / StreamUnlimited 平台上的其他流媒体播放器（包括 JBL 和 Mark Levinson 型号）预计也能工作，但尚未全部经过验证。

## 支持的功能

系统会为该设备创建一个媒体播放器实体（entity），提供以下功能：

- 播放状态（正在播放、已暂停、空闲）和待机状态
- 正在播放的信息：标题、艺术家、专辑、封面、时长和进度
- 音量级别和静音
- 传输控制（播放、暂停、停止、下一曲、上一曲）

## 数据更新

该集成每 10 秒{% term polling polls %}一次流媒体播放器。

## 已知限制

- 无法从 Home Assistant 控制电源。设备仅报告其电源状态；它由自身的遥控器、前面板或自动待机功能开关机。当设备处于待机状态时，媒体播放器会显示 `off`，但不提供开机/关机功能。
- 传输控制取决于当前的活动音源。Spotify Connect 和 AirPlay 由发送端应用控制：设备可以暂停它们，但只有源应用才能恢复播放。因此，只有当当前音源报告传输按钮可用时，才会显示这些按钮。对于这些音源，请使用源应用来开始或恢复播放。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
