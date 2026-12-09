---
description: 在 Home Assistant 中设置 Philips Hue 的说明。
featured: true
ha_release: '0.60'
ha_domain: hue
---

**Philips Hue** {% term integration %} 集成允许您控制和监控连接到 Hue 网桥的灯具和传感器。该集成支持：

- 灯具
- 运动传感器（包括温度和光照传感器）
- 遥控器和开关（作为自动化的设备触发器，电池供电时也会作为电池传感器呈现）

{% include integrations/config_flow.md %}

## Hue 区域和房间的灯具

Hue 的概念基于房间（Room）和区域（Zone）。虽然底层的 Hue 灯具会直接呈现给 Home Assistant，但与 Hue 生态系统中的 `grouped lights` 交互有时也很有用，例如同时打开/关闭一个 Hue 组中的所有灯具。

Home Assistant 会自动为每个 Hue 区域和房间创建灯具，但默认情况下是禁用的。要启用它们，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Philips Hue** 集成，然后启用您想要使用的分组灯具实体。

## 渐变灯具

Hue 渐变灯具（例如渐变灯带）可以同时显示多种颜色。在 V2 网桥（方形）上，Home Assistant 会为渐变的每个色彩点创建一个额外的灯具实体，命名为 **Segment 1**、**Segment 2** 等。分段数量取决于灯具支持多少个色彩点。借助这些实体，您可以分别设置灯具每个部分的颜色，例如在自动化或场景中。

- 每个分段只设置自己的颜色。它支持颜色，但不支持色温。打开或关闭分段以及调整其亮度会作用于整个灯具，因为 Hue 网桥无法对每个分段单独控制这些功能。
- 分段实体默认是[隐藏的](/home-assistant/docs/configuration/customizing-entities/#hidden-entities)。针对灯具所在区域或设备的命令只会作用于主灯具，而不会作用于每个分段。要设置分段的颜色，请直接选择该分段实体，例如作为**打开灯**动作的目标。
- 如果您同时设置多个分段的颜色，Home Assistant 会将它们一起发送到网桥。

## 场景

您可以在 iOS 和 Android 上的官方 Hue 应用中创建、编辑和删除 Hue 场景。每个房间和区域都可以有自己的场景，并且有一个庞大的预设场景库，适用于特定氛围。这些 Hue 场景会自动导入 Home Assistant，并作为场景实体提供。不支持在 Home Assistant 中创建或编辑 Hue 场景。

当您想同时控制多个灯具时，推荐使用 Hue 场景。如果您单独控制多个灯具或使用 Home Assistant 场景，每条命令都会逐个发送到每个灯具。而 Hue 场景会以优化的方式一次性向所有灯具发送命令，带来更流畅的体验。

### 场景选择

在 V2 Hue 网桥（方形）上，每个房间和区域都有一个**场景**下拉菜单。它显示当前活动的场景，并允许您选择普通场景或智能场景。

要选择场景：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **Philips Hue**。
2. 打开您想要控制的房间或区域的设备。
3. 使用**场景**下拉菜单选择一个场景。
   - **场景**下拉菜单是一个选择实体，因此您可以将其添加到仪表盘中，直接从那里选择场景。

## 配置选项

设置集成后，可以通过前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Philips Hue** 集成，然后选择**配置**来配置以下选项。

### V2 网桥（方形）

{% configuration_basic %}
忽略指定设备的连接状态:
  description: "选择需要忽略其连接（可用性）状态的设备。这对于电池供电的设备（如遥控器）很有用，因为它们进入休眠时会被报告为不可用。"
{% endconfiguration_basic %}

### V1 网桥（圆形）

{% configuration_basic %}
允许 Hue 组:
  description: "启用后，会为 Hue 房间创建灯具实体。"
允许无法连接的灯泡正确报告其状态:
  description: "启用后，允许被网桥报告为无法连接的灯泡仍然报告其最后已知的状态。"
{% endconfiguration_basic %}

## Hue 遥控器和开关

Hue 遥控器（如调光开关）是无状态设备，也就是说它们不像 Home Assistant 中的普通实体那样具有开/关状态。相反，这些设备在按下按钮时会发出 `hue_event` 事件。您可以前往 {% my tools_events title="**设置** > **工具** > **事件**" %} 并订阅 `hue_event` 来测试会收到哪些事件。了解事件数据的格式后，您就可以用它来创建自动化。

{% note %}
Hue API 限制每个设备每秒只能产生一个事件。这意味着按钮事件被限制为每秒一个。
{% endnote %}

## 对旧版（V1）Hue 网桥的支持

Signify 发布了较新版本的 Hue 网桥（方形），旧版 V1 网桥（圆形）现已停产，不再受 Signify 支持。Home Assistant 将在技术上可行的前提下继续支持 V1 Hue 网桥，但有以下限制：

- V1 网桥不会自动创建场景实体。要在 Home Assistant 中激活 V1 网桥上的 Hue 场景，请使用 [**Philips Hue: Activate scene** 动作](/home-assistant/actions/hue.hue_activate_scene/)，并通过其组和场景名称来引用该场景。
- V1 网桥上设备的状态更新不是即时接收的，而是按间隔轮询。
- V1 网桥不会自动为 Hue 房间创建灯具实体。您可以在集成选项中选择启用创建房间实体。

要在 V1 网桥上激活场景：

1. 前往**脚本**，选择**添加新脚本** > **添加动作** > **Philips Hue: Activate Scene**。
2. 在**组**字段中选择房间名称，在**场景**字段中选择场景名称。

## 迁移到 Hue Bridge Pro

Hue 应用可以将您现有的 V2 网桥（方形）迁移到 Hue Bridge Pro，包括其灯具、配件、房间、场景和自动化。Home Assistant 会自动检测此迁移。一旦 Home Assistant 在您的网络上发现新的 Hue Bridge Pro 并能够使用现有凭据连接到它，它就会将现有的集成条目移动到新网桥。您的设备、实体和自动化将继续正常工作。

1. 在 Hue 应用中完成迁移，包括重置旧网桥。
2. 不要在 {% my integrations title="**设置** > **设备与服务**" %} 下添加新发现的 Hue 网桥，也不要忽略它。添加它会创建一个包含新设备和实体的第二个集成条目。忽略它会阻止 Home Assistant 将现有条目移动到新网桥。
3. 如果迁移完成几分钟后您的 Hue 设备仍然不可用，请重启 Home Assistant。启动时，Home Assistant 会重新发现新网桥并完成迁移。

{% note %}
如果您不小心忽略了新网桥，请前往 {% my integrations title="**设置** > **设备与服务**" %}，显示被忽略的集成，删除被忽略的 Philips Hue 条目，然后重启 Home Assistant。
{% endnote %}

## 不通过迁移更换网桥

如果您在没有使用 Hue 应用迁移的情况下更换到新网桥，例如从 V1 网桥（圆形）更换到 V2 网桥，或从一个 V2 网桥更换到另一个，Home Assistant 无法检测到这一变化。现有的集成条目会继续尝试连接旧网桥。要迁移到新网桥：

1. 删除旧网桥的 **Philips Hue** 集成条目。
2. 添加新网桥。它通常会被自动发现，或者您可以通过其 IP 地址添加。
3. 检查引用了 Hue 设备的自动化、脚本和仪表盘，例如 Hue 遥控器的设备触发器，因为设备 ID 会发生变化。

{% include integrations/actions.md %}

## 数据更新

V2 Hue 网桥（方形）通过其本地事件流即时向 Home Assistant 推送状态变化。V1 Hue 网桥（圆形）则按间隔轮询，因为 V1 API 不支持推送更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
