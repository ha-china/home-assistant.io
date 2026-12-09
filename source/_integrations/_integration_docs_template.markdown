---
title: My 集成
description: 集成文档的示例文档结构和文本块。
# The title and the ha_ keys, except ha_domain and ha_release, come from the
# integration manifest in core. A new page needs them until its integration
# is synced from core, the sync then removes them.
ha_release: 2025.3
ha_iot_class: Local Push
ha_codeowners:
  - '@home-assistant/core'
ha_domain: my_integration
ha_integration_type: hub
related:
  - url: https://contributors.home-assistant.io/writing/reference/style/
    title: 文档标准
  - url: https://contributors.home-assistant.io/core/quality-scale/rules/
    title: 集成质量等级 - 规则
  - docs: /docs/glossary/
    title: 术语表
  - docs: /docs/tools/quick-search/#my-links
    title: 我的链接
---

<!--- The integration documentation template provides a documentation structure as well as some example content per section. The example content is meant for inspiration, it may not apply for your integration or will at least have to be adapted. -->

<!--- Use this template together with the contributor documentation, under [Documentation standard](https://contributors.home-assistant.io/writing/reference/style/) and the documentation rules of the [Integration Quality Scale](https://contributors.home-assistant.io/core/quality-scale/rules/). -->

**My 集成**{% term integration %}集成用于与 [MyCompany](https://www.mycompany.com) 的设备进行集成。MyCompany 生产各种智能家居电器和设备，并以其 MyProduct 而闻名。
使用场景：当你将它与他们的其他设备结合使用时，你可以实现 x。

<!-- Keep the "include" below if your integration is a building block integration -->
{% include integrations/building_block_integration.md %}

## 支持的设备

以下设备已知可被该集成支持：

- 设备 1
- 设备 2
- 所有运行 MyOS 的电器

## 不支持的设备

以下设备不被该集成支持：

- 设备 3
- 2010 年之前制造的电器

## 前提条件

1. 打开应用商店并安装 **MyProduct** 应用。
2. 创建一个账户。
3. 在应用中添加一台设备。
4. 打开应用并进入 **Settings**（设置）页面。
5. 选择 **Expose API**（公开 API）。

{% include integrations/config_flow.md %}

<!--- The next section is about documenting configuration variables. For details, refer to the [documentation standard on configuration variables](/docs/documenting/standards#configuration-variables). -->

<!--- In case your integration is used via a config flow: -->

{% configuration_basic %}
Host:
    description: "你的网桥的 IP 地址或主机名。例如 `192.168.1.100` 或 `my-bridge.local`。你可以在路由器中，或在 Integration 应用中的 **Bridge Settings**（网桥设置）> **Local API**（本地 API）下找到它。"
Local access token:
    description: "你的网桥的本地访问令牌。你可以在 Integration 应用中的 **Bridge Settings**（网桥设置）> **Local API**（本地 API）下找到它。"
{% endconfiguration_basic %}

<!--- In case an integration is set up via YAML in the {% term "`configuration.yaml`" %}: -->

{% configuration %}
Host:
    description: "你的网桥的 IP 地址或主机名。例如 `192.168.1.100` 或 `my-bridge.local`。你可以在路由器中，或在 Integration 应用中的 **Bridge Settings**（网桥设置）> **Local API**（本地 API）下找到它。"
    required: false
    type: string
Local access token:
    description: "你的网桥的本地访问令牌。你可以在 Integration 应用中的 **Bridge Settings**（网桥设置）> **Local API**（本地 API）下找到它。"
    required: false
    type: string
{% endconfiguration %}

## 配置选项

该集成提供以下配置选项：

{% configuration_basic %}
Country code:
  description: 你可以指定要在摄像头上显示的国家/地区代码（NL 或 BE）。
Timeframe:
  description: 降水预报传感器向前查看的分钟数（最小 5，最大 120）。
{% endconfiguration_basic %}

## 支持的功能

**My 集成**集成提供以下实体。

### 按钮

- **Start backflush**（开始反冲洗）
  - **描述**：在您的咖啡机上启动反冲洗过程。激活后您有 15 秒的时间转动拨杆。
  - **可用机型**：全部

### 数字

- **Dose**（剂量）
  - **描述**：每个按键的剂量（以刻度为单位）
  - **可用机型**：GS3 AV、Linea Mini。
  - **备注**：GS3 有多个此类实体，每个物理按键（1-4）各一个，且这些实体默认处于禁用状态。

### 传感器

- **Current coffee temperature**（当前咖啡温度）
  - **描述**：咖啡锅炉的当前温度。
  - **可用机型**：全部
  - **备注**：当机器达到目标温度时，由于测量点不同，该值会比 `Coffee target temperature` 高约 3 度。
- **Current steam temperature**（当前蒸汽温度）
  - **描述**：蒸汽锅炉的当前温度。
  - **可用机型**：Linea Micra、GS3 AV、GS3 MP。
  - **备注**：-

### 选择

- **Prebrew/-infusion mode**（预冲泡/预浸泡模式）
  - **描述**：是否使用预冲泡、预浸泡，或两者都不使用。
  - **选项**：Disabled（禁用）、Prebrew（预冲泡）、Preinfusion（预浸泡）
  - **可用机型**：Linea Micra、Linea Mini、GS3 AV
- **Steam level**（蒸汽档位）
  - **描述**：蒸汽锅炉应运行的档位。
  - **选项**：1、2、3
  - **可用机型**：Linea Micra

### 更新

- **Gateway firmware**（网关固件）
  - **描述**：网关的固件状态。
  - **可用机型**：全部

<!--
The "include" elements below add sections (heading 2) for triggers, conditions, or actions for this integration. Use the one that applies to what you are adding.
Create separate files for each:
- trigger, in source/_triggers/
- condition, in source/_conditions/
- action, in source/_actions/
-->
{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

<!--
If the integration has all three components (triggers, conditions, and actions), use the combined include instead. 
{% include integrations/triggers_conditions_actions.md %}
-->

## My 集成自动化示例

这个集成的真正强大之处在于……
以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：夜间关闭 LED

设备上的状态 LED 可能相当刺眼。
为了解决这个问题，您可以使用这个蓝图，轻松实现太阳落山时自动关闭 LED。

- **触发器**：太阳：日落后
  - **目标**：如需要，可选的触发器目标
- **条件**：如需要，可选的条件
- **动作**：关闭灯

{% details "夜间关闭 LED 的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the LEDs during the night"
  triggers:
    - trigger: sun
      event: sunset
  actions:
    - action: light.turn_off
      target:
        entity_id: light.device_leds
{% endexample %}

{% enddetails %}

## 数据更新

**My 集成**集成默认每 5 分钟从设备{% term polling "polling 轮询" %}一次数据。
较新的设备（运行 MyOS 的设备）支持推送数据。
在这种情况下，集成启动时会启用数据推送。如果启用数据推送失败，集成将使用数据{% term polling "polling 轮询" %}。

## 已知限制

该集成不提供重启功能，可以通过制造商的应用来执行重启。

## 故障排除

{% details "无法设置设备" %}

### 症状：“无法连接到此设备”

在尝试设置集成时，表单显示“无法连接到此设备”的消息。

#### 描述

这意味着设备上的设置不正确，因为设备需要启用本地通信。

#### 解决方法

1. 确保您的设备已通电（LED 亮起）。
2. 确保您的设备已连接到互联网：
   - 确保制造商的应用能够看到该设备。
3. 确保设备已启用本地通信：
   - 检查设备的设置。
   - 查阅设备的说明书。

{% enddetails %}

{% details "配对 Thread 设备失败" %}

### 症状：设备处于配对模式，但调试（commissioning）未完成

您正在尝试通过 Home Assistant Companion 应用添加 Thread 设备。设备处于配对模式，但该过程失败或超时。

#### 描述

配对 Thread 设备涉及多个自动执行的步骤：您的手机通过低功耗蓝牙（BLE）连接到设备，共享 Thread 网络凭据，然后设备加入 Thread 网状网络并被调试（commissioned）到 Home Assistant 中。这些步骤中的任何一步失败都可能导致配对失败。

#### 解决方法

首先，确保您已遵循添加 Matter 设备的所有前提条件，包括手机设置和蓝牙要求。有关完整的检查清单，请参阅[将 Matter 设备添加到 Home Assistant](/home-assistant/integrations/matter/#adding-a-matter-device-to-home-assistant) 的流程。

如果在确认前提条件后配对仍然失败，请检查以下内容：

- 设备仍处于配对模式。大多数设备只在配对模式下保持有限的时间。如果超时，请将设备重置为配对模式并重试。
- 重启您的手机。如果调试失败或停滞，完全重启手机可以清除过期的蓝牙状态或过期的 Thread 路由，通常可以解决该问题。
- 网状 Wi-Fi 接入点没有阻止组播。某些网状 Wi-Fi 系统会在 Wi-Fi 上激进地过滤组播流量。这可能会阻止您的手机通过 mDNS 发现边界路由器。如果您怀疑是这种情况，请检查网状系统的设置中与组播、IGMP 侦听或 mDNS 相关的选项。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，请前往制造商的应用，并从那里也移除 Home Assistant 集成。
