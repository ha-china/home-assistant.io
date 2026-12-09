---
description: 有关如何将 Tedee 锁集成到 Home Assistant 的说明。
ha_release: 2024.2
ha_domain: tedee
---

此{% term integration %}通过 HTTP 与 Tedee 桥接器通信，从而与您的 [Tedee](https://tedee.com) 锁进行交互。该集成将在本地与您的锁通信。

## 前提条件

- 您需要拥有桥接器才能使用此集成添加您的锁。
- 您需要启用**本地 API** 和**加密令牌**。
- 桥接器固件版本至少需要为 `2.2.18086`，推送更新才能正常工作。

{% tip %}
如果您没有桥接器，根据您的锁型号，您仍然可以通过其他方式将锁添加到 Home Assistant，但功能有限：

- Lock PRO：[HomeKit 设备集成](/home-assistant/integrations/homekit_controller/)。在这种情况下将通过蓝牙通信
- Lock GO 和 GO 2：[Matter 集成](/home-assistant/integrations/matter/)。在这种情况下将通过 Thread 通信

{% endtip %}

{% note %}
该集成将尝试配置 Webhook，以便从您的桥接器接收关于锁状态变化的近实时推送更新。为使其正常工作，桥接器必须能够访问您的 Home Assistant 实例。它将优先使用配置的 `internal_url`，因此请确保您的桥接器在网络上可以访问此地址。如果无法通过 Webhook 通信，该集成将每 30 秒查询一次更新。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的桥接器的 IP 地址。您可以在路由器中或 Tedee 应用的 **Bridge Settings** > **Local API** 下找到它。"
Local Access Token:
  description: "您的桥接器的本地访问令牌。您可以在 Tedee 应用的 **Bridge Settings** > **Local API** 下找到它。"
{% endconfiguration_basic %}

## 支持的设备

此集成支持

- Tedee PRO
- Tedee GO

## 二进制传感器

- **Charging**：指示电池当前是否正在充电。
- **Pullspring enabled**：指示拉簧设置是否已启用。
- **Semi locked**：指示锁是否处于“半锁定”位置。“半锁定”表示锁已被手动转动，并处于其正常终点位置之间。在此位置，锁本身将不可用。
- **Lock uncalibrated**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：当锁处于“未校准状态”时显示。
- **Connectivity**：指示锁当前是否已连接到桥接器。

{% note %}
`lock.open` 服务只有在锁在 tedee 应用中配置为“**auto pull-spring enabled**”时才会拉动弹簧。这是由于 tedee API 的限制。
{% endnote %}

## 传感器

该集成目前提供两个传感器：一个**电池**传感器，指示您锁的电量；以及一个**“拉簧持续时间”**传感器，指示拉动操作后（如果支持）您的锁舌将保持拉动状态多长时间（以秒为单位）。

## 可能的使用场景

- 基于在家状态自动锁门/解锁
- 从智能家居面板控制您的锁
- 电量低时接收提醒

## 自动化

通过这些自动化示例快速上手。

### 当最后一个人离开家时自动锁门

{% details "Example YAML configuration" %}

```yaml
alias: Lock door when last person leaves
description: Lock the door when last person leaves the home
mode: single
triggers:
  - trigger: state
    entity_id:
      - zone.home
    to: "0"
conditions: []
actions:
  - action: lock.lock
    metadata: {}
    data: {}
    target:
      entity_id: lock.lock_a1b2
```
{% enddetails %}

## 已知限制

此集成仅支持本地可用的功能。这意味着以下元素不受支持：

- 活动日志
- 更新
- 键盘

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

## 故障排除

{% details "锁状态未实时更新" %}

请确保您的桥接器可以访问您的 Home Assistant 实例。这意味着如果您使用独立的 VLAN，则需要适当配置防火墙。此外，如果您为内部 URL 配置了启用 SSL 的端点（{% my network title="Settings > System > Network" %}> Home Assistant URL），请尝试将其改回您实例的 IP 地址（或非 HTTPS URL），因为 HTTPS 有时会导致推送更新出现问题。

{% enddetails %}

{% details "尝试使用集成时出现身份验证失败" %}

- 此集成仅适用于*本地*令牌，来自云端的令牌无法使用
- 在[桥接器设置](https://docs.tedee.com/bridge-api#tag/Authenticate)中必须启用**加密令牌**
- 用于与您的锁通信的令牌是有时间限制的。有时当 Home Assistant 主机的时钟略有不同步时会出现问题，因此请尝试同步您主机的时钟。

{% enddetails %}
