---
description: 将 Velux KLF 200 与 Home Assistant 集成的说明。
ha_release: 0.49
ha_domain: velux
---

Home Assistant 的 [Velux](https://www.velux.com/) {% term integration %} 允许您连接 Velux KLF 200 接口，从而控制 [io-homecontrol](http://www.io-homecontrol.com) 设备，例如窗户、百叶窗、灯具和开关。该集成还可以启动在 KLF 200 上配置的场景。

## 前提条件

KLF 200 设备需要至少 2.0.0.0 以上的固件版本。固件镜像可从[厂商网站](https://www.velux.com/klf200)获取，并通过 KLF 200 的网页界面导入。

1. 确保您拥有网关无线接入点的密码。
    - 您可以在 KLF 200 设备底部找到印在上面的密码。
    - 它不是网页登录密码。
2. 重启或重新上电 KLF 200 设备。
    - 您必须在设备重启后的 5 分钟内、且其 Wi-Fi 接入点仍然可见时完成配置。
3. 配置期间，请让 Home Assistant 保持连接到您的常规网络。
    - 不要连接到设备的无线接入点。

{% include integrations/config_flow.md %}

配置过程中，系统会要求您输入主机名和密码：

{% configuration_basic %}
Hostname:
    description: "KLF 200 网关的 IP 地址或主机名。您可以在路由器中找到它。"
Password:
    description: "网关无线接入点的密码。您可以在设备底部找到印在上面的密码。它不是网页登录密码。"
{% endconfiguration_basic %}

请记住：您必须在重启 KLF 200 网关后的 5 分钟内完成配置。如果未能及时完成导致设置失败，请重新上电设备并重试。

## 支持的功能

目前支持以下实体（entity）平台：

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [卷帘](#cover)
- [灯](#light)
- [数字](#number)
- [场景](#scene)
- [开关](#switch)

### 二进制传感器

配备雨量传感器的 Velux 窗户会提供一个湿度二进制传感器。

雨量传感器：

- 仅为报告雨量传感器的窗户创建。
- 默认处于禁用状态。
- 每 5 分钟轮询一次，因为 KLF 200 不会自动报告雨量状态变化。
- 当窗户的开度限制表明防雨保护已激活时，可能会报告 `on`。

雨量传感器和开度位置限制实体使用相同的网关数据。因此，将开度限制设置为 11% 或更低，可能导致雨量传感器在没有检测到雨水时也报告为潮湿。

### 按钮

该集成提供以下按钮：

- **Identify（识别）**：识别按钮向选定的 Velux 设备发送 `wink` 命令。设备会短暂移动或以其他方式指示其位置，让您能够将 Home Assistant 实体与实际的窗户、百叶窗、卷帘或其他产品对应起来。
- **Restart gateway（重启网关）**：重启 KLF 200 网关。这是一个配置实体。

### 卷帘

该集成为受支持的 KLF 200 开合设备创建卷帘（cover）实体，包括：

- 窗户
- 遮阳篷
- 车库门
- 大门
- 卷帘门
- 百叶窗
- 双层卷帘门。双层卷帘门会创建三个卷帘实体：
  - 同时控制两层帘布的组合实体
  - 上层帘布实体
  - 下层帘布实体

所有 Velux 卷帘实体都支持：

- 打开
- 关闭
- 停止
- 设置位置

**Open cover（打开卷帘）**、**Close cover（关闭卷帘）**和 **Set cover position（设置卷帘位置）**动作支持可选的 `speed` 选项。可以使用 `slow` 或 `fast`，或省略 `speed` 以使用设备的默认速度。

百叶窗还额外支持：

- 打开倾斜
- 关闭倾斜
- 停止倾斜
- 设置倾斜位置

### 灯

该集成支持两种类型的灯实体：

- **开/关灯**：支持打开和关闭灯。
- **可调光灯**：支持打开和关闭灯以及设置亮度。

不支持色温、RGB 颜色和效果。

### 数字

该集成提供以下数字（number）实体：

- **Exterior heating intensity（外部加热强度）**：0 到 100% 的百分比，步长为 1%。
- **Open position limitation（开度位置限制）**：卷帘设备允许的最小开度位置。
- **Closed position limitation（关闭位置限制）**：卷帘设备允许的最大关闭位置。

开度和关闭位置限制实体是配置实体，并且[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。请注意，某些卷帘设备可能会拒绝设置开度或关闭限制，尝试设置时会导致错误。

### 场景

在 KLF 200 上配置的场景会作为 Home Assistant 场景公开，并可以从 Home Assistant 中激活。

场景在集成设置时加载。在 KLF 200 上对场景列表所做的更改，在重新加载或重启集成之前不会自动反映到 Home Assistant 中。

### 开关

连接到 KLF 200 的开/关开关会作为开关实体公开。

## 已知限制

窗户开度限制的数字实体和雨量传感器二进制传感器使用来自网关的相同数据。如果您将开度限制设置为 11% 或更低，即使没有检测到雨水，雨量传感器也可能显示为潮湿。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

## 不支持的硬件

### Velux KLF 150

Velux KLF 150 不受此 {% term integration %} 支持，尽管 Velux 将其宣传为已停产的 KLF 200 的替代品。与 KLF 200 不同，KLF 150 不提供 Home Assistant 可以直接通信的本地 API。

不过，社区有一个[项目](https://github.com/uncaught/gpio-shutter-bridge)可以将 KLF 150 的 GPIO 接口与 MQTT 桥接。将此项目与额外的硬件配合使用，您可以通过 [MQTT Cover 集成](/home-assistant/integrations/cover.mqtt/)控制您的 KLF 150。

### Velux KIG 300（包含在 Velux Active (KIX 300) 套件中）

Velux KIG 300 不受此 {% term integration %} 支持。要将 Velux KIG 300 与 Home Assistant 集成，请使用 [HomeKit Controller](/home-assistant/integrations/homekit_controller/) {% term integration %} 来控制您的窗户和卷帘，包括窗帘。如果您是通过 Velux Active (KIX 300) 套件获得的 KIG 300，随附的 KLA 300 空气质量传感器也将受到 HomeKit Controller 集成的支持。

使用 HomeKit 配对添加 Velux KIG 300 网关（配对码位于设备底部的贴纸上）。连接到网关的设备（包括传感器）将被自动发现并添加到 Home Assistant。
