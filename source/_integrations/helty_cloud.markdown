---
description: 介绍如何将云连接的 Helty Flow 新风设备与 Home Assistant 集成。
ha_release: 2026.11
ha_domain: helty_cloud
---

**Helty Flow Cloud** {% term integration "integration 集成" %} 让您可以控制配备了新款控制面板（即通过 Helty Home 应用管理的面板）的 [Helty Flow](https://www.heltyair.com/) 分散式热回收新风设备（也称为 <abbr title="Mechanical ventilation with heat recovery">MVHR</abbr> 设备）。

该面板不接受来自本地网络的连接。它会自行打开一条到制造商云端的连接并向其上报数据，这使得云端成为访问该设备的唯一途径。因此，该集成会登录您的 Helty Home 账户并通过它进行操作，需要可用的互联网连接。

如果您的设备配备的是旧款面板（可以在本地网络上响应），请改用 [Helty Flow](/home-assistant/integrations/helty/) 集成。它直接与设备通信，并且无需互联网接入也能正常工作。

## 支持的设备

Helty Flow 系列中任何与新款控制面板配对并出现在 Helty Home 应用中的设备，预计都可以正常工作，包括：

- FlowPLUS
- FlowULTRA
- Flow40
- Flow120
- FlowMANHATTAN

该集成是基于 FlowPLUS 开发和验证的。其他型号由相同的面板控制，预计也兼容。

如果您的账户中有多台设备，每台设备都会作为单独的设备添加。

## 不支持的设备

配备旧款面板的设备不受此集成支持，因为旧款面板不会向云端上报数据。对于这些设备，请使用 [Helty Flow](/home-assistant/integrations/helty/) 集成。

没有任何智能接口的设备（例如仅提供 RS-485 连接的型号）不受任何一种集成支持，因为它们不暴露任何网络协议。

## 前提条件

您需要一个 Helty Home 账户（即您在 Helty Home 应用中使用的账户），并且您的设备已在其中完成设置。

1. 打开应用商店并安装 **Helty Home** 应用。
2. 创建一个账户。
3. 将您的新风设备添加到应用中。
4. 确认应用可以控制该设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
    description: "您的 Helty Home 账户的电子邮箱地址。"
Password:
    description: "您的 Helty Home 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

该集成为账户中的每台新风设备创建一个设备，每个设备暴露一个风扇实体和一组传感器。

### 风扇

- **Ventilation（通风）**
  - **描述**：打开和关闭通风，设置四档风速之一，并选择预设模式（**Boost（增压）**、**Night（夜间）** 或 **Free cooling（自由冷却）**）。风扇实体与其设备同名，因此会显示在您设备的名称下。四档风速分别对应 25%、50%、75% 和 100%。如果您在未选择风速或预设的情况下打开风扇，它总是以 1 档启动，而不是以您上次使用的风速启动。

### 二进制传感器（binary sensor）

- **Filter（滤网）**
  - **描述**：当设备触发滤网警报时开启，表示滤网需要更换。Helty Flow 设备根据滤网处理的风量（而不是使用小时数）触发此警报。滤网在设备上更换并重置后，该传感器会重新关闭。

### 传感器

- **Indoor temperature（室内温度）**
  - **描述**：设备测量的室内温度，单位为 °C。
- **Outdoor temperature（室外温度）**
  - **描述**：设备测量的室外温度，单位为 °C。
- **Indoor humidity（室内湿度）**
  - **描述**：设备测量的室内相对湿度。
- **Air treated by filter（滤网处理的风量）**
  - **描述**：自上次更换滤网以来，设备输送的风量，单位为立方米。Helty Flow 设备不计算滤网使用小时数：它们根据滤网处理的风量来衡量滤网的使用时长，并在当前固件下该值达到 90,000 m³ 时触发滤网警报。滤网重置后，该值会归零。
- **Total air treated（累计处理风量）**
  - **描述**：设备在其整个使用寿命期间输送的风量，单位为立方米。
  - **备注**：此诊断实体默认处于禁用状态。

## 示例

{% include docs/paste_yaml_tip.md %}

### 在滤网到期前获取提醒

当滤网处理了 90,000 m³ 空气时，设备会触发滤网警报。此自动化会在稍早一点的时候（85,000 m³）向您发送提醒，以便您在警报触发之前有时间准备替换滤网。

- **触发器**：数值状态
  - **实体**：您设备的 **Air treated by filter（滤网处理的风量）** 传感器
  - **高于**：85000
- **动作**：通知：发送通知
  - **消息**：新风滤网即将到达更换点。

{% details "YAML example for a filter reminder" %}

{% example %}
automation: |
  alias: "Ventilation filter reminder"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.living_room_air_treated_by_filter
      above: 85000
  actions:
    - action: notify.notify
      data:
        message: "The ventilation filter is close to its replacement point."
{% endexample %}

{% enddetails %}

## 数据更新

设备的面板会自行向云端上报：每当出现明显变化时上报，此外还会定时上报。Home Assistant {% term polling "polling 轮询" %} 每 5 分钟轮询一次云端并读取其中最新的报告，因此您在面板本身或通过应用所做的更改，会在几分钟内出现，而不是立即出现。

当您从 Home Assistant 发送命令时，该集成会要求面板随后立即上报，因此新的风速或预设会在几秒钟内显示出来，而无需等到下一次轮询。

## 已知限制

### 云端依赖

该集成依赖制造商的云端。如果您的互联网连接或 Helty 云不可用，则无法从 Home Assistant 控制该设备，即使它与您的 Home Assistant 实例处于同一网络中。设备会继续自行通风，并且仍然可以通过其面板进行控制。

### Auto 和面板状态

配备新款面板的设备无法报告其 **Auto（自动）** 功能是否已开启，也无法报告面板本身的状态。这是这一代机型的限制，已得到制造商确认，并非该集成可以绕过的问题。如果您以 Auto 模式运行设备，Home Assistant 会显示设备最终稳定的风速，但无法区分是 Auto 模式还是手动设置的风速。

### CO₂ 和 VOC

这些设备可以选配 CO₂ 和 VOC 探头。它们的读数尚未暴露。

### 未公开的云端 API

云端 API 未由制造商公开文档，是通过逆向工程获得的。它可能会在不另行通知的情况下发生更改。

## 故障排除

{% details "Home Assistant asks you to sign in again" %}

### 症状：Helty Flow Cloud 需要关注

在 {% my integrations title="**Settings** > **Devices & services**" %} 页面上，Helty Flow Cloud 集成被列在需要关注的集成之中，其实体不可用。

#### 描述

该集成使用与 Helty Home 应用相同的凭据登录。当 Helty 云不再接受这些凭据时（例如您更改了 Helty Home 密码），Home Assistant 会要求您重新登录。

#### 解决方法

1. 确认 Helty Home 应用可以使用您当前的凭据登录。
2. 在 Home Assistant 中，前往 {% my integrations title="**Settings** > **Devices & services**" %}。
3. 在标记为需要关注的 **Helty Flow Cloud** 卡片上，选择 **重新配置**。
4. 输入您的 Helty Home 账户的电子邮箱地址和密码。如果您在应用中更改了该账户的电子邮箱地址，请输入新的地址。

凭据必须属于该集成最初设置时所用的同一个 Helty Home 账户。要连接其他账户，请重新添加该集成。

{% enddetails %}

{% details "The entities are unavailable" %}

### 症状：设备的所有实体都显示为不可用

设备的实体显示为不可用，但集成并未要求您重新登录。

#### 描述

当 Home Assistant 无法从 Helty 云获取该设备的最新报告时，实体会变为不可用。这种情况发生在您的互联网连接或 Helty 云宕机时，或者面板已超过 2 小时未向云端上报时。

失去 Wi-Fi 连接的面板会继续通风，但设备本身不会显示任何问题迹象。

#### 解决方法

1. 确认您的 Home Assistant 实例具有可用的互联网连接。
2. 确认设备已通电，并且其面板已连接到您的 Wi-Fi 网络。
3. 打开 Helty Home 应用，确认其显示该设备的当前数值。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
