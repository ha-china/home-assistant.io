---
title: "Tile BLE"
description: 有关如何在本地通过 Home Assistant 追踪 Tile 蓝牙追踪器的说明。
ha_release: 2026.12
ha_categories:
  - presence_location.trackers
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - "@joostlek"
ha_domain: tile_ble
ha_integration_type: device
ha_platforms:
  - button
  - device_tracker
  - sensor
ha_quality_scale: bronze
related:
  - docs: /integrations/tile/
    title: Tile
  - docs: /integrations/bluetooth/
    title: Bluetooth
---

**Tile BLE** {% term integration %} 集成（integration）让您可以通过蓝牙直接在 Home Assistant 中使用 [Tile](https://www.tile.com) 蓝牙追踪器。设置完成后，它会追踪 Tile 是否在范围内，并允许您让它响铃，这一切都在本地完成，无需依赖 Tile 云端。

使用场景：在您的钥匙上或包里放一个 Tile，当您没带它们出门时，让 Home Assistant 提醒您。如果在家里找不到它们，可以从 Home Assistant 让 Tile 响铃。

此集成与基于云端的 [Tile](/home-assistant/integrations/tile/) 集成是相互独立的。您可以任选其一使用，也可以两者同时使用。

## 前提条件

1. 使用蓝牙适配器或能够建立主动连接的 [蓝牙代理](/home-assistant/integrations/bluetooth/#remote-adapters-bluetooth-proxies) 设置 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成。
2. 在 Tile 应用中，如果您还没有添加，请将您的 Tile 添加到您的 Tile 账户中。
3. 确保 Tile 靠近您的蓝牙适配器或代理。

{% include integrations/config_flow.md %}

Home Assistant 不会自动发现 Tile，因为您的邻居和访客的 Tile 也经常在范围内。因此，您需要在设置过程中登录您的 Tile 账户，并选择您自己的一个 Tile。

{% configuration_basic %}
Email:
  description: "您的 Tile 账户的电子邮箱地址。Home Assistant 使用您的账户来获取您的 Tile 的名称及其密钥。您的凭据不会被存储。"
Password:
  description: "您的 Tile 账户的密码。"
Device:
  description: "您想要设置的 Tile。您的 Tile 会按名称列出。按蓝牙地址列出的 Tile 尚未能与您的账户匹配。如果您选择了一个，Home Assistant 会连接到它以确定它是哪个 Tile。"
{% endconfiguration_basic %}

在添加 Tile 之前，Home Assistant 会连接到它一次，以检查您账户中的密钥是否有效。只有您设置的 Tile 的密钥会被存储。

要添加更多 Tile，请为每个 Tile 重复这些步骤。

## 支持的功能

**Tile BLE** 集成为每个 Tile 提供以下实体（entity）。

### 按钮

- **响铃**
  - **描述**：让 Tile 以高音量播放其寻物铃声，以便您通过声音找到它。
  - **备注**：Home Assistant 会连接到 Tile 使其响铃。这需要一个能够建立主动连接且在 Tile 范围内的蓝牙适配器或代理。

### 设备追踪器

- **Tile**（实体使用您的 Tile 的名称）
  - **描述**：当 Home Assistant 接收到 Tile 的蓝牙广播时显示 **Home**，一旦停止接收则显示 **Away**。

### 传感器

- **信号强度**
  - **描述**：Home Assistant 当前用于该 Tile 的蓝牙适配器或代理所接收到的 Tile 蓝牙信号强度（单位为 dBm）。数值越接近 0 表示信号越强。这有助于您了解 Tile 的接收效果，例如在决定蓝牙代理的放置位置时。
  - **备注**：诊断实体，[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## Tile BLE 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：出门没带钥匙时收到提醒

当您离开家但钥匙仍在范围内时，向您的手机发送通知。

- **触发器**：状态改变
  - **实体**：Alex
  - **从**：Home
- **条件**：状态
  - **实体**：Keys (`device_tracker.keys`)
  - **状态**：Home
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "出门没带钥匙时收到提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me when I leave without my keys"
  triggers:
    - trigger: state
      entity_id: person.alex
      from: home
  conditions:
    - condition: state
      entity_id: device_tracker.keys
      state: home
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Your keys are still at home.
{% endexample %}

{% enddetails %}

## 数据更新

**Tile BLE** 集成监听 Tile 发出的蓝牙广播。它不会为此连接到 Tile，因此不会消耗 Tile 的电池电量。**信号强度** 传感器会在新广播的信号强度发生变化时更新。Home Assistant 仅在设置过程中以及您让 Tile 响铃时才会连接到 Tile。

## 已知限制

- Home Assistant 只能看到位于您某个蓝牙适配器或代理蓝牙范围内的 Tile。**Away** 表示 Tile 超出范围，而不是它位于某个特定地点。要在您外出时查看 Tile 的位置，请使用 [Tile](/home-assistant/integrations/tile/) 集成。
- 设置和让 Tile 响铃需要主动蓝牙连接，并非每个蓝牙适配器或代理都能建立。有关哪些适配器可以建立主动连接，请参阅 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成。
- 您只能设置位于您自己 Tile 账户中的 Tile。
- 每个 Tile 都作为独立的集成条目进行设置。

## 故障排除

{% details "我的 Tile 在设置过程中未列出" %}

### 症状：“网络上未找到设备”

当您尝试设置该集成时，设置停止并显示消息“网络上未找到设备”。

#### 描述

Home Assistant 尚未从任何尚未设置的 Tile 接收到蓝牙广播。

#### 解决方案

1. 确保蓝牙集成已设置并正常工作。
2. 将 Tile 移近您的蓝牙适配器或代理，然后重试。

{% enddetails %}

{% details "Tile 账户中没有 Tile" %}

### 症状：“此 Tile 账户中未找到 Tile”

登录后，设置停止并显示消息“此 Tile 账户中未找到 Tile”。

#### 描述

您的 Tile 账户中没有 Home Assistant 可以获取密钥的 Tile。

#### 解决方案

1. 确保您登录的是拥有该 Tile 的账户。
2. 在 Tile 应用中，检查该 Tile 是否已列在您的账户中。

{% enddetails %}

{% details "该 Tile 不在我的账户中" %}

### 症状：“此 Tile 不在您的 Tile 账户中”

选择一个 Tile 后，表单显示消息“此 Tile 不在您的 Tile 账户中。请选择另一个 Tile。”

#### 描述

您选择的 Tile 属于其他人，例如邻居或访客。

#### 解决方案

从列表中选择另一个 Tile。按名称列出的 Tile 已经与您的账户匹配。

{% enddetails %}

{% details "该 Tile 不在可连接的适配器范围内" %}

### 症状：“该 Tile 不在可连接设备的蓝牙适配器或代理的范围内”

当您选择 **响铃** 时，Home Assistant 显示消息“该 Tile 不在可连接设备的蓝牙适配器或代理的范围内”。

#### 描述

Home Assistant 接收到了 Tile 的广播，但仅通过无法建立主动连接的蓝牙适配器或代理。让 Tile 响铃需要主动连接。

#### 解决方案

1. 确保您的至少一个蓝牙适配器或代理能够建立主动连接。有关哪些适配器可以建立主动连接，请参阅 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成。
2. 将 Tile 移近该适配器或代理，然后重试。

{% enddetails %}

{% details "无法连接到 Tile" %}

### 症状：“无法连接到 Tile”

当您选择 **响铃** 时，Home Assistant 显示消息“无法连接到 Tile。请确保它靠近可连接设备的蓝牙适配器或代理。”

#### 描述

Home Assistant 尝试连接到 Tile，但连接失败或 Tile 停止响应。当 Tile 处于蓝牙范围的边缘时可能会发生这种情况。

#### 解决方案

将 Tile 移近您的蓝牙适配器或代理，然后重试。

{% enddetails %}

{% details "Tile 没有响铃" %}

### 症状：“Tile 没有响铃。”

当您选择 **响铃** 时，Home Assistant 显示消息“Tile 没有响铃。”

#### 描述

Home Assistant 已连接到 Tile，但 Tile 拒绝响铃，或者未接受 Home Assistant 为其存储的密钥。

#### 解决方案

1. 重试。
2. 如果持续失败，请从 Tile BLE 集成中移除该 Tile 并重新添加。然后 Home Assistant 会再次从您的 Tile 账户获取该 Tile 的密钥。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
