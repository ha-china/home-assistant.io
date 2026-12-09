---
description: 介绍如何将 ScorpionTrack 共享的车辆位置、速度和点火状态集成到 Home Assistant 的说明。
ha_release: 2026.8
ha_domain: scorpiontrack
---

**ScorpionTrack** {% term integration %}（集成）让 Home Assistant 能够跟踪通过 ScorpionTrack 公共共享位置链接分享的车辆的位置、速度和点火状态。

此集成有意专注于共享链接的工作流程。它不使用您的 ScorpionTrack 私人账户凭据。相反，它读取 ScorpionTrack 暴露的共享车辆数据流，并根据这些数据创建位置、速度和点火状态的实体（entity）。车辆位置会显示在 Home Assistant 地图上。

您可以使用此集成来：

- 在地图上查找车辆最后报告的位置，并查看 **Last reported**（最后报告）传感器以了解该位置的时效性。
- 在[地理区域自动化](/home-assistant/docs/automation/trigger/#zone-trigger)中使用车辆跟踪器，在车辆到达或离开某个位置时发送通知。
- 使用下面的示例，在车辆点火开启时在 Home Assistant 中接收通知。

## 前提条件

在设置此集成之前，您需要：

- 一个有效的 ScorpionTrack 共享位置链接
- 该共享中至少包含一辆车辆

## 创建共享链接

在 ScorpionTrack 客户门户中创建共享：

1. 打开位于 [app.scorpiontrack.com/customer/locationshare](https://app.scorpiontrack.com/customer/locationshare) 的 ScorpionTrack 位置共享页面。
2. 创建一个新的共享位置条目。
3. 添加您希望 Home Assistant 跟踪的每一辆车辆。
4. 为共享选择一个合适的过期时间。
5. 复制生成的共享 URL。

您可以粘贴完整的共享位置 URL，也可以只粘贴该 URL 中的令牌（token）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Share URL or token:
  description: "粘贴完整的 ScorpionTrack 共享位置 URL，或仅粘贴该 URL 中的令牌。"
{% endconfiguration_basic %}

## 重新配置共享

要检查或更新现有共享的链接：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **ScorpionTrack**，然后选择该共享的三点 {% icon "mdi:dots-vertical" %} 菜单。
3. 选择 **Reconfigure**（重新配置），并输入共享 URL 或令牌。

Home Assistant 会在保存之前检查链接，并重新加载现有的集成条目。该链接必须指向同一个共享。要使用不同的共享，请将其添加为新的集成条目。

重新配置不会在 ScorpionTrack 中续期或恢复共享。

## 支持的功能

**ScorpionTrack** 集成为共享中包含的每辆车辆创建一个设备。每个设备提供：

- 一个 {% term "device tracker" %}（设备跟踪器）实体，使用通过 ScorpionTrack 共享报告的最新 GPS 位置，在 Home Assistant 地图和地理区域逻辑中表示该车辆。
- 一个 **Speed**（速度）传感器实体，显示通过共享报告的最新车辆速度。
- 一个 **Last reported**（最后报告）诊断传感器实体，显示车辆最后一次通过共享报告其位置的时间。
- 一个 **Ignition**（点火）二进制传感器实体，显示通过共享报告的最新点火状态。
- 一个 **Heading**（航向）传感器实体，以度为单位显示最新共享位置的方位角。它[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

跟踪器名称在可用时使用车辆注册号，否则回退使用 ScorpionTrack 共享中的车辆名称。

**Speed**（速度）传感器最初使用为 ScorpionTrack 共享选择的单位。您可以在实体设置中选择不同的显示单位。

## ScorpionTrack 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：点火开启时通知

当您车辆的 **Ignition**（点火）传感器从 **Off**（关闭）变为 **On**（开启）时，此自动化会在 Home Assistant 中创建一个[持久通知](/home-assistant/integrations/persistent_notification/)。

在[自动化编辑器](/home-assistant/docs/automation/editor/)中，使用以下设置：

- **Trigger**（触发器）：状态改变
  - **Entity**（实体）：您车辆的 **Ignition** 传感器
  - **From**（从）：Off
  - **To**（到）：On
- **Action**（动作）：创建持久通知
  - **Title**（标题）：`Vehicle ignition`
  - **Message**（消息）：`Your vehicle's ignition is on.`

同时设置 **From** 和 **To** 可以防止当传感器从 **Unknown**（未知）或 **Unavailable**（不可用）变为 **On** 时发送通知。通知依赖于[轮询间隔和共享数据流的更新](#data-updates)，因此并非即时发送。在两次更新之间发生的变化可能会被错过。

{% details "YAML example for an ignition notification" %}

将 `binary_sensor.vehicle_ignition` 替换为您车辆的 **Ignition** 实体 ID。

{% example %}
automation: |
  alias: "Notify when the vehicle ignition turns on"
  triggers:
    - trigger: state
      entity_id: binary_sensor.vehicle_ignition
      from: "off"
      to: "on"
  actions:
    - action: persistent_notification.create
      data:
        title: "Vehicle ignition"
        message: "Your vehicle's ignition is on."
{% endexample %}

{% enddetails %}

## 数据更新

**ScorpionTrack** 集成每 2 分钟{% term polling "polling 轮询" %}一次 ScorpionTrack，以获取每辆共享车辆的最新位置、速度和点火状态。

## 已知限制

- 此集成仅支持 ScorpionTrack 共享位置链接。
- 如果共享过期或被撤销，实体将变为不可用，直到再次配置有效的共享。
- 更新速度受轮询间隔以及 ScorpionTrack 自身更新共享数据流频率的限制。

## 故障排除

### 集成提示共享无效

请确保共享位置链接在 ScorpionTrack 中仍然有效，并且令牌已正确复制。如果您粘贴的是完整 URL，请确认它是实际的共享 URL，而不是客户门户页面的地址。

### 设置后没有出现车辆

请确认 ScorpionTrack 共享中仍然包含车辆，并且共享尚未过期。如果您向现有共享中添加了车辆，Home Assistant 会在下一次成功更新时创建它们的实体。您无需重新加载集成。

### 下载诊断信息

如果您要报告问题，可以从 ScorpionTrack 集成中[下载诊断信息](/home-assistant/integrations/diagnostics/)。下载使用最近缓存的数据，不会再次向 ScorpionTrack 发起请求。共享令牌、名称、注册号、地址和坐标都会被脱敏处理。请在分享文件之前先查看它。

## 移除车辆

在成功更新确认某辆车辆已不在 ScorpionTrack 共享中后，Home Assistant 会自动移除其设备和实体。更新失败或缺少位置数据不会移除共享车辆。

如果您将车辆重新添加到共享中，Home Assistant 会在下一次成功更新时创建其设备和实体。您无需重新加载集成。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
